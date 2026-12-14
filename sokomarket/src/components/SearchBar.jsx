function SearchBar({ value, onChange }) {
  function handleSubmit(e) {
    e.preventDefault(); // stops the page from reloading
  }

  return (
    <div className="topbar">
      <form className="search" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="...search item"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </div>
  );
}

export default SearchBar;