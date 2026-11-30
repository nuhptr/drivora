import type { FilterOption } from "@models/car/model"

/** Nilai bawaan kueri katalog. */
export const catalogDefaults = {
   year: 2022,
   pageSize: 10,
} as const

/** Merek yang ditampilkan sebelum user mencari pabrikan. */
export const featuredMakes: readonly string[] = ["Toyota", "Honda", "BMW", "Tesla", "Ford", "Audi"]

/** Pabrikan yang disarankan oleh autocomplete pencarian. */
export const manufacturers: readonly string[] = [
   "Acura",
   "Alfa Romeo",
   "Aston Martin",
   "Audi",
   "Bentley",
   "BMW",
   "Buick",
   "Cadillac",
   "Chevrolet",
   "Chrysler",
   "Dodge",
   "Ferrari",
   "Fiat",
   "Ford",
   "GMC",
   "Honda",
   "Hyundai",
   "Infiniti",
   "Jaguar",
   "Jeep",
   "Kia",
   "Lamborghini",
   "Land Rover",
   "Lexus",
   "Lincoln",
   "Maserati",
   "Mazda",
   "McLaren",
   "Mercedes-Benz",
   "MINI",
   "Mitsubishi",
   "Nissan",
   "Porsche",
   "Ram",
   "Rolls-Royce",
   "Subaru",
   "Tesla",
   "Toyota",
   "Volkswagen",
   "Volvo",
]

/** Opsi filter tahun produksi. */
export const yearOptions: readonly FilterOption[] = [
   { title: "Year", value: "" },
   ...Array.from({ length: 21 }, (_, index) => {
      const year = String(2015 + index)

      return { title: year, value: year }
   }),
]

/** Opsi filter bahan bakar. */
export const fuelOptions: readonly FilterOption[] = [
   { title: "Fuel", value: "" },
   { title: "Gas", value: "gas" },
   { title: "Electricity", value: "electricity" },
]
