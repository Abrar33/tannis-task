// src/views/DashboardView.jsx
"use client";

import DashboardHeader from "./DashboardHeader";
import CurrentPlayingSection from "./CurrentPlayingSections";
import CourtsSection from "./CourtSection";
import { useGetPlayersQuery } from "@/markApi/playersApi";

const DashboardView = () => {
  // Removed unused router/pathname and setActiveNav for brevity
  const { data: players, loading } = useGetPlayersQuery();
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col p-2">
      {/* Header */}
      <DashboardHeader />

      {/* Main Content Area (Flex container for two columns) */}
      <main className="flex-1 flex flex-col sm:flex-row p-4 md:p-8 lg:p-10 gap-6">
        {/* 1. Current Playing Section (Approx. 80% Width on desktop) */}
        <div className="flex-1 min-w-0">
          {" "}
          {/* flex-1 takes up remaining space */}
          <CurrentPlayingSection title="Current Playing" players={players} />
        </div>

        {/* 2. Courts Sidebar (Approx. 20% Width on desktop) */}
        {/* Use md:w-[280px] or md:w-1/4 for a defined narrow width */}
        <div className="w-full md:w-1/4 sm:max-w-xs shrink-0">
          <CourtsSection  />
        </div>
      </main>
    </div>
  );
};
export default DashboardView;
