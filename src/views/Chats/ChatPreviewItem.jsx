// src/views/chat/ChatPreviewItem.jsx
"use client";

import Image from "next/image";
import { Star, Trash2, Pin, EllipsisVertical, User as UserIcon } from 'lucide-react';

export default function ChatPreviewItem({ conversation, isSelected, onSelect }) {
  const { user, status, lastMessage, time, unread } = conversation;

  return (
    <div
      className={`
        flex items-center p-3 mb-2 rounded-lg cursor-pointer transition-colors
        ${isSelected ? 'bg-green-100 border-l-4 border-green-500' : 'bg-white hover:bg-gray-50'}
        relative
      `}
      onClick={onSelect}
    >
      {/* User Avatar */}
      <div className="relative w-12 h-12 flex-shrink-0">
        {/* Placeholder for avatar */}
        <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
            {/* Replace with actual Image component if user.avatar exists */}
            <UserIcon size={24} className="text-gray-500" />
        </div>
        {unread && (
          <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
        )}
      </div>

      {/* Conversation Details */}
      <div className="ml-3 flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-base font-semibold truncate">{user.name}</h3>
          <span className="text-xs text-gray-500 ml-2">{time}</span>
        </div>

        {/* Rating and Status Tag */}
        <div className="flex items-center gap-2 mb-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={14} 
                className={`${i < user.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
              />
            ))}
          </div>
          {status && (
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              status === 'Buddy' ? 'bg-blue-100 text-blue-700' : 
              status === 'Liked' ? 'bg-pink-100 text-pink-700' :
              'bg-gray-100 text-gray-700'
            }`}>
              {status}
            </span>
          )}
        </div>
        
        {/* Last Message Preview (hidden on smaller screens if too wide) */}
        {/* <p className="text-sm text-gray-500 truncate">{lastMessage}</p> */}
      </div>

      {/* Action Icons (Trash, Pin, Options) */}
      <div className="flex items-center space-x-2 ml-3 flex-shrink-0">
        <button className="p-1 rounded-full hover:bg-gray-200 transition-colors">
          <Trash2 size={16} className="text-gray-500" />
        </button>
        <button className="p-1 rounded-full hover:bg-gray-200 transition-colors">
          <Pin size={16} className="text-gray-500" />
        </button>
        <button className="p-1 rounded-full hover:bg-gray-200 transition-colors">
          <EllipsisVertical size={16} className="text-gray-500" />
        </button>
      </div>
    </div>
  );
}