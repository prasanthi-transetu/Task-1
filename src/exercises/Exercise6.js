import React, { useEffect, useState, useMemo, useCallback } from "react";

// Memoized Contact Card
const ContactCard = React.memo(({ contact, onToggleFavorite }) => (
  <div
    style={{
      border: "1px solid gray",
      padding: "10px",
      marginBottom: "8px",
      borderRadius: "8px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    }}
  >
    <div>
      <h4>{contact.name}</h4>
      <p>{contact.email}</p>
    </div>
    <button
      onClick={() => onToggleFavorite(contact.id)}
      style={{
        fontSize: "18px",
        cursor: "pointer",
        background: "none",
        border: "none",
      }}
    >
      {contact.isFavorite ? "★" : "☆"}
    </button>
  </div>
));

const Exercise6 = () => {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [showFavorites, setShowFavorites] = useState(false);

  // Fetch contacts
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) =>
        setContacts(data.map((c) => ({ ...c, isFavorite: false })))
      );
  }, []);

  // Toggle favorite status
  const toggleFavorite = useCallback((id) => {
    setContacts((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, isFavorite: !c.isFavorite } : c
      )
    );
  }, []);

  // Filtered contacts based on search and showFavorites toggle
  const filteredContacts = useMemo(() => {
    let filtered = contacts.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase())
    );
    if (showFavorites) {
      filtered = filtered.filter((c) => c.isFavorite);
    }
    return filtered;
  }, [contacts, search, showFavorites]);

  return (
    <div>
      <h2>Exercise 6: Contacts Dashboard</h2>

      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Search contacts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "6px", marginRight: "10px" }}
        />
        <button
          onClick={() => setShowFavorites(!showFavorites)}
          style={{ padding: "6px 12px", cursor: "pointer" }}
        >
          {showFavorites ? "Show All" : "Show Favorites"}
        </button>
      </div>

      {filteredContacts.length > 0 ? (
        filteredContacts.map((contact) => (
          <ContactCard
            key={contact.id}
            contact={contact}
            onToggleFavorite={toggleFavorite}
          />
        ))
      ) : (
        <p>No contacts found.</p>
      )}
    </div>
  );
};

export default Exercise6;
