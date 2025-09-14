import React, { useState } from "react";
import { HexColorPicker } from "react-colorful";
import { useFontStore } from "../../stores/fontStore";

const StyleControls: React.FC = () => {
  const {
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
    setSize,
    setUnion,
    setFilled,
    setKerning,
    setSeparate,
    setBezierAccuracy,
    setFill,
    setStroke,
    setStrokeWidth,
    setStrokeNonScaling,
    setFillRule,
  } = useFontStore();

  const [showFillPicker, setShowFillPicker] = useState(false);
  const [showStrokePicker, setShowStrokePicker] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-4">
          Style Controls
        </h3>
      </div>

      <div className="space-y-4">
        {/* Size Control */}
        <div>
          <label
            htmlFor="size"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Font Size: {size}px
          </label>
          <input
            id="size"
            type="range"
            min="10"
            max="500"
            value={size}
            onChange={(e) => setSize(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <input
            type="number"
            value={size}
            onChange={(e) => setSize(parseInt(e.target.value) || 100)}
            className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Basic Options */}
        <div className="space-y-3">
          <h3 className="font-medium text-gray-900">Options</h3>

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={union}
              onChange={(e) => setUnion(e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Union paths</span>
          </label>

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={filled}
              onChange={(e) => setFilled(e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Filled</span>
          </label>

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={kerning}
              onChange={(e) => setKerning(e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Kerning</span>
          </label>

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={separate}
              onChange={(e) => setSeparate(e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Separate characters</span>
          </label>
        </div>

        {/* Color Controls */}
        <div className="space-y-4">
          <h3 className="font-medium text-gray-900">Colors</h3>

          {/* Fill Color */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fill Color
            </label>
            <div className="relative">
              <button
                onClick={() => setShowFillPicker(!showFillPicker)}
                className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                <div
                  className="w-6 h-6 rounded border border-gray-300"
                  style={{ backgroundColor: fill }}
                ></div>
                <span className="text-sm">{fill}</span>
              </button>
              {showFillPicker && (
                <div className="absolute top-full left-0 mt-2 z-10 bg-white border border-gray-300 rounded-lg shadow-lg p-3">
                  <HexColorPicker color={fill} onChange={setFill} />
                  <div className="mt-2 flex space-x-2">
                    <input
                      type="text"
                      value={fill}
                      onChange={(e) => setFill(e.target.value)}
                      className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm"
                    />
                    <button
                      onClick={() => setShowFillPicker(false)}
                      className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Stroke Color */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stroke Color
            </label>
            <div className="relative">
              <button
                onClick={() => setShowStrokePicker(!showStrokePicker)}
                className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                <div
                  className="w-6 h-6 rounded border border-gray-300"
                  style={{ backgroundColor: stroke }}
                ></div>
                <span className="text-sm">{stroke}</span>
              </button>
              {showStrokePicker && (
                <div className="absolute top-full left-0 mt-2 z-10 bg-white border border-gray-300 rounded-lg shadow-lg p-3">
                  <HexColorPicker color={stroke} onChange={setStroke} />
                  <div className="mt-2 flex space-x-2">
                    <input
                      type="text"
                      value={stroke}
                      onChange={(e) => setStroke(e.target.value)}
                      className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm"
                    />
                    <button
                      onClick={() => setShowStrokePicker(false)}
                      className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Stroke Width */}
          <div>
            <label
              htmlFor="stroke-width"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Stroke Width
            </label>
            <input
              id="stroke-width"
              type="text"
              value={strokeWidth}
              onChange={(e) => setStrokeWidth(e.target.value)}
              placeholder="e.g., 0.25mm, 2px"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={strokeNonScaling}
              onChange={(e) => setStrokeNonScaling(e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Non-scaling stroke</span>
          </label>
        </div>

        {/* Advanced Options */}
        <div className="space-y-4">
          <h3 className="font-medium text-gray-900">Advanced</h3>

          {/* Fill Rule */}
          <div>
            <label
              htmlFor="fill-rule"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Fill Rule
            </label>
            <select
              id="fill-rule"
              value={fillRule}
              onChange={(e) =>
                setFillRule(e.target.value as "evenodd" | "nonzero")
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="evenodd">Even-odd</option>
              <option value="nonzero">Non-zero</option>
            </select>
          </div>

          {/* Bezier Accuracy */}
          <div>
            <label
              htmlFor="bezier-accuracy"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Bezier Accuracy{" "}
              {bezierAccuracy ? `(${bezierAccuracy})` : "(auto)"}
            </label>
            <input
              id="bezier-accuracy"
              type="range"
              min="0.1"
              max="2"
              step="0.1"
              value={bezierAccuracy || 1}
              onChange={(e) => setBezierAccuracy(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>More curves</span>
              <span>Less curves</span>
            </div>
            <button
              onClick={() => setBezierAccuracy(undefined)}
              className="mt-2 text-sm text-blue-600 hover:text-blue-800"
            >
              Reset to auto
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StyleControls;
