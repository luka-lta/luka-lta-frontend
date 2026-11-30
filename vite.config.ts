import path from "path"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"
import {VitePluginRadar} from "vite-plugin-radar";

export default defineConfig({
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
