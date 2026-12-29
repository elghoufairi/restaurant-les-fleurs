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

## Dish 3D Models and AR

The menu's 3D viewer is lazy-loaded and uses Google's `model-viewer` component.
No dish models are currently supplied, so every dish remains disabled and shows
its existing photograph until real assets are added.

To publish a dish model:

1. Add its optimized `.glb` file under `public/models/menu/`. For iOS Quick Look,
   add the matching `.usdz` file there as well.
2. In `src/data/menuItems.ts`, add an entry to `MENU_3D_MODELS` keyed by the
   existing menu item ID, for example:

   ```ts
   'existing-menu-item-id': {
     glb: '/models/menu/dish-name.glb',
     usdz: '/models/menu/dish-name.usdz',
     enabled: true,
   },
   ```

3. Keep `enabled: false` and either model path `null` until that asset exists.
   The viewer requires a GLB for interactive 3D; USDZ enables iOS Quick Look.

There is no administration or authenticated upload system in this project, so
model publishing is a source-controlled configuration change. Do not expose
public uploads without adding an authenticated, permission-checked backend.
Test AR on an HTTPS origin on a compatible Android device (Scene Viewer/WebXR)
or iPhone/iPad (Quick Look); unsupported devices retain the interactive 3D
viewer, and dishes without a GLB retain their photo fallback.
