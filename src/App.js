import React, { useState } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import Sidebar from "./components/Sidebar";
import Canvas from "./components/Canvas";
import PropertyForm from "./components/PropertyForm";

const App = () => {
  const [elements, setElements] = useState([]);  // All dropped elements
  const [selectedElement, setSelectedElement] = useState(null);

  return (
    <DndProvider backend={HTML5Backend}>
      <div style={{ display: "flex", height: "100vh" }}>
        <Sidebar />
        <Canvas
          elements={elements}
          setElements={setElements}
          setSelectedElement={setSelectedElement}
        />
        <PropertyForm
          selectedElement={selectedElement}
          setElements={setElements}
          elements={elements}
        />
      </div>
    </DndProvider>
  );
};

export default App;
