(() => {
  const routes = [
    { slug: "victoria-peak", name: "Victoria Peak", zh: "太平山頂", images: ["victoria-peak.jpg", "victoria-peak-02.jpg", "victoria-peak-03.jpg", "victoria-peak-04.jpg", "victoria-peak-05.jpg", "victoria-peak-06.jpg", "victoria-peak-07.jpg"], alt: "Hong Kong's skyline viewed from Victoria Peak", note: "A familiar Hong Kong skyline seen from higher ground." },
    { slug: "tai-mo-shan", name: "Tai Mo Shan", zh: "大帽山", images: ["tai-mo-shan-fa5a3331aa1aa5640f5c8acdc87ea763.jpg", "tai-mo-shan-02.jpg", "tai-mo-shan.jpg", "tai-mo-shan-03.jpg", "tai-mo-shan-04.jpg", "tai-mo-shan-05.jpg", "tai-mo-shan-06.jpg", "tai-mo-shan-07.jpg", "tai-mo-shan-08.jpg", "tai-mo-shan-206673ec105e65d76dfdfed65c0f6cf6.jpg", "tai-mo-shan-4d750ec4f22ffaddd29be4719efd2d9f.jpg", "tai-mo-shan-bbcbf910e066b16500c9f84f54797172.jpg", "tai-mo-shan-d0d7ffd37f14c4d3b6c07ce7b7913c28.jpg"], alt: "Mountain slopes and the city below Tai Mo Shan", note: "Mountain slopes, cloud, and the city fading into the distance." },
    { slug: "lamma-island", name: "Lamma Island", zh: "南丫島", images: ["lamma-island.jpg", "lamma-island-02.jpg", "lamma-island-03.jpg", "lamma-island-04.jpg", "lamma-island-05.jpg", "lamma-island-06.jpg", "lamma-island-07.jpg", "lamma-island-08.jpg"], alt: "Coastal scenery on Lamma Island", note: "A quieter meeting of trail, beach, and open water." },
    { slug: "lai-chi-wo", name: "Lai Chi Wo", zh: "荔枝窩", images: ["lai-chi-wo.jpg", "lai-chi-wo-02.jpg", "lai-chi-wo-03.jpg", "lai-chi-wo-04.jpg", "lai-chi-wo-05.jpg", "lai-chi-wo-06.jpg", "lai-chi-wo-07.jpg"], alt: "Coastal scenery near Lai Chi Wo", note: "Rocky shoreline and layered hills under changing skies." },
    { slug: "lantau-trail", name: "Lantau Trail", zh: "大嶼山 · 分流", images: ["lantau-trail.jpg", "lantau-trail-02.jpg", "lantau-trail-03.jpg", "lantau-trail-04.jpg", "lantau-trail-05.jpg", "lantau-trail-06.jpg"], alt: "Coastal scenery along the Lantau Trail", note: "A coastal walk opening toward islands on the horizon." },
    { slug: "shek-o", name: "Shek O", zh: "石澳", images: ["shek-o.jpg", "shek-o-02.jpg", "shek-o-03.jpg", "shek-o-04.jpg", "shek-o-05.jpg", "shek-o-06.jpg", "shek-o-07.jpg"], alt: "Sea and green hills at Shek O", note: "Sea, surf, and green hills along Hong Kong's eastern edge." },
    { slug: "sai-kung-north", name: "Sai Kung North", zh: "西貢北", images: ["sai-kung-north.jpg", "sai-kung-north-02.jpg", "sai-kung-north-03.jpg", "sai-kung-north-04.jpg", "sai-kung-north-05.jpg"], alt: "Mountain scenery in Sai Kung North", note: "Mountain water and a rugged path through the northeastern landscape." },
    { slug: "pat-sin-leng", name: "Pat Sin Leng", zh: "八仙嶺", images: ["pat-sin-leng.jpg", "pat-sin-leng-02.jpg", "pat-sin-leng-03.jpg", "pat-sin-leng-04.jpg", "pat-sin-leng-05.jpg", "pat-sin-leng-06.jpg", "pat-sin-leng-07.jpg"], alt: "Mountain scenery at Pat Sin Leng", note: "A steep ridgeline walk across one of Hong Kong's most distinctive mountain profiles." },
    { slug: "ma-on-shan", name: "Ma On Shan", zh: "馬鞍山", images: ["ma-on-shan.jpg", "ma-on-shan-02.jpg", "ma-on-shan-03.jpg", "ma-on-shan-04.jpg", "ma-on-shan-05.jpg", "ma-on-shan-06.jpg"], alt: "Mountain ridges and coastline seen from Ma On Shan", note: "A high ridge with the islands and coastline spread below." },
    { slug: "luk-chau-stone-bushland", name: "Luk Chau Stone Forest", zh: "鹿巢石林", images: ["luk-chau-stone-bushland.jpg", "luk-chau-stone-bushland-02.jpg", "luk-chau-stone-bushland-03.jpg", "luk-chau-stone-bushland-04.jpg", "luk-chau-stone-bushland-05.jpg"], alt: "Rock formations and hillside scenery at Luk Chau Stone Forest", note: "A rugged hillside landscape shaped by striking clusters of weathered stone." },
    { slug: "tai-to-yan", name: "Tai To Yan", zh: "大刀屻", images: ["tai-to-yan-04.jpg", "tai-to-yan.jpg", "tai-to-yan-02.jpg", "tai-to-yan-03.jpg", "tai-to-yan-05.jpg", "tai-to-yan-06.jpg", "tai-to-yan-07.jpg", "tai-to-yan-08.jpg", "tai-to-yan-09.jpg"], alt: "Woodland and mountain scenery at Tai To Yan", note: "A shaded woodland path between the ridgelines." },
    { slug: "kai-kung-leng", name: "Kai Kung Leng", zh: "雞公嶺", images: ["kai-kung-leng.jpg", "kai-kung-leng-02.jpg", "kai-kung-leng-03.jpg", "kai-kung-leng-04.jpg", "kai-kung-leng-05.jpg", "kai-kung-leng-06.jpg", "kai-kung-leng-07.jpg", "kai-kung-leng-08.jpg", "kai-kung-leng-09.jpg", "kai-kung-leng-10.jpg", "kai-kung-leng-11.jpg"], alt: "Open ridgelines and mountain scenery at Kai Kung Leng", note: "Long, open ridgelines with broad views across Hong Kong's northern landscape." }
  ];
  routes.push({ slug: "lion-rock", name: "Lion Rock", zh: "獅子山", images: ["lion-rock-5c6a6ba13aa85a694e4968753849d36b.jpg", "lion-rock-b00d5f54678823262ba8cde902966e14.jpg", "lion-rock-b193cee027ee1f94f770a1355b87f363.jpg", "lion-rock-f6ecf04da158d64a04bc1edd4fd84df2.jpg", "lion-rock-3904b900bdf097dd95dd9b3ead266630.jpg", "lion-rock-fd54376550c24d43920da51d79055f73.jpg"], alt: "City views, forest trails, and hills around Lion Rock", note: "City views, forest paths, and open skies around Lion Rock." });
  const assetVersion = "20260726-8";
  const page = document.querySelector("[data-hike-page]");
  const sidebar = document.querySelector("[data-trail-sidebar]");
  if (!sidebar) return;
  const routeHref = (route) => `${page ? "" : "hikes/"}${route.slug}.html`;
  const slug = page?.dataset.hikePage;
  const splitIndex = Math.ceil(routes.length / 2);
  const sidebarMarkup = (items, label) => `
    <p class="trail-sidebar-label">${label}</p>
    <nav class="trail-index" aria-label="${label}">
      ${items.map((item) => `
        <a href="${routeHref(item)}"${item.slug === slug ? ' aria-current="page"' : ""}>
          <span><strong title="${item.name}">${item.name}</strong><small lang="zh-Hant">${item.zh}</small></span>
        </a>`).join("")}
    </nav>`;
  sidebar.innerHTML = sidebarMarkup(routes.slice(0, splitIndex), "Trails &amp; Places");
  const rightSidebar = document.createElement("aside");
  rightSidebar.className = "trail-sidebar trail-sidebar-right";
  rightSidebar.setAttribute("aria-label", "More hiking routes");
  rightSidebar.innerHTML = sidebarMarkup(routes.slice(splitIndex), "Trails &amp; Places");
  sidebar.parentElement.append(rightSidebar);
  if (!page) return;

  const routeIndex = routes.findIndex((route) => route.slug === slug);
  if (routeIndex < 0) return;
  const route = routes[routeIndex];
  const previous = routes[(routeIndex - 1 + routes.length) % routes.length];
  const next = routes[(routeIndex + 1) % routes.length];
  const photoCount = route.images.length;

  if (photoCount === 0) {
    page.innerHTML = `
      <section class="route-gallery route-gallery-empty" aria-label="Lion Rock photo album coming soon">
        <svg class="trail-placeholder-art" viewBox="0 0 400 300" fill="none" aria-hidden="true"><path d="M-20 230 90 132 170 198 265 95 420 231M-20 267 120 198 190 246 310 160 420 233"/><circle cx="321" cy="65" r="20"/></svg>
        <div class="route-empty-copy"><p>More from the trail, soon.</p><span>Photos from Lion Rock are on their way.</span></div>
      </section>
      <nav class="route-pager" aria-label="Adjacent hiking routes">
        <a href="${routeHref(previous)}">← ${previous.name}</a>
        <a href="${routeHref(next)}">${next.name} →</a>
      </nav>`;
    return;
  }

  // Duplicate the end photos outside the real album so a wrap travels one slide.
  const slides = route.images.map((image, index) => ({ image, index, clone: false }));
  if (photoCount > 1) {
    slides.unshift({ image: route.images[photoCount - 1], index: photoCount - 1, clone: true });
    slides.push({ image: route.images[0], index: 0, clone: true });
  }

  page.innerHTML = `
    <div class="route-gallery" data-gallery>
      <div class="route-gallery-track" data-gallery-track tabindex="0" aria-label="${route.name} photo album">
        ${slides.map(({ image, index, clone }) => `
          <figure class="route-slide"${clone ? ' aria-hidden="true" data-gallery-clone' : ""}>
            ${slug === "lion-rock" ? '<img class="route-slide-backdrop" alt="" aria-hidden="true">' : ""}
            <img alt="${clone ? "" : `${route.alt}, photograph ${index + 1} of ${photoCount}`}">
          </figure>`).join("")}
      </div>
      ${photoCount > 1 ? `
        <button class="route-gallery-button route-gallery-previous" type="button" data-gallery-previous aria-label="Previous photograph">&#8592;</button>
        <button class="route-gallery-button route-gallery-next" type="button" data-gallery-next aria-label="Next photograph">&#8594;</button>` : ""}
      <button class="route-gallery-autoplay" type="button" data-gallery-autoplay aria-label="Pause slideshow" title="Pause slideshow">&#10074;&#10074;</button>
      <p class="route-gallery-count" aria-live="polite"><span data-gallery-current>1</span> / ${photoCount}</p>
    </div>
    <p class="route-note">${route.note}</p>
    <nav class="route-pager" aria-label="Adjacent hiking routes">
      <a href="${routeHref(previous)}">← ${previous.name}</a>
      <a href="${routeHref(next)}">${next.name} →</a>
    </nav>`;

  const track = page.querySelector("[data-gallery-track]");
  // Assign URLs on demand, including the loop clones and portrait backdrops.
  const loadSlide = (index, priority) => {
    slides.forEach((slide, slot) => {
      if (slide.index !== index) return;
      for (const img of track.children[slot].querySelectorAll("img")) {
        if (img.hasAttribute("src")) continue;
        img.fetchPriority = priority;
        img.src = `../assets/img/hikes/${slide.image}?v=${assetVersion}`;
      }
    });
  };
  loadSlide(0, "high");
  if (photoCount < 2) return;
  const current = page.querySelector("[data-gallery-current]");
  const previousButton = page.querySelector("[data-gallery-previous]");
  const nextButton = page.querySelector("[data-gallery-next]");
  const autoplayButton = page.querySelector("[data-gallery-autoplay]");
  const gallery = page.querySelector("[data-gallery]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const supportsHover = window.matchMedia("(hover: hover)").matches;
  let activeIndex = 0;
  let frame = 0;
  let settleTimer = 0;
  let isSliding = false;
  let autoplayTimer = 0;
  let userPaused = reducedMotion;
  let hoverPaused = false;
  let focusPaused = false;
  const autoplayDelay = 5000;
  const wrapIndex = (index) => ((index % photoCount) + photoCount) % photoCount;
  const loadNeighbors = () => {
    loadSlide(wrapIndex(activeIndex + 1), "low");
    loadSlide(wrapIndex(activeIndex - 1), "low");
  };
  const first = track.children[1].lastElementChild;
  if (first.complete) loadNeighbors();
  else {
    first.addEventListener("load", loadNeighbors, { once: true });
    first.addEventListener("error", loadNeighbors, { once: true });
  }

  const updateControls = () => {
    if (!track.clientWidth) return;
    const index = wrapIndex(Math.round(track.scrollLeft / track.clientWidth) - 1);
    if (index !== activeIndex) {
      activeIndex = index;
      loadSlide(index, "high");
      loadNeighbors();
    }
    current.textContent = String(activeIndex + 1);
  };

  const finishScroll = () => {
    window.clearTimeout(settleTimer);
    if (!track.clientWidth) return;
    const slot = Math.round(track.scrollLeft / track.clientWidth);
    // Rebase only after reaching a clone. Its real counterpart looks identical.
    if (slot === 0 || slot === photoCount + 1) {
      track.scrollTo({ left: (slot === 0 ? photoCount : 1) * track.clientWidth, behavior: "instant" });
    }
    isSliding = false;
    updateControls();
  };

  const moveBy = (direction) => {
    if (isSliding || !track.clientWidth) return;
    loadSlide(wrapIndex(activeIndex + direction), "high");
    const slot = Math.round(track.scrollLeft / track.clientWidth);
    isSliding = true;
    track.scrollTo({
      left: (slot + direction) * track.clientWidth,
      behavior: reducedMotion ? "instant" : "smooth"
    });
    // The scroll listener refreshes this fallback while motion continues.
    settleTimer = window.setTimeout(finishScroll, 180);
  };

  const clearAutoplay = () => {
    window.clearTimeout(autoplayTimer);
    autoplayTimer = 0;
  };

  const updateAutoplayButton = () => {
    const paused = userPaused || reducedMotion;
    autoplayButton.innerHTML = paused ? "&#9654;" : "&#10074;&#10074;";
    autoplayButton.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
    autoplayButton.setAttribute("title", paused ? "Play slideshow" : "Pause slideshow");
    autoplayButton.setAttribute("aria-pressed", String(!paused));
  };

  const scheduleAutoplay = () => {
    clearAutoplay();
    if (userPaused || reducedMotion || hoverPaused || focusPaused || document.hidden) return;

    autoplayTimer = window.setTimeout(() => {
      moveBy(1);
      scheduleAutoplay();
    }, autoplayDelay);
  };

  const restartAutoplay = () => {
    if (!userPaused) scheduleAutoplay();
  };

  previousButton.addEventListener("click", () => {
    moveBy(-1);
    restartAutoplay();
  });
  nextButton.addEventListener("click", () => {
    moveBy(1);
    restartAutoplay();
  });
  autoplayButton.addEventListener("click", () => {
    userPaused = !userPaused;
    updateAutoplayButton();
    if (userPaused) {
      clearAutoplay();
    } else {
      scheduleAutoplay();
    }
  });
  track.addEventListener("scroll", () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(updateControls);
    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(finishScroll, 180);
  }, { passive: true });
  track.addEventListener("scrollend", finishScroll);
  track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveBy(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      moveBy(1);
    }
  });
  if (supportsHover) {
    gallery.addEventListener("mouseenter", () => {
      hoverPaused = true;
      clearAutoplay();
    });
    gallery.addEventListener("mouseleave", () => {
      hoverPaused = false;
      scheduleAutoplay();
    });
  }
  track.addEventListener("focus", () => {
    focusPaused = true;
    clearAutoplay();
  });
  track.addEventListener("blur", () => {
    focusPaused = false;
    scheduleAutoplay();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearAutoplay();
    } else {
      scheduleAutoplay();
    }
  });
  window.addEventListener("resize", () => {
    window.clearTimeout(settleTimer);
    isSliding = false;
    track.scrollTo({ left: (activeIndex + 1) * track.clientWidth, behavior: "instant" });
    updateControls();
    restartAutoplay();
  }, { passive: true });
  updateAutoplayButton();
  track.scrollTo({ left: track.clientWidth, behavior: "instant" });
  updateControls();
  scheduleAutoplay();
})();
