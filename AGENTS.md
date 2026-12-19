# AGENTS.md — GJ Renovering AB Redesign Prototype (React + Vite)

## Project Context
This repository contains a **React + Vite** redesign prototype for **GJ Renovering AB**, a Swedish renovation and construction company with contact details currently listed in **Huddinge (`Frimansväg 15B, 141 60 Huddinge`)**, phone **`+46 70 95 95 178`**, and email **`info@gj-renovering.se`**.

The goal of this prototype is to present a clearer, higher-trust, mobile-friendly UX and information architecture to the business owner—improving service clarity, fixing Swedish copy and form validation issues from the existing site, and making quote requests (`Begär offert`) frictionless.

## Tech Stack & Architecture
- **Framework & Build Tool:** React (functional components + hooks) with **Vite** (JavaScript or TypeScript; keep setup lightweight).
- **Styling:** **Bootstrap 5** (`bootstrap` npm package imported in `main.jsx`/`main.tsx`) plus a single modular custom stylesheet (`src/styles/custom.css`) for brand colors, spacing, and subtle hover/focus refinements. Avoid Tailwind CSS.
- **Component Structure:** Organize UI into clean, reusable components under `src/components/`:
  - `Navbar.jsx`
  - `Hero.jsx`
  - `TrustStrip.jsx`
  - `ServicesSection.jsx` (driven by a structured data array in `src/data/services.js`)
  - `ProcessSection.jsx`
  - `QuoteFormSection.jsx`
  - `Footer.jsx`
- **State & Interactivity:** Use React state (`useState`) to pass a selected service from any service card directly into the quote form dropdown (`selectedService`) and smoothly scroll to `#offert`. Implement client-side form validation with clear Swedish feedback messages and a realistic simulated submission confirmation state.
- **Language:** All visible UI copy, labels, headings, and validation messages must be written in **natural, grammatically correct Swedish** (use *kvalitet*, *kvadratmeter*, *de inköpta möblerna*, and consistent form field prompts).

## Guardrails for Agents
1. **Never invent business facts:** Do not fabricate org numbers, certifications, customer reviews, or partner lists that were not confirmed in the source data or by the user. Use clean, clearly labeled placeholders where real project photos or partner logos are pending.
2. **Preserve core offerings:** Keep the six main service areas from the existing site in `src/data/services.js`:
   - *Köksrenovering* (helhetslösning: design, rivning, transport, montering och installation)
   - *Badrumsrenovering* (helhetslösning: rivning, transport, fuktbehandling, kakel/klinkers, el och vatten)
   - *Golvslipning & Golv* (slipning + lack/bets/lasyr/lut/vax, golvläggning, mattläggning)
   - *Målning & Tapetsering* (microlitduk, spackel, målning inne/ute/tak, tapetsering)
   - *Snickeri* (från montering till dörrar, fasader och större byggarbeten)
   - *Transport* (inköp/leverans av material samt bortforsling till tippen)
3. **Fix legacy UX bugs:** Ensure the email input validates strictly as an email address (never asking for a phone number), every form field has an explicit `<label>` and consistent Swedish validation message, and navigation avoids repetitive or ambiguous CTAs.
4. **Keep dependencies minimal:** Do not install unnecessary UI libraries, animation frameworks, or state managers when React hooks and Bootstrap 5 handle the requirement cleanly.
