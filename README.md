# Shikha Singh — 3D Portfolio Website

A modern, single-page 3D portfolio website for **Shikha Singh**, an Admission Counselor and Online Degree Enrollment Specialist with 3+ years of experience helping students enroll in online degree programs across India.

## Tech Stack

- **React 18 + Vite** — Fast single-page bundle with code-splitting for 3D dependencies
- **Three.js (`@react-three/fiber` & `@react-three/drei`)** — Lazy-loaded interactive 3D Hero glass orb and orbital rings, automatically scaled down on mobile viewports and paused when scrolled offscreen
- **Framer Motion** — Scroll-triggered section entrances, subtle 3D perspective tilt, parallax section headers, and animated achievement counters
- **Lucide React** — Accessible vector icons

## Setup & Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Start the development server**
   ```bash
   npm run dev
   ```
   > **Windows PowerShell note:** If PowerShell blocks `npm.ps1` due to execution policy, either run `npm.cmd run dev` or enable local scripts for your user once with:
   > `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`
3. **Create a production build**
   ```bash
   npm run build
   ```
4. **Preview the production build locally**
   ```bash
   npm run preview
   ```

## Updating Content & Assets

All portfolio copy, contact details, university entries, and loan partners are managed in [`src/data/portfolioData.js`](src/data/portfolioData.js).

### 1. How to Update the Email Address

1. Open `src/data/portfolioData.js`.
2. Locate `profile.email`:
   ```js
   email: '[ADD EMAIL HERE]',
   ```
3. Replace `'[ADD EMAIL HERE]'` with Shikha Singh's real email address (for example, `'shikha.singh@example.com'`).
4. Once replaced, the Contact section automatically converts the email badge into a clickable `mailto:` link and **Send Email** button.

### 2. How to Update the Resume File

1. Replace `public/Shikha_Singh_Resume.pdf` with Shikha Singh's latest resume PDF.
2. Keep the exact filename `Shikha_Singh_Resume.pdf` inside the `public/` folder (or update `profile.resumePath` in `src/data/portfolioData.js` if you rename it).
3. The **Download Resume** button in the Contact section links directly to `/Shikha_Singh_Resume.pdf`.

### 3. How to Replace or Add University Logos & Campus Photos

Official university logos are stored in `public/logos/` (WebP or SVG recommended; PNG supported).

1. Place the official logo file inside `public/logos/` (e.g., `public/logos/lpu.svg`, `public/logos/amity.png`).
2. Update the matching entry in the `universities` array inside `src/data/portfolioData.js`:
   ```js
   {
     id: 'lpu',
     name: 'Lovely Professional University (LPU)',
     logoPath: '/logos/lpu.svg',
     campusImagePath: null, // Optional: '/campuses/lpu-campus.webp' if licensed/official press kit
     credit: 'Lovely Professional University (lpu.in)',
     campusCredit: null,
   }
   ```
3. **Campus photos:** Only set `campusImagePath` if the photo is licensed for use or from an official university press kit, and add the attribution string to `campusCredit` so it automatically renders in the footer credit line.
4. **Fallback behavior:** If `logoPath` is `null` or fails to load, the UI automatically displays a clean styled card with the university name instead of a broken image.

### 4. How to Replace or Add EMI & Loan Partner Logos

1. Place official partner logos (SVG or WebP preferred) in `public/logos/` (for example: `public/logos/propelled.svg`, `public/logos/fibe.svg`, `public/logos/avanse.svg`, `public/logos/tcpa.svg`).
2. Update `logoPath` and `credit` in the `loanPartners` array in `src/data/portfolioData.js`.
3. To add more EMI or education loan partners Shikha works with, append a new object to the `loanPartners` array in `src/data/portfolioData.js`.

## Performance & Accessibility Notes

- **Mobile 3D Optimization:** `src/hooks/useDevicePerformance.js` reduces Three.js sphere geometry detail, pixel ratio (`dpr`), and particle counts on mobile viewports (`< 768px`) and disables motion when `prefers-reduced-motion` is enabled.
- **Lazy Loading:** The Three.js WebGL scene (`HeroScene.jsx`) is lazy-loaded via `React.lazy` and pauses its render loop via `IntersectionObserver` when scrolled out of view. All logo and campus `<img>` elements use `loading="lazy"` and `decoding="async"`.
- **Accessibility:** Semantic landmarks, skip-to-content link, keyboard-accessible 3D carousel controls, descriptive `alt` text, and `aria-label` attributes are included across all interactive controls.
