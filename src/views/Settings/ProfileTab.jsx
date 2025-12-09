// src/components/ProfileTab.jsx
"use client";

import Image from "next/image";
import { Edit } from "lucide-react";

// Dummy data matching the image
const dummyProfile = {
  firstName: "Ajwad",
  lastName: "Imtaar",
  email: "ZulfiqarA@gmail.com",
  password: "********",
  skillLevel: "Professional",
  totalGamesPlayed: 100,
  totalTournament: 100,
  avatar: "/path/to/profile/image.jpg", // Replace with your actual image path
};

const ProfileTab = () => {
  return (
    <div className="p-0">
      {/* Statistics and Avatar Row */}
      <div className="flex items-start justify-between bg-white rounded-xl p-6 mb-8 border border-gray-100">
        {/* Avatar and Edit Icon */}
        <div className="flex items-center">
          <div className="relative w-24 h-24 mr-6">
            {/* Placeholder circle for the avatar */}
            <div className="w-full h-full rounded-full bg-gray-200 overflow-hidden">
              {/* You would use the Image component here if you had the path */}
              <Image
                src={dummyProfile.avatar}
                alt="Profile Picture"
                fill
                className="object-cover"
              />
            </div>
            {/* Edit Icon Overlay */}
            <div className="absolute bottom-0 right-0 p-1 bg-green-500 rounded-full cursor-pointer border-4 border-white">
              <Edit size={16} className="text-white" />
            </div>
          </div>

          {/* Skill Level (Added below the picture based on visual flow) */}
        </div>

        {/* Statistics */}
        <div className="flex space-x-12 text-center">
          <div className="shadow p-4 rounded-2xl">
            <div className="text-sm font-medium  text-gray-500">
              Total Games Played
            </div>
            <div className="text-4xl font-extrabold text-gray-800 mt-1">
              {dummyProfile.totalGamesPlayed}
            </div>
          </div>
          <div className="shadow p-4 rounded-2xl">
            <div className="text-sm font-medium text-gray-500">
              Total Tournament
            </div>
            <div className="text-4xl font-extrabold text-gray-800 mt-1">
              {dummyProfile.totalTournament}
            </div>
          </div>
        </div>
      </div>

      {/* Profile Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-x-4 gap-y-6">
        {/* Row 1: First Name, Last Name, Email, Password */}
        <ProfileField
          label="First Name"
          value={dummyProfile.firstName}
          editable={true}
        />
        <ProfileField
          label="Last Name"
          value={dummyProfile.lastName}
          editable={true}
        />
        <ProfileField
          label="Email Address"
          value={dummyProfile.email}
          editable={false}
        />
        <ProfileField
          label="Password"
          value={dummyProfile.password}
          editable={false}
          isPassword={true}
        />

        {/* Row 2 (Redundant fields in image, keeping for structure): Skill Level, Email Address (again) */}
        <ProfileField
          label="Skill Level"
          value={dummyProfile.skillLevel}
          editable={false}
        />
        <ProfileField
          label="Last Name"
          value={dummyProfile.lastName}
          editable={true}
        />
        <ProfileField
          label="Email Address"
          value={dummyProfile.email}
          editable={false}
        />
      </div>
    </div>
  );
};
// Reusable component for the input fields
const ProfileField = ({ label, value, editable, isPassword }) => {
  return (
    <div className="shadow rounded border-gray-300 p-2 relative">
      <div className="text-xs text-gray-500 mb-1">{label}</div>
      <div className="flex justify-between items-center">
        <span className="text-base font-medium text-gray-800">
          {isPassword ? "********" : value}
        </span>

        {editable && (
          <Edit size={16} className="text-gray-500 cursor-pointer ml-2" />
        )}

        {isPassword && (
          <button className="text-green-600 text-xs font-semibold ml-auto">
            Forget Password
          </button>
        )}
      </div>
    </div>
  );
};
export default ProfileTab;
