import { Link } from "@tanstack/react-router"

import type { Brand, FooterLinkGroup } from "@models/footer/model"

/** Props untuk {@link Footer}. */
export interface FooterProps {
   readonly brand: Brand
   readonly links: readonly FooterLinkGroup[]
}

/** Footer situs dengan kolom tautan dan hak cipta. */
export function Footer({ brand, links }: FooterProps) {
   return (
      <footer className="mt-5 flex flex-col border-t border-gray-100 text-black-100">
         <div className="flex flex-wrap justify-between gap-5 px-6 py-10 max-md:flex-col sm:px-16">
            <div className="flex flex-col items-start justify-start gap-6">
               <img
                  src="/brand/logo.svg"
                  alt={`${brand.name} logo`}
                  width={118}
                  height={18}
                  className="object-contain"
               />
               <p className="text-base leading-relaxed text-gray-700">
                  {brand.name} {brand.year} <br />
                  All right reserved &copy;
               </p>
            </div>

            <div className="flex w-full flex-1 flex-wrap gap-20 max-md:mt-10 md:justify-end">
               {links.map((group) => (
                  <div key={group.title} className="flex min-w-[170px] flex-col gap-6 text-base">
                     <h3 className="font-bold">{group.title}</h3>
                     {group.links.map((link) => (
                        <Link key={link.title} to={link.url} className="text-gray-500">
                           {link.title}
                        </Link>
                     ))}
                  </div>
               ))}
            </div>
         </div>

         <div className="mt-10 flex flex-wrap items-center justify-between border-t border-gray-100 px-6 py-10 sm:px-16">
            <p>
               @{brand.year} {brand.name}. All Right Reserved
            </p>
            <div className="flex flex-1 justify-center gap-10 max-sm:mt-4 sm:justify-end">
               <Link to="/" className="text-gray-500">
                  Privacy Policy
               </Link>
               <Link to="/" className="text-gray-500">
                  Terms of use
               </Link>
            </div>
         </div>
      </footer>
   )
}
