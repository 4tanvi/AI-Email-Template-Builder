"use client";
import React, { useState } from "react";
import ButtonComponent from "../custom/ElementComponents/ButtonComponents";
import TextComponent from "../custom/ElementComponents/TextComponent";
import ImageComponent from "../custom/ElementComponents/ImageComponents";
import LogoComponent from "../custom/ElementComponents/LogoComponent";
import DividerComponents from "../custom/ElementComponents/DividerComponent";
import { useSelectedElement, useEmailTemplate, useDragElementLayout } from "@/app/provider";
import { Trash } from "lucide-react";

function ColumnLayout({ layout }) {
  const [dragDrop, setDragDrop] = useState(null);
  const { emailTemplate, setEmailTemplate } = useEmailTemplate();
  const { dragElementLayout } = useDragElementLayout();
  const { selectedElement, setSelectedElement } = useSelectedElement();

  const onDragOverHandle = (event, index) => {
    event.preventDefault();
    setDragDrop({
      index,
      columnId: layout?.id,
    });
  };

  const onDropHandle = () => {
    const index = dragDrop?.index;
    if (index === undefined) return;

    setEmailTemplate((prevItem) =>
      prevItem?.map((col) =>
        col.id === layout?.id
          ? { ...col, [index]: dragElementLayout?.dragElement }
          : col
      )
    );

    setDragDrop(null);
  };

  const GetElementComponent = (element) => {
    if (!element) return null;

    switch (element.type) {
      case "Button":
        return <ButtonComponent {...element} />;
      case "Text":
        return <TextComponent {...element} />;
      case "Image":
        return <ImageComponent {...element} />;
      case "Logo":
        return <LogoComponent {...element} />;
      case "Divider":
        return <DividerComponents {...element} />;
      default:
        return element?.type || null;
    }
  };

  const deleteLayout = (layoutId) => {
    const updateEmailTemplate = emailTemplate?.filter((item) => item.id !== layoutId);
    setEmailTemplate(updateEmailTemplate);
    setSelectedElement(null);
  };

  return (
    <div className="relative">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${layout?.numOfCol}, 1fr)`,
          gap: "0px",
        }}
        className={`${
          selectedElement?.layout?.id === layout?.id
            ? "border border-dashed border-blue-500"
            : ""
        }`}
      >
        {Array.from({ length: layout?.numOfCol }).map((_, index) => (
          <div
            key={index}
            className={`p-0 flex items-center h-full w-full bg-white cursor-pointer justify-center
              ${!layout?.[index]?.type ? "bg-gray-100 border border-dashed" : ""}
              ${
                index === dragDrop?.index && dragDrop?.columnId
                  ? "bg-green-100"
                  : ""
              }
              ${
                selectedElement?.layout?.id === layout?.id &&
                selectedElement?.index === index
                  ? "border-blue-500 border-4"
                  : ""
              }`}
            onDragOver={(event) => onDragOverHandle(event, index)}
            onDrop={onDropHandle}
            onClick={() => setSelectedElement({ layout: layout, index })}
          >
            {GetElementComponent(layout?.[index]) ?? "Drag Element Here"}
          </div>
        ))}
        {selectedElement?.layout?.id === layout?.id && (
          <div
            className="absolute -right-10 cursor-pointer bg-gray-100 p-2 rounded-full hover:scale-105 
            transition-all hover:shadow-md"
            onClick={() => deleteLayout(layout?.id)}
          >
            <Trash className="h-4 w-4 text-red-500" />
          </div>
        )}
      </div>
    </div>
  );
}

export default ColumnLayout;
