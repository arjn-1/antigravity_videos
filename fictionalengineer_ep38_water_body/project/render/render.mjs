// node render/render.mjs stills out_dir f1 f2 ...   |   node render/render.mjs video out.mp4 from to
import { chromium } from "/home/claude/.npm-global/lib/node_modules/playwright/index.mjs";
import { spawn } from "node:child_process";
import fs from "node:fs";
const [mode, out, ...rest] = process.argv.slice(2);
const browser = await chromium.launch({ args: ["--disable-gpu-vsync", "--font-render-hinting=none"] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
page.on("console", (m) => { if (m.type() === "error") console.error("page:", m.text()); });
page.on("pageerror", (e) => console.error("pageerror:", e.message));
const bundle = process.env.BUNDLE || "render/bundle.js";
const html = process.cwd() + "/render." + bundle.replace(/[^a-z0-9]/gi, "_") + ".html";
fs.writeFileSync(html, fs.readFileSync(process.cwd() + "/render.html", "utf8").replace("render/bundle.js", bundle));
await page.goto("file://" + html);
await page.waitForFunction(() => typeof window.setFrame === "function");
await page.evaluate(() => window.setFrame(0));
await page.evaluate(async () => { await document.fonts.ready; await new Promise((r) => setTimeout(r, 300)); });
const ok = await page.evaluate(() => document.fonts.check("40px 'Lilita One'") && document.fonts.check("900 40px Montserrat"));
if (!ok) console.error("WARNING: fonts not loaded");
const shot = async (f, type = "png") => {
  await page.evaluate((f) => window.setFrame(f), f);
  return page.screenshot({ type, quality: type === "jpeg" ? 92 : undefined, clip: { x: 0, y: 0, width: 1080, height: 1920 } });
};
if (mode === "stills") {
  fs.mkdirSync(out, { recursive: true });
  for (const f of rest.map(Number)) fs.writeFileSync(`${out}/f${String(f).padStart(4, "0")}.png`, await shot(f));
} else {
  const [from, to] = rest.map(Number);
  const tmp = out.replace(/\.mp4$/, ".part.mp4");
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", "30", "-c:v", "mjpeg", "-i", "-",
    "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", "-r", "30", tmp], { stdio: ["pipe", "inherit", "inherit"] });
  const t0 = Date.now();
  for (let f = from; f < to; f++) {
    const buf = await shot(f, "jpeg");
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
    if ((f - from) % 150 === 0) console.log(`${out}: frame ${f} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
  }
  ff.stdin.end();
  const code = await new Promise((r) => ff.on("close", r));
  if (code === 0) fs.renameSync(tmp, out); else { console.error("ffmpeg failed", code); process.exitCode = 1; }
}
await browser.close();
