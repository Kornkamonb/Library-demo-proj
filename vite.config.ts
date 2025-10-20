import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA, VitePWAOptions } from "vite-plugin-pwa";
import { fileURLToPath } from "url";
import path, { dirname } from "path";
import tailwindcss from "@tailwindcss/vite";

const __dirname = dirname(fileURLToPath(import.meta.url));

const pwaOptions: Partial<VitePWAOptions> = {
  registerType: "autoUpdate",
  devOptions: {
    enabled: true,
  },
  includeAssets: ["favicon.ico", "apple-touch-icon.png", "masked-icon.svg"],
  // ทำให้อัปเดต SW ทันทีเมื่อมีของใหม่
  workbox: {
    clientsClaim: true,
    skipWaiting: true,
  },
  manifest: {
    name: "Smart QA Claim",
    short_name: "Smart QA Claim",
    description: "I am a React-template-typescript",
    icons: [
      {
        src: "/icon/FujiLogo.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon/FujiLogo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon/FujiLogo.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon/FujiLogo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    theme_color: "#171717",
    background_color: "#f0e7db",
    display: "standalone",
    scope: "/template-typescript/",
    start_url: "/smart-qa-cliam/",
    orientation: "portrait",
  },
};

export default defineConfig({
  plugins: [react(), VitePWA(pwaOptions), tailwindcss()],
  base: "/smart-qa-claim/",
  build: {
    sourcemap: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // server: {
  //   port: 3000,
  //   open: true,
  // },
});
