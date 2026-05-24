# Green Scoop

Premium mobile app for a healthy ice cream shop. Built with **Expo**, **React Native**, **SQLite**, **React Navigation**, and **Zustand**.

## Features

- Authentication (login / register) with AsyncStorage session
- Home with hero, search, categories, featured & popular carousels
- Product detail & cart with Zustand
- Checkout with SQLite order persistence
- Order history & order detail
- Profile & logout
- Floating bottom tab bar

## Tech stack

| Layer | Technology |
|-------|------------|
| UI | React Native, Expo Image, Reanimated |
| Navigation | React Navigation (native stack + bottom tabs) |
| Database | expo-sqlite (5 tables, seed data, CRUD repos) |
| State | Zustand (cart), Context (auth) |
| Session | AsyncStorage |

## Project structure

```
src/
├── App.tsx                 # Root + fonts + DB init
├── assets/
├── components/             # Reusable UI
├── constants/              # Image URLs
├── database/               # SQLite schema, seed, repositories
├── hooks/                  # useAuth, useRootNavigation
├── navigation/             # Navigators + floating tab bar
├── screens/                # All app screens
├── services/               # Auth & session
├── store/                  # cartStore (Zustand)
├── styles/                 # theme.ts design system
└── utils/                  # format helpers
```

## Getting started

```bash
npm install
npx expo start --clear
```

> **SDK 56:** This app uses **React Navigation** only (not `expo-router`). Do not install `expo-router` alongside `@react-navigation/*` — Metro will fail with error 500.

### If Metro fails or port is busy

```bash
# Stop any running Expo/Metro process, then:
npx expo start --clear
```

Press `a` for Android or `i` for iOS simulator.

### Demo account

- **Email:** `demo@greenscoop.com`
- **Password:** `demo1234`

## Database tables

1. `usuarios` — users
2. `categorias` — Vegano, Keto, Sin azúcar, Proteico
3. `productos` — 12 sample healthy ice creams
4. `pedidos` — orders
5. `detalle_pedido` — order line items

## Design

- White background, soft green palette (`#2D6A4F`, `#52B788`, `#D8F3DC`)
- Plus Jakarta Sans typography
- Rounded cards, soft shadows, floating tab bar
- Skeleton loaders on home grid

## Imágenes de productos

Las fotos originales en `src/assets/images/*.jpg` pueden pesar varios MB y provocar cierres en el dispositivo. Usa versiones optimizadas:

```bash
npm run optimize-images
```

Esto genera `thumbs/` (~320px, para listas) y `detail/` (~720px, para detalle de producto). Tras agregar fotos nuevas, vuelve a ejecutar el script.

## Notes for production

- Hash passwords (e.g. bcrypt) before shipping
- Add secure token-based auth if syncing with a backend
- Run `npm run optimize-images` before release builds

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server |
| `npm run android` | Run on Android |
| `npm run ios` | Run on iOS |
| `npm run lint` | ESLint |
