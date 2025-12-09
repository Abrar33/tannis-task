"use client";

import { useState } from "react";

import CommentsPanel from "@/components/commentsPanel";
import PlayedWithHeader from "./PlayedWithHeader";
import PlayerCard from "./PlayerCard";
import { useGetPlayedWithQuery } from "@/markApi/PlayedWithApi";

const PlayedWithView = () => {
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showCommentsPanel, setShowCommentsPanel] = useState(false);
  const [selectedComments, setSelectedComments] = useState([]);

  // 💡 1. Rename 'data' from the hook to 'playedWithData' to prevent shadowing.
  const { data: playedWithData, isLoading } = useGetPlayedWithQuery();

  // Log the new variable name
  console.log("hu", playedWithData, isLoading);

  // 💡 2. Define the data array to map over, handling the loading state.
  // Use the API data if available, otherwise use the local dummy data as a fallback (or an empty array).
  const playersToDisplay = playedWithData;

  // You can optionally show a loading state
  if (isLoading) {
    return <div className="p-4 text-center">Loading players...</div>;
  }
  return (
    <div className="w-full text-black p-4 sm:p-5 rounded-xl shadow-sm relative">
      {/* Header */}
      <PlayedWithHeader />

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {playersToDisplay.map((data) => (
          <PlayerCard
            data={data}
            key={data.id}
            setShowBlockModal={setShowBlockModal}
            setSelectedUser={setSelectedUser}
            setShowCommentsPanel={setShowCommentsPanel}
            setSelectedComments={setSelectedComments}
          />
        ))}
      </div>

      {/* BLOCK MODAL */}
      {showBlockModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-10 p-4">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-[400px] text-center">
            <h2 className="text-lg font-semibold mb-4">
              Block {selectedUser}?
            </h2>

            <p className="text-gray-600 text-sm mb-6">
              Are you sure you want to block <b>{selectedUser}</b>?
            </p>

            <div className="flex flex-col sm:flex-row justify-between gap-3">
              <button
                onClick={() => setShowBlockModal(false)}
                className="flex-1 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  alert(`${selectedUser} blocked!`);
                  setShowBlockModal(false);
                }}
                className="flex-1 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
              >
                Block
              </button>
            </div>
          </div>
        </div>
      )}

      {/* COMMENTS PANEL */}
      {showCommentsPanel && (
        <CommentsPanel
          open={showCommentsPanel}
          onClose={() => setShowCommentsPanel(false)}
          username={selectedUser}
          comments={selectedComments}
        />
      )}
    </div>
  );
};
export default PlayedWithView;
