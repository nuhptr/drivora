import { useStore } from "@nanostores/react"

import type { ICarImageService } from "@models/car/model"
import type { CarCatalogViewModel } from "@viewmodels/car-catalog.viewmodel"
import { createCarCardViewModel } from "@viewmodels/car-card.viewmodel"
import type { SearchViewModel } from "@viewmodels/search.viewmodel"
import { CarCard } from "@views/components/CarCard"
import { CarDetails } from "@views/components/CarDetails"
import { CustomFilter } from "@views/components/CustomFilter"
import { SearchBar } from "@views/components/SearchBar"
import { ShowMore } from "@views/components/ShowMore"

/** Props untuk {@link CatalogSection}. */
export interface CatalogSectionProps {
   readonly id: string
   readonly catalog: CarCatalogViewModel
   readonly search: SearchViewModel
   readonly images: ICarImageService
}

/** Katalog mobil yang bisa dicari, difilter, dan dibagi halaman. */
export function CatalogSection({ id, catalog, search, images }: CatalogSectionProps) {
   const cars = useStore(catalog.$cars)
   const isLoading = useStore(catalog.$isLoading)
   const error = useStore(catalog.$error)
   const hasMore = useStore(catalog.$hasMore)
   const selectedCar = useStore(catalog.$selectedCar)
   const isDetailsOpen = useStore(catalog.$isDetailsOpen)

   return (
      <div id={id} className="padding-x padding-y max-width mt-12">
         <div className="flex flex-col items-start justify-start gap-y-2.5 text-black-100">
            <h1 className="text-4xl font-extrabold">Car Catalogue</h1>
            <p>Explore the cars you might like</p>
         </div>

         <div className="mt-12 flex w-full flex-wrap items-center justify-between gap-5">
            <SearchBar search={search} />
            <div className="flex flex-wrap items-center justify-start gap-2">
               <CustomFilter
                  label="fuel"
                  options={catalog.fuelOptions}
                  onChange={catalog.setFuel}
               />
               <CustomFilter
                  label="year"
                  options={catalog.yearOptions}
                  onChange={catalog.setYear}
               />
            </div>
         </div>

         {error && (
            <div role="alert" className="mt-8 rounded-lg bg-red-50 p-4 text-red-600">
               {error}
            </div>
         )}

         {cars.length > 0 ? (
            <section>
               <div className="grid w-full grid-cols-1 gap-8 pt-14 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                  {cars.map((car) => (
                     <CarCard
                        key={`${car.make}-${car.model}-${car.year}`}
                        car={createCarCardViewModel(car, images)}
                        onViewMore={() => catalog.openDetails(car)}
                     />
                  ))}
               </div>

               {isLoading && (
                  <div className="flex-center mt-16 w-full">
                     <p className="text-2xl font-medium">Loading...</p>
                  </div>
               )}

               <ShowMore hasMore={hasMore} onShowMore={catalog.showMore} />
            </section>
         ) : (
            <div className="mt-16 flex flex-col items-center justify-center gap-2">
               <h2 className="text-xl font-bold text-black">
                  {isLoading ? "Looking for the cars..." : "Oops, no cars found"}
               </h2>
            </div>
         )}

         <CarDetails
            car={selectedCar && createCarCardViewModel(selectedCar, images)}
            isOpen={isDetailsOpen}
            onClose={catalog.closeDetails}
         />
      </div>
   )
}
