/** Satu tautan navigasi di footer. */
export interface FooterLink {
   readonly title: string
   readonly url: "/"
}

/** Kolom tautan footer yang punya judul. */
export interface FooterLinkGroup {
   readonly title: string
   readonly links: readonly FooterLink[]
}

/** Detail brand yang ditampilkan di footer. */
export interface Brand {
   readonly name: string
   readonly year: number
}
