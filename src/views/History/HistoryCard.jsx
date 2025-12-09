"use client";

import { MapPin, Heart, Clock, DollarSign } from "lucide-react";
import Image from "next/image";
import images from "../../../public/images.jpg";
const HistoryCard = ({ item }) => {
  return (
    <div
      className="
      bg-white 
      rounded-2xl 
      border border-gray-100 
      shadow-sm 
      hover:shadow-lg 
      hover:-translate-y-1 
      transition-all 
      overflow-hidden
    "
    >
      {/* TOP ROW */}
      <div className="flex p-4 gap-4">
        {/* IMAGE */}
        <div
          className="
          relative 
          w-28 h-28 
          sm:w-40 sm:h-32 
          rounded-xl 
          overflow-hidden 
          shadow-sm
        "
        >
          <Image src={images} alt="Court" fill className="object-cover" />
        </div>

        {/* CONTENT */}
        <div className="flex flex-col grow min-w-0">
          <h3 className="text-lg font-semibold text-gray-800 truncate">
            {item.title}
          </h3>

          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
            {item.description}
          </p>

          {/* TAGS */}
          <div className="flex gap-2 mt-3 flex-wrap">
            <span className="flex items-center gap-1 text-xs bg-green-600 text-white px-2.5 py-1 rounded-full">
              <MapPin size={12} />
              {item.location}
            </span>

            {item.liked && (
              <span className="flex items-center gap-1 text-xs bg-rose-100 text-rose-600 px-2.5 py-1 rounded-full">
                <Heart size={12} className="fill-rose-500" />
                Liked
              </span>
            )}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      {/* FOOTER */}
      <div className="border-t border-gray-100 px-4 py-3 flex items-center justify-between text-sm flex-wrap gap-3">
        <div className="flex items-center gap-1.5 text-gray-700">
          <Clock size={15} className="text-gray-400" />
          {item.flexible ? "Flexible" : item.time}
        </div>

        <div className="flex items-center gap-1.5 text-gray-700">
          <DollarSign size={15} className="text-gray-400" />
          {item.price === 0 ? "Free" : `$${item.price}`}
        </div>

        {/* Location full text, no cutoff */}
        <div className="flex items-center gap-1.5 text-gray-700">
          <MapPin size={15} className="text-gray-400" />
          <span className="whitespace-nowrap">{item.location}</span>
        </div>
      </div>
    </div>
  );
};
export default HistoryCard;
