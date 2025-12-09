// src/views/chat/ChatMessageBubble.jsx
"use client";

import React from 'react';
import { MessageSquare } from 'lucide-react';

export default function ChatMessageBubble({ message }) {
  const { text, time, isMe, action } = message;

  return (
    <div className={`flex mb-4 ${isMe ? 'justify-end' : 'justify-start'}`}>
      <div className={`
        max-w-[70%] p-3 rounded-xl relative 
        ${isMe 
          ? 'bg-green-500 text-white rounded-br-none' 
          : 'bg-white text-gray-800 rounded-bl-none border border-gray-200'
        }
      `}>
        <p className="text-sm leading-snug">{text}</p>
        {action && (
            <div className="flex items-center justify-between text-xs mt-2 px-3 py-1 rounded-full bg-yellow-400 text-black">
                You have been nugged <span className="font-bold ml-1 mr-2">XYZ</span>
                <button className="ml-2 px-3 py-1 bg-yellow-500 rounded-full font-semibold hover:bg-yellow-600 transition-colors">
                    {action}
                </button>
            </div>
        )}
        <span className={`block text-xs mt-1 ${isMe ? 'text-green-100' : 'text-gray-500'} text-right`}>
          {time}
        </span>
      </div>
    </div>
  );
}