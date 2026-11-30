import { Link } from "@tanstack/react-router"

import { CustomButton } from "@views/components/CustomButton"

/** Navigasi atas transparan yang menimpa hero. */
export function Navbar() {
   return (
      <header className="absolute z-10 w-full">
         <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 sm:px-16">
            <Link to="/" className="flex-center">
               <img
                  src="/brand/logo.svg"
                  alt="Drivora logo"
                  width={118}
                  height={18}
                  className="object-contain"
               />
            </Link>

            <CustomButton
               title="Sign In"
               className="min-w-[130px] rounded-full bg-white text-primary-blue"
            />
         </nav>
      </header>
   )
}
