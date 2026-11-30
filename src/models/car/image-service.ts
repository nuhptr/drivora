import type { Car, ICarImageService } from "@models/car/model"

const IMAGIN_URL = "https://cdn.imagin.studio/getimage"

/** Membuat render mobil melalui CDN imagin.studio. */
export class ImaginCarImageService implements ICarImageService {
   readonly #customer: string

   /** @param customer kunci pelanggan imagin.studio. */
   constructor(customer: string) {
      this.#customer = customer
   }

   getImageUrl(
      { make, model, year }: Pick<Car, "make" | "model" | "year">,
      angle?: string,
   ): string {
      const url = new URL(IMAGIN_URL)
      url.searchParams.set("customer", this.#customer)
      url.searchParams.set("make", make)
      url.searchParams.set("modelFamily", model.split(" ")[0] ?? model)
      url.searchParams.set("zoomType", "fullscreen")
      url.searchParams.set("modelYear", String(year))
      if (angle) url.searchParams.set("angle", angle)
      return url.toString()
   }
}
