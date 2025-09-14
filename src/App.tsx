import { useEffect } from "react";
import { useFontRenderer } from "./hooks/useFontRenderer";
import { useDebounce } from "./hooks/useDebounce";
import { useFontStore } from "./stores/fontStore";
import TextInput from "./components/TextInput";
import FontSelector from "./components/FontSelector";
import FontUploader from "./components/FontUploader";
import SVGPreview from "./components/SVGPreview";
import StyleControls from "./components/StyleControls";
import ExportPanel from "./components/ExportPanel";

function App() {
  const { text, size, selectedFont, customFont } = useFontStore();
  const { loadAndRender } = useFontRenderer();

  // Debounce the rendering to avoid excessive re-renders
  const { debouncedFunction: debouncedRender } = useDebounce(
    loadAndRender,
    300
  );

  // Re-render when important properties change
  useEffect(() => {
    if ((selectedFont || customFont) && text.trim()) {
      debouncedRender();
    }
  }, [text, size, selectedFont, customFont, debouncedRender]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-900">
            Google Font to SVG Path Converter
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Convert text to SVG paths using Google Fonts or custom font files
          </p>
        </div>
      </header>

      <div className="flex h-[calc(100vh-80px)] min-w-0">
        {/* Main Content Area - Left Side */}
        <div className="flex-1 flex min-w-0">
          {/* Preview Box */}
          <div className="flex-1 p-6 min-w-0">
            <div className="bg-white rounded-lg shadow-sm border h-full">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Preview</h2>
              </div>
              <div className="p-6 h-[calc(100%-80px)] overflow-auto">
                <SVGPreview />
              </div>
            </div>
          </div>

          {/* SVG Code Box */}
          <div className="flex-1 p-6 pl-3 min-w-0">
            <div className="bg-white rounded-lg shadow-sm border h-full flex flex-col">
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">
                  SVG Code
                </h2>
                <div className="flex space-x-2">
                  <ExportPanel variant="buttons" />
                </div>
              </div>
              <div className="flex-1 p-6 overflow-auto">
                <SVGCodeDisplay />
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Controls */}
        <div className="w-96 flex-shrink-0 bg-white border-l border-gray-200 overflow-y-auto">
          <div className="p-6 space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Settings
              </h2>
            </div>

            {/* Text Input */}
            <div>
              <TextInput />
            </div>

            {/* Font Selection */}
            <div>
              <FontSelector />
            </div>

            {/* Font Upload */}
            <div>
              <FontUploader />
            </div>

            {/* Style Controls */}
            <div>
              <StyleControls />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// SVG Code Display Component
const SVGCodeDisplay = () => {
  const { svgContent } = useFontStore();

  return (
    <div className="h-full">
      {svgContent ? (
        <pre className="bg-gray-50 p-4 rounded-lg text-sm font-mono overflow-auto h-full border">
          <code>{svgContent}</code>
        </pre>
      ) : (
        <div className="flex items-center justify-center h-full text-gray-500">
          <div className="text-center">
            <svg
              className="mx-auto h-12 w-12 text-gray-400 mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
              />
            </svg>
            <p>Enter text and select a font to generate SVG code</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
