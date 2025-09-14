import { create } from "zustand";
import type { GoogleFont, Font } from "../types/font.types";
import type { StyleOptions } from "../types/style.types";

type FillRule = "evenodd" | "nonzero";

interface FontStore {
  // Font Selection
  googleFonts: GoogleFont[];
  selectedFont: GoogleFont | null;
  selectedVariant: string;
  customFont: Font | null;
  isLoadingFonts: boolean;
  fontError: string | null;

  // Text & Styling
  text: string;
  size: number;
  union: boolean;
  filled: boolean;
  kerning: boolean;
  separate: boolean;
  bezierAccuracy?: number;

  // Visual Styling
  fill: string;
  stroke: string;
  strokeWidth: string;
  strokeNonScaling: boolean;
  fillRule: FillRule;

  // Export Settings
  dxfUnits: string;

  // Generated Content
  svgContent: string;
  dxfContent: string;
  isGenerating: boolean;

  // Actions
  setGoogleFonts: (fonts: GoogleFont[]) => void;
  setSelectedFont: (font: GoogleFont | null) => void;
  setSelectedVariant: (variant: string) => void;
  setCustomFont: (font: Font | null) => void;
  setText: (text: string) => void;
  setSize: (size: number) => void;
  setUnion: (union: boolean) => void;
  setFilled: (filled: boolean) => void;
  setKerning: (kerning: boolean) => void;
  setSeparate: (separate: boolean) => void;
  setBezierAccuracy: (accuracy?: number) => void;
  setFill: (fill: string) => void;
  setStroke: (stroke: string) => void;
  setStrokeWidth: (width: string) => void;
  setStrokeNonScaling: (nonScaling: boolean) => void;
  setFillRule: (rule: FillRule) => void;
  setDxfUnits: (units: string) => void;
  setSvgContent: (content: string) => void;
  setDxfContent: (content: string) => void;
  setIsGenerating: (generating: boolean) => void;
  setIsLoadingFonts: (loading: boolean) => void;
  setFontError: (error: string | null) => void;

  // Utility actions
  getStyleOptions: () => StyleOptions;
  resetToDefaults: () => void;
}

const defaultState = {
  googleFonts: [],
  selectedFont: null,
  selectedVariant: "regular",
  customFont: null,
  isLoadingFonts: true,
  fontError: null,

  text: "Verb",
  size: 100,
  union: false,
  filled: true,
  kerning: true,
  separate: false,
  bezierAccuracy: undefined,

  fill: "#000000",
  stroke: "#000000",
  strokeWidth: "0.25mm",
  strokeNonScaling: true,
  fillRule: "evenodd" as FillRule,

  dxfUnits: "mm",

  svgContent: "",
  dxfContent: "",
  isGenerating: false,
};

export const useFontStore = create<FontStore>((set, get) => ({
  ...defaultState,

  // Font management actions
  setGoogleFonts: (fonts) => set({ googleFonts: fonts }),
  setSelectedFont: (font) => set({ selectedFont: font }),
  setSelectedVariant: (variant) => set({ selectedVariant: variant }),
  setCustomFont: (font) => set({ customFont: font }),
  setIsLoadingFonts: (loading) => set({ isLoadingFonts: loading }),
  setFontError: (error) => set({ fontError: error }),

  // Text and styling actions
  setText: (text) => set({ text }),
  setSize: (size) => set({ size }),
  setUnion: (union) => set({ union }),
  setFilled: (filled) => set({ filled }),
  setKerning: (kerning) => set({ kerning }),
  setSeparate: (separate) => set({ separate }),
  setBezierAccuracy: (accuracy) => set({ bezierAccuracy: accuracy }),

  // Visual styling actions
  setFill: (fill) => set({ fill }),
  setStroke: (stroke) => set({ stroke }),
  setStrokeWidth: (width) => set({ strokeWidth: width }),
  setStrokeNonScaling: (nonScaling) => set({ strokeNonScaling: nonScaling }),
  setFillRule: (rule) => set({ fillRule: rule }),

  // Export actions
  setDxfUnits: (units) => set({ dxfUnits: units }),
  setSvgContent: (content) => set({ svgContent: content }),
  setDxfContent: (content) => set({ dxfContent: content }),
  setIsGenerating: (generating) => set({ isGenerating: generating }),

  // Utility actions
  getStyleOptions: () => {
    const state = get();
    return {
      text: state.text,
      size: state.size,
      union: state.union,
      filled: state.filled,
      kerning: state.kerning,
      separate: state.separate,
      bezierAccuracy: state.bezierAccuracy,
      fill: state.fill,
      stroke: state.stroke,
      strokeWidth: state.strokeWidth,
      strokeNonScaling: state.strokeNonScaling,
      fillRule: state.fillRule,
      dxfUnits: state.dxfUnits,
    };
  },

  resetToDefaults: () => set(defaultState),
}));
