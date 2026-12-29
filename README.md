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
The supplied `public/models/crevettes_pil_pil.glb` is enabled for Crevettes pil
pil. The supplied `public/images/Salade_3D.usdz` is assigned to Salade avocat au
thon. That USDZ opens through Quick Look on compatible iPhones and iPads; an
interactive browser preview for that salad requires its matching GLB. Other
dishes remain disabled and show their existing photographs until matching
models are added. AR uses horizontal surface placement for tables and a fixed
model scale to prevent pinch-to-resize; native AR apps can still let customers
reposition the dish after placement.

To publish a dish model:

1. Add its optimized `.glb` file under `public/models/menu/`. For iOS Quick Look,
   add the matching `.usdz` file there as well. The existing shrimp GLB is
   currently under `public/models/` and can be moved into this folder if desired.
2. In `src/data/menuItems.ts`, add an entry to `MENU_3D_MODELS` keyed by the
   existing menu item ID, for example:

   ```ts
   'existing-menu-item-id': {
     glb: '/models/menu/dish-name.glb',
     usdz: '/models/menu/dish-name.usdz',
     enabled: true,
   },
   ```

3. Keep `enabled: false` and either model path `null` until that asset exists and
   is confirmed to match the dish. The viewer requires a GLB for interactive
   3D; a matching USDZ can be supplied for iOS Quick Look.

There is no administration or authenticated upload system in this project, so
model publishing is a source-controlled configuration change. Do not expose
public uploads without adding an authenticated, permission-checked backend.
Test AR on an HTTPS origin on a compatible Android device (Scene Viewer/WebXR)
or iPhone/iPad (Quick Look); unsupported devices retain the interactive 3D
viewer, and dishes without a GLB retain their photo fallback.

### Optional image-to-3D pilot

The local generation script uses the [Meshy Image-to-3D API](https://docs.meshy.ai/en/api/image-to-3d).
Their published pricing requires a Pro plan or higher; a textured 2K model costs
30 credits per request. A single image can only produce an approximation, so
review the result before presenting it as an accurate dish.

1. Create a Meshy API key and save it locally as `MESHY_API_KEY=...` in the
   ignored `.env.local` file. Never commit or share this key.
2. Explicitly confirm the 30-credit request when running the pilot:

   ```bash
   node scripts/generate-dish-3d.mjs --dish tagine-poulet --image public/images/tagine-poulet.png --confirm-cost 30
   ```

3. Review the GLB, USDZ, and preview under `.model-drafts/`. Drafts are ignored
   by Git and are not published or enabled automatically. After approving the
   model, move it into `public/models/menu/` and add its paths to
   `MENU_3D_MODELS`.
