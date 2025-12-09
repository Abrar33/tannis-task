// src/views/courts/CourtsSection.jsx
"use client";

import { useState } from "react";
import { Search, Filter, Plus, MapPin, X, Loader2 } from "lucide-react";
import SidebarCourtItem from "./SidebarCourtItem";
import { useGetCourtsQuery } from "@/markApi/CourtsApi";
const initialFilters = ["Any Gender", "Any Gender", "Any Gender"];
const CourtsSection = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilters, setActiveFilters] = useState(initialFilters);

  const { data: courts, isLoading, isError } = useGetCourtsQuery();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Loader2 className="animate-spin w-6 h-6 text-green-500" />
      </div>
    );
  }

  if (isError || !courts) {
    return (
      <div className="text-center p-4 text-red-600">
        Error loading court data.
      </div>
    );
  }

  const sidebarCourts = courts.slice(0, 3);

  return (
    <div className=" bg-white md:bg-transparent rounded-xl md:shadow-none shadow-sm p-4 md:p-0">
      {" "}
      {/* R E S P O N S I V E: Added bg-white and shadow on mobile */}
      {/* Search Bar: Use flex-shrink-0 for filter button */}
      <div className="flex items-center gap-2 mb-4">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search Location"
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl text-sm text-gray-700 shadow-sm focus:ring-green-500 focus:border-green-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 transform -translate-y-1/2" />
        </div>

        <button className="p-2 border border-gray-300 rounded-xl hover:bg-gray-100 shadow-sm shrink-0">
          <Filter className="w-5 h-5 text-gray-600" />
        </button>
      </div>
      {/* Filter Chips: Added flex-wrap for small screens */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {activeFilters.map((filter, index) => (
          <div
            key={index}
            className="flex items-center gap-1 bg-gray-200 px-2 py-1 rounded-full text-xs font-medium text-gray-700"
          >
            {filter.split(" ")[0]}
            <button
              onClick={() =>
                setActiveFilters((prev) => prev.filter((_, i) => i !== index))
              }
            >
              <X size={10} />
            </button>
          </div>
        ))}
      </div>
      <h3 className="text-lg font-bold text-gray-800 mb-3">Courts</h3>
      {/* List of Court Items */}
      <div className="space-y-4">
        {sidebarCourts.map((court) => (
          <SidebarCourtItem key={court.id} court={court} />
        ))}
        {sidebarCourts.length === 0 && (
          <p className="text-sm text-gray-500">No courts available.</p>
        )}
      </div>
    </div>
  );
};

export default CourtsSection;
