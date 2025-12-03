import React, { useEffect, useRef } from "react";
import "./SearchBar.css";

const SearchBar = ({ onSearch }) => {
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus(); // Default focus
  }, []);

  return (
    <input
      ref={inputRef}
      type="text"
      placeholder="Search..."
      className="search-input"
      onChange={onSearch}
    />
  );
};

export default SearchBar;
