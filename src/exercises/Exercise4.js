import React, { useState, useEffect } from "react";

function Exercise4() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedQuery(query), 500);
    return () => clearTimeout(handler);
  }, [query]);

  useEffect(() => {
    if (debouncedQuery.trim() === "") {
      setResults([]);
      return;
    }

    fetch(`https://jsonplaceholder.typicode.com/users?name_like=${debouncedQuery}`)
      .then((res) => res.json())
      .then((data) => setResults(data))
      .catch((err) => console.error(err));
  }, [debouncedQuery]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>🔍 Debounced Search</h2>
      <input
        type="text"
        placeholder="Search users..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          padding: "8px",
          width: "250px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />
      <ul style={{ marginTop: "20px" }}>
        {results.length > 0 ? (
          results.map((user) => <li key={user.id}>{user.name}</li>)
        ) : (
          debouncedQuery && <li>No results found</li>
        )}
      </ul>
    </div>
  );
}

export default Exercise4;
