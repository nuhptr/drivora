import { atom, computed, map, onMount, type ReadableAtom } from "nanostores"

import type { Car, CarFilters, FilterOption, FuelType, ICarRepository } from "@models/car/model"

/** Dependensi dan preset yang disuntikkan ke view model katalog. */
export interface CarCatalogDependencies {
   readonly repository: ICarRepository
   readonly defaults: { readonly year: number; readonly pageSize: number }
   readonly fuelOptions: readonly FilterOption[]
   readonly yearOptions: readonly FilterOption[]
}

/** State tampilan dan command untuk katalog mobil. */
export interface CarCatalogViewModel {
   readonly fuelOptions: readonly FilterOption[]
   readonly yearOptions: readonly FilterOption[]
   readonly $cars: ReadableAtom<readonly Car[]>
   readonly $isLoading: ReadableAtom<boolean>
   readonly $error: ReadableAtom<string | null>
   readonly $hasMore: ReadableAtom<boolean>
   readonly $selectedCar: ReadableAtom<Car | null>
   readonly $isDetailsOpen: ReadableAtom<boolean>
   search(manufacturer: string, model: string): void
   setFuel(fuel: string): void
   setYear(year: string): void
   showMore(): void
   openDetails(car: Car): void
   closeDetails(): void
}

const isFuelType = (value: string): value is FuelType =>
   ["gas", "diesel", "electricity"].includes(value)

/**
 * Membuat view model katalog.
 * Mobil diambil secara malas saat view pertama berlangganan, lalu diambil ulang saat filter berubah.
 */
export function createCarCatalogViewModel({
   repository,
   defaults,
   fuelOptions,
   yearOptions,
}: CarCatalogDependencies): CarCatalogViewModel {
   const $filters = map<CarFilters>({
      manufacturer: "",
      model: "",
      fuel: "",
      year: defaults.year,
      limit: defaults.pageSize,
   })
   const $cars = atom<readonly Car[]>([])
   const $isLoading = atom(false)
   const $error = atom<string | null>(null)
   const $hasMore = computed([$cars, $filters], (cars, { limit }) => cars.length >= limit)
   const $selectedCar = atom<Car | null>(null)
   const $isDetailsOpen = atom(false)

   let latestRequest = 0

   /** Mengambil mobil dan mengabaikan respons yang sudah digantikan permintaan lebih baru. */
   const load = async (filters: CarFilters): Promise<void> => {
      const request = ++latestRequest
      $isLoading.set(true)
      try {
         const cars = await repository.getCars(filters)
         if (request === latestRequest) {
            $cars.set(cars)
            $error.set(null)
         }
      } catch (error) {
         if (request === latestRequest) {
            console.error(error)
            $error.set("Gagal memuat data mobil. Silakan coba lagi.")
         }
      } finally {
         if (request === latestRequest) $isLoading.set(false)
      }
   }

   onMount($cars, () => {
      void load($filters.get())
      return $filters.listen((filters) => void load(filters))
   })

   return {
      fuelOptions,
      yearOptions,
      $cars,
      $isLoading,
      $error,
      $hasMore,
      $selectedCar,
      $isDetailsOpen,
      search: (manufacturer, model) => $filters.set({ ...$filters.get(), manufacturer, model }),
      setFuel: (fuel) => $filters.setKey("fuel", isFuelType(fuel) ? fuel : ""),
      setYear: (year) => $filters.setKey("year", Number(year) || defaults.year),
      showMore: () => $filters.setKey("limit", $filters.get().limit + defaults.pageSize),
      openDetails: (car) => {
         $selectedCar.set(car)
         $isDetailsOpen.set(true)
      },
      closeDetails: () => $isDetailsOpen.set(false),
   }
}
