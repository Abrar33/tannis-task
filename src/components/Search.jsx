"use client";

import { Search, Filter } from "lucide-react";

const SearchFilterBar = ({
  searchTerm,
  setSearchTerm,
  onFilterClick,
  placeholder = "Search",
  className = "",
}) => {
  return (
    <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 ${className}`}>
      <div className="relative flex-1 max-w-lg w-full">
        <input
          type="text"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 m-2 border border-gray-300 rounded-xl text-gray-700 shadow-sm"
        />
        <Search className="w-5 h-5 text-gray-500 absolute left-4 top-1/2 -translate-y-1/2" />
      </div>

      <button
        onClick={onFilterClick}
        className="p-2 border border-gray-300 rounded-xl hover:bg-gray-100 shadow-sm shrink-0 w-full sm:w-auto"
      >
        <Filter className="w-5 h-5 text-gray-600" />
      </button>
    </div>
  );
};

export default SearchFilterBar;
