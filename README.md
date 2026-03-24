# GeoTaskCheck (Expo + React Native)

Mobile app for agricultural field geofencing and weekly visit tracking.

## Proposed file structure

```text
.
├── App.tsx
├── src
│   ├── components
│   │   └── LargeButton.tsx
│   ├── lib
│   │   └── supabase.ts
│   ├── screens
│   │   ├── BoundaryDetailScreen.tsx
│   │   ├── FieldListScreen.tsx
│   │   ├── GrowerListScreen.tsx
│   │   ├── MapBoundaryEditorScreen.tsx
│   │   └── navigationTypes.ts
│   ├── store
│   │   └── useAppStore.ts
│   ├── types.ts
│   └── utils
│       └── geo.ts
├── app.json
├── package.json
└── tsconfig.json
```

## Required packages

- `expo`
- `react-native`
- `typescript`
- `expo-location`
- `react-native-maps`
- `@supabase/supabase-js`
- `@react-navigation/native`
- `@react-navigation/native-stack`
- `zustand`
- `@react-native-async-storage/async-storage`
- `@react-native-picker/picker`
- `uuid`

## Assumptions

1. **Offline-first field workflow:** Phase 1 data is stored locally with AsyncStorage and can later sync to Supabase.
2. **Map-first UX:** Satellite map and large buttons are prioritized for in-field speed.
3. **Minimum viable data entry:** Grower and Field creation are inline on list screens.
4. **Boundary per field in MVP:** Multiple boundaries can technically exist, but UI expects one active boundary per field.
5. **Phase 2 readiness:** Data models include placeholders for weekly assignments and visit events.

## Phase 1 implemented (Boundary Mapping MVP)

- Create/select Growers.
- Create/select Fields.
- Map centered on current location.
- Draw polygon by tapping map.
- Optional GPS point drop using current location.
- Save boundary with Grower + Field association.
- Re-open/edit/delete saved boundaries.
- Boundary detail screen with metadata and map preview.
- Point-in-polygon utility included and wired for Phase 2 integration.

## Phase 2 next

- Weekly checklist screen (Monday–Sunday window).
- Auto-check visit events when current location enters a field polygon.
- De-duplicate visits within the same week.
- Show visit timestamps + unchecked required fields.

## Supabase notes

Set environment variables for later sync work:

- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`

