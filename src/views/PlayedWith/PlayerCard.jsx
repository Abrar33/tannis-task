"use client";
import {
  Search,
  Filter,
  User,
  Star,
  Heart,
  MessageSquare,
  Timer,
  MapPin,
  Ban,
  Hand,
  MessageSquareQuote,
} from "lucide-react";
const PlayerCard = ({
  data,
  setShowBlockModal,
  setSelectedUser,
  setShowCommentsPanel,
  setSelectedComments,
}) => {
  return (
    <div
      key={data.id}
      className="shadow rounded-xl p-4 bg-white hover:shadow-md transition-all"
    >
      {/* Top Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
        <div className="flex items-start sm:items-center gap-3 flex-1">
          <div className="relative w-10 h-10 shrink-0">
            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
              <User className="text-gray-600" />
            </div>
            <div className="absolute -top-1 -right-1 bg-blue-500 text-white w-4 h-4 text-[9px] font-bold rounded-full flex items-center justify-center shadow">
              {data.rating}
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-semibold flex flex-wrap items-center gap-2">
              {data.name}
              {data.buddy && (
                <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-lg">
                  Buddy
                </span>
              )}
              {data.liked && (
                <span className="text-xs text-blue-500">Liked</span>
              )}
            </h3>

            <div className="flex items-center text-xs text-yellow-500 flex-wrap">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.floor(data.rating)
                      ? "fill-yellow-500"
                      : "fill-transparent stroke-yellow-500"
                  }`}
                />
              ))}
              <span className="ml-1 text-gray-500">({data.rating})</span>
            </div>
          </div>
        </div>

        {/* Icons */}
        <div className="flex gap-2 sm:gap-3 flex-wrap mt-2 sm:mt-0">
          <Ban
            className="w-5 h-5 cursor-pointer"
            onClick={() => {
              setSelectedUser(data.name);
              setShowBlockModal(true);
            }}
          />
          <Heart className="w-5 h-5" />
          <Hand className="w-5 h-5" />
          <MessageSquareQuote className="w-5 h-5" />
          <MessageSquare
            className="w-5 h-5 cursor-pointer"
            onClick={() => {
              setSelectedUser(data.name);
              setSelectedComments(data.comments);
              setShowCommentsPanel(true);
            }}
          />
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mt-3">
        <span className="flex items-center gap-1">
          <User className="w-4 h-4" /> {data.gender}
        </span>

        <span className="flex items-center gap-1">🎾 {data.type}</span>
      </div>

      {/* Time & Location */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-3 text-sm text-gray-600 gap-1 sm:gap-0">
        <span className="flex items-center gap-1">
          <Timer className="w-4 h-4" />
          Last played 2 days ago
        </span>

        <span className="flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          {data.location}
        </span>
      </div>
    </div>
  );
};
export default PlayerCard;
