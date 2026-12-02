import { continueRender, delayRender, staticFile } from "remotion";

// Fonts ship in public/fonts (both SIL Open Font License): Lilita One for paper lettering,
// Montserrat (variable) for subtitles.
const FONTS: [string, string, string][] = [
  ["Lilita One", "fonts/LilitaOne-Regular.ttf", "400"],
  ["Montserrat", "fonts/Montserrat-VF.ttf", "100 900"],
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
