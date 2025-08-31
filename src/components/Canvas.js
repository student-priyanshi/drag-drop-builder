import React from "react";
import { useDrop } from "react-dnd";
import Element from "./Element";

const Canvas = ({ elements, setElements, setSelectedElement }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: "ELEMENT",
    drop: (item) => {
      const id = Date.now();
      let newElement = {
        id,
        type: item.type,
        content:
          item.type === "heading"
            ? "New Heading"
            : item.type === "paragraph"
            ? "New Paragraph"
            : item.type === "button"
            ? "Click Me"
            : "https://via.placeholder.com/150",
      };
      setElements((prev) => [...prev, newElement]);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop}
      style={{
        flex: 1,
        background: isOver ? "#e8f5ff" : "#fff",
        padding: "10px",
        border: "2px dashed #ccc",
      }}
    >
      <h3>Canvas</h3>
      {elements.map((el) => (
        <Element
          key={el.id}
          element={el}
          setSelectedElement={setSelectedElement}
        />
      ))}
    </div>
  );
};

export default Canvas;
