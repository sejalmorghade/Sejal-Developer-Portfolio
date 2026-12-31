# Sejal — Personal Developer Portfolio (Sejal Morghade)

A minimal, editorial personal portfolio built with **React.js**, **JavaScript (ES6+)**, **HTML5**, **CSS3**, **Lucide React**, and **Google Fonts** (`Playfair Display`, `Lato`, and `Cormorant Garamond` as the visual fallback for `Agilera`).

## Quick Start

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Replacing Placeholders

All personal details and editable placeholders are centralized in **`src/data/portfolioData.js`**:

1. **Email & LinkedIn**: Fill in `profile.email` and `profile.linkedin`.
2. **Resume PDF**: Save your resume at `public/resume.pdf` and set `profile.resumeUrl: '/resume.pdf'`.
3. **Portrait & About Photos**: Place images in `src/assets/`, import them in `src/data/portfolioData.js`, and assign them to `profile.portraitImage` / `profile.aboutImage`.
4. **Project Screenshots**: Replace `image: null` on Daan Manch and WallPalette with imported real screenshots.
5. **Experience & Education**: Update internship dates, project details, college/university name, and graduation year.
6. **Contact Form Backend**: Add your endpoint (e.g. Formspree URL) to `profile.contactFormEndpoint` to enable live submissions. Until configured, the form validates input and transparently displays that backend integration is pending.
7. **Agilera Font (Optional)**: If you have a licensed `Agilera` webfont file, add an `@font-face` rule in `src/styles/global.css`; `--font-brand` already prioritizes `'Agilera'` before falling back to `'Cormorant Garamond'`.
