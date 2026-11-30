import { atom, type ReadableAtom } from "nanostores"

/** Dependensi yang disuntikkan ke view model pencarian. */
export interface SearchDependencies {
   readonly manufacturers: readonly string[]
   readonly onSearch: (manufacturer: string, model: string) => void
}

/** State draf form pencarian dan command-nya. */
export interface SearchViewModel {
   readonly manufacturers: readonly string[]
   readonly $manufacturer: ReadableAtom<string>
   readonly $model: ReadableAtom<string>
   setManufacturer(value: string): void
   setModel(value: string): void
   /** Menjalankan pencarian; mengembalikan `false` bila kedua kolom kosong. */
   submit(): boolean
}

/** Membuat view model form pencarian. */
export function createSearchViewModel({
   manufacturers,
   onSearch,
}: SearchDependencies): SearchViewModel {
   const $manufacturer = atom("")
   const $model = atom("")

   return {
      manufacturers,
      $manufacturer,
      $model,
      setManufacturer: (value) => $manufacturer.set(value),
      setModel: (value) => $model.set(value),
      submit: () => {
         const manufacturer = $manufacturer.get().trim()
         const model = $model.get().trim()
         if (!manufacturer && !model) return false
         onSearch(manufacturer, model)
         return true
      },
   }
}
