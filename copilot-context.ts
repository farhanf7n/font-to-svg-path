/**
 * COPILOT CONTEXT FILE
 *
 * This file contains comprehensive context for migrating the Google Font to SVG Path tool
 * from vanilla TypeScript to React + Vite.
 */

// ================================
// ORIGINAL PROJECT OVERVIEW
// ================================

/*
CURRENT PROJECT: Google Font to SVG Path Converter
- Web-based tool that converts Google Fonts or uploaded font files into SVG paths
- Pure client-side application (HTML/CSS/TypeScript)
- Uses MakerJS for font-to-path conversion and OpenType.js for font parsing
- Exports as SVG and DXF formats
- Live demo: https://danmarshall.github.io/google-font-to-svg-path

CORE FUNCTIONALITY:
1. Font Management:
   - Loads Google Fonts catalog via API
   - Supports custom font file uploads
   - Font variant selection (regular, bold, italic, etc.)

2. Text-to-SVG Pipeline:
   - Uses MakerJS Text model to convert text to geometric paths
   - Real-time preview with customizable styling
   - Precise vector outline generation

3. Export Features:
   - SVG export with styling options
   - DXF export for CAD/manufacturing
   - Copy to clipboard functionality
   - Shareable URLs with parameters

4. Styling Options:
   - Font size, kerning, union paths
   - Fill/stroke colors with color picker
   - Separate characters option
   - Bezier accuracy control
   - Fill rules (evenodd/nonzero)
*/

// ================================
// CURRENT TECH STACK
// ================================

/*
DEPENDENCIES (from package.json):
{
  "dependencies": {
    "@types/google.fonts": "^1.0.1",
    "makerjs": "^0.9.71",
    "opentype.js": "^0.7.3"
  },
  "devDependencies": {
    "http-server": "^14.1.1",
    "typescript": "^5.1.6"
  }
}

KEY LIBRARIES:
- MakerJS: Core library for converting fonts to geometric paths
- OpenType.js: Font parsing and loading
- Google Fonts API: Access to Google's font catalog
- Coloris: Color picker component

CURRENT ARCHITECTURE:
- Single App class managing all state and UI interactions
- Direct DOM manipulation for UI updates
- Event-driven rendering with debouncing
- URL parameter synchronization
*/

// ================================
// MIGRATION TARGET: REACT + VITE
// ================================

/*
RECOMMENDED STACK:
React 18 + TypeScript + Vite
├── UI Framework: Tailwind CSS
├── State Management: Zustand (lightweight)
├── Font Processing: OpenType.js + MakerJS (keep existing)
├── File Handling: react-dropzone
├── Color Picker: react-colorful
├── URL State: React Router + useSearchParams
└── Build Tool: Vite

WHY REACT + VITE (not Next.js):
✅ Client-side only - no SSR needed
✅ Fast development with Vite's HMR
✅ Smaller bundle size
✅ Better compatibility with browser-only libraries
✅ Simple static deployment
✅ Perfect for this use case

WHEN TO USE NEXT.JS INSTEAD:
- Server-side font processing needed
- User authentication required
- SEO-heavy marketing pages
- API endpoints for font conversion
*/

// ================================
// PROPOSED COMPONENT ARCHITECTURE
// ================================

/*
COMPONENT STRUCTURE:
src/
├── components/
│   ├── FontSelector/           # Google Fonts dropdown + variants
│   │   ├── FontSelector.tsx
│   │   ├── FontVariants.tsx
│   │   └── index.ts
│   ├── FontUploader/           # Custom font file upload
│   │   ├── FontUploader.tsx
│   │   ├── FileDropzone.tsx
│   │   └── index.ts
│   ├── TextInput/              # Text input with live preview
│   │   ├── TextInput.tsx
│   │   └── index.ts
│   ├── StyleControls/          # All styling options
│   │   ├── StyleControls.tsx
│   │   ├── SizeControl.tsx
│   │   ├── ColorControls.tsx
│   │   ├── AdvancedOptions.tsx
│   │   └── index.ts
│   ├── SVGPreview/             # Live SVG rendering
│   │   ├── SVGPreview.tsx
│   │   └── index.ts
│   ├── ExportPanel/            # Download, copy, share
│   │   ├── ExportPanel.tsx
│   │   ├── DownloadButtons.tsx
│   │   ├── ShareLink.tsx
│   │   └── index.ts
│   └── Layout/                 # App layout wrapper
│       ├── Header.tsx
│       ├── Sidebar.tsx
│       └── index.ts
├── hooks/
│   ├── useGoogleFonts.ts       # Google Fonts API integration
│   ├── useFontRenderer.ts      # MakerJS integration
│   ├── useURLSync.ts           # URL parameter sync
│   ├── useDebounce.ts          # Performance optimization
│   └── useFileUpload.ts        # File upload handling
├── stores/
│   └── fontStore.ts            # Zustand state management
├── types/
│   ├── font.types.ts           # Font-related types
│   ├── style.types.ts          # Style configuration types
│   └── export.types.ts         # Export-related types
├── utils/
│   ├── fontLoader.ts           # Font loading utilities
│   ├── svgExporter.ts          # SVG export utilities
│   ├── dxfExporter.ts          # DXF export utilities
│   └── urlHelpers.ts           # URL parameter helpers
└── constants/
    ├── fonts.ts                # Font-related constants
    └── styling.ts              # Default styling options
*/

