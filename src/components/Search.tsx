import React, { useState, useEffect } from "react";

interface FruitsResponse {
  fruits: string[];
}

const Search: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [items, setItems] = useState<string[]>([]);
  const [filteredItems, setFilteredItems] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:8080/api/fruits");
      const data: FruitsResponse = await response.json();
      setItems(data.fruits);
      setFilteredItems(data.fruits);
    } catch (error) {
      console.error("Error fetching items:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    if (term.trim() === "") {
      setFilteredItems(items);
    } else {
      const filtered = items.filter((item) =>
        item.toLowerCase().includes(term),
      );
      setFilteredItems(filtered);
    }
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search items..."
        value={searchTerm}
        onChange={handleSearch}
        className="search-input"
      />
      {loading && <p>Loading...</p>}
      {!loading && filteredItems.length === 0 && <p>No results found.</p>}
      {filteredItems.length > 0 && (
        <ul className="search-results">
          {filteredItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Search;
