import React, { useMemo } from "react";
import { Routes, Route } from "react-router-dom";
import Lab2 from "../Labs/lab2/Lab2";
import Lab3 from "../Labs/lab2/Lab3";
import Lab4 from "../Labs/lab2/Lab4";
import Lab5 from "../Labs/lab2/Lab5";
import Lab1Html from "../Labs/lab1/Plotnikov.43012-1.html?raw";

function Content({ selected }) {
  // Кэшируем компоненты, чтобы они не пересоздавались
  const memoizedComponents = useMemo(() => {
    return {
      lab2: <Lab2 />,
      lab3: <Lab3 />,
      lab4: <Lab4 />,
      lab5: <Lab5 />,
    };
  }, []);

  return (
    <main
      style={{ padding: 16, boxSizing: "border-box", flex: 1, minHeight: 0 }}
    >
      <Routes>
        <Route
          path="/lab1"
          element={
            <div
              style={{
                height: "70vh",
                border: "1px solid #e5e5e5",
                borderRadius: 8,
                overflow: "hidden",
              }}
            >
              <iframe
                title="Лабораторная 1"
                srcDoc={Lab1Html}
                style={{ width: "100%", height: "100%", border: "none" }}
              />
            </div>
          }
        />
        <Route path="/lab2" element={memoizedComponents.lab2} />
        <Route path="/lab3" element={memoizedComponents.lab3} />
        <Route path="/lab4" element={memoizedComponents.lab4} />
        <Route path="/lab5" element={memoizedComponents.lab5} />
        <Route path="/" element={memoizedComponents.lab2} />
      </Routes>
    </main>
  );
}

export default Content;