// ================================
// STATE MANAGEMENT (ZUSTAND)
// ================================

/*
PROPOSED STORE STRUCTURE:

interface FontStore {
  // Font Selection
  googleFonts: GoogleFont[]
  selectedFont: GoogleFont | null
  selectedVariant: string
  customFont: Font | null

  // Text & Styling
  text: string
  size: number
  union: boolean
  filled: boolean
  kerning: boolean
  separate: boolean
  bezierAccuracy: number | undefined

  // Visual Styling
  fill: string
  stroke: string
  strokeWidth: string
  strokeNonScaling: boolean
  fillRule: 'evenodd' | 'nonzero'

  // Export Settings
  dxfUnits: string

  // Generated Content
  svgContent: string
  dxfContent: string

  // Actions
  setSelectedFont: (font: GoogleFont) => void
  setSelectedVariant: (variant: string) => void
  setCustomFont: (font: Font | null) => void
  setText: (text: string) => void
  setSize: (size: number) => void
  setStyleOption: (key: string, value: any) => void
  generateSVG: () => void
  exportSVG: () => void
  exportDXF: () => void
  copyToClipboard: () => void
  createShareLink: () => string
}
*/

// ================================
// KEY MIGRATION TASKS
// ================================

/*
PHASE 1: PROJECT SETUP
□ Create Vite + React + TypeScript project
□ Install dependencies (MakerJS, OpenType.js, Zustand, etc.)
□ Setup Tailwind CSS
□ Configure TypeScript paths and types

PHASE 2: CORE COMPONENTS
□ Create FontSelector component with Google Fonts API integration
□ Build FontUploader with drag-and-drop functionality
□ Implement TextInput with real-time updates
□ Create StyleControls for all options (size, colors, advanced settings)
□ Build SVGPreview with live rendering
□ Implement ExportPanel (download, copy, share)

PHASE 3: STATE & LOGIC
□ Setup Zustand store with all app state
□ Implement useGoogleFonts hook for API integration
□ Create useFontRenderer hook for MakerJS integration
□ Build useURLSync hook for parameter synchronization
□ Add useDebounce for performance optimization

PHASE 4: ADVANCED FEATURES
□ Implement file upload with validation
□ Add color picker integration
□ Create shareable URL functionality
□ Build export functionality (SVG, DXF)
□ Add error handling and loading states

PHASE 5: POLISH & OPTIMIZATION
□ Add responsive design
□ Implement loading indicators
□ Add tooltips and help text
□ Optimize bundle size
□ Add error boundaries
□ Performance testing and optimization
*/

// ================================
// CRITICAL IMPLEMENTATION DETAILS
// ================================

/*
MAKERJS INTEGRATION:
- Keep the core MakerJS logic from callMakerjs() method
- Wrap in custom hook for React integration
- Handle font loading asynchronously
- Maintain bezier accuracy and kerning options

GOOGLE FONTS API:
- API Key: 'AIzaSyAOES8EmKhuJEnsn9kS1XKBpxxp-TgN8Jc'
- Endpoint: https://www.googleapis.com/webfonts/v1/webfonts
- Load font variants dynamically
- Handle HTTPS URL conversion

FILE UPLOAD:
- Support .ttf, .otf, .woff files
- Use ArrayBuffer for OpenType.js parsing
- Validate file types and sizes
- Handle upload errors gracefully

URL SYNCHRONIZATION:
- Sync all form state to URL parameters
- Support deep linking to specific configurations
- Handle parameter parsing and validation
- Update URL without page refresh

EXPORT FUNCTIONALITY:
- SVG export with base64 encoding
- DXF export for CAD applications
- Copy to clipboard with fallback
- Generate downloadable files
*/

// ================================
// PERFORMANCE CONSIDERATIONS
// ================================

/*
OPTIMIZATION STRATEGIES:
- Debounce text input and style changes (200ms)
- Memoize expensive calculations (useMemo)
- Lazy load Google Fonts list
- Virtualize large font lists if needed
- Use React.memo for pure components
- Optimize re-renders with useCallback
- Consider web workers for heavy font processing

BUNDLE SIZE:
- Tree-shake MakerJS imports
- Use dynamic imports for heavy features
- Optimize font loading (preload popular fonts)
- Minimize external dependencies
*/

// ================================
// DEPLOYMENT & HOSTING
// ================================

/*
DEPLOYMENT OPTIONS:
1. GitHub Pages (current setup)
2. Netlify (recommended for React)
3. Vercel (great React support)
4. Cloudflare Pages

BUILD CONFIGURATION:
- Vite handles bundling and optimization
- Environment variables for API keys
- Static site generation
- Asset optimization
*/

export {};
