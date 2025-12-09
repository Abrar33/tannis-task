const SidebarCourtItem = ({ court }) => {
  const { title, location, tags } = court;

  // We only need the city/state part of the title for the header
  const courtTitle = title.split(",")[0].trim();

  return (
    <div className="mb-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
      {/* Title and Player Count (e.g., Round Rock +103) */}
      <div className="flex justify-between items-center mb-1">
        <h4 className="text-base font-bold text-gray-800 truncate">
          {courtTitle}
        </h4>
        <span className="text-sm font-semibold text-green-600">+103</span>{" "}
        {/* Hardcoded count based on image */}
      </div>

      {/* Address */}
      <p className="text-xs text-gray-500 mb-3 line-clamp-2">{location}</p>

      {/* Tags/Badges */}
      <div className="flex flex-wrap gap-2 mb-3">
        {tags.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Player Avatars */}
      <div className="flex items-center gap-1.5 border-t border-gray-100 pt-3">
        {/* Simplified Player Rendering (Just names/avatars) */}
        {court.players.slice(0, 3).map((player, index) => (
          <span
            key={index}
            className="text-xs font-semibold text-gray-700 truncate max-w-[60px]"
          >
            {player.split(" ")[0] + " " + player.split(" ")[1].charAt(0) + "."}
          </span>
        ))}
        {court.extraPlayers > 0 && (
          <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-500 text-white">
            +{court.extraPlayers}
          </span>
        )}
      </div>
    </div>
  );
};
export default SidebarCourtItem;
