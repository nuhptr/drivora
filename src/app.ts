import {
   catalogDefaults,
   featuredMakes,
   fuelOptions,
   manufacturers,
   yearOptions,
} from "@models/car/data"
import { ImaginCarImageService } from "@models/car/image-service"
import { FuelEconomyCarRepository } from "@models/car/repository"
import { brand, footerLinks } from "@models/footer/data"
import { createCarCatalogViewModel } from "@viewmodels/car-catalog.viewmodel"
import { createSearchViewModel } from "@viewmodels/search.viewmodel"

/** Kunci demo publik; timpa dengan PUBLIC_IMAGIN_CUSTOMER di `.env`. */
const DEMO_IMAGE_CUSTOMER = "hrjavascript-mastery"

/**
 * Composition root: satu-satunya tempat infrastruktur konkret diikat ke
 * view model. Semua lapisan di bawahnya bergantung pada interface.
 */
export function createApp() {
   const images = new ImaginCarImageService(
      import.meta.env.PUBLIC_IMAGIN_CUSTOMER || DEMO_IMAGE_CUSTOMER,
   )
   const repository = new FuelEconomyCarRepository(featuredMakes)

   const catalog = createCarCatalogViewModel({
      repository,
      defaults: catalogDefaults,
      fuelOptions,
      yearOptions,
   })
   const search = createSearchViewModel({ manufacturers, onSearch: catalog.search })

   return { brand, footerLinks, images, catalog, search } as const
}

/** Bentuk aplikasi yang disuntikkan ke context router. */
export type App = ReturnType<typeof createApp>
