import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useFontStore } from "../../stores/fontStore";
import type { Font } from "../../types/font.types";

const FontUploader: React.FC = () => {
  const { customFont, setCustomFont, setSelectedFont } = useFontStore();
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      setIsLoading(true);
      setUploadError(null);

      try {
        const arrayBuffer = await file.arrayBuffer();

        // Dynamically import opentype to avoid SSR issues
        const opentype = await import("opentype.js");
        const font = opentype.parse(arrayBuffer);

        if (!font.supported) {
          throw new Error("Unsupported font format");
        }

        // Clear Google Font selection when custom font is loaded
        setSelectedFont(null);
        setCustomFont(font as unknown as Font);
      } catch (error) {
        console.error("Font loading error:", error);
        setUploadError(
          error instanceof Error ? error.message : "Failed to load font"
        );
      } finally {
        setIsLoading(false);
      }
    },
    [setCustomFont, setSelectedFont]
  );

  const {
    getRootProps,
    getInputProps,
    isDragActive,
    isDragAccept,
    isDragReject,
  } = useDropzone({
    onDrop,
    accept: {
      "font/ttf": [".ttf"],
      "font/otf": [".otf"],
      "font/woff": [".woff"],
      "font/woff2": [".woff2"],
      "application/font-ttf": [".ttf"],
      "application/font-otf": [".otf"],
      "application/font-woff": [".woff"],
      "application/font-woff2": [".woff2"],
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
  });

  const clearCustomFont = () => {
    setCustomFont(null);
    setUploadError(null);
  };

  const getDropzoneClassName = () => {
    let className =
      "border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer ";

    if (isDragAccept) {
      className += "border-green-400 bg-green-50";
    } else if (isDragReject) {
      className += "border-red-400 bg-red-50";
    } else if (isDragActive) {
      className += "border-blue-400 bg-blue-50";
    } else {
      className += "border-gray-300 hover:border-gray-400 hover:bg-gray-50";
    }

    return className;
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">
          Custom Font Upload
        </h3>
      </div>

      {!customFont ? (
        <div {...getRootProps()} className={getDropzoneClassName()}>
          <input {...getInputProps()} />

          {isLoading ? (
            <div className="flex flex-col items-center space-y-2">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="text-gray-600">Loading font...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-2">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>

              {isDragActive ? (
                <p className="text-blue-600 font-medium">
                  Drop the font file here...
                </p>
              ) : (
                <div className="space-y-1">
                  <p className="text-gray-600 font-medium">
                    Drag & drop a font file here, or click to select
                  </p>
                  <p className="text-sm text-gray-500">
                    Supports .ttf, .otf, .woff, .woff2 files (max 10MB)
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="p-4 bg-green-50 border border-green-200 rounded-md">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-green-800">
                  {customFont?.names?.fontFamily?.en || "Custom Font"}
                </h3>
                <p className="text-sm text-green-600">
                  Font loaded successfully
                </p>
              </div>
              <button
                onClick={clearCustomFont}
                className="text-green-600 hover:text-green-800 font-medium text-sm"
              >
                Remove
              </button>
            </div>
          </div>

          {/* Font Preview */}
          <div className="p-3 bg-gray-50 rounded-md">
            <div className="text-sm text-gray-600 mb-2">Preview:</div>
            <div
              className="text-2xl"
              style={{
                fontFamily: customFont?.names?.fontFamily?.en || "serif",
              }}
            >
              The quick brown fox
            </div>
          </div>
        </div>
      )}

      {uploadError && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-600 text-sm">{uploadError}</p>
        </div>
      )}
    </div>
  );
};

export default FontUploader;
