"use client";

import { useState } from "react";
import { Key, Brush, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  STORES,
  ROOM_STATUS_CONFIG,
  INITIAL_ROOMS,
  type Room,
  type RoomStatus,
} from "@/lib/mock-data";

const NEXT_STATUS: Record<RoomStatus, RoomStatus> = {
  AVAILABLE: "OCCUPIED",
  OCCUPIED: "CLEANING",
  CLEANING: "AVAILABLE",
  MAINTENANCE: "AVAILABLE",
};

export function RoomManagementView() {
  const [selectedStoreId, setSelectedStoreId] = useState("store-1");
  const [storeData, setStoreData] = useState(INITIAL_ROOMS);

  const currentRooms = storeData[selectedStoreId] || [];

  const handleStatusChange = (roomId: string) => {
    setStoreData((prev) => ({
      ...prev,
      [selectedStoreId]: prev[selectedStoreId].map((room) => {
        if (room.id !== roomId) return room;
        const nextStatus = NEXT_STATUS[room.status];
        return {
          ...room,
          status: nextStatus,
          guest: nextStatus === "OCCUPIED" ? "New Guest" : null,
          checkOut: nextStatus === "OCCUPIED" ? "2026-04-30" : null,
        };
      }),
    }));
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100 gap-4">
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {STORES.map((store) => (
            <button
              key={store.id}
              onClick={() => setSelectedStoreId(store.id)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors",
                selectedStoreId === store.id
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {store.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-sm">
          {(Object.entries(ROOM_STATUS_CONFIG) as [RoomStatus, typeof ROOM_STATUS_CONFIG[RoomStatus]][]).map(
            ([key, value]) => (
              <div key={key} className="flex items-center gap-1">
                <span className={`w-3 h-3 rounded-full ${value.color.split(" ")[0]}`} />
                <span className="text-gray-600">{value.label}</span>
              </div>
            )
          )}
        </div>
      </div>

      {/* Room Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {currentRooms.map((room) => {
          const config = ROOM_STATUS_CONFIG[room.status];
          return (
            <div
              key={room.id}
              onClick={() => handleStatusChange(room.id)}
              className={cn(
                "relative p-4 rounded-xl border-2 cursor-pointer transition-all hover:shadow-md flex flex-col justify-between aspect-square",
                config.color,
                config.border
              )}
            >
              <div className="flex justify-between items-start">
                <span className="font-bold text-lg">{room.number}</span>
                {room.status === "OCCUPIED" && <Key size={16} className="text-blue-600" />}
              </div>

              <div className="text-xs font-medium mt-2">
                {room.status === "OCCUPIED" ? (
                  <>
                    <p className="truncate">{room.guest}</p>
                    <p className="opacity-75">~ {room.checkOut}</p>
                  </>
                ) : (
                  <p>{config.label}</p>
                )}
              </div>

              {room.status === "CLEANING" && (
                <div className="absolute inset-0 flex items-center justify-center bg-yellow-500/10 rounded-xl">
                  <Brush size={24} className="text-yellow-600 animate-pulse" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-500 flex items-center">
        <AlertCircle size={16} className="mr-2 shrink-0" />
        팁: 객실 카드를 클릭하면 상태를 변경할 수 있습니다. (시뮬레이션) 실제 앱에서는 IoT 센서와 연동됩니다.
      </div>
    </div>
  );
}
