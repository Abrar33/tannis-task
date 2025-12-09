// src/views/chat/ChatMessageArea.jsx
"use client";

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Send, Smile, Paperclip, Phone, Video, Info, User as UserIcon } from 'lucide-react';
import ChatMessageBubble from './ChatMessageBubble';

export default function ChatMessageArea({ messages, selectedConversationData }) {
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef(null);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (inputMessage.trim()) {
      // In a real app, you'd send this to a backend/websocket
      console.log("Sending message:", inputMessage);
      setInputMessage('');
      // Simulate adding message (if no backend)
      // messages.push({ id: Date.now(), senderId: 'me', text: inputMessage, time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }), isMe: true });
    }
  };

  if (!selectedConversationData) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500 text-xl bg-gray-100">
        Select a chat to start messaging.
      </div>
    );
  }

  const { user } = selectedConversationData;

  return (
    <div className="flex flex-col h-full bg-gray-100">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center">
          <div className="relative w-10 h-10 mr-3">
             {/* Placeholder for avatar */}
            <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                <UserIcon size={20} className="text-gray-500" />
            </div>
          </div>
          <h2 className="text-lg font-semibold">{user.name}</h2>
        </div>
        <div className="flex items-center space-x-4">
          <Phone size={20} className="text-gray-500 cursor-pointer hover:text-green-600 transition-colors" />
          <Video size={20} className="text-gray-500 cursor-pointer hover:text-green-600 transition-colors" />
          <Info size={20} className="text-gray-500 cursor-pointer hover:text-green-600 transition-colors" />
        </div>
      </div>

      {/* Messages Display Area */}
      <div className="flex-1 p-6 overflow-y-auto custom-scrollbar"> {/* Added custom-scrollbar for styling */}
        {messages.map((message) => (
          <ChatMessageBubble key={message.id} message={message} />
        ))}
        <div ref={messagesEndRef} /> {/* Scroll target */}
      </div>

      {/* Message Input */}
      <div className="p-4 bg-white border-t border-gray-200 shadow-inner">
        <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
          <Smile size={24} className="text-gray-500 cursor-pointer hover:text-green-600 transition-colors" />
          <Paperclip size={24} className="text-gray-500 cursor-pointer hover:text-green-600 transition-colors" />
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 p-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
          />
          <button type="submit" className="p-3 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors">
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}