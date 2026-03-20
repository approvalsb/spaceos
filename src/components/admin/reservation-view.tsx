"use client";

import { useState } from "react";
import { RESERVATIONS, type Reservation, type ReservationStatus } from "@/lib/mock-data";

const STATUS_BADGE: Record<ReservationStatus, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  CONFIRMED: "bg-green-100 text-green-800",
  CHECKED_IN: "bg-blue-100 text-blue-800",
  COMPLETED: "bg-gray-100 text-gray-800",
  CANCELLED: "bg-red-100 text-red-800",
};

const STATUS_LABEL: Record<ReservationStatus, string> = {
  PENDING: "대기",
  CONFIRMED: "확정",
  CHECKED_IN: "입실",
  COMPLETED: "완료",
  CANCELLED: "취소",
};

export function ReservationView() {
  const [reservations, setReservations] = useState<Reservation[]>(RESERVATIONS);

  const handleApprove = (id: string) => {
    setReservations((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: "CONFIRMED" as ReservationStatus, paid: true } : r
      )
    );
    alert(`예약번호 ${id} 승인 완료. 스마트락 비밀번호 [${Math.floor(1000 + Math.random() * 9000)}]이 고객에게 발송되었습니다.`);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
        <h2 className="font-bold text-gray-800">예약 접수 현황 (무인 체크인)</h2>
        <span className="text-sm text-gray-500">총 {reservations.length}건</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-6 py-3 font-semibold">예약자</th>
              <th className="px-6 py-3 font-semibold">연락처</th>
              <th className="px-6 py-3 font-semibold">객실 정보</th>
              <th className="px-6 py-3 font-semibold">체크인</th>
              <th className="px-6 py-3 font-semibold">금액</th>
              <th className="px-6 py-3 font-semibold">결제</th>
              <th className="px-6 py-3 font-semibold">상태</th>
              <th className="px-6 py-3 font-semibold">액션</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {reservations.map((res) => (
              <tr key={res.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-medium text-gray-900">{res.guestName}</td>
                <td className="px-6 py-4 text-gray-500">{res.guestPhone}</td>
                <td className="px-6 py-4 text-gray-800">{res.roomLabel}</td>
                <td className="px-6 py-4 text-gray-800">{res.checkIn}</td>
                <td className="px-6 py-4 font-medium text-gray-800">
                  {res.totalAmount.toLocaleString()}원
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      res.paid ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {res.paid ? "결제완료" : "미결제"}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${STATUS_BADGE[res.status]}`}>
                    {STATUS_LABEL[res.status]}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {res.status === "PENDING" ? (
                    <button
                      onClick={() => handleApprove(res.id)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                    >
                      승인 및 코드 발송
                    </button>
                  ) : (
                    <span className="text-gray-400 text-xs">발송 완료</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
