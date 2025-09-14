// Export and sharing types

export interface ExportData {
  svgContent: string;
  dxfContent: string;
  filename: string;
}

export interface ShareLinkData {
  url: string;
  parameters: URLSearchParams;
}

export interface DownloadOptions {
  format: 'svg' | 'dxf';
  filename: string;
  content: string;
}

export interface ClipboardData {
  content: string;
  type: 'svg' | 'url';
  success: boolean;
}

export interface URLParameters {
  'font-select': string;
  'font-variant': string;
  'input-union': string;
  'input-filled': string;
  'input-kerning': string;
  'input-separate': string;
  'input-text': string;
  'input-bezier-accuracy': string;
  'dxf-units': string;
  'input-size': string;
  'input-fill': string;
  'input-stroke': string;
  'input-stroke-width': string;
  'input-stroke-non-scaling': string;
  'input-fill-rule': string;
}
