import { defineConfig } from "@rsbuild/core"
import { pluginReact } from "@rsbuild/plugin-react"
import { tanstackRouter } from "@tanstack/router-plugin/rspack"

/**
 * Konfigurasi Rsbuild (Rspack).
 * TanStack Router menghasilkan route tree bertipe aman dari `src/pages`.
 */
export default defineConfig({
   plugins: [pluginReact()],
   source: {
      entry: { index: "./src/main.tsx" },
   },
   html: {
      title: "Drivora | Car Showroom",
      favicon: "./public/brand/favicon.svg",
      meta: {
         description: "Drivora showroom to explore the latest and greatest car models.",
      },
   },
   tools: {
      // Gambar latar ada di `public/`; biarkan URL absolutnya apa adanya.
      cssLoader: { url: false },
      rspack: {
         plugins: [
            tanstackRouter({
               target: "react",
               autoCodeSplitting: true,
               routesDirectory: "./src/pages",
               generatedRouteTree: "./src/routeTree.gen.ts",
            }),
         ],
      },
   },
})
