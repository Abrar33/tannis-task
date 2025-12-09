"use client";

import { X, User, Star } from "lucide-react";
import { useState } from "react";

const CommentsPanel = ({ open, onClose, username, comments = [] }) => {
  const [newComment, setNewComment] = useState("");
  const [allComments, setAllComments] = useState(comments);

  if (!open) return null;

  const handleSendRating = () => {
    if (!newComment.trim()) return;
    setAllComments([
      ...allComments,
      { name: "You", rating: 5, msg: newComment, time: "Just now" },
    ]);
    setNewComment("");
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-10"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full sm:w-[350px] bg-white shadow-2xl z-20 p-4 sm:p-5 flex flex-col animate-slide-left">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Comments for {username}</h2>
          <X className="w-6 h-6 cursor-pointer" onClick={onClose} />
        </div>

        {/* Comments List */}
        <div className="flex-1 overflow-y-auto flex flex-col gap-4 mb-4">
          {allComments.length > 0 ? (
            allComments.map((c, i) => (
              <div key={i} className="p-3 bg-gray-100 rounded-lg text-gray-700">
                {/* Top Row: Profile + Name + Badge */}
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 shrink-0">
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                      <User className="text-gray-600" />
                    </div>
                    <div className="absolute -top-1 -right-1 bg-blue-500 text-white w-4 h-4 text-[9px] font-bold rounded-full flex items-center justify-center">
                      3
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm truncate">
                      Zulfiqar{c.name}
                    </h4>

                    {/* Stars for rating */}
                    <div className="flex items-center text-yellow-500 text-xs mt-1">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star
                          key={j}
                          className={`w-3 h-3 ${
                            j < Math.floor(c.rating)
                              ? "fill-yellow-500"
                              : "fill-transparent stroke-yellow-500"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Comment Message */}
                <p className="mt-2 text-sm text-gray-700">
                  lorem ispusm sum{c.msg}
                </p>

                {/* Timestamp */}
                <p className="mt-1 text-xs text-gray-500">{c.time}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-sm">No comments available.</p>
          )}
        </div>

        {/* Input Box */}
        <div className="flex gap-2 items-center">
          <input
            type="text"
            placeholder="Write here..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <button
            onClick={handleSendRating}
            className="bg-green-500 p-2 rounded-lg hover:bg-green-600 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-white"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M2.94 2.94a1 1 0 011.32-.083l.094.083L17 15.586V9a1 1 0 112 0v10a1 1 0 01-1 1H8a1 1 0 110-2h6.586l-12-12z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Animation */}
      <style jsx>{`
        .animate-slide-left {
          animation: slideLeft 0.3s ease forwards;
        }
        @keyframes slideLeft {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
};
export default CommentsPanel;
