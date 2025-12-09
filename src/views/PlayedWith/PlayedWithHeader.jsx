"use client";

import { Filter, Search } from "lucide-react";

const PlayedWithHeader = () => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3 sm:gap-0">
      <h2 className="text-xl font-semibold">Played With</h2>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="relative w-full sm:w-64">
          <input
            placeholder="Search"
            className="shadow rounded-lg px-4 py-2 pl-10 w-full text-gray-700"
          />
          <Search className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
        </div>

        <button className="p-2 shadow rounded-lg">
          <Filter className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
export default PlayedWithHeader;
