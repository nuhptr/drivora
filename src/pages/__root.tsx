import { createRootRouteWithContext, Outlet } from "@tanstack/react-router"

import type { App } from "../app"
import { Footer } from "@views/components/Footer"
import { Navbar } from "@views/components/Navbar"

/** Layanan aplikasi yang tersedia di setiap route. */
export interface RouterContext {
   readonly app: App
}

/** Shell bersama: navigasi, outlet route, dan footer. */
export const Route = createRootRouteWithContext<RouterContext>()({
   component: RootLayout,
})

function RootLayout() {
   const { brand, footerLinks } = Route.useRouteContext().app

   return (
      <div className="overflow-hidden">
         <Navbar />
         <Outlet />
         <Footer brand={brand} links={footerLinks} />
      </div>
   )
}
