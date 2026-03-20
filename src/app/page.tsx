import { Hotel, ArrowRight, Shield, Smartphone, BarChart3, Building2 } from "lucide-react";
import Link from "next/link";

const features = [
  { icon: Building2, title: "다점포 통합 관리", desc: "고시원, 원룸텔, 쉐어하우스 — 모든 매장을 한 화면에서" },
  { icon: Smartphone, title: "무인 체크인", desc: "QR 코드 + 비밀번호로 대면 없이 입실 완료" },
  { icon: BarChart3, title: "매출/정산 분석", desc: "매장별 가동률, 매출, 정산을 실시간 비교" },
  { icon: Shield, title: "IoT 도어락 연동", desc: "스마트락 자동 제어로 키 관리 부담 제로" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <header className="bg-slate-900 text-white">
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Hotel size={28} className="text-blue-400" />
            <span className="text-xl font-bold tracking-wider">STAYJOY</span>
          </div>
          <Link
            href="/admin"
            className="text-sm text-slate-300 hover:text-white transition-colors"
          >
            관리자 로그인
          </Link>
        </nav>

        <div className="max-w-6xl mx-auto px-6 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            공간 운영의 새로운 기준
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            무인 숙박 공간을
            <br />
            <span className="text-blue-400">하나의 대시보드</span>로
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10">
            고시원, 원룸텔, 쉐어하우스, 스테이 — 여러 매장을 통합 관리하고,
            고객은 비대면으로 예약부터 입실까지 한번에.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/admin"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-blue-600/30"
            >
              대시보드 체험하기 <ArrowRight size={20} />
            </Link>
            <Link
              href="/book/store-1"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors border border-white/20"
            >
              고객 예약 데모
            </Link>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">왜 STAYJOY인가?</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            기존 PMS는 호텔 중심, 단일 매장 한정. STAYJOY는 소규모 숙박의 현실에 맞춘 플랫폼입니다.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f) => (
            <div key={f.title} className="p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow group">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <f.icon size={24} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">지금 바로 시작하세요</h2>
          <p className="text-slate-400 mb-8">
            매장 등록부터 첫 예약까지, 10분이면 충분합니다.
          </p>
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors"
          >
            무료로 시작하기 <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-gray-400">
            <Hotel size={20} />
            <span className="font-bold">STAYJOY</span>
          </div>
          <p className="text-sm text-gray-400">
            &copy; 2026 STAYJOY. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
