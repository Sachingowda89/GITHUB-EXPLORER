import React, { useState } from "react";

export default function SearchBar({ onSearch, initial = "" }) {
  const [q, setQ] = useState(initial);

  function submit(e) {
    e.preventDefault();
    onSearch(q.trim());
  }

  return (
    <form onSubmit={submit} className="search-bar">
      <input
        className="search-input"
        placeholder="Search repositories (e.g. react, node, ml)"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <button className="btn search-submit" type="submit">Search</button>
    </form>
  );
}
