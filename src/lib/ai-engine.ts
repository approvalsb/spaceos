// Space OS AI Engine — Mock AI logic for MVP
// Phase 2에서 실제 LLM API (OpenAI/Claude)로 교체 예정

import { STORES, RESERVATIONS, INITIAL_ROOMS, type Reservation, type Store } from "./mock-data";

// ─── 1. 운영 자동화 AI ───

export interface AutoApprovalRule {
  id: string;
  name: string;
  condition: string;
  enabled: boolean;
  approvedCount: number;
}

export const AUTO_APPROVAL_RULES: AutoApprovalRule[] = [
  { id: "rule-1", name: "결제 완료 즉시 승인", condition: "paid === true && status === 'PENDING'", enabled: true, approvedCount: 142 },
  { id: "rule-2", name: "재방문 고객 우선 승인", condition: "isReturningGuest === true", enabled: true, approvedCount: 38 },
  { id: "rule-3", name: "당일 체크인 자동 승인", condition: "checkIn === today && paid === true", enabled: false, approvedCount: 67 },
  { id: "rule-4", name: "장기 투숙(7일+) 자동 승인", condition: "stayDuration >= 7 && paid === true", enabled: true, approvedCount: 23 },
];

export interface PricingRecommendation {
  storeId: string;
  storeName: string;
  currentPrice: number;
  recommendedPrice: number;
  reason: string;
  changePercent: number;
  confidence: number;
}

export function generatePricingRecommendations(): PricingRecommendation[] {
  return [
    {
      storeId: "store-1",
      storeName: "1호점 (서초)",
      currentPrice: 55000,
      recommendedPrice: 62000,
      reason: "가동률 87% — 주말 수요 증가 예상. 주변 경쟁 시설 대비 15% 저렴. 가격 인상 여력 있음.",
      changePercent: 12.7,
      confidence: 89,
    },
    {
      storeId: "store-2",
      storeName: "2호점 (송파)",
      currentPrice: 75000,
      recommendedPrice: 72000,
      reason: "가동률 92%로 높지만 인근 신규 원룸텔 오픈 예정. 경쟁력 유지를 위해 소폭 인하 권장.",
      changePercent: -4.0,
      confidence: 74,
    },
    {
      storeId: "store-3",
      storeName: "3호점 (중랑)",
      currentPrice: 55000,
      recommendedPrice: 48000,
      reason: "가동률 69%로 저조. 가격 인하로 공실률 개선 필요. 프로모션과 병행 시 효과 극대화.",
      changePercent: -12.7,
      confidence: 82,
    },
    {
      storeId: "store-4",
      storeName: "4호점 (인천)",
      currentPrice: 55000,
      recommendedPrice: 59000,
      reason: "인천 지역 숙박 수요 회복세. 봄 시즌 관광객 증가 트렌드 반영.",
      changePercent: 7.3,
      confidence: 71,
    },
  ];
}

export interface AutomationLog {
  id: string;
  timestamp: string;
  action: string;
  target: string;
  result: "success" | "skipped" | "failed";
  detail: string;
}

export function generateAutomationLogs(): AutomationLog[] {
  return [
    { id: "log-1", timestamp: "2026-03-20 09:15", action: "자동 승인", target: "이민수 (1호점 201호)", result: "success", detail: "결제 완료 확인 → 비밀번호 [3847] 자동 발송" },
    { id: "log-2", timestamp: "2026-03-20 09:02", action: "자동 승인", target: "정하윤 (4호점 203호)", result: "success", detail: "재방문 고객 → 비밀번호 [1592] 자동 발송" },
    { id: "log-3", timestamp: "2026-03-20 08:45", action: "자동 승인", target: "김철수 (2호점 104호)", result: "skipped", detail: "미결제 상태 → 수동 승인 대기" },
    { id: "log-4", timestamp: "2026-03-20 08:30", action: "가격 조정", target: "3호점 전체", result: "success", detail: "공실률 31% 감지 → ₩55,000 → ₩48,000 프로모션 적용" },
    { id: "log-5", timestamp: "2026-03-20 08:00", action: "청소 알림", target: "1호점 305호", result: "success", detail: "퇴실 감지 → 청소 스태프 자동 배정" },
    { id: "log-6", timestamp: "2026-03-19 22:10", action: "이상 감지", target: "3호점 102호", result: "failed", detail: "도어락 응답 없음 → 관리자 알림 발송" },
  ];
}

// ─── 2. 고객 응대 챗봇 ───

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

interface ChatIntent {
  keywords: string[];
  response: string;
}

