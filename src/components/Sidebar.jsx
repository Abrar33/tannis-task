"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  FileClock,
  MapPin,
  Ratio,
  Star,
  MessageSquareText,
  Bell,
  LogOut,
  HelpCircle,
  Settings,
} from "lucide-react";

const Sidebar=({ onNotificationsClick,notificationsOpen })=> {
  const pathname = usePathname();
  const router = useRouter();

  const navItemsTop = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Matches", icon: Users, path: "/played-with" },
    { name: "History", icon: FileClock, path: "/history" },
    { name: "Courts", icon: MapPin, path: "/location" },
    { name: "locations", icon: Ratio, path: "/courts" },
  ];

  const navItemsBottom = [
    { name: "Profile", icon: Star, path: "/profile" },
    { name: "Messages", icon: MessageSquareText, path: "/messages" },
    {
      name: "Notifications",
      icon: Bell,
      
      onClick: onNotificationsClick, // Add callback here
    },
    { name: "Setting", icon: Settings, path: "/setting" },
    { name: "Help", icon: HelpCircle, path: "/help" },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-20 bg-[#1E2E1E] flex flex-col justify-between py-6">
      {/* TOP */}
      <nav className="flex flex-col space-y-4 items-center">
        {navItemsTop.map(({ name, icon: Icon, path }) => {
          const isActive =name=== "Notifications" ? notificationsOpen : pathname.startsWith(path);
          return (
            <button
              key={name}
              onClick={() => router.push(path)}
              className={`p-3 rounded-xl transition-all ${
                isActive
                  ? "bg-[#1AB06E] text-white"
                  : "text-gray-400 hover:text-emerald-400"
              }`}
            >
              <Icon className="w-6 h-6" />
            </button>
          );
        })}
      </nav>

      {/* BOTTOM */}
      <nav className="flex flex-col space-y-3 items-center">
        {navItemsBottom.map(({ name, icon: Icon, path, onClick }) => {
        const isActive = name === "Notifications"
  ? notificationsOpen
  : path && pathname.startsWith(path);
          return (
            <button
              key={name}
              onClick={() => {
                if (onClick) onClick(); // call the panel toggle
                else router.push(path);
              }}
              className={`p-3 rounded-xl transition-all ${
                isActive
                  ? "bg-[#1AB06E] text-white"
                  : "text-gray-400 hover:text-emerald-400"
              }`}
            >
              <Icon className="w-6 h-6" />
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
export default Sidebar;
