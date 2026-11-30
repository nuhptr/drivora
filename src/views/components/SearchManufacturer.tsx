import {
   Autocomplete,
   AutocompleteEmpty,
   AutocompleteItem,
   AutocompleteList,
   AutocompletePopup,
   AutocompletePrimitive,
   AutocompleteTrigger,
} from "@views/components/ui/autocomplete"

/** Props untuk {@link SearchManufacturer}. */
export interface SearchManufacturerProps {
   readonly manufacturers: readonly string[]
   readonly value: string
   readonly onValueChange: (value: string) => void
}

/** Autocomplete pabrikan berbasis `Autocomplete` dari coss ui. */
export function SearchManufacturer({
   manufacturers,
   value,
   onValueChange,
}: SearchManufacturerProps) {
   return (
      <div className="flex flex-1 items-center justify-start max-sm:w-full">
         <Autocomplete items={manufacturers} value={value} onValueChange={onValueChange}>
            <div className="relative w-full">
               <AutocompleteTrigger className="absolute top-[14px] z-10">
                  <img
                     src="/icons/car-logo.svg"
                     alt="Car Logo"
                     width={20}
                     height={20}
                     className="ml-4"
                  />
               </AutocompleteTrigger>
               <AutocompletePrimitive.Input
                  placeholder="Volkswagen"
                  className="h-[48px] w-full cursor-pointer rounded-l-full bg-light-white p-4 pl-12 text-sm outline-none max-sm:rounded-full"
               />
               <AutocompletePopup className="rounded-md border-0 bg-white shadow-lg ring-1 ring-black/5 before:hidden">
                  <AutocompleteEmpty className="py-2 pr-4 pl-10 text-left text-gray-900">
                     Try to search for another...
                  </AutocompleteEmpty>
                  <AutocompleteList className="not-empty:px-0 not-empty:py-1">
                     {(manufacturer: string) => (
                        <AutocompleteItem
                           key={manufacturer}
                           value={manufacturer}
                           className="rounded-none py-2 pr-4 pl-10 text-base text-gray-900 sm:text-sm"
                        >
                           <span className="block truncate">{manufacturer}</span>
                        </AutocompleteItem>
                     )}
                  </AutocompleteList>
               </AutocompletePopup>
            </div>
         </Autocomplete>
      </div>
   )
}
