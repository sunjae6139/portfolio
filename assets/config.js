// =========================================================
// 사이트 설정 — 바꿀 일이 있으면 이 파일만 고치면 됩니다.
// =========================================================
window.SITE = {
  name: "윤선재",
  title: "윤선재의 포트폴리오",

  // Supabase 연결 정보 (공개용 키라서 사이트에 들어가도 안전합니다)
  supabaseUrl: "https://nghgwlfuxxqrqygcingz.supabase.co",
  supabaseKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5naGd3bGZ1eHhxcnF5Z2Npbmd6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA0MTA2OTksImV4cCI6MjA4NTk4NjY5OX0.vrDnlhFjkGly9uvZcYYzxCcG0NHN1Zyr2Zthin9yB7c",

  // 구글 애드센스 — 승인받으면 "ca-pub-..." 값을 넣으세요. 비어 있으면 광고 자리만 표시됩니다.
  adsenseClient: "ca-pub-3738597792586528",
  adsenseSlot: "8820139115",

  // 블로그 카테고리
  categories: {
    career: {
      name: "진로 팁",
      icon: "🧭",
      desc: "진로를 고민하는 학생과 사회초년생을 위한 현실적인 팁",
    },
    leadership: {
      name: "리더십 · 교내 선거",
      icon: "🗳️",
      desc: "중·고등학생을 위한 리더십과 학생회 선거 운영 노하우",
    },
    car: {
      name: "자동차 용품",
      icon: "🚗",
      desc: "운전이 편해지는 자동차 용품 고르는 법과 추천",
      coupang: true, // 쿠팡파트너스 고지 문구 표시
    },
  },
};
