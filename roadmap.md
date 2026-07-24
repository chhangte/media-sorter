# MediaSorter - Product Roadmap

## Phase 1: The MVP (Minimum Viable Product)
**Goal:** Deliver a stable, fast, basic sorting experience.
- Implement Tauri + React boilerplate.
- Basic drag-and-drop UI.
- EXIF date extraction for standard image formats (JPEG, PNG).
- Basic folder template (`YYYY/MM`).
- "Copy" and "Move" functionality.
- Real-time progress bar.

## Phase 2: Advanced Formats & Safety
**Goal:** Support more formats and ensure data safety.
- Video file metadata support (MP4, MOV).
- HEIC/HEIF image support.
- File hashing (MD5/SHA256) for exact duplicate detection.
- Dry-run preview tree UI.
- Custom template builder (e.g., letting users type `[Year]/[Camera]/[Month]`).

## Phase 3: AI & Content Awareness
**Goal:** Smart sorting beyond basic metadata.
- Local AI model for image classification (e.g., sorting into `Screenshots`, `Memes`, `Pets`, `Receipts`).
- Visual similarity detection for near-duplicates (burst photos).
- Location-based sorting (Reverse Geocoding coordinates to City/Country names).

## Phase 4: Cloud & Ecosystem
**Goal:** Tie into existing workflows.
- Direct upload to Google Photos, Amazon Photos, or local NAS setups.
- Background folder watching (automatically sort files added to a "Watch Folder").
- Export sorting logs to CSV.
