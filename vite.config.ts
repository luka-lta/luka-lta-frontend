import path from "path"
import { readFileSync } from "fs"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"
import {VitePluginRadar} from "vite-plugin-radar";

/** Version aus package.json; wird beim Release-Workflow hochgezählt */
const { version } = JSON.parse(readFileSync(path.resolve(import.meta.dirname, "package.json"), "utf-8")) as { version: string }

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(version),
  },
  plugins: [
      react(),
      tailwindcss(),
      VitePluginRadar({
        analytics: {
          id: process.env.VITE_G_TAG ?? ''
        }
      }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
})
