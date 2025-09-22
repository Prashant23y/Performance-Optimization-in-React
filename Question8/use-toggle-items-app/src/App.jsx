import React from "react";
import useToggleItems from "./hooks/useToggleItems";

export default function App() {
  const [item, toggleItem] = useToggleItems(["A", "B", "C"], 1);

  return (
    <div style={{ textAlign: "center", marginTop: 40 }}>
      <h1>🔄 useToggleItems Hook</h1>
      <h2>Current Item: {item}</h2>
      <button onClick={toggleItem}>Toggle</button>
    </div>
  );
}
