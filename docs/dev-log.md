## 2026-07-12

### Summary

Moved the App Router into `src` and created the initial cinematic media-platform home page with mock content.

### Changed

- Moved root App Router files to `src/app`
- Added shared navigation and reusable content cards
- Added home hero, content rails, types, and mock data
- Added responsive dark streaming theme tokens and styles

### Verification

- `npm run lint`: passed
- `npm run build`: passed

### Next

- Review responsive home layout with real media assets
- Design upload and content-detail flows

## 2026-07-13

### Summary

Added a static Longform detail flow for the cinematic media prototype.

### Changed

- Added dynamic Longform detail routes with mock series and episode data
- Added a cinematic series hero, episode list, and related-content rail
- Linked Longform cards and the Longform navigation item to the detail flow

### Verification

- `npm.cmd run lint`: passed
- `npm.cmd run build`: passed

### Next

- Build the Shorts feed layout
