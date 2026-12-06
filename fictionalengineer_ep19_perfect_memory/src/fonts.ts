import { continueRender, delayRender, staticFile } from "remotion";

// Fonts ship in public/fonts (all SIL Open Font License): Lilita One (stickers), Montserrat (subtitles),
// Anton + Archivo Black (newsreel headlines), Tektur + JetBrains Mono (hologram HUD), Gloock (engraving).
const FONTS: [string, string, string][] = [
  ["Lilita One", "fonts/LilitaOne-Regular.ttf", "400"],
  ["Montserrat", "fonts/Montserrat-VF.ttf", "100 900"],
  ["Anton", "fonts/Anton-Regular.ttf", "400"],
  ["Archivo Black", "fonts/ArchivoBlack-Regular.ttf", "400"],
  ["Tektur", "fonts/Tektur-Medium.ttf", "400"],
  ["JetBrains Mono", "fonts/JetBrainsMono-Bold.ttf", "700"],
  ["Gloock", "fonts/Gloock-Regular.ttf", "400"],
];

if (typeof document !== "undefined") {
  const handle = delayRender("Loading fonts");
  Promise.all(
    FONTS.map(([family, file, weight]) => new FontFace(family, `url(${staticFile(file)})`, { weight }).load()),
  )
    .then((faces) => {
      faces.forEach((face) => document.fonts.add(face));
      continueRender(handle);
    })
    .catch((err) => {
      console.error(err);
      continueRender(handle);
    });
}
