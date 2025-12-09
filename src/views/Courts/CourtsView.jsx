// src/components/CourtsSection.jsx
"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Search,
  Filter,
  Plus,
  Loader2, // Import Loader2 for the loading spinner
} from "lucide-react";
import CourtCard from "./CourtCard";
// Assuming this path is correct for your RTK Query hook
import { useGetCourtsQuery } from "@/markApi/CourtsApi"; 
import { useRouter } from "next/navigation";

// Initial filters (kept for demonstration of where filters would go)
const initialFilters = []; 


export default function CourtsSection({ role = "admin" }) {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: courtsData, isLoading, isError } = useGetCourtsQuery();
  const isUser = role === "user";
const router=useRouter()
const handleAddCourt=()=>{
  router.push('/courts/add')
}
  if (isLoading) {
    return (
      <div className="w-full text-black p-4 sm:p-6 flex justify-center items-center h-48">
        <Loader2 className="animate-spin w-8 h-8 text-green-500" />
        <p className="ml-3 text-gray-600">Loading Courts...</p>
      </div>
    );
  }

  if (isError || !courtsData) {
    return (
      <div className="w-full text-black p-4 sm:p-6 text-center">
        <p>Failed to load court data. Please try again later.</p>
      </div>
    );
  }

  // Use the FETCHED data, or fall back to an empty array if somehow data is undefined
  // const allCourtsList = courtsData || [];
  
  const isFavorite = (court) => court.isFavorite; 

  // --- Filtering Logic ---
  // Apply search term filtering to the fetched list
  const filteredCourts = courtsData.filter((court) =>
    court.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    // Assuming 'address' is needed for search, but using 'description' as per your original code
    court.description.toLowerCase().includes(searchTerm.toLowerCase()) 
  );
  
  const favoriteCourts = filteredCourts.filter(isFavorite);
  const regularCourts = filteredCourts.filter((court) => !isFavorite(court));

  return (
    <div className="w-full text-black p-4 sm:p-6">
      
      {/* --- HEADER BLOCK (Layout matches image_b09786.jpg / image_b09b24.jpg) --- */}
      <header className="mb-6">
        
        {/* 1. ROW 1: Title (Always visible) */}
        <h2 className="text-3xl font-bold text-gray-800 tracking-tight mb-4">
          Courts
        </h2>
        
        {/* 2. ROW 2: Search/Filter (Left) and Add Button (Right) */}
        <div className="flex justify-between items-center gap-4"> 
          
          {/* Controls (Search & Filter) - Left Side */}
          <div className="flex gap-3 items-center grow">
            
            {/* Search Input */}
            <div className="relative grow max-w-xs">
              <input
                placeholder="Search"
                className="border border-gray-300 rounded-lg px-4 py-2 pl-10 w-full text-gray-700 shadow-sm focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 transform -translate-y-1/2" />
            </div>

            {/* Filter Button */}
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 shadow-sm shrink-0">
              <Filter className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Admin: Add Button - Right Side (Matches image_b09786.jpg) */}
          {!isUser && (
            <button
            className="bg-green-500 text-white px-3 py-2 rounded-lg font-semibold flex items-center gap-1 hover:bg-green-600 transition shadow-md shrink-0"
            onClick={handleAddCourt}>
              <Plus size={18} />
              Add
            </button>
          )}
        </div>
      </header>
      
      <hr className="mb-6 border-gray-200" />

      {/* 2. FAVORITE COURTS SECTION (Matches image_b09b24.jpg / image_b09786.jpg) */}
      <h2 className="text-xl font-semibold text-gray-800 mb-4 mt-6">Favorite Courts</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
        {favoriteCourts.length > 0 ? (
          favoriteCourts.map((court) => (
            <CourtCard key={court.id} item={court} role={role} />
          ))
        ) : (
          <p className="col-span-full text-gray-500">No favorite courts found.</p>
        )}
      </div>

      {/* 3. ALL COURTS SECTION (Matches image_b09b24.jpg / image_b09786.jpg) */}
      <h2 className="text-xl font-semibold text-gray-800 mb-4 mt-8">All Courts</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
        {regularCourts.length > 0 ? (
          regularCourts.map((court) => (
            <CourtCard key={court.id} item={court} role={role} />
          ))
        ) : (
          <p className="col-span-full text-gray-500">No other courts found.</p>
        )}
      </div>
    </div>
  );
}