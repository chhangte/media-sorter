# MediaSorter - Engineering Specification

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS
- **Desktop Framework**: Electron
- **Video Player**: Native HTML5 `<video>` element
- **Image Viewer**: Native HTML `<img>` element with lazy loading
- **Filesystem**: Electron IPC bridging to Node.js `fs` module

## Architecture
The application follows a standard Electron architecture, ensuring a clean separation of concerns between the UI and system-level operations.

### Processes
- **Renderer Process**: Runs the React frontend, handling UI rendering, state management, and user interactions.
- **Main Process**: Runs Node.js, responsible for window management, file system access, and native OS integrations.
- **IPC Communication**: Secure, asynchronous message passing between the Renderer and Main processes.

### Core Services (Main Process)
- **Media Scanner**: Recursively scans the selected source folder, filtering for supported formats and sorting the results using natural filename sorting.
- **Move Service**: Executes atomic file moves. Validates paths and ensures no data is overwritten or duplicated.
- **Undo Service**: Tracks the history of file operations. Implements undo by moving the file from its new destination back to its original location.
- **Settings Manager**: Persists user preferences (e.g., last used Folder A and Folder B).
- **Session Manager**: Saves the session state after every single action, ensuring progress is never lost if the app closes unexpectedly.

### Frontend Architecture
- **Clean Component Architecture**: Modular React components separating presentation from business logic.

## Supported Formats
### Images
- `.jpg`, `.jpeg`, `.png`, `.gif`, `.bmp`, `.webp`

### Videos
- `.mp4`, `.mov`, `.avi`, `.mkv`, `.webm`

## Performance & Optimization
- **Preloading**: The application must preload the *next* media item in the background while the *current* one is being displayed to ensure zero-latency transitions.
- **Memory Management**: Only one media file should be kept active in memory at any given time to prevent memory leaks and keep resource usage low.
- **Scalability**: The application must maintain smooth navigation and instant responsiveness with queues exceeding 1000 files.
- **Atomic Operations**: Every move operation must be atomic to prevent corrupted files in case of interruption.
