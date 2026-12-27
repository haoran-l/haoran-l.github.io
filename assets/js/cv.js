// Render the same PDF as the Open PDF link, in the document's scroll flow.
const pages = document.querySelector("#cv-pages");
const status = document.querySelector("#cv-status");

function addLinks(sheet, annotations, viewport) {
  const email = sheet.querySelector(".cv-text").textContent.match(/[\w.+-]+@[\w.-]+\.[a-z]+/i);
  for (const { subtype, url, rect } of annotations) {
    if (subtype !== "Link" || !url || !/^(https?:|mailto:)/i.test(url)) continue;
    const [x, y] = viewport.convertToViewportPoint(rect[0], rect[1]);
    const [x2, y2] = viewport.convertToViewportPoint(rect[2], rect[3]);
    const link = document.createElement("a");
    link.href = url === "mailto:" && email ? "mailto:" + email[0] : url;
    link.setAttribute("aria-label", link.href);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    Object.assign(link.style, {
      left: Math.min(x, x2) / viewport.width * 100 + "%",
      top: Math.min(y, y2) / viewport.height * 100 + "%",
      width: Math.abs(x2 - x) / viewport.width * 100 + "%",
      height: Math.abs(y2 - y) / viewport.height * 100 + "%",
    });
    sheet.append(link);
  }
}

async function fetchCV() {
  const response = await fetch(document.querySelector(".cv-open:not([download])").href, {
    cache: "no-store", priority: "high",
  });
  if (!response.ok) throw new Error("CV request failed: " + response.status);
  return response.arrayBuffer();
}

// Start the worker alongside the reader. If the browser blocks it, let PDF.js
// use its built-in fallback instead of passing it a dead port.
function startWorker(url) {
  return new Promise(resolve => {
    const port = new Worker(url, { type: "module" });
    port.addEventListener("message", () => resolve(port), { once: true });
    port.addEventListener("error", () => {
      port.terminate();
      resolve(null);
    }, { once: true });
  }).catch(() => null);
}

async function displayCV() {
  status.textContent = "Loading CV…";
  const workerURL = new URL("./pdfjs/pdf.worker.min.js?v=b4c8353ded0d", import.meta.url);
  const [pdfjs, data, port] = await Promise.all([
    import("./pdfjs/pdf.min.js?v=522ad2c83bc8"), fetchCV(), startWorker(workerURL),
  ]);
  pdfjs.GlobalWorkerOptions.workerSrc = workerURL.href;
  const pdf = await pdfjs.getDocument({ data, worker: port ? new pdfjs.PDFWorker({ port }) : undefined }).promise;
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const sheet = document.createElement("div");
    sheet.className = "cv-sheet";
    const canvas = document.createElement("canvas");
    const viewport = page.getViewport({ scale: 1 });
    const scale = Math.min(2400, Math.max(1440, pages.clientWidth * 2)) / viewport.width;
    const raster = page.getViewport({ scale });
    canvas.width = Math.ceil(raster.width);
    canvas.height = Math.ceil(raster.height);
    canvas.setAttribute("aria-hidden", "true");
    sheet.append(canvas);
    pages.append(sheet);
    // This static CV has a separate HTML link layer. Render the complete page
    // in one pass, independent of the browser's animation frame rate.
    const annotations = await page.getAnnotations();
    const intent = annotations.every(item => item.subtype === "Link") ? "print" : "display";
    await page.render({ canvasContext: canvas.getContext("2d"), viewport: raster, intent }).promise;
    status.hidden = true;
    // Give the canvas a chance to paint before laying out selectable text.
    await new Promise(resolve => setTimeout(resolve, 0));
    const text = document.createElement("div");
    text.className = "cv-text";
    sheet.append(text);
    const layer = new pdfjs.TextLayer({ container: text, viewport, textContentSource: page.streamTextContent() });
    await layer.render();
    // PDF.js positions spans as percentages of the unscaled PDF page.
    text.style.width = viewport.width + "px";
    text.style.height = viewport.height + "px";
    const fit = () => { text.style.transform = "scale(" + sheet.clientWidth / viewport.width + ")"; };
    fit();
    new ResizeObserver(fit).observe(sheet);
    addLinks(sheet, annotations, viewport);
  }
}

displayCV().catch((error) => {
  console.error(error);
  status.hidden = false;
  status.textContent = "Preview unavailable. Please open or download the PDF above.";
});
