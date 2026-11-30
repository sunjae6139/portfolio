// =========================================================
// 사이트 설정 — 바꿀 일이 있으면 이 파일만 고치면 됩니다.
// =========================================================
window.SITE = {
  name: "윤선재",
  title: "윤선재의 포트폴리오",

  // Supabase 연결 정보 (공개용 키라서 사이트에 들어가도 안전합니다)
  supabaseUrl: "https://nghgwlfuxxqrqygcingz.supabase.co",
  supabaseKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5naGd3bGZ1eHhxcnF5Z2Npbmd6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA0MTA2OTksImV4cCI6MjA4NTk4NjY5OX0.vrDnlhFjkGly9uvZcYYzxCcG0NHN1Zyr2Zthin9yB7c",

  // 구글 애드센스 — 비어 있으면 광고를 전혀 띄우지 않습니다.
  // 2001ybrand.com 에는 광고를 띄우지 않음 (사용자 요청). 다시 켜려면 ca-pub-3738597792586528 / 8820139115
  adsenseClient: "",
  adsenseSlot: "",

  // 운영 중인 외부 사이트 (홈 화면 "전체 사이트"에 표시)
  directory: {
    naver: {
      main: {
        name: "자연의 선재",
        url: "https://blog.naver.com/opl3223",
        desc: "한 사람이 바라보는 넓은 세상. 윤선재의 메인 블로그입니다.",
      },
      sub: [
        { name: "로드앤로", url: "https://blog.naver.com/ydy9319", desc: "오늘의 이슈, 생활법률, 자동차 정보를 정확하게 정리합니다." },
        { name: "서브 블로그", url: "https://blog.naver.com/opl9319", desc: "새롭게 준비 중인 네이버 블로그입니다." },
      ],
    },
    wordpress: {
      ads: [
        { name: "머니 인사이트", url: "https://finance.2001ybrand.com", icon: "💰", desc: "주식·ETF, 대출·금리, 세금·절세, 정부지원금" },
        { name: "생활법률 인사이트", url: "https://law.2001ybrand.com", icon: "⚖️", desc: "가족법, 계약·민사, 형사, 노동 문제" },
        { name: "레저 인사이트", url: "https://leisure.2001ybrand.com", icon: "🏕️", desc: "캠핑·차박, 여행, 축제·전시, 쇼핑" },
        { name: "건강 인사이트", url: "https://health.2001ybrand.com", icon: "🩺", desc: "의약품 복용법, 질환·증상, 치과, 건강식품" },
        { name: "비즈 인사이트", url: "https://business.2001ybrand.com", icon: "📈", desc: "창업, 마케팅, 경제·산업, 엔터 트렌드" },
      ],
    },
  },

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
