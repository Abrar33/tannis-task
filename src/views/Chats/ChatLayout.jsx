// src/views/chat/ChatLayout.jsx
"use client";

import { useState } from 'react';
import ChatSidebar from './ChatSidebar';
import ChatMessageArea from './ChatMessageArea';

// Dummy data for conversations and messages (for demonstration)
const dummyConversations = [
  {
    id: 'conv1',
    user: { id: 'u1', name: 'Zulfiqar A.', avatar: '/avatars/zulfiqar.jpg', rating: 5 },
    status: 'Buddy',
    lastMessage: 'Potter ipsum wand elf parchment wingardium.',
    time: '12:00 PM',
    unread: true,
  },
  {
    id: 'conv2',
    user: { id: 'u2', name: 'Zulfiqar A.', avatar: '/avatars/zulfiqar.jpg', rating: 4 },
    status: 'Liked',
    lastMessage: 'You have been nugged XYZ',
    time: 'Yesterday',
    unread: false,
  },
  {
    id: 'conv3',
    user: { id: 'u3', name: 'Zulfiqar A.', avatar: '/avatars/zulfiqar.jpg', rating: 5 },
    status: null,
    lastMessage: 'Hello there!',
    time: 'Mon',
    unread: false,
  },
  {
    id: 'conv4',
    user: { id: 'u4', name: 'John Doe', avatar: '/avatars/john.jpg', rating: 3 },
    status: 'Friend',
    lastMessage: 'See you on court!',
    time: 'Sat',
    unread: false,
  },
];

const dummyMessages = {
  'conv1': [
    { id: 'msg1', senderId: 'u1', text: 'Potter ipsum wand elf parchment wingardium.', time: '12:00 PM', isMe: false },
    { id: 'msg2', senderId: 'me', text: 'Potter ipsum wand elf parchment wingardium.', time: '12:01 PM', isMe: true },
    { id: 'msg3', senderId: 'u1', text: 'You have been nugged XYZ', time: '12:00 PM', isMe: false, action: 'nug back' },
    // More messages can be added here
  ],
  'conv2': [
    { id: 'msg4', senderId: 'u2', text: 'Hey, how are you?', time: '10:00 AM', isMe: false },
    { id: 'msg5', senderId: 'me', text: 'I am good, thanks!', time: '10:05 AM', isMe: true },
  ],
};


export default function ChatLayout() {
  const [selectedConversation, setSelectedConversation] = useState(dummyConversations[0]?.id || null);

  const currentMessages = selectedConversation 
    ? dummyMessages[selectedConversation] || [] 
    : [];

  return (
    <div className="flex h-screen bg-gray-50 text-gray-800">
      
      {/* Sidebar for Conversations */}
      <div className="w-80 border-r border-gray-200 bg-white flex flex-col">
        <ChatSidebar 
          conversations={dummyConversations} 
          selectedConversation={selectedConversation}
          onSelectConversation={setSelectedConversation}
        />
      </div>

      {/* Main Message Area */}
      <div className="flex-1 flex flex-col">
        <ChatMessageArea 
          messages={currentMessages} 
          selectedConversationData={dummyConversations.find(c => c.id === selectedConversation)}
        />
      </div>
    </div>
  );
}