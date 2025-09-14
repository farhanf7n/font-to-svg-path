import { useCallback } from "react";
import * as makerjs from "makerjs";
import * as opentype from "opentype.js";
import { useFontStore } from "../stores/fontStore";
import type { RenderOptions } from "../types/style.types";

export const useFontRenderer = () => {
  const {
    selectedFont,
    selectedVariant,
    customFont,
    text,
    size,
    union,
    filled,
    kerning,
    separate,
    bezierAccuracy,
    fill,
    stroke,
    strokeWidth,
    strokeNonScaling,
    fillRule,
    dxfUnits,
    setSvgContent,
    setDxfContent,
    setIsGenerating,
  } = useFontStore();

  const renderWithMakerJS = useCallback(
    (
      font: opentype.Font,
      textContent: string,
      fontSize: number,
      renderOptions: RenderOptions
    ) => {
      try {
        setIsGenerating(true);

        // Create MakerJS text model
        const textModel = new makerjs.models.Text(
          font,
          textContent,
          fontSize,
          union,
          false,
          bezierAccuracy,
          { kerning }
        );

        // Handle separate characters
        if (separate && textModel.models) {
          Object.keys(textModel.models).forEach((key, index) => {
            if (textModel.models?.[key]) {
              (textModel.models[key] as makerjs.IModel).layer =
                index.toString();
            }
          });
        }

        // Generate SVG with proper viewBox calculation
        let svg = makerjs.exporter.toSVG(textModel, {
          fill: filled ? fill : undefined,
          stroke: stroke ? stroke : undefined,
          strokeWidth: strokeWidth ? strokeWidth : undefined,
          fillRule: fillRule ? fillRule : undefined,
          scalingStroke: !strokeNonScaling,
          ...renderOptions,
        });

        // Fix viewBox to include all content with padding
        if (svg && textModel.models) {
          try {
            // Calculate the actual bounds of the text
            const bounds = makerjs.measure.modelExtents(textModel);
            if (bounds) {
              const padding = fontSize * 0.1; // Add 10% padding
              const width = bounds.high[0] - bounds.low[0] + padding * 2;
              const height = bounds.high[1] - bounds.low[1] + padding * 2;
              const x = bounds.low[0] - padding;
              const y = bounds.low[1] - padding;

              // Replace the viewBox in the SVG
              const viewBoxRegex = /viewBox="[^"]*"/;
              const newViewBox = `viewBox="${x.toFixed(2)} ${y.toFixed(
                2
              )} ${width.toFixed(2)} ${height.toFixed(2)}"`;
              svg = svg.replace(viewBoxRegex, newViewBox);

              // Also update width and height attributes for better rendering
              const widthRegex = /width="[^"]*"/;
              const heightRegex = /height="[^"]*"/;
              svg = svg.replace(widthRegex, `width="${width.toFixed(2)}"`);
              svg = svg.replace(heightRegex, `height="${height.toFixed(2)}"`);
            }
          } catch (boundsError) {
            console.warn(
              "Could not calculate bounds for viewBox adjustment:",
              boundsError
            );
          }
        }

        // Generate DXF
        const dxf = makerjs.exporter.toDXF(textModel, {
          units: dxfUnits,
          usePOLYLINE: true,
        });

        setSvgContent(svg);
        setDxfContent(dxf);
      } catch (error) {
        console.error("Error rendering with MakerJS:", error);
        setSvgContent("");
        setDxfContent("");
      } finally {
        setIsGenerating(false);
      }
    },
    [
      union,
      filled,
      kerning,
      separate,
      bezierAccuracy,
      fill,
      stroke,
      strokeWidth,
      strokeNonScaling,
      fillRule,
      dxfUnits,
      setSvgContent,
      setDxfContent,
      setIsGenerating,
    ]
  );

  const loadAndRender = useCallback(async () => {
    if (!text || text.trim() === "") {
      setSvgContent("");
      setDxfContent("");
      return;
    }

    try {
      if (customFont) {
        // Use custom uploaded font - cast to OpenType.js Font type
        renderWithMakerJS(
          customFont as unknown as opentype.Font,
          text,
          size,
          {}
        );
      } else if (selectedFont && selectedVariant) {
        // Load Google Font
        const fontUrl = selectedFont.files[selectedVariant]?.replace(
          "http:",
          "https:"
        );
        if (!fontUrl) {
          throw new Error("Font URL not available");
        }

        setIsGenerating(true);

        opentype.load(fontUrl, (err: Error | null, font?: opentype.Font) => {
          if (err || !font) {
            console.error("Error loading font:", err);
            setSvgContent("");
            setDxfContent("");
            setIsGenerating(false);
          } else {
            renderWithMakerJS(font, text, size, {});
          }
        });
      }
    } catch (error) {
      console.error("Error in font rendering:", error);
      setSvgContent("");
      setDxfContent("");
      setIsGenerating(false);
    }
  }, [
    customFont,
    selectedFont,
    selectedVariant,
    text,
    size,
    renderWithMakerJS,
    setSvgContent,
    setDxfContent,
    setIsGenerating,
  ]);

  return {
    loadAndRender,
    isGenerating: useFontStore((state) => state.isGenerating),
  };
};
