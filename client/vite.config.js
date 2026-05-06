import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    sourcemap: false,
  },
  server: {
    proxy: {
      "/server": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },
  // css: {
  //   modules: {
  //     generateScopedName: "[hash:base64:7]",
  //   },
  // },
});
