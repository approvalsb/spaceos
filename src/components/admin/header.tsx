"use client";

import { Bell, Menu, Brush, AlertTriangle, MessageSquare } from "lucide-react";
import { NOTIFICATIONS } from "@/lib/mock-data";

const ICON_MAP: Record<string, React.ElementType> = {
  brush: Brush,
  "alert-triangle": AlertTriangle,
  "message-square": MessageSquare,
};

interface HeaderProps {
  title: string;
  onToggleSidebar: () => void;
}

export function Header({ title, onToggleSidebar }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm h-16 flex items-center justify-between px-4 lg:px-8 z-10 relative">
      <div className="flex items-center">
        <button onClick={onToggleSidebar} className="p-2 mr-4 lg:hidden text-gray-600">
          <Menu size={24} />
        </button>
        <h1 className="text-xl font-bold text-gray-800">{title}</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative group">
          <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full relative">
            <Bell size={24} />
            {NOTIFICATIONS.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full animate-pulse">
                {NOTIFICATIONS.length}
              </span>
            )}
          </button>

          {/* Notification Dropdown */}
          <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-100 hidden group-hover:block z-50">
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-bold text-gray-800">알림 센터</h3>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {NOTIFICATIONS.map((noti) => {
                const IconComp = ICON_MAP[noti.iconName] || Bell;
                return (
                  <div key={noti.id} className="p-4 hover:bg-gray-50 border-b border-gray-50 flex gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${noti.colorClass}`}>
                      <IconComp size={14} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-800">{noti.message}</p>
                      <p className="text-xs text-gray-400 mt-1">{noti.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="p-3 text-center border-t border-gray-100">
              <button className="text-xs text-blue-600 font-medium">모든 알림 보기</button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
