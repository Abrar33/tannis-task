// src/views/chat/ChatSidebar.jsx
"use client";

import { useState } from 'react';
import { Search, MessageSquare, Users, Plus } from 'lucide-react';
import ChatPreviewItem from './ChatPreviewItem';

export default function ChatSidebar({ conversations, selectedConversation, onSelectConversation }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredConversations = conversations.filter(conv =>
    conv.user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header with New Chat/Group buttons */}
      <div className="flex justify-end p-4 border-b border-gray-200 bg-white">
        <button className="flex items-center gap-2 px-3 py-2 text-sm bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors mr-2">
          <MessageSquare size={16} /> New Chat
        </button>
        <button className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
          <Users size={16} /> New Group
        </button>
      </div>

      {/* Search Bar */}
      <div className="p-4 border-b border-gray-200 bg-white">
        <div className="relative">
          <input
            type="text"
            placeholder="Search"
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto bg-gray-100 p-2">
        {filteredConversations.length > 0 ? (
          filteredConversations.map((conv) => (
            <ChatPreviewItem
              key={conv.id}
              conversation={conv}
              isSelected={conv.id === selectedConversation}
              onSelect={() => onSelectConversation(conv.id)}
            />
          ))
        ) : (
          <p className="text-center text-gray-500 mt-8">No conversations found.</p>
        )}
      </div>
    </div>
  );
}