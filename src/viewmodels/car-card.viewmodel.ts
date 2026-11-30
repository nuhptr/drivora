import type { Car, ICarImageService } from "@models/car/model"

/** Pasangan label/nilai yang ditampilkan di daftar spesifikasi. */
export interface CarSpec {
   readonly label: string
   readonly value: string | number
}

/** Proyeksi `Car` yang siap ditampilkan. */
export interface CarCardViewModel {
   readonly title: string
   readonly rentPerDay: string
   readonly transmission: string
   readonly drive: string
   readonly mileage: string
   readonly imageUrl: string
   readonly galleryUrls: readonly string[]
   readonly specs: readonly CarSpec[]
}

const BASE_PRICE_PER_DAY = 50
const MILEAGE_FACTOR = 0.1
const AGE_FACTOR = 0.05
const GALLERY_ANGLES = ["29", "33", "13"] as const

/** Harga sewa harian dalam dolar dari efisiensi bahan bakar dan usia kendaraan. */
const calculateRentPerDay = ({ city_mpg, year }: Car): string => {
   const age = new Date().getFullYear() - year
   return (BASE_PRICE_PER_DAY + city_mpg * MILEAGE_FACTOR + age * AGE_FACTOR).toFixed(0)
}

/** Membuat view model siap tampil untuk kartu mobil dan dialog detail. */
export function createCarCardViewModel(car: Car, images: ICarImageService): CarCardViewModel {
   return {
      title: `${car.make} ${car.model}`,
      rentPerDay: calculateRentPerDay(car),
      transmission: car.transmission === "a" ? "Automatic" : "Manual",
      drive: car.drive.toUpperCase(),
      mileage: `${car.city_mpg} MPG`,
      imageUrl: images.getImageUrl(car),
      galleryUrls: GALLERY_ANGLES.map((angle) => images.getImageUrl(car, angle)),
      specs: Object.entries(car).map(([key, value]) => ({
         label: key.split("_").join(" "),
         value,
      })),
   }
}
