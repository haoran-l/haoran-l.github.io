// Optional asset build only. Originals and album photos are never overwritten.
const sharp = require("sharp");
const { execFileSync } = require("node:child_process");
const { mkdirSync } = require("node:fs");
const path = require("node:path");
const images = path.join(__dirname, "../assets/img");
const out = path.join(images, "preview");
mkdirSync(out, { recursive: true });

// Full-width, block-aligned JPEG coefficient crops. Keep the original focal
// point: top = (originalHeight - cropHeight) * CSS vertical position.
const banners = [
  ["cuhk-million-mile", "campus", 384, 464],
  ["cuhk-million-mile", "campus-small", 280, 680],
  ["cuhk-lake", "lake", 384, 369],
  ["cuhk-lake", "lake-small", 216, 680],
  ["hikes/pat-sin-leng-07", "journal", 496, 434],
  ["hikes/pat-sin-leng-07", "journal-small", 368, 718],
  ["cuhk-campus-banner", "cv", 64, 417],
];

async function build() {
  for (const [name, id, top, height] of banners) {
    const file = path.join(images, name + ".jpg");
    const { width } = await sharp(file).metadata();
    const target = path.join(out, id + ".jpg");
    execFileSync("jpegtran", ["-copy", "all", "-optimize", "-progressive",
      "-crop", width + "x" + height + "+0+" + top, "-outfile", target, file]);
    // Chroma interpolation on the outermost scanlines can depend on offscreen rows.
    const pixels = (source, y) => sharp(source).extract({ top: y + 2, left: 0,
      width, height: height - 4 }).raw().toBuffer();
    if (!(await pixels(file, top)).equals(await pixels(target, 0))) {
      throw new Error("Unexpected crop difference: " + id);
    }
  }
  await sharp(path.join(images, "cuhk-brand-marks.png")).resize(378)
    .webp({ lossless: true, effort: 6 }).toFile(path.join(out, "marks.webp"));
  for (const name of ["victoria-peak", "lamma-island", "ma-on-shan", "kai-kung-leng-11"]) {
    for (const width of [600, 840, 1200]) {
      await sharp(path.join(images, "hikes", name + ".jpg"))
        .resize(width, width * 3 / 4, { fit: "cover", position: "centre" })
        .webp({ quality: 96, smartSubsample: true, effort: 6 })
        .toFile(path.join(out, name + "-" + width + ".webp"));
    }
  }
}
build().catch(error => { console.error(error); process.exitCode = 1; });
