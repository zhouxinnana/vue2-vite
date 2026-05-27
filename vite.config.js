import { defineConfig, loadEnv } from "vite";
import vue2 from "@vitejs/plugin-vue2";
import { fileURLToPath, URL } from "node:url";
import { viteMockServe } from "vite-plugin-mock";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    base: env.VITE_BASE_URL || '/',
    plugins: [
      vue2(),
      viteMockServe({
        mockPath: "src/mocks",
        localEnabled: mode === "development",
        prodEnabled: false,
        supportTs: false,
      }),
    ],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
        "~": fileURLToPath(new URL("../public", import.meta.url))
      },
      dedupe: ['vue']
    },
    css: {
      preprocessorOptions: {
        scss: {
          api: "modern",
          silenceDeprecations: ["legacy-js-api"],
        },
      },
    },
    build: {
      sourcemap: false,
      target: "es2020",
      outDir: "dist",
      chunksSizeWarningLimit: 2048
    },
    server: {
      port: 5174,
      host: "0.0.0.0",
      hmr: {
        overlay: true,
      },
      proxy: {
        "/web": {
          target: "https://test-quality.reafonsteel.com/",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/web/, "/inspection/web/"),
        },
      },
    },
  };
});
