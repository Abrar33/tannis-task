// src/components/PreferenceTab.jsx
"use client";

import { ChevronDown } from "lucide-react";

// Dummy data matching the image
const dummyPreferences = {
  format: "Singles",
  whatsappNumber: "+9232245403565",
  preferenceCourts: "Round Rock Tennis Court",
  skillLevel: "Professional",
  whatWouldYouLike: "Tennis",
  contactChoices: "Tennis", // Assuming this is a sport choice
};

const PreferenceTab = () => {
  return (
    <div className="p-0">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
        {/* Row 1 */}
        <PreferenceSelect
          label="Format"
          value={dummyPreferences.format}
          options={["Singles", "Doubles"]}
        />
        <PreferenceSelect
          label="Format" // Duplicate label in image
          value={dummyPreferences.format}
          options={["Singles", "Doubles"]}
        />
        <PreferenceSelect
          label="WhatsApp Number"
          value={dummyPreferences.whatsappNumber}
          isInput={true}
        />
        <PreferenceSelect
          label="Preference Courts"
          value={dummyPreferences.preferenceCourts}
          options={["Round Rock Tennis Court", "Another Court"]}
        />

        {/* Row 2 */}
        <PreferenceSelect
          label="Skill Level"
          value={dummyPreferences.skillLevel}
          options={["Beginner", "Intermediate", "Professional"]}
        />
        <PreferenceSelect
          label="What Would You Like to Do"
          value={dummyPreferences.whatWouldYouLike}
          options={["Tennis", "Lessons", "Matches"]}
        />
        <PreferenceSelect
          label="Contact Choices"
          value={dummyPreferences.contactChoices}
          options={["Tennis", "Email", "Phone"]}
        />
      </div>
    </div>
  );
};

// Reusable component for the select/input fields
const PreferenceSelect = ({ label, value, options = [], isInput = false }) => {
  return (
    <div className="relative border shadow  rounded-lg p-3 pt-2">
      <div className="text-xs text-gray-500 mb-1">{label}</div>
      <div className="flex justify-between items-center">
        <span className="text-base font-medium text-gray-800">{value}</span>

        {!isInput && (
          <ChevronDown size={16} className="text-gray-500 cursor-pointer" />
        )}
        {/* Hidden select/input element for actual functionality */}
        <select className="absolute inset-0 opacity-0 cursor-pointer">
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default PreferenceTab;
