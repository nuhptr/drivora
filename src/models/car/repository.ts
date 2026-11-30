import type { Car, CarFilters, ICarRepository } from "@models/car/model"
import {
   interleave,
   normalize,
   toCar,
   type CarReference,
   type VehicleResponse,
} from "@models/car/mapper"

const API_URL = "https://www.fueleconomy.gov/ws/rest"

/** Entri menu yang dikembalikan endpoint menu fueleconomy.gov. */
interface MenuItem {
   readonly text: string
   readonly value: string
}

/** Payload menu; hasil tunggal dikembalikan sebagai objek, bukan array. */
interface MenuResponse {
   readonly menuItem?: MenuItem | readonly MenuItem[]
}

/**
 * Repository mobil berbasis API fueleconomy.gov (milik DOE AS) yang gratis dan tanpa kunci.
 * Menggantikan endpoint RapidAPI "cars-by-api-ninjas" yang sudah dihentikan.
 */
export class FuelEconomyCarRepository implements ICarRepository {
   readonly #featuredMakes: readonly string[]
   readonly #cache = new Map<string, Promise<unknown>>()

   /** @param featuredMakes Merek yang ditampilkan saat pabrikan tidak dicari. */
   constructor(featuredMakes: readonly string[]) {
      this.#featuredMakes = featuredMakes
   }

   async getCars(filters: CarFilters): Promise<readonly Car[]> {
      const makes = await this.#resolveMakes(filters)
      const models = await Promise.all(makes.map((make) => this.#listModels(filters.year, make)))
      const query = normalize(filters.model)
      const references = interleave(models).filter((ref) => normalize(ref.model).includes(query))

      const cars: Car[] = []
      for (
         let start = 0;
         start < references.length && cars.length < filters.limit;
         start += filters.limit
      ) {
         const batch = references.slice(start, start + filters.limit)
         const found = await Promise.all(batch.map((ref) => this.#findCar(filters.year, ref)))
         cars.push(
            ...found.filter(
               (car): car is Car =>
                  car !== null && (!filters.fuel || car.fuel_type === filters.fuel),
            ),
         )
      }

      return cars.slice(0, filters.limit)
   }

   /** Mencocokkan nama merek dari API (mis. "McLaren" → "McLaren Automotive"). */
   async #resolveMakes({ year, manufacturer }: CarFilters): Promise<string[]> {
      const available = await this.#menu("vehicle/menu/make", { year })
      const query = normalize(manufacturer)
      if (!query) return available.filter((make) => this.#featuredMakes.includes(make))

      return available.filter((make) => normalize(make).startsWith(query))
   }

   async #listModels(year: number, make: string): Promise<CarReference[]> {
      const models = await this.#menu("vehicle/menu/model", { year, make })

      return models.map((model) => ({ make, model }))
   }

   /** Mengembalikan konfigurasi pertama sebuah model untuk tahun tertentu. */
   async #findCar(year: number, { make, model }: CarReference): Promise<Car | null> {
      const [option] = await this.#menu("vehicle/menu/options", { year, make, model })
      if (!option) return null

      return toCar(await this.#request<VehicleResponse>(`vehicle/${option}`))
   }

   async #menu(path: string, params: Record<string, string | number>): Promise<string[]> {
      const search = new URLSearchParams(
         Object.entries(params).map(([key, value]) => [key, String(value)]),
      )
      const response = await this.#request<MenuResponse | null>(`${path}?${search}`)

      return [response?.menuItem ?? []].flat().map((item) => item.value)
   }

   /** Mengambil JSON dengan cache memori; permintaan gagal dibuang dari cache. */
   #request<T>(path: string): Promise<T> {
      const cached = this.#cache.get(path)
      if (cached) return cached as Promise<T>

      const request = fetch(`${API_URL}/${path}`, {
         headers: { Accept: "application/json" },
      }).then((response) => {
         if (!response.ok)
            throw new Error(`fueleconomy.gov request failed (${response.status}): ${path}`)
         return response.json() as Promise<T>
      })
      request.catch(() => this.#cache.delete(path))
      this.#cache.set(path, request)

      return request
   }
}
