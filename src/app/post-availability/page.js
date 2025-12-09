"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function PostAvailability() {
  return (
    <div className="w-full bg-white p-6">
      {/* TOP HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl text-gray-900 font-bold">Post Availability</h2>

        <div className="flex gap-3">
          <button className="px-5 py-2 rounded-lg border text-gray-700 hover:bg-gray-100">
            Cancel
          </button>
          <button className="px-5 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700">
            Post
          </button>
        </div>
      </div>

      {/* CARD CONTAINER */}
      <div className="bg-white rounded-xl border p-6 shadow-sm">
        
        {/* TOP 3 INPUTS IN ROW */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {/* Time Slot */}
          <SelectBox label="Time Slot" placeholder="Select" />

          {/* Court */}
          <SelectBox label="Court" placeholder="Select" />

          {/* Game Type */}
          <SelectBox label="Game Type" placeholder="Select" />
        </div>

        {/* SECOND ROW */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {/* Skill Level */}
          <SelectBox label="Skill Level" placeholder="Select" />

          {/* Players Available */}
          <InputBox label="Players Available" placeholder="02" />
        </div>

        {/* DESCRIPTION */}
        <div>
          <label className="text-gray-700 font-medium">Description</label>
          <textarea
            className="mt-2 w-full shadow rounded-lg p-3 text-gray-700 h-32 outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Write here"
          />
        </div>

      </div>
    </div>
  );
}

function SelectBox({ label, placeholder }) {
  return (
    <div>
      <label className="text-gray-700 font-medium">{label}</label>
      <div className="relative mt-2">
        <select className="w-full shadow rounded-lg p-3 text-gray-700 appearance-none outline-none focus:ring-2 focus:ring-green-500">
          <option>{placeholder}</option>
        </select>
        <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3 top-4 pointer-events-none" />
      </div>
    </div>
  );
}

function InputBox({ label, placeholder }) {
  return (
    <div>
      <label className="text-gray-700 font-medium">{label}</label>
      <input
        className="mt-2 w-full shadow rounded-lg p-3 text-gray-700 outline-none focus:ring-2 focus:ring-green-500"
        placeholder={placeholder}
      />
    </div>
  );
}
