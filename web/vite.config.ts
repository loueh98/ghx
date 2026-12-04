import path from "node:path"
import { defineConfig, loadEnv } from "vite"
import tailwindcss from "@tailwindcss/vite"
import { tanstackRouter } from "@tanstack/router-plugin/vite"
import react from "@vitejs/plugin-react"

const workspaceRoot = path.resolve(import.meta.dirname, "..")

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, workspaceRoot, "")

  const proxy = {
    "/hc": {
      target: env.SERVER_ORIGIN || "http://localhost:3000",
      changeOrigin: true,
      rewrite: (requestPath: string) => requestPath.replace(/^\/hc/, ""),
    },
  }

  return {
    envDir: workspaceRoot,
    plugins: [
      tanstackRouter({
        target: "react",
        autoCodeSplitting: true,
        quoteStyle: "double",
        semicolons: false,
      }),
      react(),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },
    server: {
      port: Number(env.CLIENT_PORT) || 5173,
      proxy,
    },
    preview: {
      proxy,
    },
  }
})
