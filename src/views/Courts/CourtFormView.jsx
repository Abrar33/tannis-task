// src/views/CourtFormView.jsx
"use client";

import { useState, useEffect } from "react";
import {
  MapPin,
  Clock,
  Pencil,
  Trash2,
  Image as ImageIcon,
  Loader2,
} from "lucide-react";

// --- DUMMY DATA ---
const defaultCourtData = {
  id: null,
  title: "New Court Location",
  description: "",
  contact: "",
  type: "Public",
  fee: "Free",
  timings: "Open 24/7",
  location: "",
  imageUrl:
    "https://images.unsplash.com/photo-1587049352846-4c4d3b6f5f6e?auto=format&fit=crop&w=1200&q=80",
};

// --- HELPER COMPONENT: DetailField (Conditional Rendering) ---
const DetailField = ({
  label,
  icon,
  value,
  name,
  onChange,
  isEditable,
  rawValue,
  type = "text",
}) => {
  // Determine the value to display/edit
  const displayValue =
    name === "fee" && !isEditable
      ? value?.toLowerCase() === "free" || value === "0"
        ? "Free"
        : `$${value}`
      : value;

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border">
      <p className="text-gray-500 flex items-center gap-1 text-sm">
        {icon} {label}
      </p>

      {isEditable ? (
        // EDIT MODE: Render an input field for editing
        <input
          name={name}
          type={type}
          value={rawValue || value} // Use rawValue if provided (e.g., raw fee number)
          onChange={onChange}
          className="w-full font-semibold mt-1 p-0 border-none bg-transparent focus:ring-green-500 focus:border-green-500"
        />
      ) : (
        // VIEW MODE: Render read-only text
        <p
          className={`font-semibold mt-1 ${
            name === "fee" ? "text-green-600" : ""
          }`}
        >
          {displayValue || "N/A"}
        </p>
      )}
    </div>
  );
};

