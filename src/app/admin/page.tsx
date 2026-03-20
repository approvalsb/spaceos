"use client";

import { useState } from "react";
import { TrendingUp, Brush, Settings } from "lucide-react";
import { Sidebar, type TabId } from "@/components/admin/sidebar";
import { Header } from "@/components/admin/header";
import { DashboardView } from "@/components/admin/dashboard-view";
import { RoomManagementView } from "@/components/admin/room-management-view";
import { ReservationView } from "@/components/admin/reservation-view";
import { AIAssistantView } from "@/components/admin/ai-assistant-view";

const TAB_TITLES: Record<TabId, string> = {
  dashboard: "통합 대시보드",
  rooms: "전 지점 객실 관리 (IoT)",
  reservations: "예약 및 체크인 관리",
  "ai-assistant": "AI 어시스턴트",
  cleaning: "청소/정비 관리",
  revenue: "매출 및 정산 분석",
  settings: "시스템 설정",
};

export default function AdminPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("dashboard");

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900">
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          title={TAB_TITLES[activeTab]}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {activeTab === "dashboard" && <DashboardView />}
            {activeTab === "rooms" && <RoomManagementView />}
            {activeTab === "reservations" && <ReservationView />}
            {activeTab === "ai-assistant" && <AIAssistantView />}
            {activeTab === "revenue" && (
              <Placeholder icon={TrendingUp} text="매출 분석 상세 페이지는 대시보드 그래프를 통해 확인할 수 있습니다." />
            )}
            {activeTab === "cleaning" && (
              <Placeholder icon={Brush} text="청소 작업자용 전용 뷰가 준비 중입니다." />
            )}
            {activeTab === "settings" && (
              <Placeholder icon={Settings} text="시스템 설정 및 IoT 기기 연동 관리" />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

function Placeholder({ icon: Icon, text }: { icon: React.ElementType; text: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-64 text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
      <Icon size={48} className="mb-4 text-gray-300" />
      <p>{text}</p>
    </div>
  );
}
