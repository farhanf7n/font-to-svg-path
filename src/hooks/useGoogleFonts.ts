import { useEffect, useCallback } from "react";
import { useFontStore } from "../stores/fontStore";
import type { GoogleFontsResponse } from "../types/font.types";

const GOOGLE_FONTS_API_KEY = "AIzaSyAOES8EmKhuJEnsn9kS1XKBpxxp-TgN8Jc";
const GOOGLE_FONTS_API_URL = "https://www.googleapis.com/webfonts/v1/webfonts";

export const useGoogleFonts = () => {
  const {
    googleFonts,
    isLoadingFonts,
    fontError,
    setGoogleFonts,
    setIsLoadingFonts,
    setFontError,
    setSelectedFont,
    setSelectedVariant,
  } = useFontStore();

  const loadGoogleFonts = useCallback(async () => {
    try {
      setIsLoadingFonts(true);
      setFontError(null);

      const response = await fetch(
        `${GOOGLE_FONTS_API_URL}?key=${GOOGLE_FONTS_API_KEY}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: GoogleFontsResponse = await response.json();

      setGoogleFonts(data.items);

      // Set default font if available
      if (data.items.length > 0) {
        const defaultFont = data.items[0];
        setSelectedFont(defaultFont);
        setSelectedVariant(defaultFont.variants[0] || "regular");
      }
    } catch (error) {
      console.error("Error loading Google Fonts:", error);
      setFontError(
        error instanceof Error ? error.message : "Failed to load fonts"
      );
    } finally {
      setIsLoadingFonts(false);
    }
  }, [
    setGoogleFonts,
    setSelectedFont,
    setSelectedVariant,
    setIsLoadingFonts,
    setFontError,
  ]);

  useEffect(() => {
    if (googleFonts.length === 0 && !fontError) {
      loadGoogleFonts();
    }
  }, [googleFonts.length, fontError, loadGoogleFonts]);

  return {
    googleFonts,
    isLoadingFonts,
    fontError,
    reloadFonts: loadGoogleFonts,
  };
};
