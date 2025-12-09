"use client";

import { useState } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import NotificationPanel from "@/components/NotificationPanel";
import "./globals.css";
import StoreProvider from "../lib/storeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const metadata = {
  title: "Tennis Dashboard",
  description:
    "Professional tennis booking and management app built with Next.js",
};

export default function RootLayout({ children }) {
  const [showNotifications, setShowNotifications] = useState(false);

  const dummyNotifications = [
    {
      title: "Booking Confirmed",
      message: "Your court is booked!",
      time: "2h ago",
    },
    {
      title: "New Message",
      message: "You have a new message from Zulfiqar.",
      time: "5h ago",
    },
    {
      title: "Match Reminder",
      message: "Match starts at 6 PM today.",
      time: "1d ago",
    },
  ];

  return (
    <html lang="en">
      <body
        className={`min-h-screen ${geistSans.variable} ${geistMono.variable} antialiased flex bg-gray-50`}
      >
        <StoreProvider>
          <Sidebar
            onNotificationsClick={() => setShowNotifications(true)}
            notificationsOpen={showNotifications}
          />

          {/* ---- MAIN CONTENT AREA ---- */}
          <main
            className={`ml-20 flex-1 min-h-screen relative transition-all duration-300 ${
              showNotifications ? "blur-sm pointer-events-none" : ""
            }`}
          >
            {children}
          </main>

          {/* ---- NOTIFICATION PANEL ---- */}
          <NotificationPanel
            open={showNotifications}
            onClose={() => setShowNotifications(false)}
            notifications={dummyNotifications}
          />
        </StoreProvider>
      </body>
    </html>
  );
}