// --- MAIN COMPONENT ---
export default function CourtFormView({ courtData, role = "user" }) {
  const isEditing = !!courtData?.id;
  const isAdmin = role === "admin";
  const isFormMode = isAdmin; // Admin means form/edit mode

  const [formData, setFormData] = useState(courtData || defaultCourtData);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  useEffect(() => {
    setIsDataLoaded(true);
    if (courtData) {
      setFormData(courtData);
    }
  }, [courtData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.id) {
      console.log("Admin Updating Court:", formData);
    } else {
      console.log("Admin Adding New Court:", formData);
    }
  };

  if (!isDataLoaded) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin w-8 h-8 text-green-500" />
        <p className="ml-3 text-gray-600">Loading Court Details...</p>
      </div>
    );
  }

  // --- RENDER CONTENT FUNCTION (Unified Layout) ---
  const CourtDetailsContent = (
    <div className="space-y-6">
      {/* 1. HERO IMAGE (The top-side image portion) */}
      <div className="relative h-64 rounded-xl overflow-hidden group shadow-lg border border-gray-300">
        <img
          src={formData.imageUrl || defaultCourtData.imageUrl}
          alt={`${formData.title} court image`}
          className="w-full h-full object-cover brightness-95 saturate-125"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = defaultCourtData.imageUrl;
          }}
        />
        {isFormMode && (
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
            <button
              type="button"
              className="text-white bg-gray-800 p-3 rounded-full hover:bg-gray-700 flex items-center gap-2"
              onClick={() => alert("Image upload functionality pending...")}
            >
              <ImageIcon size={20} />
              Change Image
            </button>
          </div>
        )}
      </div>

      {/* 2. COURT TITLE (Editable above the description) */}
      <div className="bg-white p-4 rounded-xl border shadow-sm">
        <h2 className="text-xl font-bold mb-2 text-gray-800">
          {isFormMode ? (
            <input
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="w-full font-bold text-2xl p-0 border-none bg-transparent focus:ring-green-500 focus:border-green-500"
            />
          ) : (
            formData.title
          )}
        </h2>
      </div>

      {/* 3. ABOUT SECTION */}
      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <h2 className="text-lg font-semibold mb-2 text-gray-800">
          About / Description
        </h2>
        {isFormMode ? (
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows="3"
            className="w-full border rounded-lg p-3 text-gray-800 focus:ring-green-500 focus:border-green-500"
          ></textarea>
        ) : (
          <p className="text-gray-600 leading-relaxed">
            {formData.description || "No description provided."}
          </p>
        )}
      </div>

      {/* 4. DETAILS GRID (The other text fields) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <DetailField
          label="Contact Number"
          icon={<Pencil size={14} />}
          value={formData.contact}
          name="contact"
          onChange={handleInputChange}
          isEditable={isFormMode}
          type="tel"
        />

        {/* Court Type - Using input for simple edit/view, but could be a <select> in isFormMode */}
        <DetailField
          label="Court Type"
          icon={<MapPin size={14} />}
          value={formData.type}
          name="type"
          onChange={handleInputChange}
          isEditable={isFormMode}
        />

        <DetailField
          label="Fee"
          icon={<span className="text-sm">💲</span>}
          value={formData.fee}
          name="fee"
          onChange={handleInputChange}
          isEditable={isFormMode}
          rawValue={formData.fee}
          type="number"
        />

        <DetailField
          label="Timings"
          icon={<Clock size={14} />}
          value={formData.timings}
          name="timings"
          onChange={handleInputChange}
          isEditable={isFormMode}
        />
      </div>

      {/* 5. LOCATION SECTION */}
      <div className="bg-white p-6 rounded-xl shadow-sm border flex flex-col md:flex-row justify-between items-start md:items-center">
        <div className="flex items-center gap-2 w-full md:w-auto mb-4 md:mb-0">
          <MapPin size={20} className="text-gray-500 shrink-0" />

          {isFormMode ? (
            <input
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              placeholder="Enter full address"
              className="w-full font-semibold p-0 border-none bg-transparent focus:ring-green-500 focus:border-green-500"
            />
          ) : (
            <p className="font-semibold text-gray-800">{formData.location}</p>
          )}
        </div>

        <button
          type={isFormMode ? "button" : "button"} // Always type="button" here to prevent accidental submission
          onClick={() =>
            alert(
              isFormMode
                ? "Save map link functionality"
                : "Navigating to map..."
            )
          }
          className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition shadow w-full md:w-auto justify-center"
        >
          <MapPin size={16} />
          {isFormMode ? "Update Map Link" : "View Location"}
        </button>
      </div>
    </div>
  );

  // --- FINAL RENDER ---
  const headerText = !isEditing
    ? "Add Court (Admin)"
    : isAdmin
    ? `Edit Court: ${formData.title}`
    : `Court Profile: ${formData.title}`;

  return (
    <div className="w-full p-4 md:p-8 mx-auto ">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 tracking-tight">
          {headerText}
        </h1>
        {isAdmin && !isEditing && (
          <span className="bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-full">
            ADMIN MODE: ADD
          </span>
        )}
        {isAdmin && isEditing && (
          <span className="bg-yellow-100 text-yellow-700 text-sm px-3 py-1 rounded-full">
            ADMIN MODE: EDIT
          </span>
        )}
      </div>

      {isFormMode ? (
        // Admin: Wrap unified content in a Form and add Save/Delete buttons
        <form onSubmit={handleFormSubmit} className="space-y-6">
          {CourtDetailsContent}

          <div className="flex justify-between items-center pt-4 border-t mt-6">
            {isEditing && (
              <button
                type="button"
                className="text-red-600 border border-red-200 bg-red-50 px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-red-100 transition"
                onClick={() =>
                  alert(`Confirm deletion of Court ID: ${formData.id}`)
                }
              >
                <Trash2 size={18} />
                Delete Court
              </button>
            )}
            <button
              type="submit"
              className="ml-auto bg-green-500 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-green-600 transition shadow-lg shadow-green-200/50"
            >
              {isEditing ? "Save Changes" : "Create Court"}
            </button>
          </div>
        </form>
      ) : (
        // User: Display unified content (read-only)
        CourtDetailsContent
      )}
    </div>
  );
}
