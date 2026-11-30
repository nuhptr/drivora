/** Kategori bahan bakar yang tersedia di katalog. */
export type FuelType = "gas" | "diesel" | "electricity"

/** Kode transmisi: `a` = otomatis, `m` = manual. */
export type Transmission = "a" | "m"

/**
 * Spesifikasi mobil yang immutable.
 * Kunci memakai snake_case agar tampil sebagai label di dialog detail.
 */
export interface Car {
   readonly city_mpg: number
   readonly class: string
   readonly combination_mpg: number
   readonly cylinders: number
   readonly displacement: number
   readonly drive: string
   readonly fuel_type: FuelType
   readonly highway_mpg: number
   readonly make: string
   readonly model: string
   readonly transmission: Transmission
   readonly year: number
}

/** Kriteria untuk mengambil data katalog mobil. */
export interface CarFilters {
   readonly manufacturer: string
   readonly model: string
   readonly fuel: FuelType | ""
   readonly year: number
   readonly limit: number
}

/** Opsi yang bisa dipilih pada dropdown filter. */
export interface FilterOption {
   readonly title: string
   readonly value: string
}

/** Abstraksi sumber data daftar mobil (DIP). */
export interface ICarRepository {
   getCars(filters: CarFilters): Promise<readonly Car[]>
}

/** Membuat URL gambar mobil (DIP). */
export interface ICarImageService {
   getImageUrl(car: Pick<Car, "make" | "model" | "year">, angle?: string): string
}
