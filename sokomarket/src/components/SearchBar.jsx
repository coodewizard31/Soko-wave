import { forwardRef } from "react";

const SearchBar = forwardRef(function SearchBar({ value, onChange }, ref) {
  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <form className="search" onSubmit={handleSubmit} role="search">
      <svg
        className="search-icon"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        ref={ref}
        type="text"
        placeholder="Search groceries, electronics, services, repairs..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search SokoMart items"
      />
      {value && (
        <button
          type="button"
          className="search-clear"
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </form>
  );
});

export default SearchBar;
