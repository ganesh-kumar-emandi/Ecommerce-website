import { SearchBar } from "./SearchBar";

// Filters component renders the sidebar filter controls used on the product listing page.
// It receives current filter state and callback handlers from the parent page.
export const Filters = ({
  categories,
  search,
  setSearch,
  selectedCategory,
  onCategoryClick,
  price,
  setPrice,
  sort,
  setSort,
  clearFilters,
}) => {
  return (
    <aside className="w-72 bg-white rounded-2xl shadow-lg p-6 sticky top-24 h-fit">

      {/* Sidebar header */}
      <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-3">
        Filters
      </h2>

      {/* Search input section */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-3">Search</h3>
        <SearchBar search={search} setSearch={setSearch} />
      </div>

      {/* Categories filter section */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-3">Categories</h3>
        <div className="space-y-3">
          {categories.map((category) => (
            <label
              key={category.id}
              className="flex items-center gap-3 cursor-pointer text-gray-700 hover:text-blue-600 transition"
            >
              <input
                type="radio"
                name="category"
                checked={selectedCategory === category.name}
                onChange={() => onCategoryClick(category.name)}
                className="accent-blue-600"
              />
              {category.name}
            </label>
          ))}
        </div>
      </div>

      {/* Price slider section */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-3">Maximum Price</h3>
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>₹0</span>
          <span>₹1000</span>
        </div>
        <input
          type="range"
          min="0"
          max="1000"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          className="w-full accent-blue-600"
        />
        <div className="text-center mt-2 font-semibold text-blue-600">₹ {price}</div>
      </div>

      {/* Sort by price section */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-3">Sort By Price</h3>
        <div className="space-y-3">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="sort"
              checked={sort === "LOW_TO_HIGH"}
              onChange={() => setSort("LOW_TO_HIGH")}
              className="accent-blue-600"
            />
            Low → High
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="sort"
              checked={sort === "HIGH_TO_LOW"}
              onChange={() => setSort("HIGH_TO_LOW")}
              className="accent-blue-600"
            />
            High → Low
          </label>
        </div>
      </div>

      {/* Clear filters action */}
      <button
        onClick={clearFilters}
        className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold transition"
      >
        Clear Filters
      </button>
    </aside>
  );
};