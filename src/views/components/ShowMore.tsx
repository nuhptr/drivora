import { CustomButton } from "@views/components/CustomButton"

/** Props untuk {@link ShowMore}. */
export interface ShowMoreProps {
   readonly hasMore: boolean
   readonly onShowMore: () => void
}

/** Tombol pagination yang memuat halaman mobil berikutnya. */
export function ShowMore({ hasMore, onShowMore }: ShowMoreProps) {
   return (
      <div className="flex-center mt-10 w-full gap-5">
         {hasMore && (
            <CustomButton
               title="Show More"
               className="rounded-full bg-primary-blue text-white"
               onClick={onShowMore}
            />
         )}
      </div>
   )
}
