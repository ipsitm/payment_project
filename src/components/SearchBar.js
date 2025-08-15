/**
 * Debounced search bar (300ms)
 */
import React, { useState, useEffect } from "react";
export default function SearchBar({ onSearch }) {
  const [term, setTerm] = useState("");
  useEffect(() => {
    const t = setTimeout(() => {
      onSearch && onSearch(term);
    }, 300);
    return () => clearTimeout(t);
  }, [term, onSearch]);
  return (
    <input
      type="search"
      placeholder="Search..."
      value={term}
      onChange={e => setTerm(e.target.value)}
    />
  );
}
