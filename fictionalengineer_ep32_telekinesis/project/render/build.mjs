// Bundles src/ for headless-Chrome rendering, with `remotion` mapped to the local shim.
import { build } from "/opt/npm-tools/node_modules/esbuild/lib/main.js";
await build({
  entryPoints: [process.env.ENTRY || "render/entry.tsx"], bundle: true, outfile: process.env.BUNDLE || "render/bundle.js", format: "iife",
  jsx: "automatic", loader: { ".json": "json" }, target: "chrome120",
  alias: { remotion: "./render/remotion-shim.tsx" },
  nodePaths: ["/home/claude/.npm-global/lib/node_modules"],
  define: { "process.env.NODE_ENV": '"production"' }, logLevel: "warning",
});
console.log("built");
