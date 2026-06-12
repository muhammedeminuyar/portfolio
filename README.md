# Muhammed Emin Uyar — Kişisel Portfolio

Next.js, TypeScript ve Tailwind CSS ile geliştirilmiş kişisel akademik portföy sitesi.

## Özellikler

- **Ana Sayfa** — Hero bölümü, öne çıkan projeler, fizik simülasyonu önizlemesi
- **Projeler** — Kategoriye göre filtrelenebilir proje kartları
- **Blog** — MDX tabanlı teknik blog (okuma süresi, etiket filtresi, syntax highlighting)
- **Fizik Simülasyonları** — Canvas API ile çalışan üç interaktif simülasyon:
  - Çift sarkaç (Lagranjiyen mekanik + RK4)
  - N-cisim gravitasyonu (Newton + Euler)
  - Dalga girişimi (ImageData piksel render)
- **CV** — Eğitim, beceriler, projeler ve PDF indirme
- **İletişim** — Server Action tabanlı form (Resend entegrasyonu hazır)

## Teknoloji Yığını

| Alan | Teknoloji |
|------|-----------|
| Framework | Next.js 16 (App Router) |
| Dil | TypeScript |
| Stil | Tailwind CSS v4 |
| Animasyon | Framer Motion |
| İçerik | MDX + next-mdx-remote |
| Simülasyon | Canvas API (2D) |
| Font | Geist Sans + Geist Mono |

## Geliştirme Ortamı

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run start
```

## Deploy

Vercel'e deploy için:
1. `muhammeduyar.dev` domain'ini `app/layout.tsx`, `app/robots.ts` ve `app/sitemap.ts` içindeki `metadataBase` / `base` değişkenlerinde güncelle.
2. Gerçek proje GitHub repo URL'lerini `data/projects.ts` ve `content/projects/*.mdx` dosyalarında güncelle.
3. E-posta gönderimi için `app/actions/contact.ts` içindeki Resend bloğunu etkinleştir ve `.env.local`'e `RESEND_API_KEY` ekle.
4. `public/cv.pdf` dosyasını CV sayfasındaki indirme butonu için yerleştir.

## İletişim

- GitHub: [github.com/muhammedeminuyar](https://github.com/muhammedeminuyar)
- LinkedIn: [linkedin.com/in/muhammed-emin-uyar-257779380](https://www.linkedin.com/in/muhammed-emin-uyar-257779380/)
- E-posta: muhammedemin.uyar0@gmail.com
