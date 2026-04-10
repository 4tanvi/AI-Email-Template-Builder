import { Slider } from "@/components/ui/slider";
import React from "react";

function SlideField({ label, value, onHandleStyleChange, type = "px" }) {
  const FormattedValue = (value_) => {
    if (!value_) return 0;
    return parseInt(value_.toString().replace(type, ""), 10);
  };

  return (
    <div>
      <label className="block mb-2 font-medium">
        {label} ({value})
      </label>
      <Slider
        defaultValue={[FormattedValue(value)]}
        max={100}
        step={1}
        onValueChange={(v) => onHandleStyleChange(`${v[0]}${type}`)}
      />
    </div>
  );
}

export default SlideField;
