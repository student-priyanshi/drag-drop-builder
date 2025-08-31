import React from "react";

const Element = ({ element, setSelectedElement }) => {
  return (
    <div
      onClick={() => setSelectedElement(element)}
      style={{
        padding: "8px",
        margin: "8px",
        border: "1px solid #ccc",
        cursor: "pointer",
        background: "#fefefe",
      }}
    >
      {element.type === "heading" && <h2>{element.content}</h2>}
      {element.type === "paragraph" && <p>{element.content}</p>}
      {element.type === "button" && <button>{element.content}</button>}
      {element.type === "image" && (
        <img src={element.content} alt="element" width="150" />
      )}
    </div>
  );
};

export default Element;

