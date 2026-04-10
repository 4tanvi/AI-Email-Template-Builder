import React from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

function ToggleGroupField({ label, value, options = [], onHandleStyleChange }) {
  return (
    <div>
      <label className="block mb-2 font-medium">{label}</label>
      <ToggleGroup
        type="single"
        defaultValue={value}
        onValueChange={(v) => onHandleStyleChange(v)}
        className="flex gap-2"
      >
        {options.map((option, index) => (
          <ToggleGroupItem
            key={index}
            value={option?.value}
            className="w-full flex items-center justify-center"
          >
            {option.icon && <option.icon />}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}

export default ToggleGroupField;