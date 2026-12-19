---
name: renovation-ux-prototype
description: Build and refine a React + Vite and Bootstrap 5 web prototype for a Swedish construction and renovation company with clear service hierarchy, corrected Swedish copy, and a frictionless quote flow.
---

# Renovation UX Prototype Skill (React + Vite + Bootstrap 5)

## When to Use
Use this skill when scaffolding, building, or refining components, data files, styles, or copy for the **GJ Renovering AB** redesign prototype in React + Vite.

## Workflow
1. **Scaffold & Configure Cleanly:**
   - Ensure `bootstrap/dist/css/bootstrap.min.css` (and `bootstrap/dist/js/bootstrap.bundle.min.js` for navbar collapse) are imported in the app entry file.
   - Store structured content (services, process steps, trust points, contact details) in `src/data/` so components stay clean and easy to update with owner feedback.
2. **Enforce Information Hierarchy & Component Flow:**
   - **`Navbar`:** Brand logo/name (*G&J Renovering*) + concise links (*Om oss*, *Tjänster*, *Så funkar det*, *Kontakt*) + primary CTA button (*Begär offert*).
   - **`Hero`:** Clear value proposition, geographic context (Huddinge / Storstockholm unless overridden by the owner), primary CTA (*Begär kostnadsfri offert*), and secondary CTA (*Se våra tjänster*).
   - **`TrustStrip`:** Scannable highlights (*Helhetslösning*, *Kostnadsfri offert*, *Tydlig dialog*, *ROT-avdrag* when applicable).
   - **`ServicesSection`:** Render the 6 core services in a responsive Bootstrap grid (`row-cols-1 row-cols-md-2 row-cols-lg-3`), each with concise scope details and a button (*Begär offert för tjänsten*) that pre-selects that service in `QuoteFormSection` and scrolls to the form.
   - **`ProcessSection` ("Så funkar det"):** 3 clear steps from inquiry/home visit to transparent quote and execution.
   - **`QuoteFormSection`:** Controlled React form with proper labels and Swedish validation (*Namn*, *Telefon*, *E-post*, *Tjänst*, *Meddelande*), alongside direct click-to-call (`tel:+46709595178`), email (`mailto:info@gj-renovering.se`), and address (`Frimansväg 15B, 141 60 Huddinge`).
   - **`Footer`:** Company summary, quick links, contact info, and clean attribution.
3. **Polish Swedish Copy:** Review all strings in `src/data/` and JSX to ensure natural, error-free Swedish tailored to Swedish homeowners and property clients.
4. **Verify Build, Responsiveness & Accessibility:** Run `npm run build` (or verify Vite dev output) to confirm zero errors, verify layout across mobile (`375px`) and desktop (`1440px`), and ensure semantic headings (`h1`–`h3`), accessible form labels, and clear focus states.
