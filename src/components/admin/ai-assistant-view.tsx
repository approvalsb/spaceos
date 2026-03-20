"use client";

import { useState } from "react";
import {
  Bot,
  Zap,
  TrendingUp,
  MessageSquare,
  ToggleLeft,
  ToggleRight,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  CheckCircle,
  XCircle,
  Clock,
  ThumbsUp,
  BarChart3,
  Brain,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  Users,
  DollarSign,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AUTO_APPROVAL_RULES,
  generatePricingRecommendations,
  generateAutomationLogs,
  getChatbotStats,
  getRevenueForecast,
  getStoreInsights,
  getRevenueBreakdown,
  getWeeklyOccupancyPrediction,
  type AutoApprovalRule,
} from "@/lib/ai-engine";

type AITab = "automation" | "chatbot" | "revenue";

export function AIAssistantView() {
  const [activeTab, setActiveTab] = useState<AITab>("automation");

  const tabs = [
    { id: "automation" as const, label: "운영 자동화", icon: Zap },
    { id: "chatbot" as const, label: "AI 챗봇 관리", icon: MessageSquare },
    { id: "revenue" as const, label: "매출 예측/분석", icon: TrendingUp },
  ];

  return (
    <div className="space-y-6">
      {/* AI Header */}
      <div className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white p-6 rounded-2xl shadow-lg">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Brain size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold">AI 어시스턴트</h2>
            <p className="text-violet-200 text-sm">Space OS 지능형 운영 시스템</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">142</p>
            <p className="text-xs text-violet-200">오늘 자동 처리</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">94.2%</p>
            <p className="text-xs text-violet-200">챗봇 해결률</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-2xl font-bold">+6.5%</p>
            <p className="text-xs text-violet-200">예측 매출 성장</p>
          </div>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex gap-2 bg-white p-1.5 rounded-xl shadow-sm border border-gray-100">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all",
              activeTab === tab.id
                ? "bg-indigo-600 text-white shadow-md"
                : "text-gray-500 hover:bg-gray-50"
            )}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === "automation" && <AutomationPanel />}
      {activeTab === "chatbot" && <ChatbotPanel />}
      {activeTab === "revenue" && <RevenuePanel />}
    </div>
  );
}

// ─── 1. 운영 자동화 패널 ───

