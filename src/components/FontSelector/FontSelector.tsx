import React, { useEffect } from "react";
import { useFontStore } from "../../stores/fontStore";
import { useGoogleFonts } from "../../hooks/useGoogleFonts";

const FontSelector: React.FC = () => {
  const {
    selectedFont,
    selectedVariant,
    fontError,
    setSelectedFont,
    setSelectedVariant,
  } = useFontStore();

  const { googleFonts, isLoadingFonts } = useGoogleFonts();

  // Load all Google Fonts for dropdown preview
  useEffect(() => {
    if (googleFonts.length > 0) {
      // Create a comprehensive stylesheet for all fonts
      const fontFamilies = googleFonts
        .slice(0, 100) // Limit to first 100 fonts for performance
        .map((font) => `family=${encodeURIComponent(font.family)}:wght@400`)
        .join("&");

      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = `https://fonts.googleapis.com/css2?${fontFamilies}&display=swap`;
      link.id = "google-fonts-dropdown";

      // Remove existing link if it exists
      const existingLink = document.getElementById("google-fonts-dropdown");
      if (existingLink) {
        document.head.removeChild(existingLink);
      }

      document.head.appendChild(link);

      return () => {
        const linkToRemove = document.getElementById("google-fonts-dropdown");
        if (linkToRemove) {
          document.head.removeChild(linkToRemove);
        }
      };
    }
  }, [googleFonts]);

  const handleFontChange = (fontFamily: string) => {
    const font = googleFonts.find((f) => f.family === fontFamily);
    setSelectedFont(font || null);
    if (font && font.variants.length > 0) {
      // Set to 'regular' if available, otherwise first variant
      const defaultVariant = font.variants.includes("regular")
        ? "regular"
        : font.variants[0];
      setSelectedVariant(defaultVariant);
    }
  };

  const handleVariantChange = (variant: string) => {
    setSelectedVariant(variant);
  };

  if (isLoadingFonts) {
    return (
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-gray-900">Font Selection</h3>
        <div className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
          <span className="text-gray-600 text-sm">Loading Google Fonts...</span>
        </div>
      </div>
    );
  }

  if (fontError) {
    return (
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-gray-900">Font Selection</h3>
        <div className="text-red-600 text-sm">
          Error loading fonts: {fontError}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-gray-900">Font Selection</h3>

      {/* Google Font Selector */}
      <div className="space-y-4">
        <div>
          <label
            htmlFor="font-select"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Google Font ({googleFonts.length} available)
          </label>
          <select
            id="font-select"
            value={selectedFont?.family || ""}
            onChange={(e) => handleFontChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base font-dropdown"
            style={{
              fontFamily: selectedFont?.family || "inherit",
              minHeight: "42px",
            }}
          >
            <option
              value=""
              style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
            >
              Select a font...
            </option>
            {googleFonts.map((font) => (
              <option
                key={font.family}
                value={font.family}
                style={{
                  fontFamily: `'${font.family}', 'Arial', sans-serif`,
                  fontSize: "16px",
                  padding: "12px 16px",
                  lineHeight: "1.4",
                  height: "48px",
                }}
              >
                {font.family}
              </option>
            ))}
          </select>
        </div>

        {/* Font Variants */}
        {selectedFont && selectedFont.variants.length > 1 && (
          <div>
            <label
              htmlFor="variant-select"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Font Variant
            </label>
            <select
              id="variant-select"
              value={selectedVariant}
              onChange={(e) => handleVariantChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {selectedFont.variants.map((variant) => (
                <option key={variant} value={variant}>
                  {variant === "regular"
                    ? "Regular"
                    : variant === "italic"
                    ? "Italic"
                    : variant.includes("italic")
                    ? `${variant.replace("italic", "")} Italic`
                    : variant}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Font Preview */}
        {selectedFont && (
          <div className="mt-4 p-4 bg-gray-50 rounded-md border">
            <div className="text-sm text-gray-600 mb-3">Preview:</div>
            <div
              className="text-3xl mb-2 text-gray-900"
              style={{
                fontFamily: `'${selectedFont.family}', sans-serif`,
                fontWeight: selectedVariant.includes("bold")
                  ? "bold"
                  : "normal",
                fontStyle: selectedVariant.includes("italic")
                  ? "italic"
                  : "normal",
              }}
            >
              {selectedFont.family}
            </div>
            <div
              className="text-lg text-gray-700"
              style={{
                fontFamily: `'${selectedFont.family}', sans-serif`,
                fontWeight: selectedVariant.includes("bold")
                  ? "bold"
                  : "normal",
                fontStyle: selectedVariant.includes("italic")
                  ? "italic"
                  : "normal",
              }}
            >
              The quick brown fox jumps over the lazy dog
            </div>
            <div
              className="text-sm text-gray-500 mt-2"
              style={{
                fontFamily: `'${selectedFont.family}', sans-serif`,
                fontWeight: selectedVariant.includes("bold")
                  ? "bold"
                  : "normal",
                fontStyle: selectedVariant.includes("italic")
                  ? "italic"
                  : "normal",
              }}
            >
              1234567890 !@#$%^&*()
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FontSelector;
