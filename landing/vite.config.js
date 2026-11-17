import { defineConfig } from "vite";

// Netlify sets URL at build time; social cards need absolute image URLs.
const siteUrl = (process.env.URL || "").replace(/\/$/, "");

export default defineConfig({
  base: "./",
  plugins: [
    {
      name: "site-url",
      transformIndexHtml: (html) => html.replaceAll("%SITE_URL%", siteUrl),
    },
  ],
  build: {
    target: "es2020",
    assetsInlineLimit: 0,
  },
});
