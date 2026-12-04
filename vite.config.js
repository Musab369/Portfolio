import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// For GitHub Pages under a repo path, set base to "/your-repo-name/".
// For Vercel / Netlify / Cloudflare Pages, keep "/".
export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        // Keep Three.js in its own chunk so it loads only with the hero orb
        manualChunks: { three: ["three"] },
      },
    },
  },
});
