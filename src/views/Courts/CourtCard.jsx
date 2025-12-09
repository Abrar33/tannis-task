// src/components/CourtCard.jsx
"use client";

import { MapPin, Heart, Clock, DollarSign, Edit, Trash2 } from "lucide-react";
import Image from "next/image";
import defaultImage from "../../../public/images.jpg"; // Renamed for clarity

const CourtCard = ({ item, role = "user" }) => {
  const isAdmin = role === "admin";
console.log(role)
  return (
    <div
      className="
        bg-white 
        rounded-xl 
        border border-gray-200 
        shadow-md 
        transition-all 
        duration-200
        hover:shadow-lg 
        hover:scale-[1.02] 
        overflow-hidden
      "
    >
      {/* --- TOP ROW: IMAGE (Left) & CONTENT (Right) --- */}
      <div className="flex p-3 sm:p-4 gap-4 relative">
        {/* IMAGE CONTAINER */}
        <div
          className="
            relative 
            w-28 h-28 
            sm:w-32 sm:h-28 
            shrink-0 
            rounded-lg 
            overflow-hidden 
            shadow-sm
          "
        >
          <Image
            src={defaultImage}
            alt={`Court at ${item.title}`}
            fill
            sizes="150px"
            className="object-cover"
          />
        </div>

        {/* CONTENT (Title, Description, Tags) */}
        <div className="flex flex-col grow min-w-0">
          <h3 className="text-lg font-bold text-gray-900 leading-tight truncate">
            {item.title}
          </h3>

          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
            {item.description}
          </p>

          {/* TAGS & ICONS (Below Description) */}
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            {/* Location Tag (Green Bubble) */}
            <span className="flex items-center gap-1 text-xs bg-green-500 text-white px-2.5 py-1 rounded-full shadow-sm">
              <MapPin size={12} />
              {item.location}
            </span>

            {/* CONDITIONAL ACTION ICONS */}
            <div className="flex items-center gap-2 ml-auto">
              {/* Heart icon always visible */}
              <Heart
                size={18}
                className="fill-blue-500 text-blue-500 hover:fill-blue-700 cursor-pointer transition-colors"
              />

              {/* If Admin: Show Edit + Trash too */}
              {isAdmin && (
                <>
                  <Edit
                    size={18}
                    className="text-blue-500 hover:text-blue-700 cursor-pointer transition-colors"
                  />
                  <Trash2
                    size={18}
                    className="text-red-500 hover:text-red-700 cursor-pointer transition-colors"
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* --- FOOTER --- */}
      <div className="border-t border-gray-100 px-4 py-3 flex items-center justify-between text-xs text-gray-700">
        {/* Time */}
        <div className="flex items-center gap-1.5">
          <Clock size={15} className="text-gray-500" />
          <span className="font-semibold whitespace-nowrap">
            {item.isFlexible ? "Flexible" : item.time}
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-1.5">
          <DollarSign size={15} className="text-gray-500" />
          <span className="font-semibold whitespace-nowrap">
            {item.price === 0 ? "Free" : `$${item.price}`}
          </span>
        </div>

        {/* Location Detail */}
        <div className="flex items-center gap-1.5">
          <MapPin size={15} className="text-gray-500" />
          <span className="whitespace-nowrap truncate max-w-20">
            {item.location}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CourtCard;