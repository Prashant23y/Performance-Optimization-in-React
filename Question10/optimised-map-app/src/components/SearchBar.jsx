import { useState, useCallback } from "react";
import axios from "axios";

const SearchBar = ({ setPosition }) => {
    const [query, setQuery] = useState("");

    const handleSearch = useCallback(async () => {
        if (!query) return;
        const res = await axios.get(
            `https://nominatim.openstreetmap.org/search?format=json&q=${query}`
        );
        if (res.data.length > 0) {
            setPosition([parseFloat(res.data[0].lat), parseFloat(res.data[0].lon)]);
        }
    }, [query, setPosition]);

    return (
        <div style={{ margin: "10px" }}>
            <input
                type="text"
                placeholder="Search location..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <button onClick={handleSearch}>Search</button>
        </div>
    );
};

export default SearchBar;
