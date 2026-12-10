import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [vue()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  server: {
    host: "0.0.0.0",
    port: 3334,
    strictPort: true,
    proxy: { "/api": { target: "http://localhost:9091", changeOrigin: true } },
  },
  preview: { host: "0.0.0.0", port: 4174, strictPort: true },
});
