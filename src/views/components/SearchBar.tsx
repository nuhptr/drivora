import { useState, type FormEvent } from "react"
import { useStore } from "@nanostores/react"

import type { SearchViewModel } from "@viewmodels/search.viewmodel"
import { SearchManufacturer } from "@views/components/SearchManufacturer"

/** Props untuk {@link SearchBar}. */
export interface SearchBarProps {
   readonly search: SearchViewModel
}

/** Tombol submit berlensa; diganda per breakpoint seperti layout asli. */
function SearchButton({ className }: { readonly className: string }) {
   return (
      <button type="submit" className={`z-10 -ml-4 ${className}`}>
         <img
            src="/icons/magnifying-glass.svg"
            alt="Search"
            width={40}
            height={40}
            className="object-contain"
         />
      </button>
   )
}

/** Form pencarian pabrikan + model. */
export function SearchBar({ search }: SearchBarProps) {
   const manufacturer = useStore(search.$manufacturer)
   const model = useStore(search.$model)
   const [isEmpty, setIsEmpty] = useState(false)

   const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      setIsEmpty(!search.submit())
   }

   return (
      <form
         onSubmit={handleSubmit}
         className="relative flex w-full max-w-3xl items-center justify-start max-sm:flex-col max-sm:gap-4"
      >
         <div className="relative flex flex-1 items-center justify-start max-sm:w-full">
            <SearchManufacturer
               manufacturers={search.manufacturers}
               value={manufacturer}
               onValueChange={search.setManufacturer}
            />
            <SearchButton className="sm:hidden" />
         </div>
         <div className="relative flex flex-1 items-center justify-start max-sm:w-full">
            <img src="/icons/model-icon.png" alt="Model" className="absolute ml-4 size-5" />
            <input
               type="text"
               name="model"
               value={model}
               onChange={(event) => search.setModel(event.target.value)}
               placeholder="Tiguan"
               className="h-[48px] w-full cursor-pointer rounded-r-full bg-light-white p-4 pl-12 text-sm outline-none max-sm:rounded-full"
            />
            <SearchButton className="sm:hidden" />
         </div>
         <SearchButton className="max-sm:hidden" />
         {isEmpty && (
            <p role="alert" className="absolute top-full mt-2 text-sm text-red-500">
               Please fill in the search bar
            </p>
         )}
      </form>
   )
}
