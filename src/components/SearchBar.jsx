import "./SearchBar.css";

function SearchBar({
  searchText,
  onSearchChange,
  category,
  onCategoryChange,
  sortOrder,
  onSortOrderChange,
  onClearFilters,
}) {
  return (
    <section className="search-bar" aria-label="Catalog filters">
      <div className="search-bar__group">
        <label htmlFor="search-input" className="search-bar__label">
          Search
        </label>
        <input
          id="search-input"
          className="search-bar__input"
          type="search"
          placeholder="Search products..."
          value={searchText}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="search-bar__group">
        <label htmlFor="category-select" className="search-bar__label">
          Category
        </label>
        <select
          id="category-select"
          className="search-bar__select"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Books">Books</option>
          <option value="School Supplies">School Supplies</option>
          <option value="Accessories">Accessories</option>
        </select>
      </div>

      <div className="search-bar__group">
        <label htmlFor="sort-select" className="search-bar__label">
          Sort by Price
        </label>
        <select
          id="sort-select"
          className="search-bar__select"
          value={sortOrder}
          onChange={(e) => onSortOrderChange(e.target.value)}
        >
          <option value="default">Default</option>
          <option value="low-to-high">Price: Low to High</option>
          <option value="high-to-low">Price: High to Low</option>
        </select>
      </div>

      <div className="search-bar__group search-bar__group--button">
        <button
          type="button"
          className="search-bar__clear-btn"
          onClick={onClearFilters}
        >
          Clear Filters
        </button>
      </div>
    </section>
  );
}

export default SearchBar;
