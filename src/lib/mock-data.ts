// MVP에서는 Mock 데이터를 사용합니다.
// Phase 2에서 Prisma + Supabase로 전환됩니다.

export type StoreType = "GOSIWON" | "ROOMTEL" | "SHAREHOUSE" | "STAY";
export type RoomStatus = "AVAILABLE" | "OCCUPIED" | "CLEANING" | "MAINTENANCE";
export type ReservationStatus = "PENDING" | "CONFIRMED" | "CHECKED_IN" | "COMPLETED" | "CANCELLED";

export interface Store {
  id: string;
  name: string;
  type: StoreType;
  address: string;
  totalRooms: number;
  occupied: number;
  revenue: number;
  rating: number;
}

export interface Room {
  id: string;
  number: string;
  type: string;
  price: number;
  status: RoomStatus;
  guest: string | null;
  checkOut: string | null;
  passcode: string;
  storeId: string;
}

export interface Reservation {
  id: string;
  guestName: string;
  guestPhone: string;
  roomLabel: string;
  checkIn: string;
  status: ReservationStatus;
  paid: boolean;
  totalAmount: number;
}

export interface Notification {
  id: string;
  type: "cleaning" | "payment" | "inquiry";
  message: string;
  time: string;
  iconName: string;
  colorClass: string;
}

export const STORE_TYPE_LABEL: Record<StoreType, string> = {
  GOSIWON: "고시원",
  ROOMTEL: "원룸텔",
  SHAREHOUSE: "쉐어하우스",
  STAY: "스테이",
};

export const ROOM_STATUS_CONFIG: Record<RoomStatus, { label: string; color: string; border: string }> = {
  AVAILABLE: { label: "공실", color: "bg-green-100 text-green-800", border: "border-green-300" },
  OCCUPIED: { label: "입실", color: "bg-blue-100 text-blue-800", border: "border-blue-300" },
  CLEANING: { label: "청소", color: "bg-yellow-100 text-yellow-800", border: "border-yellow-300" },
  MAINTENANCE: { label: "수리", color: "bg-red-100 text-red-800", border: "border-red-300" },
};

export const STORES: Store[] = [
  { id: "store-1", name: "1호점 (서초)", type: "GOSIWON", address: "서울 서초구", totalRooms: 32, occupied: 28, revenue: 450, rating: 4.8 },
  { id: "store-2", name: "2호점 (송파)", type: "ROOMTEL", address: "서울 송파구", totalRooms: 13, occupied: 12, revenue: 180, rating: 4.5 },
  { id: "store-3", name: "3호점 (중랑)", type: "SHAREHOUSE", address: "서울 중랑구", totalRooms: 26, occupied: 18, revenue: 320, rating: 4.2 },
  { id: "store-4", name: "4호점 (인천)", type: "STAY", address: "인천 남동구", totalRooms: 44, occupied: 22, revenue: 570, rating: 4.6 },
];

function generateRooms(storeId: string, count: number): Room[] {
  return Array.from({ length: count }, (_, i) => {
    let status: RoomStatus = "OCCUPIED";
    const rand = Math.random();
    if (rand > 0.8) status = "AVAILABLE";
    else if (rand > 0.7) status = "CLEANING";
    else if (rand > 0.65) status = "MAINTENANCE";

    return {
      id: `${storeId}-${i + 101}`,
      number: `${i + 101}호`,
      type: "Standard",
      price: 55000,
      status,
      guest: status === "OCCUPIED" ? `게스트 ${i + 1}` : null,
      checkOut: status === "OCCUPIED" ? "2026-04-15" : null,
      passcode: String(Math.floor(1000 + Math.random() * 9000)),
      storeId,
    };
  });
}

export const INITIAL_ROOMS: Record<string, Room[]> = {
  "store-1": generateRooms("store-1", 32),
  "store-2": generateRooms("store-2", 13),
  "store-3": generateRooms("store-3", 26),
  "store-4": generateRooms("store-4", 44),
};

export const RESERVATIONS: Reservation[] = [
  { id: "res-1", guestName: "이민수", guestPhone: "010-1234-5678", roomLabel: "1호점 201호", checkIn: "2026.03.20", status: "CONFIRMED", paid: true, totalAmount: 55000 },
  { id: "res-2", guestName: "김철수", guestPhone: "010-9876-5432", roomLabel: "2호점 104호", checkIn: "2026.03.21", status: "PENDING", paid: false, totalAmount: 75000 },
  { id: "res-3", guestName: "박지영", guestPhone: "010-5555-5555", roomLabel: "1호점 302호", checkIn: "2026.03.22", status: "CONFIRMED", paid: true, totalAmount: 55000 },
  { id: "res-4", guestName: "최영호", guestPhone: "010-3333-7777", roomLabel: "3호점 105호", checkIn: "2026.03.22", status: "PENDING", paid: false, totalAmount: 120000 },
  { id: "res-5", guestName: "정하윤", guestPhone: "010-8888-1234", roomLabel: "4호점 203호", checkIn: "2026.03.23", status: "CHECKED_IN", paid: true, totalAmount: 55000 },
];

export const NOTIFICATIONS: Notification[] = [
  { id: "noti-1", type: "cleaning", message: "1호점 201호 청소 완료", time: "방금 전", iconName: "brush", colorClass: "text-green-500 bg-green-100" },
  { id: "noti-2", type: "payment", message: "2호점 304호 결제 오류 (잔액부족)", time: "10분 전", iconName: "alert-triangle", colorClass: "text-red-500 bg-red-100" },
  { id: "noti-3", type: "inquiry", message: '새로운 고객 문의: "주차 가능한가요?"', time: "30분 전", iconName: "message-square", colorClass: "text-blue-500 bg-blue-100" },
  { id: "noti-4", type: "cleaning", message: "3호점 102호 청소 요청", time: "1시간 전", iconName: "brush", colorClass: "text-yellow-500 bg-yellow-100" },
];
