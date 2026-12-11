import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

export default defineConfig({
  build: {
    outDir: "dist/client",
  },
  optimizeDeps: {
    include: ["react", "react-dom/client"],
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: ["terminal.local"],
    warmup: {
      clientFiles: ["./src/main.jsx"],
    },
  },
  plugins: [
    react(),
    {
      name: "static-about-entry",
      async writeBundle({ dir }) {
        const about = join(dir, "about");
        await mkdir(about, { recursive: true });
        await copyFile(join(dir, "index.html"), join(about, "index.html"));
      },
    },
  ],
});
