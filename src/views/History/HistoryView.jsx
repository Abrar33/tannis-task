"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, Filter, X } from "lucide-react";

import HistoryCard from "./HistoryCard";
import { useGetCourtsQuery } from "@/markApi/CourtsApi";

// ----------------- CARD COMPONENT -----------------

// ----------------- VIEW -----------------

const HistoryView = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilters, setActiveFilters] = useState(["Any Gender"]);
  const { data: courtsData, isLoading, isError } = useGetCourtsQuery();
  const courtsList = courtsData || [];
  const filteredHistory = courtsList.filter(
    (item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRemoveFilter = (filter) => {
    setActiveFilters((prev) => prev.filter((f) => f !== filter));
  };

  return (
    <div className="w-full text-black p-4 sm:p-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
        <h2 className="text-3xl font-bold text-gray-800 tracking-tight">
          History
        </h2>

        <div className="flex gap-3 items-center">
          <div className="relative">
            <input
              placeholder="Search"
              className="border rounded-lg px-4 py-2 pl-10 w-64 text-gray-700"
            />
            <Search className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
          </div>
          <button className="p-2 border rounded-lg">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* ACTIVE FILTERS */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {activeFilters.map((filter, i) => (
          <span
            key={i}
            className="
              flex items-center gap-1 
              bg-blue-100 
              text-blue-700 
              px-3 py-1 
              text-sm 
              rounded-full 
              cursor-pointer 
              hover:bg-blue-200 
              transition
            "
            onClick={() => handleRemoveFilter(filter)}
          >
            {filter}
            <X size={14} />
          </span>
        ))}
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHistory.map((item) => (
          <HistoryCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};
export default HistoryView;