const CHAT_INTENTS: ChatIntent[] = [
  {
    keywords: ["주차", "parking", "차"],
    response: "주차 관련 안내드립니다.\n\n- **1호점 (서초)**: 건물 내 주차장 5대 가능 (선착순, 무료)\n- **2호점 (송파)**: 인근 공영주차장 이용 (도보 3분)\n- **3호점 (중랑)**: 건물 앞 무료 주차 3대\n- **4호점 (인천)**: 지하 주차장 완비 (무료)\n\n추가 문의 사항이 있으시면 말씀해주세요!",
  },
  {
    keywords: ["체크인", "입실", "몇시", "시간"],
    response: "체크인/체크아웃 안내입니다.\n\n- **체크인**: 오후 3시 (15:00) 이후\n- **체크아웃**: 오전 11시 (11:00)까지\n- **얼리 체크인**: 오후 1시부터 가능 (추가 ₩10,000)\n- **레이트 체크아웃**: 오후 2시까지 가능 (추가 ₩15,000)\n\n무인 체크인이라 예약 확정 시 발급된 QR코드 또는 비밀번호로 바로 입실하시면 됩니다!",
  },
  {
    keywords: ["가격", "요금", "얼마", "비용", "할인"],
    response: "객실 요금 안내입니다.\n\n| 객실 타입 | 1박 요금 |\n|-----------|----------|\n| Standard Single | ₩55,000 |\n| Deluxe Double | ₩75,000 |\n| Premium Studio | ₩120,000 |\n\n**장기 투숙 할인**: 7일 이상 10% / 30일 이상 20%\n\n현재 **3호점 (중랑)** 봄맞이 프로모션으로 전 객실 15% 할인 중입니다!",
  },
  {
    keywords: ["와이파이", "wifi", "인터넷", "wi-fi"],
    response: "전 객실 **무료 Wi-Fi**를 제공합니다.\n\n- SSID: `STAYJOY_GUEST`\n- 비밀번호: 체크인 시 안내됩니다\n- 속도: 100Mbps 이상\n\n별도의 유선 인터넷도 객실 내 제공됩니다.",
  },
  {
    keywords: ["취소", "환불", "캔슬"],
    response: "취소/환불 정책 안내입니다.\n\n- **체크인 3일 전**: 전액 환불\n- **체크인 1~2일 전**: 50% 환불\n- **체크인 당일**: 환불 불가\n- **노쇼(No-show)**: 환불 불가\n\n취소는 예약 확인 페이지에서 직접 가능하며, 환불은 결제 수단으로 2~3 영업일 내 처리됩니다.",
  },
  {
    keywords: ["짐", "보관", "수하물", "캐리어"],
    response: "짐 보관 서비스를 제공합니다.\n\n- **체크인 전**: 프론트(무인 보관함)에 보관 가능\n- **체크아웃 후**: 당일 오후 6시까지 무료 보관\n- 대형 수하물은 사전 연락 부탁드립니다.\n\n각 매장 1층에 무인 보관함이 설치되어 있습니다.",
  },
  {
    keywords: ["예약", "방", "빈방", "공실"],
    response: "현재 예약 가능한 객실 현황입니다.\n\n- **1호점 (서초)**: 공실 4개\n- **2호점 (송파)**: 공실 1개 (마감 임박!)\n- **3호점 (중랑)**: 공실 8개\n- **4호점 (인천)**: 공실 22개\n\n객실 선택 후 바로 예약하시면 즉시 확정됩니다!",
  },
];

const DEFAULT_RESPONSE = "안녕하세요! STAYJOY AI 어시스턴트입니다. 다음과 같은 질문에 답변드릴 수 있어요:\n\n- 주차 안내\n- 체크인/체크아웃 시간\n- 객실 요금 및 할인\n- Wi-Fi 정보\n- 취소/환불 정책\n- 짐 보관 서비스\n- 예약 가능 객실\n\n궁금한 점을 물어보세요!";

export function getChatResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();

  for (const intent of CHAT_INTENTS) {
    if (intent.keywords.some((kw) => lower.includes(kw))) {
      return intent.response;
    }
  }

  if (lower.includes("안녕") || lower.includes("hello") || lower.includes("hi")) {
    return "안녕하세요! STAYJOY AI 어시스턴트입니다 무엇을 도와드릴까요?\n\n주차, 체크인 시간, 요금, Wi-Fi, 취소 정책 등 궁금한 점을 편하게 물어보세요.";
  }

  if (lower.includes("감사") || lower.includes("고마")) {
    return "감사합니다! 편안한 투숙 되시길 바랍니다. 추가 문의가 있으시면 언제든 말씀해주세요.";
  }

  return `죄송합니다, "${userMessage}"에 대한 정확한 답변을 찾지 못했습니다.\n\n운영자에게 문의를 전달해드릴까요? 아래 키워드로 질문해보셔도 좋습니다:\n- 주차, 체크인, 가격, Wi-Fi, 취소, 짐보관, 예약`;
}

// Admin chatbot analytics
export interface ChatbotStats {
  totalConversations: number;
  resolvedByAI: number;
  escalatedToHuman: number;
  avgResponseTime: string;
  topQuestions: { question: string; count: number; percentage: number }[];
  satisfactionRate: number;
}

