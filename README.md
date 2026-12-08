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

All menu items, prices, location details, Google Maps embed URL, and contact/WhatsApp numbers live in:

- [`src/data/restaurantData.ts`](src/data/restaurantData.ts)

### Placeholders Included (Not Invented)
- **Menu dishes & prices (`MENU_ITEMS`)**: Structured across `ENTRÉES`, `POISSONS & FRUITS DE MER`, `GRILLADES`, `DESSERTS`, and `BOISSONS` with `— MAD` placeholders ready for your official card.
- **Address & Google Maps Embed (`RESTAURANT_CONFIG.addressFr`, `googleMapsEmbedUrl`)**: Preserved as clean placeholders until verified Casablanca coordinates/embed URL are added.
- **Phone & WhatsApp (`RESTAURANT_CONFIG.phoneDisplay`, `whatsappNumber`)**: Setting `whatsappNumber` automatically activates the WhatsApp CTA button in the Contact section.
