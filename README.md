# Ashutosh Pandey — Developer Portfolio

Personal developer portfolio built with **React**, **TypeScript**, **Tailwind CSS**, and **Vite**, inspired by a high-contrast editorial & carousel UI layout with a dark theme and subtle purple accents.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Updating Screenshots, Certificates & Resume

1. **Project Screenshots**: Place your actual project screenshots inside `public/screenshots/<project-id>/` and add their paths to the `screenshots` array in `src/data/portfolioData.ts`. The first screenshot is used as the project cover, and all screenshots open in the interactive lightbox modal.
2. **Certification Images**: Place certificate images in `public/certificates/` and set `imageSrc` on the corresponding entry in `CERTIFICATIONS` inside `src/data/portfolioData.ts`.
3. **Resume PDF**: Place your resume PDF in `public/` (e.g. `public/Ashutosh_Pandey_Resume.pdf`) and set `PERSONAL_INFO.resumeUrl` in `src/data/portfolioData.ts` to enable the Resume download button in the navigation bar.
