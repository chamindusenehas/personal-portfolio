import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          // Keep the 3D libraries in the lazy Scene chunk.
          if (id.includes("@react-three") || /node_modules[\\/]three[\\/]/.test(id)) return;
          if (id.includes("firebase")) return "firebase-vendor";
          if (id.includes("gsap")) return "gsap-vendor";
          if (id.includes("lucide-react")) return "icons-vendor";
          if (id.includes("react") || id.includes("scheduler")) return "react-vendor";
        },
      },
    },
  },
});
