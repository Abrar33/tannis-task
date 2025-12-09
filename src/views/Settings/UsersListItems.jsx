// src/components/UserListItem.jsx
"use client";

import Image from "next/image";
import { Star, User } from "lucide-react";

const UserListItem = ({ user, type }) => {
  const isBlocked = type === 'blocked';
  const isUsers = type === 'users';
  
  // Determine button text and color based on type
  const actionButtonText = isBlocked ? "Restore" : "Remove";
 

  return (
    // PRIMARY CHANGE: Use 'flex' and 'items-center' for horizontal alignment
    // The previous 'text-center' and 'flex-col' are removed.
    <div className="
        bg-white 
        rounded-xl 
        shadow-sm 
        p-4 
        flex 
        items-center 
        justify-between {/* Ensures space between details and buttons */}
        border 
        border-gray-200
        w-full
      "
    >
      
      {/* 1. Avatar and Details (Left/Center Group) */}
      <div className="flex items-center min-w-0"> {/* Use min-w-0 to allow truncation */}
        
        {/* Avatar */}
        <div className="relative w-12 h-12 flex-shrink-0"> {/* Smaller avatar for list view */}
          {/* Placeholder for Profile Picture */}
          <div className="w-full h-full rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
            {/* If using Image, ensure path is correct. Using lucide User for placeholder: */}
            <User size={24} className="text-gray-500" /> 
          </div>
        </div>
        
        {/* Name and Rating */}
        <div className="ml-4 flex flex-col items-start min-w-0">
          <h3 className="text-base font-semibold text-gray-800 truncate max-w-[150px] sm:max-w-full">
            {user.name}
          </h3>

          {/* Rating Stars */}
          <div className="flex my-0.5">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={14} 
                className={`cursor-pointer ${i < user.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
              />
            ))}
          </div>
        </div>
      </div>
      
      {/* 2. Actions (Right Group) */}
      <div className="flex gap-2 flex-shrink-0 ml-auto"> {/* Pushed to the right */}
        <button className="
            py-2 
            px-3 
            rounded-lg 
            font-medium 
            text-gray-800 
            bg-gray-100 
            hover:bg-gray-200 
            transition-colors 
            text-sm 
            whitespace-nowrap
          "
        >
          View Profile
        </button>
        <button className={`
            py-2 
            px-3 
            rounded-lg 
            font-semibold 
            text-white 
            transition-colors 
            text-sm 
            whitespace-nowrap 
            bg-[#1AB06E]
          `}
        >
          {/* Conditional button text as before */}
          {isUsers && user.status === 'active' ? 'Remove' : actionButtonText}
        </button>
      </div>
    </div>
  );
};

export default UserListItem;