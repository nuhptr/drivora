import type { CarCardViewModel } from "@viewmodels/car-card.viewmodel"
import {
   Dialog,
   DialogBackdrop,
   DialogClose,
   DialogPortal,
   DialogPrimitive,
   DialogViewport,
} from "@views/components/ui/dialog"

/** Props untuk {@link CarDetails}. */
export interface CarDetailsProps {
   readonly car: CarCardViewModel | null
   readonly isOpen: boolean
   readonly onClose: () => void
}

/** Modal detail mobil berbasis `Dialog` dari coss ui. */
export function CarDetails({ car, isOpen, onClose }: CarDetailsProps) {
   return (
      <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
         <DialogPortal>
            <DialogBackdrop className="bg-black/25 backdrop-blur-none" />
            <DialogViewport className="grid-rows-1 items-center overflow-y-auto">
               <DialogPrimitive.Popup className="relative flex max-h-[90vh] w-full max-w-lg flex-col gap-5 overflow-y-auto rounded-2xl bg-white p-6 text-left shadow-xl transition-all duration-300 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
                  <DialogClose className="absolute top-2 right-2 z-10 w-fit rounded-full bg-primary-blue-100 p-2">
                     <img
                        src="/icons/close.svg"
                        alt="close"
                        width={20}
                        height={20}
                        className="object-contain"
                     />
                  </DialogClose>

                  {car && (
                     <>
                        <div className="flex flex-1 flex-col gap-3">
                           <div className="relative h-40 w-full rounded-lg bg-pattern bg-cover bg-center">
                              <img
                                 src={car.imageUrl}
                                 alt="car model"
                                 className="absolute inset-0 size-full object-contain"
                              />
                           </div>

                           <div className="flex gap-3">
                              {car.galleryUrls.map((url) => (
                                 <div
                                    key={url}
                                    className="relative h-24 w-full flex-1 rounded-lg bg-primary-blue-100"
                                 >
                                    <img
                                       src={url}
                                       alt="car model"
                                       className="absolute inset-0 size-full object-contain"
                                    />
                                 </div>
                              ))}
                           </div>
                        </div>

                        <div className="flex flex-1 flex-col gap-2">
                           <DialogPrimitive.Title className="text-xl font-semibold capitalize">
                              {car.title}
                           </DialogPrimitive.Title>

                           <div className="mt-3 flex flex-wrap gap-4">
                              {car.specs.map((spec) => (
                                 <div
                                    key={spec.label}
                                    className="flex w-full justify-between gap-5 text-right"
                                 >
                                    <h4 className="text-grey capitalize">{spec.label}</h4>
                                    <p className="font-semibold text-black-100">{spec.value}</p>
                                 </div>
                              ))}
                           </div>
                        </div>
                     </>
                  )}
               </DialogPrimitive.Popup>
            </DialogViewport>
         </DialogPortal>
      </Dialog>
   )
}
