# Dokumentasi PTNMu

Situs dokumentasi untuk REST API PTNMu, dibangun dengan [Astro Starlight](https://starlight.astro.build). Isinya melengkapi Swagger: daftar endpoint, parameter, contoh response nyata, skema data, dan panduan integrasi dalam Bahasa Indonesia.

> Data PTNMu belum 100% resmi dari kampus dan masih dalam tahap pengembangan. Sebagian berasal dari sumber resmi kampus, sebagian estimasi pihak ketiga. Hasil perbandingan bukan passing grade resmi dan bukan jaminan kelulusan.

## Menjalankan

```bash
npm install
npm run dev
```

Build dan pratinjau:

```bash
npm run build
npm run preview
```

## Struktur konten

- `src/content/docs/index.mdx`: landing, daftar endpoint, status data.
- `src/content/docs/panduan/`: memulai, prinsip data, alur integrasi.
- `src/content/docs/referensi/`: satu halaman per endpoint, ringkasan endpoint, dan objek data.
- `src/styles/custom.css`: token warna, label metode, tabel responsif, fokus keyboard.
- `src/assets/`: logo resmi PTNMu dan mark header.
- `public/favicon.png`: favicon dari mark yang sama.
- `DESIGN.md`: arah visual, palet, tipografi, dan alasan keputusan desain.

## Sumber

- [Restful_PTN_API](https://github.com/PTNMu/Restful_PTN_API)
- [Swagger UI](https://restfulptnapi-production.up.railway.app/docs)
- [OpenAPI JSON](https://restfulptnapi-production.up.railway.app/api-docs/openapi.json)
