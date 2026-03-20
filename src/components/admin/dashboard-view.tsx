"use client";

import { useState } from "react";
import {
  CalendarCheck,
  CheckCircle,
  Brush,
  MessageSquare,
  AlertTriangle,
} from "lucide-react";
import { STORES } from "@/lib/mock-data";

export function DashboardView() {
  const [period, setPeriod] = useState<"daily" | "weekly" | "monthly">("monthly");

  const totalRooms = STORES.reduce((a, s) => a + s.totalRooms, 0);
  const totalOccupied = STORES.reduce((a, s) => a + s.occupied, 0);
  const occupancyRate = Math.round((totalOccupied / totalRooms) * 100);

  return (
    <div className="space-y-6">
      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border-l-4 border-green-500 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">청소 완료 알림</p>
            <p className="font-bold text-gray-800">3건 (최근 1시간)</p>
          </div>
          <Brush size={20} className="text-green-500" />
        </div>
        <div className="bg-white p-4 rounded-xl border-l-4 border-blue-500 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">고객 문의 알림</p>
            <p className="font-bold text-gray-800">1건 (대기 중)</p>
          </div>
          <MessageSquare size={20} className="text-blue-500" />
        </div>
        <div className="bg-white p-4 rounded-xl border-l-4 border-red-500 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">결제 오류 알림</p>
            <p className="font-bold text-gray-800">1건 (확인 필요)</p>
          </div>
          <AlertTriangle size={20} className="text-red-500" />
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 mb-1">당일 체크인/예약</p>
              <h3 className="text-2xl font-bold text-gray-800">12건</h3>
            </div>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <CalendarCheck size={20} />
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">예약 8</span>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">입실완료 4</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 mb-1">전체 가동률</p>
              <h3 className="text-2xl font-bold text-gray-800">{occupancyRate}%</h3>
            </div>
            <div className="p-2 bg-green-50 text-green-600 rounded-lg">
              <CheckCircle size={20} />
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            공실 {totalRooms - totalOccupied}실 (즉시 예약 가능)
          </p>
        </div>

        {/* Revenue Card - spans 2 cols */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 col-span-1 md:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">통합 매출 분석</p>
              <h3 className="text-2xl font-bold text-gray-800">&#8361;15,200,000</h3>
            </div>
            <div className="flex bg-gray-100 rounded-lg p-1">
              {(["daily", "weekly", "monthly"] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                    period === p ? "bg-white shadow text-gray-900" : "text-gray-500"
                  }`}
                >
                  {p === "daily" ? "일간" : p === "weekly" ? "주간" : "월간"}
                </button>
              ))}
            </div>
          </div>
          {/* Chart */}
          <div className="h-24 flex items-end justify-between gap-2">
            {[40, 65, 55, 80, 70, 90, 100].map((h, i) => (
              <div key={i} className="flex-1 bg-indigo-50 rounded-t-sm relative group">
                <div
                  className="absolute bottom-0 w-full bg-indigo-500 rounded-t-sm transition-all duration-500 hover:bg-indigo-600"
                  style={{ height: `${h}%` }}
                />
                <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded pointer-events-none whitespace-nowrap">
                  {h * 10}만
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Store Performance Table + Settlement */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
            <h2 className="font-bold text-gray-800">매장별 실시간 성과 비교</h2>
            <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">상세 리포트</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-6 py-3 font-semibold">매장명</th>
                  <th className="px-6 py-3 font-semibold">가동률</th>
                  <th className="px-6 py-3 font-semibold">이번 달 매출</th>
                  <th className="px-6 py-3 font-semibold">평점</th>
                  <th className="px-6 py-3 font-semibold">상태</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {STORES.map((store) => {
                  const rate = Math.round((store.occupied / store.totalRooms) * 100);
                  return (
                    <tr key={store.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900">{store.name}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold">{rate}%</span>
                          <div className="w-16 bg-gray-200 rounded-full h-1.5">
                            <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${rate}%` }} />
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-800">{store.revenue}만원</td>
                      <td className="px-6 py-4 text-orange-500">&#9733; {store.rating}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          정상
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Settlement Report */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">통합 정산 리포트</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-dashed border-gray-200">
              <span className="text-sm text-gray-600">총 결제 금액</span>
              <span className="font-bold text-gray-800">15,200,000원</span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-dashed border-gray-200">
              <span className="text-sm text-gray-600">플랫폼 수수료 (3%)</span>
              <span className="text-red-500">-456,000원</span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-dashed border-gray-200">
              <span className="text-sm text-gray-600">카드 수수료</span>
              <span className="text-red-500">-380,000원</span>
            </div>
            <div className="pt-2">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-bold text-gray-800">정산 예정 금액</span>
                <span className="text-lg font-bold text-blue-600">14,364,000원</span>
              </div>
              <p className="text-xs text-gray-400 text-right">익월 10일 입금 예정</p>
            </div>
            <button className="w-full mt-4 bg-gray-800 text-white py-2.5 rounded-lg text-sm hover:bg-gray-700 transition-colors">
              정산 명세서 다운로드
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
