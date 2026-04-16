import { defineConfig } from "vite";
import { resolve } from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  root: "src",
  build: {
    outDir: "../dist",
    rollupOptions: {
      input: {
        main: resolve(__dirname, "src/index.html"),
        history: resolve(__dirname, "src/history/index.html"),
        response: resolve(__dirname, "src/response/index.html"),
        login: resolve(__dirname, "src/login/index.html"),
        register: resolve(__dirname, "src/login/register.html"),
      },
    },
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
});

