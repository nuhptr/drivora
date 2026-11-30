import type { MouseEventHandler } from "react"

import { Button } from "@views/components/ui/button"
import { cn } from "@views/components/ui/utils"

/** Props untuk {@link CustomButton}. */
export interface CustomButtonProps {
   readonly title: string
   readonly type?: "button" | "submit"
   readonly className?: string
   readonly textClassName?: string
   readonly rightIcon?: string
   readonly disabled?: boolean
   readonly onClick?: MouseEventHandler<HTMLButtonElement>
}

/** Tombol brand berbasis primitive `Button` dari coss ui. */
export function CustomButton({
   title,
   type = "button",
   className,
   textClassName,
   rightIcon,
   disabled,
   onClick,
}: CustomButtonProps) {
   return (
      <Button
         variant="plain"
         type={type}
         disabled={disabled}
         onClick={onClick}
         className={cn(
            "flex h-auto gap-0 px-6 py-3 font-normal text-base sm:h-auto sm:text-base",
            className,
         )}
      >
         <span className={cn("flex-1", textClassName)}>{title}</span>
         {rightIcon && (
            <span className="relative size-6">
               <img src={rightIcon} alt="" className="absolute inset-0 size-full object-contain" />
            </span>
         )}
      </Button>
   )
}
