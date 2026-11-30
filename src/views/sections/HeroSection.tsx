import { CustomButton } from "@views/components/CustomButton"

/** Props untuk {@link HeroSection}. */
export interface HeroSectionProps {
   readonly onExplore: () => void
}

/** Hero halaman utama dengan judul dan mobil pajangan. */
export function HeroSection({ onExplore }: HeroSectionProps) {
   return (
      <div className="relative z-0 mx-auto flex max-w-[1440px] flex-col gap-5 xl:flex-row">
         <div className="padding-x flex-1 pt-36">
            <h1 className="text-[50px] leading-[1.15] font-extrabold sm:text-[64px] 2xl:text-[72px]">
               Find, book, or rent a car -- quickly and easily!
            </h1>
            <p className="mt-5 text-[27px] font-light text-black-100">
               Streamline your car rental experience with our effortless booking process.
            </p>
            <CustomButton
               title="Explore Cars"
               className="mt-10 rounded-full bg-primary-blue text-white"
               onClick={onExplore}
            />
         </div>

         <div className="flex w-full items-end justify-end xl:h-screen xl:flex-[1.5]">
            <div className="relative z-0 h-[590px] w-[90%] xl:h-full xl:w-full">
               <img
                  src="/images/hero.png"
                  alt="Hero"
                  className="absolute inset-0 size-full object-contain"
               />
            </div>
            <div className="absolute -right-1/4 -z-10 h-[590px] w-full overflow-hidden bg-hero-bg bg-repeat-round xl:-top-24 xl:-right-1/2 xl:h-screen" />
         </div>
      </div>
   )
}
