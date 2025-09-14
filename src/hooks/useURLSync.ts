import { useEffect, useCallback } from "react";
import { useFontStore } from "../stores/fontStore";

export const useURLSync = () => {
  const {
    selectedFont,
    selectedVariant,
    text,
    size,
    union,
    filled,
    kerning,
    separate,
    bezierAccuracy,
    dxfUnits,
    fill,
    stroke,
    strokeWidth,
    strokeNonScaling,
    fillRule,
    setSelectedFont,
    setSelectedVariant,
    setText,
    setSize,
    setUnion,
    setFilled,
    setKerning,
    setSeparate,
    setBezierAccuracy,
    setDxfUnits,
    setFill,
    setStroke,
    setStrokeWidth,
    setStrokeNonScaling,
    setFillRule,
    googleFonts,
  } = useFontStore();

  // Read URL parameters and update state
  const readFromURL = useCallback(() => {
    const urlSearchParams = new URLSearchParams(window.location.search);

    const fontFamily = urlSearchParams.get("font-select");
    const variant = urlSearchParams.get("font-variant");
    const textValue = urlSearchParams.get("input-text");
    const sizeValue = urlSearchParams.get("input-size");
    const unionValue = urlSearchParams.get("input-union");
    const filledValue = urlSearchParams.get("input-filled");
    const kerningValue = urlSearchParams.get("input-kerning");
    const separateValue = urlSearchParams.get("input-separate");
    const bezierValue = urlSearchParams.get("input-bezier-accuracy");
    const unitsValue = urlSearchParams.get("dxf-units");
    const fillValue = urlSearchParams.get("input-fill");
    const strokeValue = urlSearchParams.get("input-stroke");
    const strokeWidthValue = urlSearchParams.get("input-stroke-width");
    const strokeNonScalingValue = urlSearchParams.get(
      "input-stroke-non-scaling"
    );
    const fillRuleValue = urlSearchParams.get("input-fill-rule");

    // Apply font selection
    if (fontFamily && googleFonts.length > 0) {
      const font = googleFonts.find((f) => f.family === fontFamily);
      if (font) {
        setSelectedFont(font);
      }
    }

    if (variant) setSelectedVariant(variant);
    if (textValue) setText(textValue);
    if (sizeValue) setSize(parseInt(sizeValue, 10) || 100);
    if (unionValue) setUnion(unionValue === "true");
    if (filledValue) setFilled(filledValue === "true");
    if (kerningValue) setKerning(kerningValue === "true");
    if (separateValue) setSeparate(separateValue === "true");
    if (bezierValue && bezierValue !== "")
      setBezierAccuracy(parseFloat(bezierValue));
    if (unitsValue) setDxfUnits(unitsValue);
    if (fillValue) setFill(fillValue);
    if (strokeValue) setStroke(strokeValue);
    if (strokeWidthValue) setStrokeWidth(strokeWidthValue);
    if (strokeNonScalingValue)
      setStrokeNonScaling(strokeNonScalingValue === "true");
    if (
      fillRuleValue &&
      (fillRuleValue === "evenodd" || fillRuleValue === "nonzero")
    ) {
      setFillRule(fillRuleValue);
    }
  }, [
    googleFonts,
    setSelectedFont,
    setSelectedVariant,
    setText,
    setSize,
    setUnion,
    setFilled,
    setKerning,
    setSeparate,
    setBezierAccuracy,
    setDxfUnits,
    setFill,
    setStroke,
    setStrokeWidth,
    setStrokeNonScaling,
    setFillRule,
  ]);

  // Write state to URL parameters
  const writeToURL = useCallback(() => {
    const urlSearchParams = new URLSearchParams();

    if (selectedFont) urlSearchParams.set("font-select", selectedFont.family);
    urlSearchParams.set("font-variant", selectedVariant);
    urlSearchParams.set("input-text", text);
    urlSearchParams.set("input-size", size.toString());
    urlSearchParams.set("input-union", union.toString());
    urlSearchParams.set("input-filled", filled.toString());
    urlSearchParams.set("input-kerning", kerning.toString());
    urlSearchParams.set("input-separate", separate.toString());
    if (bezierAccuracy !== undefined) {
      urlSearchParams.set("input-bezier-accuracy", bezierAccuracy.toString());
    }
    urlSearchParams.set("dxf-units", dxfUnits);
    urlSearchParams.set("input-fill", fill);
    urlSearchParams.set("input-stroke", stroke);
    urlSearchParams.set("input-stroke-width", strokeWidth);
    urlSearchParams.set(
      "input-stroke-non-scaling",
      strokeNonScaling.toString()
    );
    urlSearchParams.set("input-fill-rule", fillRule);

    const url = `${window.location.protocol}//${window.location.host}${
      window.location.pathname
    }?${urlSearchParams.toString()}`;

    window.history.replaceState({ path: url }, "", url);

    return url;
  }, [
    selectedFont,
    selectedVariant,
    text,
    size,
    union,
    filled,
    kerning,
    separate,
    bezierAccuracy,
    dxfUnits,
    fill,
    stroke,
    strokeWidth,
    strokeNonScaling,
    fillRule,
  ]);

  // Create shareable link
  const createShareLink = useCallback(() => {
    return writeToURL();
  }, [writeToURL]);

  // Initialize from URL on mount
  useEffect(() => {
    if (googleFonts.length > 0) {
      readFromURL();
    }
  }, [googleFonts.length, readFromURL]);

  return {
    readFromURL,
    writeToURL,
    createShareLink,
  };
};
