import { useState, useMemo } from "react";
import MapComponent from "./components/MapComponent";
import SearchBar from "./components/SearchBar";

function App() {
  const [position, setPosition] = useState([28.6139, 77.2090]); // Default Delhi

  const memoizedPosition = useMemo(() => position, [position]);

  return (
    <div>
      <h1>Optimised Map Application</h1>
      <SearchBar setPosition={setPosition} />
      <MapComponent position={memoizedPosition} />
    </div>
  );
}

export default App;
