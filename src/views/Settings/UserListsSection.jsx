// src/components/UsersListContainer.jsx
"use client";

import { useState } from "react";
import { Search, Filter } from "lucide-react";
import UserListItem from "./UsersListItems";
 // Import the item component

// Dummy Data (mixed for testing both tabs)
const dummyUsers = [
  { id: 1, name: "Zulfiqar A.", rating: 5, status: 'active' },
  { id: 2, name: "Maria B.", rating: 4, status: 'active' },
  { id: 3, name: "David C.", rating: 5, status: 'blocked' },
  { id: 4, name: "Zulfiqar A.", rating: 5, status: 'active' },
  { id: 5, name: "Zulfiqar A.", rating: 5, status: 'blocked' },
  { id: 6, name: "Jane Doe.", rating: 3, status: 'active' },
];

/**
 * Container component for the Users and Blocked tabs.
 * @param {string} type - 'users' or 'blocked'.
 */
const UsersListSection = ({ type }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const isBlockedTab = type === 'blocked';
  
  // Filter based on tab type and search term
  const filteredUsers = dummyUsers.filter(user => 
    (isBlockedTab ? user.status === 'blocked' : user.status === 'active') &&
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-0">
      
      {/* Search and Filter Row */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-3 items-center">
          <div className="relative">
            <input
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 pl-10 w-64 text-gray-700 shadow-sm focus:ring-blue-500 focus:border-blue-500"
            />
            <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 transform -translate-y-1/2" />
          </div>
          <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 shadow-sm">
            <Filter className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* User Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-2">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <UserListItem key={user.id} user={user} type={type} />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No users found {isBlockedTab ? 'in your blocked list.' : 'matching your search.'}
          </p>
        )}
      </div>
    </div>
  );
};

export default UsersListSection;