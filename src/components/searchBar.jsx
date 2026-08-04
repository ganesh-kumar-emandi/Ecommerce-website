import { Search } from "lucide-react";

export const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="flex w-full">

      <div className="relative flex-1">

        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full h-12 pl-12 pr-4 border border-gray-300 rounded-l-xl outline-none focus:ring-2 focus:ring-blue-500"
        />

      </div>

      <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-r-xl transition">
        Search
      </button>

    </div>
  );
};