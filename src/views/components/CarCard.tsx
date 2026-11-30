import type { CarCardViewModel } from "@viewmodels/car-card.viewmodel"
import { CustomButton } from "@views/components/CustomButton"

/** Props untuk {@link CarCard}. */
export interface CarCardProps {
   readonly car: CarCardViewModel
   readonly onViewMore: () => void
}

/** Satu kartu katalog; menampilkan aksi "View More" saat hover. */
export function CarCard({ car, onViewMore }: CarCardProps) {
   const features = [
      { icon: "/icons/steering-wheel.svg", label: car.transmission },
      { icon: "/icons/tire.svg", label: car.drive },
      { icon: "/icons/gas.svg", label: car.mileage },
   ]

   return (
      <div className="group flex flex-col items-start justify-center rounded-3xl bg-primary-blue-100 p-6 text-black-100 hover:bg-white hover:shadow-md">
         <div className="flex w-full items-start justify-between gap-2">
            <h2 className="text-[22px] leading-[26px] font-bold capitalize">{car.title}</h2>
         </div>

         <p className="mt-6 flex text-[32px] font-extrabold">
            <span className="self-start text-[14px] font-semibold">$</span> {car.rentPerDay}
            <span className="self-end text-[14px] font-semibold">/day</span>
         </p>

         <div className="relative my-3 h-40 w-full object-contain">
            <img
               src={car.imageUrl}
               alt="Car Model"
               className="absolute inset-0 size-full object-contain"
            />
         </div>

         <div className="relative mt-2 flex w-full">
            <div className="flex w-full justify-between group-hover:invisible">
               {features.map((feature) => (
                  <div key={feature.icon} className="flex-center flex-col gap-2">
                     <img src={feature.icon} width={20} height={20} alt="" />
                     <p className="text-[14px]">{feature.label}</p>
                  </div>
               ))}
            </div>

            <div className="absolute bottom-0 z-10 hidden w-full group-hover:flex">
               <CustomButton
                  title="View More"
                  rightIcon="/icons/right-arrow.svg"
                  className="w-full rounded-full bg-primary-blue py-[16px]"
                  textClassName="text-white text-[14px] leading-[17px] font-bold"
                  onClick={onViewMore}
               />
            </div>
         </div>
      </div>
   )
}
