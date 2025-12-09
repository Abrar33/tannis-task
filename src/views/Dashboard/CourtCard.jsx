// src/views/courts/CourtCard.jsx
"use client";

import Image from "next/image";
import {
  MapPin,
  Heart,
  Clock,
  DollarSign,
  Edit,
  User,
  Users,
} from "lucide-react";

// NOTE: You would typically define your Court type/interface here.
// const CourtCard = ({ court, layoutType }) => { ... }

const CourtCard = ({ court }) => {
  const {
    image,
    title,
    address,
    description,
    time,
    price,
    location,
    isLiked,
    tags,
    players,
    extraPlayers,
  } = court;

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 transition-shadow hover:shadow-xl">
      {/* Court Image */}
      <div className="w-full h-36 relative bg-gray-200">
        {/* NOTE: Replace the div below with a Next.js Image component when using actual images */}
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${image})` }}
        >
          {/* Placeholder content for the image */}
        </div>
      </div>

      <div className="p-4">
        {/* Title and Edit Button */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-800">{title}</h3>
          {/* Assuming an edit button is only for admins or owners */}
          {/* <Edit size={18} className="text-gray-400 hover:text-blue-500 cursor-pointer" /> */}
        </div>

        {/* Address/Location */}
        <p className="text-xs text-gray-500 mb-3 line-clamp-1">{address}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Description (Matching the History/All Courts view) */}
        {description && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {description}
          </p>
        )}

        {/* Player List (Round tags) */}
        <div className="flex items-center gap-1.5 mb-4 border-t border-gray-100 pt-3">
          {players.slice(0, 3).map((player, index) => (
            <span
              key={index}
              className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-700 truncate max-w-[80px]"
            >
              {player.split(" ")[0] +
                " " +
                player.split(" ")[1].charAt(0) +
                "."}
            </span>
          ))}
          {extraPlayers > 0 && (
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-500 text-white">
              +{extraPlayers}
            </span>
          )}
        </div>

        {/* Footer Icons & Buttons (Location, Like, Details) */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-3">
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Clock size={16} /> {time}
            </div>
            <div className="flex items-center gap-1">
              <DollarSign size={16} /> {price}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <Heart
                size={20}
                className={
                  isLiked ? "fill-red-500 text-red-500" : "text-gray-400"
                }
              />
            </button>
            <button className="flex items-center gap-1 bg-green-500 text-white px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-green-600 transition-colors">
              <MapPin size={16} /> Location
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CourtCard;
