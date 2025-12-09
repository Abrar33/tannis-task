// src/views/chat/CreateGroupChat.jsx
"use client";

import { useState } from 'react';
import { Search, Trash2, Plus, ArrowLeft,User2, User, Star } from 'lucide-react';
import UserListItem from '../Settings/UsersListItems';
// Reuse the UserListItem from settings

// --- DUMMY DATA ---
// Data representing all available friends
const dummyAllFriends = [
  { id: 1, name: "Zulfiqar A.", rating: 5, status: 'Buddy' },
  { id: 2, name: "Maria B.", rating: 4, status: 'Liked' },
  { id: 3, name: "David C.", rating: 5, status: null },
  { id: 4, name: "John D.", rating: 3, status: 'Buddy' },
  { id: 5, name: "Jane E.", rating: 5, status: 'Liked' },
  { id: 6, name: "Peter F.", rating: 4, status: null },
];

export default function CreateGroupChat() {
  const [groupName, setGroupName] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [addedFriendIds, setAddedFriendIds] = useState([]);

  // Filtered lists
  const addedFriends = dummyAllFriends.filter(f => addedFriendIds.includes(f.id));
  const availableFriends = dummyAllFriends.filter(f => !addedFriendIds.includes(f.id));

  const filteredAvailableFriends = availableFriends.filter(f =>
    f.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- Handlers ---
  const handleAddFriend = (id) => {
    setAddedFriendIds(prev => [...prev, id]);
  };

  const handleRemoveFriend = (id) => {
    setAddedFriendIds(prev => prev.filter(friendId => friendId !== id));
  };

  const handleCreateGroup = () => {
    if (!groupName.trim()) {
      alert("Please enter a group name.");
      return;
    }
    if (addedFriendIds.length === 0) {
      alert("Please add at least one friend to the group.");
      return;
    }
    
    console.log("Creating Group:", {
      groupName,
      members: addedFriendIds
    });
    // Add API call logic here...
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      
      {/* Header Bar */}
      <div className="flex justify-between items-center pb-4 border-b border-gray-200 mb-6">
        <div className="flex items-center text-xl font-bold text-gray-800">
          <button onClick={() => console.log('Go back')} className="mr-3 p-1 rounded-full hover:bg-gray-200">
            <ArrowLeft size={24} />
          </button>
          Create Group Chat
        </div>
        <button
          onClick={handleCreateGroup}
          className="px-4 py-2 bg-green-500 text-white font-semibold rounded-lg shadow hover:bg-green-600 transition-colors"
        >
          Create Group
        </button>
      </div>

      {/* Group Name Input */}
      <div className="mb-8 max-w-sm">
        <label htmlFor="groupName" className="text-sm font-medium text-gray-700 block mb-1">
          Group Name
        </label>
        <input
          id="groupName"
          type="text"
          value={groupName}
          onChange={(e) => setGroupName(e.target.value)}
          placeholder="Enter Group Name"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Search Bar */}
      <div className="mb-6 relative max-w-sm">
        <input
          type="text"
          placeholder="Search Friends"
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
      </div>

      {/* --- Added Friends Section --- */}
      <h2 className="text-lg font-bold text-gray-800 mb-3">Added Friends ({addedFriends.length})</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-10">
        {addedFriends.length > 0 ? (
          addedFriends.map((friend) => (
            <UserSelectionItem 
                key={friend.id} 
                user={friend} 
                actionIcon={Trash2}
                actionClass="bg-red-100 text-red-600 hover:bg-red-200"
                onAction={() => handleRemoveFriend(friend.id)}
            />
          ))
        ) : (
          <p className="col-span-full text-gray-500">No friends added to the group yet.</p>
        )}
      </div>

      {/* --- All Friends Section --- */}
      <h2 className="text-lg font-bold text-gray-800 mb-3">All Friends ({filteredAvailableFriends.length})</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4">
        {filteredAvailableFriends.length > 0 ? (
          filteredAvailableFriends.map((friend) => (
            <UserListItem 
                key={friend.id} 
                user={friend} 
                actionIcon={Plus}
                actionClass="bg-green-500 text-white hover:bg-green-600"
                onAction={() => handleAddFriend(friend.id)}
            />
          ))
        ) : (
          <p className="col-span-full text-gray-500">No friends available.</p>
        )}
      </div>
      
    </div>
  );
}

// --- Reusable Component for Friend Selection Row ---
const UserSelectionItem = ({ user, actionIcon: Icon, actionClass, onAction }) => {
    const statusClass = 
        user.status === 'Buddy' ? 'bg-blue-100 text-blue-700' : 
        user.status === 'Liked' ? 'bg-pink-100 text-pink-700' :
        'bg-gray-100 text-gray-700';
        
    return (
        <div className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm border border-gray-200">
            
            <div className="flex items-center min-w-0">
                {/* Avatar Placeholder */}
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                    <User size={20} className="text-gray-500" />
                </div>
                
                {/* Name, Rating, Status */}
                <div className="ml-3 min-w-0">
                    <h3 className="text-base font-semibold truncate">{user.name}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                        <div className="flex">
                            {[...Array(5)].map((_, i) => (
                                <Star 
                                    key={i} 
                                    size={14} 
                                    className={`${i < user.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                                />
                            ))}
                        </div>
                        {user.status && (
                            <span className={`text-xs px-2 py-0.5 rounded-full ${statusClass}`}>
                                {user.status}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Action Button */}
            <button 
                onClick={onAction}
                className={`flex-shrink-0 p-2 rounded-full transition-colors ${actionClass}`}
            >
                <Icon size={18} />
            </button>
        </div>
    );
};