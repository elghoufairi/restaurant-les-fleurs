# Restaurant Les Fleurs — Casablanca

Luxury 3D restaurant website built with React, Vite, Tailwind CSS, Three.js / React Three Fiber, Framer Motion, and Lucide Icons.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Official Restaurant Data

Menu items and prices are maintained in `src/data/menuItems.ts`. Location details, the Google Maps embed URL, and restaurant phone are maintained in:

- [`src/data/restaurantData.ts`](src/data/restaurantData.ts)

### Placeholders Included (Not Invented)
- **Menu dishes & prices (`MENU_ITEMS`)**: Bilingual French/English menu and prices are maintained in `src/data/menuItems.ts`; the price for “Autre poisson (S.A)” was not provided and is shown as unlisted.
- **Address & Google Maps Embed (`RESTAURANT_CONFIG.addressFr`, `googleMapsEmbedUrl`)**: Preserved as clean placeholders until verified Casablanca coordinates/embed URL are added.
- **Phone (`RESTAURANT_CONFIG.phoneDisplay`)**: Reservation calls use the restaurant phone number; no WhatsApp contact is configured.
