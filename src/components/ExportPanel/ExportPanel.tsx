import React, { useState } from "react";
import { useFontStore } from "../../stores/fontStore";

interface ExportPanelProps {
  variant?: "full" | "buttons";
}

const ExportPanel: React.FC<ExportPanelProps> = ({ variant = "full" }) => {
  const { svgContent, text } = useFontStore();
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = async (content: string, type: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  const handleDownload = (
    content: string,
    filename: string,
    mimeType: string
  ) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const generateFilename = (extension: string) => {
    const sanitizedText = text.replace(/[^a-zA-Z0-9]/g, "-").toLowerCase();
    const timestamp = new Date()
      .toISOString()
      .slice(0, 19)
      .replace(/[:-]/g, "");
    return `${sanitizedText || "font-svg"}-${timestamp}.${extension}`;
  };

  const copyButton = (
    <button
      onClick={() => handleCopy(svgContent, "svg")}
      disabled={!svgContent}
      className={`inline-flex items-center px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 shadow-sm ${
        !svgContent
          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
          : copied === "svg"
          ? "bg-green-100 text-green-700 shadow-md"
          : "bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 hover:shadow-md"
      }`}
      title="Copy SVG to clipboard"
    >
      {copied === "svg" ? (
        <>
          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
          Copied!
        </>
      ) : (
        <>
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </svg>
          Copy SVG
        </>
      )}
    </button>
  );

  const downloadButton = (
    <button
      onClick={() =>
        handleDownload(svgContent, generateFilename("svg"), "image/svg+xml")
      }
      disabled={!svgContent}
      className={`inline-flex items-center px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 shadow-sm ${
        !svgContent
          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
          : "bg-gradient-to-r from-amber-400 to-orange-500 text-white hover:from-amber-500 hover:to-orange-600 hover:shadow-md"
      }`}
      title="Download SVG file"
    >
      <svg
        className="w-4 h-4 mr-2"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
      Download
    </button>
  );

  if (variant === "buttons") {
    return (
      <>
        {copyButton}
        {downloadButton}
      </>
    );
  }

  // Full panel version for sidebar
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-medium text-gray-900 mb-4">Export</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            SVG Output
          </label>
          <div className="flex space-x-2">
            {copyButton}
            {downloadButton}
          </div>
        </div>

        {svgContent && (
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preview
            </label>
            <div className="p-3 bg-gray-50 rounded-md border text-xs">
              <code className="text-gray-600">
                {svgContent.length > 200
                  ? svgContent.substring(0, 200) + "..."
                  : svgContent}
              </code>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExportPanel;
