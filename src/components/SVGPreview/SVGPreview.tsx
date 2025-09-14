import React, { useState } from "react";
import { useFontStore } from "../../stores/fontStore";

const SVGPreview: React.FC = () => {
  const { svgContent, isGenerating, text } = useFontStore();
  const [showCode, setShowCode] = useState(false);

  if (!text.trim()) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">SVG Preview</h2>
        <div className="flex items-center justify-center h-64 text-gray-500 border-2 border-dashed border-gray-300 rounded-lg">
          <div className="text-center">
            <svg
              className="w-16 h-16 text-gray-400 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <p className="text-lg font-medium text-gray-900">
              No Preview Available
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Enter text to generate SVG preview
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isGenerating) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">SVG Preview</h2>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Generating SVG...</p>
            <p className="text-sm text-gray-500 mt-1">This may take a moment</p>
          </div>
        </div>
      </div>
    );
  }

  if (!svgContent) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">SVG Preview</h2>
        <div className="flex items-center justify-center h-64 text-gray-500 border border-gray-200 rounded-lg">
          <div className="text-center">
            <svg
              className="w-16 h-16 text-gray-400 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-lg font-medium text-gray-900">Select a Font</p>
            <p className="text-sm text-gray-500 mt-1">
              Choose a Google Font or upload a custom font to begin
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium text-gray-900">SVG Preview</h2>
        <div className="flex space-x-2">
          <button
            onClick={() => setShowCode(!showCode)}
            className={`px-3 py-1 text-sm rounded-md transition-colors ${
              showCode
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {showCode ? "Show Preview" : "Show Code"}
          </button>
        </div>
      </div>

      {showCode ? (
        /* Code View */
        <div className="space-y-4">
          <div className="bg-gray-50 rounded-lg p-4 border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                SVG Code
              </span>
              <span className="text-xs text-gray-500">
                {svgContent.length} characters
              </span>
            </div>
            <textarea
              value={svgContent}
              readOnly
              className="w-full h-64 px-3 py-2 border border-gray-300 rounded-md text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      ) : (
        /* Visual Preview */
        <div className="space-y-4">
          {/* SVG Display */}
          <div className="border border-gray-200 rounded-lg p-6 bg-white min-h-64 flex items-center justify-center overflow-auto">
            <div
              className="max-w-full max-h-96 flex items-center justify-center"
              dangerouslySetInnerHTML={{ __html: svgContent }}
            />
          </div>

          {/* SVG Info */}
          <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div>
                <span className="font-medium">Text:</span> "{text}"
              </div>
              <div>
                <span className="font-medium">Length:</span> {svgContent.length}{" "}
                chars
              </div>
              <div>
                <span className="font-medium">Size:</span>{" "}
                {Math.round((svgContent.length / 1024) * 100) / 100} KB
              </div>
              <div>
                <span className="font-medium">Format:</span> SVG
              </div>
            </div>
          </div>

          {/* Grid/Ruler Toggle */}
          <div className="flex items-center space-x-4 text-sm">
            <button className="text-blue-600 hover:text-blue-800">
              Toggle Grid
            </button>
            <button className="text-blue-600 hover:text-blue-800">
              Fit to View
            </button>
            <button className="text-blue-600 hover:text-blue-800">
              Actual Size
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SVGPreview;
