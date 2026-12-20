import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { defineConfig } from "vite";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));
const audioFiles = [
  "engine-loop.wav",
  "countdown.wav",
  "lap-chime.wav",
  "finish-fanfare.wav",
  "collision.wav",
];
const hasAudio = audioFiles.every((file) =>
  existsSync(resolve(projectRoot, "public", "audio", file))
);

export default defineConfig({
  base: "/velocity/",
  root: projectRoot,
  define: {
    "import.meta.env.VELOCITY_AUDIO_AVAILABLE": JSON.stringify(hasAudio),
  },
  build: {
    outDir: "../../public/velocity",
    emptyOutDir: true,
  },
});
