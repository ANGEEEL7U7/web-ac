// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@pages": "/src/pages",
        "@layouts": "/src/layouts",
        "@shared": "/src/shared",
        "@core": "/src/core",
        "@styles": "/src/styles",
      },
    },
  },
});
