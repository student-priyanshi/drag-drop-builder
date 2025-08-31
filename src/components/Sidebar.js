import React from "react";
import { useDrag } from "react-dnd";

const Item = ({ type, label }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "ELEMENT",
    item: { type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      style={{
        padding: "10px",
        margin: "8px",
        border: "1px solid #333",
        cursor: "grab",
        background: isDragging ? "#ddd" : "#f1f1f1",
      }}
    >
      {label}
    </div>
  );
};

const Sidebar = () => {
  return (
    <div style={{ width: "20%", padding: "10px", background: "#f7f7f7" }}>
      <h3>Elements</h3>
      <Item type="heading" label="Heading" />
      <Item type="paragraph" label="Paragraph" />
      <Item type="button" label="Button" />
      <Item type="image" label="Image" />
    </div>
  );
};

export default Sidebar;
