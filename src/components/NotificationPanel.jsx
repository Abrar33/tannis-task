"use client";

import { X } from "lucide-react";

const NotificationPanel = ({ open, onClose, notifications = [] }) => {
  if (!open) return null;

  return (
    <>
      {/* Overlay for blur */}
      <div
        className="fixed inset-0 left-20 bg-black/20 backdrop-blur-sm z-10"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed left-26 top-0 h-full w-full sm:w-[400px] bg-white shadow-2xl z-20 p-5 flex flex-col animate-slide-left">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Notifications</h2>
          <X className="w-6 h-6 cursor-pointer" onClick={onClose} />
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto flex flex-col gap-4">
          {notifications.length > 0 ? (
            notifications.map((notif, i) => (
              <div
                key={i}
                className="p-3 bg-gray-100 rounded-lg text-gray-700 flex flex-col"
              >
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-semibold text-sm">{notif.title}</h4>
                  <span className="text-xs text-gray-500">{notif.time}</span>
                </div>
                <p className="text-sm text-gray-600">{notif.message}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-sm">No notifications available.</p>
          )}
        </div>
      </div>

      {/* Animation */}
      <style jsx>{`
        .animate-slide-left {
          animation: slideLeft 0.3s ease forwards;
        }
        @keyframes slideLeft {
          from {
            transform: translateX(-10%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
};
export default NotificationPanel;
