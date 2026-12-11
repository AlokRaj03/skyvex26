import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        home: "index.html",
        participantGuide: "participant-guide/index.html",
      },
      output: {
        manualChunks(id) {
          const modulePath = id.replace(/\\/g, "/");
          if (modulePath.includes("/node_modules/three/")) return "three-vendor";
          if (modulePath.includes("/node_modules/@react-three/")) return "r3f-vendor";
          if (
            modulePath.includes("/node_modules/framer-motion/") ||
            modulePath.includes("/node_modules/motion-dom/") ||
            modulePath.includes("/node_modules/motion-utils/")
          ) return "motion-vendor";
          if (
            modulePath.includes("/node_modules/gsap/") ||
            modulePath.includes("/node_modules/lenis/")
          ) return "scroll-vendor";
          if (
            modulePath.includes("/node_modules/react/") ||
            modulePath.includes("/node_modules/react-dom/") ||
            modulePath.includes("/node_modules/scheduler/")
          ) return "react-vendor";
        },
      },
    },
  },
});
