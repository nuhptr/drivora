import type { Car, FuelType } from "@models/car/model"

/** Bagian payload kendaraan fueleconomy.gov yang dipakai aplikasi. */
export interface VehicleResponse {
   readonly city08: string
   readonly VClass: string
   readonly comb08: string
   readonly cylinders: string
   readonly displ: string
   readonly drive: string
   readonly fuelType: string
   readonly highway08: string
   readonly make: string
   readonly model: string
   readonly trany: string
   readonly year: string
}

/** Pasangan merek/model untuk mencari kendaraan. */
export interface CarReference {
   readonly make: string
   readonly model: string
}

const DRIVE_CODES: Readonly<Record<string, string>> = {
   "Front-Wheel Drive": "fwd",
   "Rear-Wheel Drive": "rwd",
   "All-Wheel Drive": "awd",
   "4-Wheel Drive": "4wd",
   "4-Wheel or All-Wheel Drive": "4wd",
   "Part-time 4-Wheel Drive": "4wd",
}

/** Mengubah ke huruf kecil dan membuang spasi agar pencocokan lebih longgar. */
export const normalize = (value: string): string => value.toLowerCase().replace(/\s+/g, "")

/** Memetakan label bahan bakar fueleconomy.gov ke kategori katalog. */
export const toFuelType = (fuelType: string): FuelType => {
   if (fuelType === "Electricity") return "electricity"
   if (fuelType.startsWith("Diesel")) return "diesel"
   return "gas"
}

/** Memetakan kendaraan fueleconomy.gov ke `Car` di domain. */
export const toCar = (vehicle: VehicleResponse): Car => ({
   city_mpg: Number(vehicle.city08),
   class: vehicle.VClass,
   combination_mpg: Number(vehicle.comb08),
   cylinders: Number(vehicle.cylinders) || 0,
   displacement: Number(vehicle.displ) || 0,
   drive: DRIVE_CODES[vehicle.drive] ?? vehicle.drive.toLowerCase(),
   fuel_type: toFuelType(vehicle.fuelType),
   highway_mpg: Number(vehicle.highway08),
   make: vehicle.make,
   model: vehicle.model,
   transmission: vehicle.trany.startsWith("Auto") ? "a" : "m",
   year: Number(vehicle.year),
})

/** Menggabungkan daftar bergiliran agar hasil berselang-seling antar merek. */
export const interleave = <T>(lists: readonly (readonly T[])[]): T[] => {
   const longest = Math.max(0, ...lists.map((list) => list.length))
   return Array.from({ length: longest }, (_, index) =>
      lists.filter((list) => index < list.length).map((list) => list[index] as T),
   ).flat()
}
