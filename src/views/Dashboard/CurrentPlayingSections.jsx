"use client";

import { useState } from "react";
import { Search, Filter } from "lucide-react";
import PlayerCard from "@/components/PlayerCard";
import { useGetPlayersQuery } from "@/markApi/playersApi";

const CurrentPlayingSection = () => {
  const { data: playersData, isLoading } = useGetPlayersQuery();

  // Handle Loading and Error states
  if (isLoading) {
    return <div className="text-center p-8">Loading players...</div>;
  }
  return (
    <div className="w-full bg-white text-gray-500 p-5 rounded-xl shadow-sm">
      {/* Header Row */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Current Playing</h2>

        <div className="flex gap-3 items-center">
          <button className="px-4 py-2 rounded-lg border text-gray-600 flex items-center gap-2">
            Any Gender
          </button>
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

      {/* Main Grid */}
      <div className="grid grid-cols-1  sm:grid-cols-2 gap-4">
        {playersData.map((item) => (
          <PlayerCard key={item.id} data={item} />
        ))}
      </div>
    </div>
  );
};
export default CurrentPlayingSection;
