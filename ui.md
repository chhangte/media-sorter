# MediaSorter - UI/UX Design Specification

## Design Language
- **Aesthetic**: Minimal, Modern, Professional
- **Theme**: Dark theme exclusively
- **Visuals**: Flat design with no gradients
- **Workflow**: Optimized for speed and minimal distraction
- **Animations**: Subtle, purposeful, and strictly under 200ms
- **Typography**: Clean, sans-serif (e.g., Segoe UI or Inter). No emojis.
- **Conventions**: Follow standard Windows desktop application conventions.

## Layout Structure
The application window is divided into four main sections, prioritizing the media viewer. The application must fully support fullscreen mode for maximum visibility.

### 1. Top Toolbar
Located at the top edge of the window.
- **Source Selection**: Button to "Open Source Folder".
- **Destination Selectors**: 
  - Button/Picker for "Folder A"
  - Button/Picker for "Folder B"
- **Progress**: Minimal indicator of overall sorting progress.

### 2. Center: Media Viewer
The core focus area, occupying approximately 80% of the application window.
- **Images**: Rendered to fit entirely inside the viewport while strictly preserving the original aspect ratio. No cropping.
- **Videos**: Autoplay immediately upon loading.
- **Background**: Solid dark color to ensure contrast and focus on the media.

### 3. Bottom Toolbar
Located directly below the media viewer. Contains large, prominent buttons to facilitate fast workflow.
- **Move to Folder A**
- **Move to Folder B**
- **Skip**
- **Undo**

### 4. Status Bar
Located at the very bottom edge of the window.
- **Current File**: Displays the exact filename currently being viewed.
- **Queue Stats**: 
  - Current file number
  - Total files
  - Files remaining
