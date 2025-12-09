
import {
  Heart,
  MessageSquare,
  MapPin,
  User,
  Star,
  Timer,
} from "lucide-react";

export default function PlayerCard({key, data }) {
  return (
    <div className="shadow rounded-xl p-4 bg-white hover:shadow-md transition-all">
      {/* Top Row */}
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
         <div className="relative w-10 h-10">
  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
    <User className="text-gray-600" />
  </div>
  <div className="absolute -top-1 -right-1 bg-blue-500 text-white w-4 h-4 text-[9px] font-bold rounded-full flex items-center justify-center shadow">
    4.8
  </div>
</div>
     <div>
            <h3 className="font-semibold flex items-center gap-2">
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

          <div className="flex items-center text-xs text-yellow-500">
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

        <div className="flex gap-3 text-gray-500">
          <Heart className="w-5 h-5" />
          <MessageSquare className="w-5 h-5" />
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm mt-2">{data.text}</p>

      {/* Tags Row */}
      <div className="flex items-center gap-4 text-sm text-gray-500 mt-3">
        <span className="flex items-center gap-1">
          <User className="w-4 h-4" /> {data.gender}
        </span>

        <span className="flex items-center gap-1">
          🎾 {data.type}
        </span>
      </div>

      {/* Time & Location */}
      <div className="flex items-center justify-between mt-3 text-sm text-gray-600">
        <span className="flex items-center gap-1">
          <Timer className="w-4 h-4" />
          {data.time}
        </span>

        <span className="flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          {data.location}
        </span>
      </div>
    </div>
  );
}
