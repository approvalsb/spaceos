"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import {
  X,
  ArrowRight,
  CreditCard,
  CheckCircle,
  AlertCircle,
  QrCode,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ChatWidget } from "@/components/chat-widget";

const ROOMS = [
  { id: "r-101", name: "Standard Single", price: 55000, emoji: "🛏️", desc: "최대 1인 · 무료 Wi-Fi" },
  { id: "r-102", name: "Deluxe Double", price: 75000, emoji: "🏩", desc: "최대 2인 · 무료 Wi-Fi · 미니냉장고" },
  { id: "r-103", name: "Premium Studio", price: 120000, emoji: "🏢", desc: "최대 2인 · 풀옵션 · 넓은 공간" },
];

type SelectedRoom = (typeof ROOMS)[number] | null;

export default function BookingPage() {
  const params = useParams();
  const [step, setStep] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState<SelectedRoom>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [passcode] = useState(() =>
    String(Math.floor(1000 + Math.random() * 9000))
      .split("")
      .join(" ")
  );

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep(3);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <ChatWidget />
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 relative">
          <a
            href="/admin"
            className="absolute top-6 left-6 text-gray-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </a>
          <div className="text-center mt-2">
            <h1 className="text-xl font-bold tracking-wider">STAYJOY</h1>
            <p className="text-xs text-slate-400 mt-1">무인 체크인 시스템</p>
          </div>
          {/* Progress */}
          <div className="flex justify-center mt-6 gap-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={cn(
                  "h-1 w-8 rounded-full transition-colors",
                  step >= s ? "bg-blue-500" : "bg-slate-700"
                )}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 min-h-[500px] flex flex-col">
          {/* STEP 1: Room Selection */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in duration-300 flex flex-col flex-1">
              <div>
                <h2 className="text-lg font-bold text-gray-800 mb-4">1. 객실 선택</h2>
                <div className="space-y-3">
                  {ROOMS.map((room) => (
                    <div
                      key={room.id}
                      onClick={() => setSelectedRoom(room)}
                      className={cn(
                        "p-4 rounded-xl border-2 flex justify-between items-center cursor-pointer transition-all",
                        selectedRoom?.id === room.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-100 hover:border-gray-200"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-2xl">{room.emoji}</span>
                        <div>
                          <p className="font-bold text-gray-800">{room.name}</p>
                          <p className="text-xs text-gray-500">{room.desc}</p>
                        </div>
                      </div>
                      <span className="font-bold text-blue-600 whitespace-nowrap">
                        &#8361;{room.price.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {selectedRoom && (
                <div className="space-y-4 pt-4 border-t border-gray-100">
                  <h2 className="text-lg font-bold text-gray-800">예약 정보 입력</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-gray-500 block mb-1">체크인 날짜</label>
                      <input
                        type="date"
                        className="w-full p-3 bg-gray-50 rounded-lg text-sm border border-gray-200 text-gray-800 focus:outline-none focus:border-blue-500"
                        defaultValue="2026-03-25"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 block mb-1">인원</label>
                      <select className="w-full p-3 bg-gray-50 rounded-lg text-sm border border-gray-200 text-gray-800 focus:outline-none focus:border-blue-500">
                        <option>1명</option>
                        <option>2명</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 block mb-1">연락처 (-없이 입력)</label>
                    <input
                      type="tel"
                      placeholder="01012345678"
                      className="w-full p-3 bg-gray-50 rounded-lg text-sm border border-gray-200 text-gray-800 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              )}

              <div className="flex-1" />
              <button
                disabled={!selectedRoom}
                onClick={() => setStep(2)}
                className={cn(
                  "w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors",
                  selectedRoom
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200 hover:bg-blue-700"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                )}
              >
                다음 단계로 <ArrowRight size={18} />
              </button>
            </div>
          )}

          {/* STEP 2: Payment */}
          {step === 2 && selectedRoom && (
            <div className="space-y-6 animate-in fade-in duration-300 flex flex-col flex-1">
              <h2 className="text-lg font-bold text-gray-800">2. 결제 하기</h2>

              <div className="bg-gray-50 p-6 rounded-xl space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">상품명</span>
                  <span className="font-medium text-gray-800">{selectedRoom.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">이용 기간</span>
                  <span className="font-medium text-gray-800">1박 2일</span>
                </div>
                <div className="h-px bg-gray-200 my-2" />
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-800">총 결제 금액</span>
                  <span className="text-xl font-bold text-blue-600">
                    &#8361;{selectedRoom.price.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs text-gray-500 font-medium">결제 수단 선택</p>
                <div className="grid grid-cols-2 gap-3">
                  <button className="p-4 border-2 border-blue-500 bg-blue-50 rounded-xl flex flex-col items-center justify-center gap-2 text-blue-700 font-bold">
                    <span className="text-2xl font-black">toss</span>
                    <span className="text-sm">토스페이</span>
                  </button>
                  <button className="p-4 border-2 border-gray-200 rounded-xl flex flex-col items-center justify-center gap-2 text-gray-600 hover:bg-gray-50 transition-colors">
                    <CreditCard size={24} />
                    <span className="text-sm">신용카드</span>
                  </button>
                </div>
              </div>

              <div className="flex-1" />
              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200 flex items-center justify-center gap-2 disabled:bg-gray-400 hover:bg-blue-700 transition-colors"
              >
                {isProcessing
                  ? "처리중입니다..."
                  : `₩${selectedRoom.price.toLocaleString()} 결제하기`}
              </button>
            </div>
          )}

          {/* STEP 3: Confirmation + QR */}
          {step === 3 && selectedRoom && (
            <div className="flex flex-col items-center text-center space-y-6 animate-in fade-in duration-300 flex-1">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-2">
                <CheckCircle size={32} />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800">예약이 확정되었습니다!</h2>
                <p className="text-gray-500 mt-2">입실 정보를 확인해주세요.</p>
              </div>

              <div className="w-full bg-white border-2 border-slate-900 rounded-2xl p-6 relative shadow-lg">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-slate-900 text-white px-4 py-1 rounded-full text-xs font-bold">
                  3. QR 체크인 코드
                </div>

                <div className="flex justify-center my-4">
                  <div className="p-4 bg-white border border-gray-200 rounded-lg shadow-inner">
                    <QrCode size={120} className="text-slate-900" />
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-gray-500">또는 아래 비밀번호를 입력하세요</p>
                  <div className="text-3xl font-mono font-bold text-slate-900 tracking-widest bg-gray-100 py-3 rounded-lg">
                    {passcode}
                  </div>
                </div>
              </div>

              <div className="w-full bg-blue-50 text-blue-700 p-4 rounded-xl text-sm flex items-start gap-3 text-left">
                <AlertCircle size={20} className="shrink-0 mt-0.5" />
                <p>
                  객실 도어락이 자동으로 연동되었습니다. 입실 시간(15:00)부터 사용 가능합니다.
                </p>
              </div>

              <div className="flex-1" />
              <button
                onClick={() => {
                  setStep(1);
                  setSelectedRoom(null);
                }}
                className="text-gray-400 text-sm hover:text-gray-600 underline"
              >
                처음으로 돌아가기
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
