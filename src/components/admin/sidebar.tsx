"use client";

import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Hotel,
  CalendarCheck,
  Brush,
  TrendingUp,
  Settings,
  X,
  Smartphone,
  Brain,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const menuItems = [
  { id: "dashboard", label: "통합 대시보드", icon: LayoutDashboard },
  { id: "rooms", label: "객실 현황 (IoT)", icon: Hotel },
  { id: "reservations", label: "예약/체크인", icon: CalendarCheck },
  { id: "ai-assistant", label: "AI 어시스턴트", icon: Brain },
  { id: "cleaning", label: "청소/정비", icon: Brush },
  { id: "revenue", label: "매출 분석", icon: TrendingUp },
  { id: "settings", label: "설정", icon: Settings },
] as const;

export type TabId = (typeof menuItems)[number]["id"];

interface SidebarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ activeTab, onTabChange, isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out flex flex-col",
          isOpen ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0 lg:static lg:inset-0"
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-6 bg-slate-800">
          <span className="text-xl font-bold tracking-wider">STAYJOY</span>
          <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        {/* User Info */}
        <div className="px-6 py-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold text-lg">
              L
            </div>
            <div>
              <p className="font-medium">이동원 대표님</p>
              <p className="text-xs text-slate-400">운영 매장: 4개</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="px-4 space-y-1 flex-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onTabChange(item.id);
                onClose();
              }}
              className={cn(
                "flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                activeTab === item.id
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              )}
            >
              <item.icon size={20} className="mr-3 shrink-0" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Client Mode Button */}
        <div className="p-4 bg-slate-800 border-t border-slate-700">
          <a
            href="/book/store-1"
            className="flex items-center justify-center w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg shadow-lg hover:from-indigo-600 hover:to-purple-600 transition-all font-bold text-sm"
          >
            <Smartphone size={18} className="mr-2" />
            고객 예약 모드 (데모)
          </a>
        </div>
      </aside>
    </>
  );
}
