// src/components/SettingsLayout.jsx
"use client";

import { useState } from "react";
import {
  Settings,
  User,
  List,
  DollarSign,
  Lock,
  Heart,
  Users, // Used for the sidebar icon
  MessageSquare, // Used for the chat icon
  Bell, // Used for the notification icon
} from "lucide-react";
import ProfileTab from "./ProfileTab"; // Will be created next
import PreferenceTab from "./PreferenceTab"; // Will be created next
import SubscriptionTab from "./SubscriptionTab";
import UsersListSection from "./UserListsSection";

// You'll integrate this into your main layout
const sidebarNavItems = [
  { icon: Users, label: "Courts", active: false },
  { icon: List, label: "History", active: false },
  { icon: MessageSquare, label: "Chat", active: false },
  { icon: Bell, label: "Notifications", active: false },
  { icon: Settings, label: "Settings", active: true }, // Highlighted item
];

const settingTabs = [
  { key: "profile", label: "Profile" },
  { key: "preference", label: "Preference" },
  { key: "subscription", label: "Subscription" },
  { key: "users", label: "users" },

  { key: "blocked", label: "Blocked" },
];

const SettingsLayout = () => {
  const [activeTab, setActiveTab] = useState("profile");

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return <ProfileTab />;
      case "preference":
        return <PreferenceTab />;
      case "subscription":
        return <SubscriptionTab />;
      case "users":
        return <UsersListSection type="users" />;
      case "blocked":
        return <UsersListSection type="blocked" />;
      default:
        return <ProfileTab />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* 2. Main Content Area */}
      <div className="flex-1 overflow-y-auto p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Settings</h1>

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200 mb-8">
          {settingTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`pb-3 px-4 text-lg font-medium transition-colors 
                ${
                  activeTab === tab.key
                    ? "text-green-600 border-b-2 border-green-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dynamic Content */}
        {renderContent()}
      </div>
    </div>
  );
};
export default SettingsLayout;
