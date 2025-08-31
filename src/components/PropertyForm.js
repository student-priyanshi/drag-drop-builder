import React, { useState, useEffect } from "react";

const PropertyForm = ({ selectedElement, elements, setElements }) => {
  const [value, setValue] = useState("");

  useEffect(() => {
    if (selectedElement) {
      setValue(selectedElement.content);
    }
  }, [selectedElement]);

  const handleChange = () => {
    setElements((prev) =>
      prev.map((el) =>
        el.id === selectedElement.id ? { ...el, content: value } : el
      )
    );
  };

  if (!selectedElement)
    return (
      <div
        style={{
          width: "25%",
          padding: "10px",
          background: "#f7f7f7",
          borderLeft: "1px solid #ddd",
        }}
      >
        <h3>Properties</h3>
        <p>Select an element to edit.</p>
      </div>
    );

  return (
    <div
      style={{
        width: "25%",
        padding: "10px",
        background: "#f7f7f7",
        borderLeft: "1px solid #ddd",
      }}
    >
      <h3>Edit Properties</h3>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
      />
      <button onClick={handleChange} style={{ padding: "8px", width: "100%" }}>
        Save
      </button>
    </div>
  );
};

export default PropertyForm;
