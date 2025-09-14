// Font-related types based on Google Fonts API and OpenType.js

export interface GoogleFont {
  family: string;
  variants: string[];
  subsets: string[];
  version: string;
  lastModified: string;
  files: Record<string, string>;
  category: string;
  kind: string;
}

export interface GoogleFontsResponse {
  kind: string;
  items: GoogleFont[];
}

// OpenType.js Font type (external library)
// Simplified interface to avoid type conflicts
export interface Font {
  names: {
    fontFamily?: { en?: string };
    fontSubfamily?: { en?: string };
  };
  unitsPerEm: number;
  ascender: number;
  descender: number;
  glyphs: {
    get: (index: number) => unknown;
    length: number;
  };
  getPath: (text: string, x: number, y: number, fontSize: number) => unknown;
  charToGlyph: (char: string) => unknown;
  getKerningValue: (leftGlyph: unknown, rightGlyph: unknown) => number;
}

export interface FontVariant {
  name: string;
  weight: string;
  style: string;
}

export interface FontLoadError {
  message: string;
  font?: string;
  variant?: string;
}
