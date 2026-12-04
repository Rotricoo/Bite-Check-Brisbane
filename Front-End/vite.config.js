import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  base: mode === "demo" ? "/Bite-Check-Brisbane/" : "/",
  plugins: [react()],
  build: {
    outDir: mode === "demo" ? "dist-demo" : "dist",
    assetsDir: "assets",
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes("node_modules/react")) {
            return "react-vendor";
          }
          if (id.includes("node_modules/react-router-dom")) {
            return "router-vendor";
          }
        },
      },
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
}));