export function getChatbotStats(): ChatbotStats {
  return {
    totalConversations: 847,
    resolvedByAI: 723,
    escalatedToHuman: 124,
    avgResponseTime: "1.2초",
    topQuestions: [
      { question: "체크인/체크아웃 시간", count: 234, percentage: 27.6 },
      { question: "주차 가능 여부", count: 189, percentage: 22.3 },
      { question: "요금 및 할인 문의", count: 156, percentage: 18.4 },
      { question: "취소/환불 정책", count: 112, percentage: 13.2 },
      { question: "Wi-Fi 비밀번호", count: 98, percentage: 11.6 },
      { question: "짐 보관 서비스", count: 58, percentage: 6.9 },
    ],
    satisfactionRate: 94.2,
  };
}

// ─── 3. 매출 예측/분석 AI ───

export interface RevenueForecast {
  month: string;
  actual: number | null;
  predicted: number;
  lower: number;
  upper: number;
}

export function getRevenueForecast(): RevenueForecast[] {
  return [
    { month: "2025.10", actual: 12800, predicted: 12500, lower: 11800, upper: 13200 },
    { month: "2025.11", actual: 13500, predicted: 13200, lower: 12400, upper: 14000 },
    { month: "2025.12", actual: 15100, predicted: 14800, lower: 14000, upper: 15600 },
    { month: "2026.01", actual: 14200, predicted: 14500, lower: 13600, upper: 15400 },
    { month: "2026.02", actual: 14800, predicted: 14600, lower: 13800, upper: 15400 },
    { month: "2026.03", actual: 15200, predicted: 15000, lower: 14100, upper: 15900 },
    { month: "2026.04", actual: null, predicted: 16200, lower: 15000, upper: 17400 },
    { month: "2026.05", actual: null, predicted: 17100, lower: 15600, upper: 18600 },
    { month: "2026.06", actual: null, predicted: 18500, lower: 16700, upper: 20300 },
  ];
}

export interface StoreInsight {
  storeId: string;
  storeName: string;
  insight: string;
  type: "positive" | "warning" | "action";
  metric: string;
  trend: "up" | "down" | "stable";
}

export function getStoreInsights(): StoreInsight[] {
  return [
    {
      storeId: "store-1",
      storeName: "1호점 (서초)",
      insight: "가동률이 3개월 연속 상승 중입니다. 현재 87%로 최적 수준이며, 주말 가동률은 95%를 기록했습니다.",
      type: "positive",
      metric: "가동률 87%",
      trend: "up",
    },
    {
      storeId: "store-2",
      storeName: "2호점 (송파)",
      insight: "평일 가동률이 주말 대비 25% 낮습니다. 평일 한정 할인 프로모션을 통해 공실률을 개선할 수 있습니다.",
      type: "action",
      metric: "평일 가동률 67%",
      trend: "stable",
    },
    {
      storeId: "store-3",
      storeName: "3호점 (중랑)",
      insight: "최근 2주간 예약 취소율이 18%로 높아졌습니다. 취소 사유 분석 결과 '교통 불편' 언급이 많았습니다. 셔틀 서비스 도입을 검토해보세요.",
      type: "warning",
      metric: "취소율 18%",
      trend: "up",
    },
    {
      storeId: "store-4",
      storeName: "4호점 (인천)",
      insight: "4월 인천 벚꽃 시즌 예약이 전년 대비 34% 증가했습니다. 조기 마감 대비 객실 확보를 권장합니다.",
      type: "positive",
      metric: "예약 +34%",
      trend: "up",
    },
  ];
}

export interface RevenueBreakdown {
  category: string;
  amount: number;
  percentage: number;
  color: string;
}

export function getRevenueBreakdown(): RevenueBreakdown[] {
  return [
    { category: "숙박 매출", amount: 12160, percentage: 80, color: "bg-blue-500" },
    { category: "장기 투숙", amount: 1520, percentage: 10, color: "bg-indigo-500" },
    { category: "얼리/레이트 수수료", amount: 760, percentage: 5, color: "bg-purple-500" },
    { category: "부대 수입", amount: 456, percentage: 3, color: "bg-pink-500" },
    { category: "프로모션 할인", amount: -304, percentage: -2, color: "bg-red-400" },
  ];
}

export interface OccupancyPrediction {
  day: string;
  shortDay: string;
  predicted: number;
  actual?: number;
}

export function getWeeklyOccupancyPrediction(): OccupancyPrediction[] {
  return [
    { day: "2026-03-20", shortDay: "금", predicted: 88, actual: 85 },
    { day: "2026-03-21", shortDay: "토", predicted: 95 },
    { day: "2026-03-22", shortDay: "일", predicted: 92 },
    { day: "2026-03-23", shortDay: "월", predicted: 72 },
    { day: "2026-03-24", shortDay: "화", predicted: 68 },
    { day: "2026-03-25", shortDay: "수", predicted: 70 },
    { day: "2026-03-26", shortDay: "목", predicted: 74 },
  ];
}
