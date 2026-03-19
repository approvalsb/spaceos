# STAYJOY (SpaceOS) — 공간 운영 플랫폼 기획안

## 1. 프로젝트 개요

**STAYJOY**는 고시원, 원룸텔, 쉐어하우스, 스테이 등 **무인/반무인 숙박 공간**을 다점포로 통합 관리하는 SaaS 플랫폼이다.

### 핵심 가치
- **운영자**: 여러 매장을 하나의 대시보드에서 실시간 관리
- **투숙객**: 모바일로 예약 → 결제 → QR/비밀번호 체크인 (대면 없음)
- **수익모델**: 플랫폼 수수료 3% + 프리미엄 플랜 (월정액)

### 타겟 사용자
| 세그먼트 | 페르소나 | 핵심 니즈 |
|---------|---------|----------|
| 다점포 운영자 | 이동원 대표 (매장 4개) | 통합 관리, 자동화, 정산 |
| 소규모 운영자 | 1~2개 매장 사장님 | 무인 체크인, 객실 관리 |
| 투숙객 | 단기/중장기 거주자 | 비대면 입실, 간편 결제 |

---

## 2. MVP 스코프 (Phase 1)

### 포함 (In Scope)
1. **운영자 대시보드**
   - 다점포 통합 현황 (KPI 카드, 매장별 비교)
   - 객실 상태 관리 (공실/입실/청소/수리 — 수동 전환)
   - 예약 목록 + 승인/코드 발송
   - 매출/정산 요약

2. **고객 예약 플로우**
   - 객실 선택 → 정보 입력 → 결제 → 체크인 코드 발급
   - PortOne V2 연동 (토스/카드)
   - QR 코드 생성 + 4자리 비밀번호

3. **인증/권한**
   - 운영자 로그인 (Better Auth)
   - 고객은 비회원 예약 (전화번호 기반)

4. **매장/객실 CRUD**
   - 매장 등록/수정/삭제
   - 객실 등록 (호수, 타입, 가격)

### 제외 (Out of Scope — Phase 2+)
- IoT 도어락 실제 연동 (API 준비만)
- 청소 스태프 전용 앱
- 실시간 WebSocket (초기엔 polling)
- 리뷰/평점 시스템
- 마케팅/SEO 기능

---

## 3. 기술 스택

| 레이어 | 기술 | 선택 이유 |
|--------|------|----------|
| 프레임워크 | Next.js 15 (App Router) | 블로릿과 동일, SSR/API 통합 |
| 스타일링 | Tailwind CSS + shadcn/ui | 빠른 개발, 일관된 디자인 |
| ORM/DB | Prisma + PostgreSQL (Supabase) | 검증된 스택 |
| 인증 | Better Auth | 블로릿과 동일 |
| 결제 | PortOne V2 | 토스/카드 통합 |
| QR 생성 | qrcode 라이브러리 | 체크인 코드용 |
| 배포 | Vercel | 즉시 배포 |
| 아이콘 | Lucide React | 원본 데모와 동일 |

---

## 4. 데이터 모델 (Prisma Schema)

```
User (운영자)
 ├── id, email, name, role (OWNER/MANAGER/STAFF)
 │
 └── Store (매장) [1:N]
      ├── id, name, type (고시원/원룸텔/쉐어하우스/스테이)
      ├── address, phone
      │
      └── Room (객실) [1:N]
           ├── id, number, type, price, status (AVAILABLE/OCCUPIED/CLEANING/MAINTENANCE)
           ├── passcode (4자리)
           │
           └── Reservation (예약) [1:N]
                ├── id, guestName, guestPhone
                ├── checkIn, checkOut, persons
                ├── status (PENDING/CONFIRMED/CHECKED_IN/COMPLETED/CANCELLED)
                ├── totalAmount, paidAt
                └── paymentId (PortOne)
```

### 추가 테이블
- **Payment**: 결제 내역 (PortOne 웹훅 기록)
- **Notification**: 알림 (청소완료, 결제오류, 문의 등)
- **Settlement**: 정산 (매장별 월간 정산 데이터)

---

## 5. 페이지 구조

### 운영자 (Admin) — `/admin/*`
```
/admin                    → 통합 대시보드
/admin/stores             → 매장 목록/관리
/admin/stores/[id]        → 매장 상세 + 객실 그리드
/admin/stores/[id]/rooms  → 객실 CRUD
/admin/reservations       → 전체 예약 목록
/admin/revenue            → 매출/정산 분석
/admin/settings           → 설정
```

### 고객 (Client) — `/book/*`
```
/book/[storeId]           → 매장 소개 + 객실 선택
/book/[storeId]/checkout  → 정보 입력 + 결제
/book/confirm/[reservationId] → 예약 확인 + QR/비밀번호
```

### 공통
```
/                         → 랜딩 페이지
/login                    → 운영자 로그인
/api/*                    → API Routes
```

---

## 6. 핵심 플로우

### 예약 → 체크인 플로우
```
고객: 객실 선택 → 날짜/인원/연락처 입력
  → PortOne 결제 (토스/카드)
  → 결제 성공 시:
     ① Reservation 생성 (status: CONFIRMED)
     ② Room passcode 자동 생성 (4자리 랜덤)
     ③ QR 코드 생성 (reservationId 인코딩)
     ④ 고객 화면에 QR + 비밀번호 표시
     ⑤ (Phase 2) SMS 발송
```

### 운영자 객실 관리 플로우
```
대시보드 → 매장 선택 → 객실 그리드 표시
  → 객실 클릭: 상태 변경 (드롭다운)
  → OCCUPIED → CLEANING: 퇴실 처리
  → CLEANING → AVAILABLE: 청소 완료
  → AVAILABLE → MAINTENANCE: 수리 등록
```

---

## 7. MVP 개발 순서

### Step 1: 프로젝트 셋업 + DB
- [x] Next.js 15 + Tailwind + shadcn/ui 초기화
- [ ] Prisma 스키마 정의 + DB 마이그레이션
- [ ] Better Auth 설정

### Step 2: 운영자 대시보드
- [ ] 레이아웃 (사이드바 + 헤더)
- [ ] 통합 대시보드 (KPI 카드 + 매장 테이블)
- [ ] 매장/객실 CRUD
- [ ] 객실 그리드 (상태 관리)

### Step 3: 예약 시스템
- [ ] 예약 목록 (운영자)
- [ ] 고객 예약 페이지 (객실 선택 → 정보 입력)
- [ ] PortOne V2 결제 연동
- [ ] QR 코드 + 비밀번호 발급

### Step 4: 정산/알림
- [ ] 매출 요약 + 정산 리포트
- [ ] 알림 센터
- [ ] Vercel 배포

---

## 8. 일정 (예상)

| 단계 | 작업 | 기간 |
|------|------|------|
| Step 1 | 셋업 + DB + 인증 | 즉시 |
| Step 2 | 운영자 대시보드 | 핵심 |
| Step 3 | 예약 + 결제 | 핵심 |
| Step 4 | 정산 + 배포 | 마무리 |

---

## 9. 경쟁사 대비 차별점

| 기존 솔루션 | 한계 | STAYJOY 차별점 |
|------------|------|---------------|
| 여기어때/야놀자 | 호텔/모텔 중심, 고시원 미지원 | 고시원/원룸텔/쉐어하우스 특화 |
| 엑셀 관리 | 수동, 실시간 불가 | 실시간 대시보드 |
| 개별 PMS | 단일 매장만 지원 | 다점포 통합 관리 |
| 유인 프론트 | 인건비 부담 | 완전 무인 체크인 |