function AutomationPanel() {
  const [rules, setRules] = useState<AutoApprovalRule[]>(AUTO_APPROVAL_RULES);
  const pricing = generatePricingRecommendations();
  const logs = generateAutomationLogs();

  const toggleRule = (id: string) => {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  };

  return (
    <div className="space-y-6">
      {/* Auto Approval Rules */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Zap size={18} className="text-amber-500" />
            <h3 className="font-bold text-gray-800">자동 승인 규칙</h3>
          </div>
          <span className="text-xs text-gray-500">{rules.filter((r) => r.enabled).length}개 활성</span>
        </div>
        <div className="divide-y divide-gray-50">
          {rules.map((rule) => (
            <div key={rule.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className={cn("w-2 h-2 rounded-full", rule.enabled ? "bg-green-500" : "bg-gray-300")} />
                  <span className="font-medium text-gray-800">{rule.name}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1 ml-4 font-mono">{rule.condition}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs text-gray-500">{rule.approvedCount}건 처리</span>
                <button onClick={() => toggleRule(rule.id)} className="text-gray-400 hover:text-gray-600">
                  {rule.enabled ? (
                    <ToggleRight size={28} className="text-green-500" />
                  ) : (
                    <ToggleLeft size={28} className="text-gray-300" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Dynamic Pricing */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <DollarSign size={18} className="text-green-500" />
            <h3 className="font-bold text-gray-800">AI 동적 가격 추천</h3>
          </div>
          <span className="text-xs bg-violet-100 text-violet-700 px-2 py-1 rounded-full font-medium">AI 분석 완료</span>
        </div>
        <div className="divide-y divide-gray-50">
          {pricing.map((p) => (
            <div key={p.storeId} className="px-6 py-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-800">{p.storeName}</span>
                <div className="flex items-center gap-3">
                  <span className="text-gray-400 line-through text-sm">₩{p.currentPrice.toLocaleString()}</span>
                  <ArrowRight size={14} className="text-gray-400" />
                  <span className="font-bold text-indigo-600">₩{p.recommendedPrice.toLocaleString()}</span>
                  <span className={cn(
                    "text-xs font-bold px-2 py-0.5 rounded-full",
                    p.changePercent > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  )}>
                    {p.changePercent > 0 ? "+" : ""}{p.changePercent}%
                  </span>
                </div>
              </div>
              <p className="text-xs text-gray-500">{p.reason}</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                  <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${p.confidence}%` }} />
                </div>
                <span className="text-xs text-gray-400">신뢰도 {p.confidence}%</span>
                <button className="text-xs bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700 transition-colors">
                  적용
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Automation Log */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-blue-500" />
            <h3 className="font-bold text-gray-800">자동화 실행 로그</h3>
          </div>
        </div>
        <div className="divide-y divide-gray-50">
          {logs.map((log) => (
            <div key={log.id} className="px-6 py-3 flex items-start gap-3 hover:bg-gray-50 transition-colors">
              {log.result === "success" && <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />}
              {log.result === "skipped" && <Clock size={16} className="text-yellow-500 mt-0.5 shrink-0" />}
              {log.result === "failed" && <XCircle size={16} className="text-red-500 mt-0.5 shrink-0" />}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-gray-400">{log.timestamp}</span>
                  <span className={cn(
                    "text-xs px-1.5 py-0.5 rounded font-medium",
                    log.action === "자동 승인" ? "bg-blue-100 text-blue-700" :
                    log.action === "가격 조정" ? "bg-green-100 text-green-700" :
                    log.action === "청소 알림" ? "bg-yellow-100 text-yellow-700" :
                    "bg-red-100 text-red-700"
                  )}>
                    {log.action}
                  </span>
                </div>
                <p className="text-sm text-gray-700 mt-0.5">{log.target}</p>
                <p className="text-xs text-gray-400">{log.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── 2. 챗봇 관리 패널 ───

function ChatbotPanel() {
  const stats = getChatbotStats();

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <Users size={18} className="text-blue-500" />
            <span className="text-xs text-green-600 font-medium">+12% ↑</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{stats.totalConversations}</p>
          <p className="text-xs text-gray-500">총 대화 수</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <Bot size={18} className="text-green-500" />
            <span className="text-xs text-green-600 font-medium">{Math.round(stats.resolvedByAI / stats.totalConversations * 100)}%</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{stats.resolvedByAI}</p>
          <p className="text-xs text-gray-500">AI 자동 해결</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <MessageSquare size={18} className="text-amber-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{stats.escalatedToHuman}</p>
          <p className="text-xs text-gray-500">운영자 전달</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <ThumbsUp size={18} className="text-violet-500" />
          </div>
          <p className="text-2xl font-bold text-gray-800">{stats.satisfactionRate}%</p>
          <p className="text-xs text-gray-500">고객 만족도</p>
        </div>
      </div>

      {/* Top Questions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <BarChart3 size={18} className="text-indigo-500" />
            <h3 className="font-bold text-gray-800">자주 묻는 질문 TOP 6</h3>
          </div>
        </div>
        <div className="p-6 space-y-4">
          {stats.topQuestions.map((q, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="text-xs font-bold text-gray-400 w-6">{i + 1}</span>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-gray-700">{q.question}</span>
                  <span className="text-xs text-gray-500">{q.count}건 ({q.percentage}%)</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className="bg-indigo-500 h-2 rounded-full transition-all"
                    style={{ width: `${q.percentage * 3}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Response Time + Satisfaction */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">응답 시간 분석</h3>
          <div className="flex items-center justify-center h-32">
            <div className="text-center">
              <p className="text-4xl font-bold text-indigo-600">{stats.avgResponseTime}</p>
              <p className="text-sm text-gray-500 mt-1">평균 응답 시간</p>
              <p className="text-xs text-green-600 mt-2">업계 평균(5초) 대비 76% 빠름</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div className="bg-green-50 rounded-lg p-3">
              <p className="text-lg font-bold text-green-700">0.8초</p>
              <p className="text-xs text-gray-500">FAQ 응답</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-3">
              <p className="text-lg font-bold text-blue-700">1.5초</p>
              <p className="text-xs text-gray-500">예약 문의</p>
            </div>
            <div className="bg-amber-50 rounded-lg p-3">
              <p className="text-lg font-bold text-amber-700">3.2초</p>
              <p className="text-xs text-gray-500">복합 질문</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">채널별 문의 비율</h3>
          <div className="space-y-4 mt-6">
            {[
              { name: "고객 예약 페이지", pct: 52, color: "bg-indigo-500" },
              { name: "카카오톡 연동", pct: 28, color: "bg-yellow-500" },
              { name: "네이버 예약", pct: 12, color: "bg-green-500" },
              { name: "직접 전화 문의", pct: 8, color: "bg-gray-400" },
            ].map((ch) => (
              <div key={ch.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{ch.name}</span>
                  <span className="font-medium text-gray-800">{ch.pct}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5">
                  <div className={cn("h-2.5 rounded-full", ch.color)} style={{ width: `${ch.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Chat Preview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <h3 className="font-bold text-gray-800">실시간 채팅 모니터링</h3>
          </div>
          <span className="text-xs text-gray-500">현재 활성 대화 3건</span>
        </div>
        <div className="p-6 space-y-3">
          {[
            { user: "고객 A", message: "주차장이 있나요?", time: "방금 전", status: "AI 응답 완료", statusColor: "text-green-600 bg-green-50" },
            { user: "고객 B", message: "체크인 시간 변경 가능한가요?", time: "2분 전", status: "AI 응답 중", statusColor: "text-blue-600 bg-blue-50" },
            { user: "고객 C", message: "단체 예약(10명) 할인 문의", time: "5분 전", status: "운영자 전달", statusColor: "text-amber-600 bg-amber-50" },
          ].map((chat, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xs font-bold">
                  {chat.user.slice(-1)}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{chat.message}</p>
                  <p className="text-xs text-gray-400">{chat.user} · {chat.time}</p>
                </div>
              </div>
              <span className={cn("text-xs px-2 py-1 rounded-full font-medium", chat.statusColor)}>
                {chat.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── 3. 매출 예측/분석 패널 ───

function RevenuePanel() {
  const forecast = getRevenueForecast();
  const insights = getStoreInsights();
  const breakdown = getRevenueBreakdown();
  const occupancy = getWeeklyOccupancyPrediction();

  const maxPredicted = Math.max(...forecast.map((f) => f.upper));

  return (
    <div className="space-y-6">
      {/* Revenue Forecast Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="font-bold text-gray-800">AI 매출 예측</h3>
            <p className="text-xs text-gray-500 mt-1">과거 6개월 데이터 기반 3개월 예측</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-indigo-500" /> 실제 매출</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-violet-300" /> 예측 범위</span>
            <span className="flex items-center gap-1"><span className="w-3 h-1 bg-indigo-400" /> 예측선</span>
          </div>
        </div>

        {/* Chart */}
        <div className="relative h-56 flex items-end gap-1.5">
          {forecast.map((f, i) => {
            const barHeight = (f.predicted / maxPredicted) * 100;
            const lowerHeight = (f.lower / maxPredicted) * 100;
            const upperHeight = (f.upper / maxPredicted) * 100;
            const actualHeight = f.actual ? (f.actual / maxPredicted) * 100 : 0;
            const isFuture = !f.actual;

            return (
              <div key={i} className="flex-1 flex flex-col items-center relative group">
                {/* Tooltip */}
                <div className="opacity-0 group-hover:opacity-100 absolute -top-16 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs p-2 rounded-lg pointer-events-none whitespace-nowrap z-10 shadow-lg">
                  <p className="font-bold">{f.month}</p>
                  {f.actual && <p>실제: {f.actual.toLocaleString()}만</p>}
                  <p>예측: {f.predicted.toLocaleString()}만</p>
                  <p className="text-gray-400">{f.lower.toLocaleString()}~{f.upper.toLocaleString()}만</p>
                </div>

                <div className="w-full relative" style={{ height: "200px" }}>
                  {/* Prediction range */}
                  <div
                    className="absolute bottom-0 w-full bg-violet-100 rounded-t-sm"
                    style={{ height: `${upperHeight}%` }}
                  />
                  <div
                    className="absolute bottom-0 w-full bg-white"
                    style={{ height: `${lowerHeight}%` }}
                  />

                  {/* Predicted */}
                  <div
                    className={cn(
                      "absolute bottom-0 w-full rounded-t-sm transition-all",
                      isFuture ? "bg-violet-300/60 border-2 border-dashed border-violet-400" : "bg-indigo-500"
                    )}
                    style={{ height: `${barHeight}%` }}
                  />

                  {/* Actual overlay */}
                  {f.actual && (
                    <div
                      className="absolute bottom-0 w-full bg-indigo-600 rounded-t-sm"
                      style={{ height: `${actualHeight}%` }}
                    />
                  )}
                </div>

                <span className="text-xs text-gray-400 mt-2">{f.month.split(".")[1]}월</span>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="bg-indigo-50 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-600">4월 예측 매출</p>
            <p className="text-xl font-bold text-indigo-600">1억 6,200만</p>
            <p className="text-xs text-green-600 mt-1">전월 대비 +6.6%</p>
          </div>
          <div className="bg-violet-50 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-600">5월 예측 매출</p>
            <p className="text-xl font-bold text-violet-600">1억 7,100만</p>
            <p className="text-xs text-green-600 mt-1">전월 대비 +5.6%</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-600">6월 예측 매출</p>
            <p className="text-xl font-bold text-purple-600">1억 8,500만</p>
            <p className="text-xs text-green-600 mt-1">전월 대비 +8.2%</p>
          </div>
        </div>
      </div>

      {/* Weekly Occupancy Prediction */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-bold text-gray-800 mb-4">주간 가동률 예측</h3>
        <div className="grid grid-cols-7 gap-3">
          {occupancy.map((day) => {
            const isWeekend = day.shortDay === "토" || day.shortDay === "일";
            return (
              <div key={day.day} className="text-center">
                <div className={cn(
                  "relative h-28 rounded-lg flex flex-col justify-end overflow-hidden",
                  isWeekend ? "bg-indigo-50" : "bg-gray-50"
                )}>
                  <div
                    className={cn(
                      "w-full rounded-t-lg transition-all",
                      day.predicted >= 90 ? "bg-indigo-600" :
                      day.predicted >= 75 ? "bg-indigo-500" :
                      day.predicted >= 60 ? "bg-indigo-400" : "bg-indigo-300"
                    )}
                    style={{ height: `${day.predicted}%` }}
                  />
                  {day.actual && (
                    <div className="absolute top-2 left-1/2 -translate-x-1/2">
                      <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-medium">
                        실제 {day.actual}%
                      </span>
                    </div>
                  )}
                </div>
                <p className={cn("text-sm font-bold mt-2", isWeekend ? "text-indigo-600" : "text-gray-700")}>{day.shortDay}</p>
                <p className="text-xs text-gray-400">{day.predicted}%</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Store Insights */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Lightbulb size={18} className="text-amber-500" />
            <h3 className="font-bold text-gray-800">AI 매장별 인사이트</h3>
          </div>
        </div>
        <div className="divide-y divide-gray-50">
          {insights.map((insight) => (
            <div key={insight.storeId} className="px-6 py-4 flex items-start gap-4 hover:bg-gray-50 transition-colors">
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5",
                insight.type === "positive" ? "bg-green-100 text-green-600" :
                insight.type === "warning" ? "bg-red-100 text-red-600" :
                "bg-amber-100 text-amber-600"
              )}>
                {insight.type === "positive" ? <TrendingUp size={18} /> :
                 insight.type === "warning" ? <AlertTriangle size={18} /> :
                 <Target size={18} />}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-gray-800">{insight.storeName}</span>
                  <span className={cn(
                    "text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1",
                    insight.trend === "up" ? "bg-green-100 text-green-700" :
                    insight.trend === "down" ? "bg-red-100 text-red-700" :
                    "bg-gray-100 text-gray-600"
                  )}>
                    {insight.trend === "up" ? <ArrowUpRight size={12} /> :
                     insight.trend === "down" ? <ArrowDownRight size={12} /> :
                     <Minus size={12} />}
                    {insight.metric}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{insight.insight}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Revenue Breakdown */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-bold text-gray-800 mb-4">매출 구성 분석</h3>
        <div className="flex h-6 rounded-full overflow-hidden mb-6">
          {breakdown.filter((b) => b.percentage > 0).map((b) => (
            <div key={b.category} className={cn("h-full", b.color)} style={{ width: `${b.percentage}%` }} title={b.category} />
          ))}
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {breakdown.map((b) => (
            <div key={b.category} className="text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <span className={cn("w-3 h-3 rounded-full", b.color)} />
                <span className="text-xs text-gray-500">{b.category}</span>
              </div>
              <p className={cn("font-bold text-sm", b.amount < 0 ? "text-red-500" : "text-gray-800")}>
                {b.amount < 0 ? "-" : ""}₩{Math.abs(b.amount).toLocaleString()}만
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
