# Mellow

Mellow is a small, offline-first mood boost app built with Expo, React Native, and TypeScript. Choose how you feel to get a supportive thought, save messages you want to revisit, or ask for a surprise. Favorites stay on the device; no account or network connection is needed.

## Run locally

1. Install Node.js LTS.
2. From this directory, install dependencies with `npm install`.
3. Start Expo with `npm start` and open the project in Expo Go or a simulator.

Use `npm run android`, `npm run ios`, or `npm run web` to start for a specific platform. If Expo reports that a native package version is out of sync, run `npx expo install --fix` to align dependencies with the installed SDK.

## Project structure

- `app/` contains the home and saved thoughts screens, routed with Expo Router.
- `src/content/` contains original, bundled messages for offline use.
- `src/features/messages/` contains mood filtering and random selection.
- `src/storage/` persists favorite message IDs on the device.
- `src/types/` contains the shared message and mood types.

The app is a source of gentle encouragement, not professional mental-health care.
