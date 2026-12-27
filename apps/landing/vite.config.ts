import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

import { renderHtml, resolveBuildEnv } from "./build/html-env.ts";

export default defineConfig(({ mode }) => {
  const values = resolveBuildEnv(mode, process.env);

  return {
    base: "/",
    build: {
      assetsDir: "_landing/assets",
      rollupOptions: {
        input: {
          index: fileURLToPath(new URL("index.html", import.meta.url)),
          ru: fileURLToPath(new URL("ru/index.html", import.meta.url)),
        },
      },
    },
    plugins: [
      {
        name: "landing-html-env",
        transformIndexHtml: {
          order: "pre",
          handler(html) {
            return renderHtml(html, values);
          },
        },
      },
    ],
  };
});
