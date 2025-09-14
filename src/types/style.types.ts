// Style and configuration types

export type FillRule = 'evenodd' | 'nonzero';

export interface StyleOptions {
  // Text properties
  text: string;
  size: number;
  
  // Path options
  union: boolean;
  filled: boolean;
  kerning: boolean;
  separate: boolean;
  bezierAccuracy?: number;
  
  // Visual styling
  fill: string;
  stroke: string;
  strokeWidth: string;
  strokeNonScaling: boolean;
  fillRule: FillRule;
  
  // Export settings
  dxfUnits: string;
}

export interface ColorOptions {
  fill: string;
  stroke: string;
  strokeWidth: string;
  strokeNonScaling: boolean;
}

export interface AdvancedOptions {
  union: boolean;
  kerning: boolean;
  separate: boolean;
  bezierAccuracy?: number;
  fillRule: FillRule;
  dxfUnits: string;
}

export interface RenderOptions {
  fill?: string;
  stroke?: string;
  strokeWidth?: string;
  fillRule?: FillRule;
  scalingStroke?: boolean;
}
