# MediaSorter - Product Requirements Document

## Application Name
MediaSorter

## Purpose
A desktop application that allows users to quickly organize hundreds or thousands of photos and videos by viewing one media item at a time and moving it into destination folders.

## Target Platform
Windows Desktop

## Target Users
Photographers, content creators, football photographers, event organizers, and anyone sorting large media collections.

## Workflow
1. User selects a source folder.
2. User selects Folder A.
3. User selects Folder B.
4. The application scans the source folder recursively.
5. Every image and video is added to a processing queue.
6. Images are displayed.
7. Videos autoplay automatically.
8. User presses:
   - **A** → Move file to Folder A
   - **B** → Move file to Folder B
   - **Skip** → Leave file in source folder
9. The next media loads automatically.

## Performance & Constraints
- **Performance**: The application must support at least 1000 files without performance issues.
- **No Duplication**: The application should never duplicate files. Files are moved, not copied.
- **State Persistence**: The application must remember progress if closed unexpectedly.
