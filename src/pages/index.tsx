import { createFileRoute } from "@tanstack/react-router"

import { CatalogSection } from "@views/sections/CatalogSection"
import { HeroSection } from "@views/sections/HeroSection"

export const Route = createFileRoute("/")({
   component: HomePage,
})

function HomePage() {
   const { catalog, search, images } = Route.useRouteContext().app

   return (
      <main className="overflow-hidden">
         <HeroSection onExplore={scrollToCatalog} />
         <CatalogSection id="discover" catalog={catalog} search={search} images={images} />
      </main>
   )
}

/** Mempertahankan perilaku halaman tunggal: tombol hero melompat ke katalog. */
function scrollToCatalog(): void {
   document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" })
}
