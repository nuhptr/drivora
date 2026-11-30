import type { FilterOption } from "@models/car/model"
import {
   Select,
   SelectItem,
   SelectPopup,
   SelectPrimitive,
   SelectValue,
} from "@views/components/ui/select"

/** Props untuk {@link CustomFilter}. */
export interface CustomFilterProps {
   readonly label: string
   readonly options: readonly FilterOption[]
   readonly onChange: (value: string) => void
}

/** Dropdown filter berbasis `Select` dari coss ui. */
export function CustomFilter({ label, options, onChange }: CustomFilterProps) {
   const items = options.map(({ title, value }) => ({ label: title, value }))

   return (
      <div className="w-fit">
         <Select
            items={items}
            defaultValue={options[0]?.value}
            onValueChange={(value) => onChange(value ?? "")}
         >
            <div className="relative z-10 w-fit">
               <SelectPrimitive.Trigger
                  aria-label={label}
                  className="relative flex w-full min-w-[127px] cursor-default items-center justify-between rounded-lg border bg-white px-3 py-2 text-left shadow-md sm:text-sm"
               >
                  <SelectValue className="block truncate" />
                  <img
                     src="/icons/chevron-up-down.svg"
                     alt=""
                     className="ml-4 size-5 object-contain"
                  />
               </SelectPrimitive.Trigger>
               <SelectPopup alignItemWithTrigger={false} className="max-h-60 p-0 py-1">
                  {items.map((item) => (
                     <SelectItem
                        key={item.value}
                        value={item.value}
                        className="block rounded-none px-4 py-2 text-base text-gray-900 data-selected:font-medium sm:text-sm [&_svg]:hidden"
                     >
                        {item.label}
                     </SelectItem>
                  ))}
               </SelectPopup>
            </div>
         </Select>
      </div>
   )
}
