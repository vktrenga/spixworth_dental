
# Spixworth Dental Clinic Website

This is a full-featured dental clinic website built with Next.js, React, and TypeScript. It provides information about the clinic, services, team, and contact details, with a modern UI powered by Tailwind CSS.

## Features
- Home, About, Contact, and Team pages
- NHS and Private services with dynamic routing
- Modern, responsive design
- Custom components for clinic info, services, team, and contact form
- Appointment dialog (modal) available on home and contact pages
- Video background on homepage
- SEO meta tags and robots.txt for search engine optimization
- Asset management for images and icons

## Project Structure
```
public/assets/         # Images and static assets
public/robots.txt      # SEO robots.txt
src/app/              # Main app pages and routing
  globals.css         # Global styles
  layout.tsx          # Main layout (with SEO meta tags)
  page.tsx            # Home page (with video background)
  about/              # About page
  contact/            # Contact page (with appointment dialog)
  services/           # Services (NHS & Private)
    nhs/[slug]/       # Dynamic NHS service pages (rich rendering)
    private/[...slug]/# Dynamic Private service pages (rich rendering)
  team/               # Team page
src/components/       # Reusable React components (including AppointmentDialog, FullBackground)
```

## Build & Run Scripts
- **Development:**
  ```powershell
  npm run dev
  ```
- **Production Build:**
  ```powershell
  npm run build
  npm start
  ```
- **Lint:**
  ```powershell
  npm run lint
  ```

## Sitemap
- `/` — Home (video background, appointment dialog)
- `/about` — About the clinic
- `/contact` — Contact form and appointment dialog
- `/services/nhs/[slug]` — NHS services (dynamic, rich rendering)
- `/services/private/[...slug]` — Private services (dynamic, rich rendering)
- `/team` — Meet the team

## Tech Stack
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- ESLint

## SEO & Accessibility
- SEO meta tags in layout
- `robots.txt` in public folder
- Appointment dialog uses React portal for accessibility and visibility

---
For more details, see the source code in the `src/` and `components/` folders.

Loom Video Link 
[text](https://www.loom.com/share/04116be211c44741a8eedf86b677ae66)