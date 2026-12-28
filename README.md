# WKF — World Kayak Fishing (`WKFTrabajo`)

Aplicación web (PWA) y móvil nativa (Android vía Capacitor) de pesca en kayak y desde costa. Bilingüe (español / inglés), sin backend obligatorio ni cuentas: los datos se almacenan localmente en el dispositivo (`IndexedDB` y `localStorage`).

## Stack

- React 18 + Vite 5 + TypeScript 5
- Capacitor 8 (Android APK) con plugin nativo `WkfPermissionsPlugin`
- Leaflet / `react-leaflet` + `leaflet-rotate` (mapas tácticos y navegación)
- `@capacitor-community/background-geolocation` + `@capawesome/capacitor-keep-awake` + `@capgo/capacitor-compass`
- IndexedDB (waypoints, rutas, tracks y capas offline) + Zustand (estado global)
- i18next + react-i18next (idiomas)

## Desarrollo

    npm install
    npm run dev

## Build web y APK Android

    npm run build
    npx cap sync android
    cd android
    .\gradlew.bat assembleRelease
    cd ..

> Tras un `npm install` limpio, reaplica el parche de captura GPS en lote con:
> `python .agent_workspace/scripts/patch_bg_geolocation.py`

## Deploy web

Vercel (automático en cada push a la rama principal).
