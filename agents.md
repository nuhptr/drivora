# Kebiasaan project

## Package manager

- Pakai **Bun** untuk semua perintah: `bun install`, `bun add`, `bun remove`, `bun update`, `bun run <script>`, `bunx`.
- Jangan pakai `npm`, `npx`, `yarn`, atau `pnpm`.
- Lockfile yang dipakai `bun.lock`; jangan buat `package-lock.json`.

## Artefak

- Jangan membuat folder `.openchamber/` di project. Simpan screenshot/artefak di direktori temp sesi.

## Arsitektur & kode

- MVVM: `models/` (domain + kontrak), `viewmodels/` (state nanostores + command), `views/` (render saja), `styles/`, `pages/` (route TanStack Router).
- Dependency di-wire di `src/app.ts` (composition root); depend pada interface, bukan implementasi.
- Jangan buat folder yang tidak perlu.
- Jangan mengubah gaya UI tanpa alasan — pertahankan desain yang sudah ada.
- Jangan mengarang path, API, dependency, atau hasil build — verifikasi terhadap file dan output perintah nyata.
- API mobil: fueleconomy.gov (gratis, CORS-friendly); gambar dari imagin.studio via `PUBLIC_IMAGIN_CUSTOMER`.

## SOLID

- **SRP** — satu file satu tanggung jawab; pisahkan UI dari logika data.
- **OCP** — tambah perilaku lewat ekstensi/komposisi, bukan if/else pada kode stabil.
- **LSP** — implementasi harus bisa menggantikan abstraksinya tanpa merusak perilaku.
- **ISP** — interface/prop kecil dan spesifik sesuai kebutuhan konsumen.
- **DIP** — bergantung pada abstraksi; wiring ada di composition root.

## Web modern

- HTML semantik (`main`, `section`, `nav`, `button`) dan ARIA hanya bila elemen native tidak cukup.
- Mobile-first, responsif, fokus terlihat, kontras cukup, keyboard navigable.
- Jaga ukuran bundle, lazy-load yang berat, tangani error secara terlihat.

## Git

- **Conventional Commits v1.0.0**: `<type>[optional scope]: <description>` — tipe `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- Subject imperative, lowercase, tanpa titik di akhir; breaking change pakai `!` atau footer `BREAKING CHANGE:`.
- Commit bantuan AI wajib trailer: `Co-authored-by: Gemini <gemini@google.com>`.
- **Simplified Git Flow**: hanya `main` sebagai branch panjang; tidak ada `develop`.
- Branch pendek dari `main`: `feature/`, `fix/`, `hotfix/`, `docs/`, `chore/`, `release/<versi>`.
- Selesai lewat PR ke `main`; tunggu konfirmasi eksplisit sebelum merge; jangan hapus branch yang sudah di-merge.
- `git push` hanya jika diminta.

## Verifikasi

- Sebelum selesai: `bun run build` dan `bun run typecheck` harus lolos.
