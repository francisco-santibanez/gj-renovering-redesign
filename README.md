# G&J Renovering

En responsiv redesignprototyp för G&J Renovering AB, byggd med React och Vite. Webbplatsen presenterar företagets renoveringstjänster och gör det enkelt att skicka en offertförfrågan. Allt gränssnittsinnehåll är på svenska.

> **Prototyp:** Offertformuläret valideras i webbläsaren och visar en simulerad bekräftelse. Det skickar inte uppgifter till företaget. Bilderna från Unsplash är inspirationsbilder, inte foton från G&J Renoverings egna projekt.

## Funktioner

- Responsiv layout med Bootstrap 5 och projektets egna stilar.
- Sex tjänsteområden: köksrenovering, badrumsrenovering, golv, målning och tapetsering, snickeri samt transport.
- Tjänstekort kan förvälja tjänst i offertformuläret och länkar vidare till formuläret.
- Klientbaserad validering med svenska felmeddelanden och en simulerad bekräftelse.
- Kontaktuppgifter och företagsinformation samlade i datafiler.
- Bildkrediter anges i gränssnittet där demobilderna visas.

## Kom igång

Installera [Node.js](https://nodejs.org/) och npm. Kör sedan från projektets rot:

```bash
npm install
npm run dev
```

Vite visar adressen till utvecklingsservern i terminalen.

## Kommandon

| Kommando | Beskrivning |
| --- | --- |
| `npm run dev` | Startar utvecklingsservern |
| `npm run build` | Bygger produktionsversionen till `dist/` |
| `npm run preview` | Förhandsvisar produktionsbygget lokalt |
| `npm run lint` | Kör Oxlint |

## Projektstruktur

```text
src/
  components/   Sidans återanvändbara React-komponenter
  data/         Företagsuppgifter, tjänster och innehåll
  assets/       Bilder och andra importerade resurser
  styles/       Anpassad CSS
  App.jsx       Sidans struktur och delat formulärtillstånd
  main.jsx      React-startpunkt och globala stilmallar
```

Tjänsternas innehåll finns i `src/data/services.js`. Företagsuppgifter redigeras i `src/data/company.js`. Bildkrediter och information om att bilderna är exempel finns intill respektive bild.

## Publicering

Webbplatsen publiceras automatiskt till GitHub Pages när ändringar pushas till `main`. Arbetsflödet finns i `.github/workflows/deploy.yml` och kan även startas manuellt från fliken **Actions**.

Den publicerade webbplatsen finns på <https://francisco-santibanez.github.io/gj-renovering-redesign/>.
