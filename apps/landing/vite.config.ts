import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";

import { renderHtml, resolveBuildEnv } from "./build/html-env.ts";

const root = dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode }) => {
  const env = resolveBuildEnv(mode, { ...loadEnv(mode, root, ""), ...process.env });

  return {
    base: "/",
    build: {
      assetsDir: "_landing/assets",
      rollupOptions: {
        input: {
          index: resolve(root, "index.html"),
          ru: resolve(root, "ru/index.html"),
        },
      },
    },
    plugins: [
      {
        name: "landing-html-env",
        transformIndexHtml: {
          order: "pre",
          handler: (html) => renderHtml(html, env),
        },
      },
    ],
  };
});
