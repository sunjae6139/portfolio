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
      noAds: [
        { name: "반려견 산책 가이드", url: "https://102030.kr", icon: "🐕", desc: "걷기 습관, 계절별 산책, 기본 훈련" },
        { name: "분리배출 가이드", url: "https://20002.kr", icon: "♻️", desc: "품목별 분리배출, 대형폐기물 처리" },
        { name: "3D 프린터 가이드", url: "https://2y16.co.kr", icon: "🖨️", desc: "설치, 베드·첫 레이어, 출력 문제 해결" },
        { name: "옷 관리 가이드", url: "https://jayeongroup.com", icon: "👕", desc: "세탁 위생, 건조·다림질, 계절옷 보관" },
        { name: "손글씨 연습 가이드", url: "https://jayeonnews.com", icon: "✍️", desc: "글씨 진단, 글자 균형, 연습 계획" },
        { name: "기계식 키보드 가이드", url: "https://roadmindmap.com", icon: "⌨️", desc: "배열·연결 방식, 소음, 구매와 AS" },
        { name: "가정 비상용품 가이드", url: "https://story01.co.kr", icon: "🧯", desc: "가족 구성별 비상용품, 단수·정전 대비" },
        { name: "재봉틀 가이드", url: "https://youthhub.co.kr", icon: "🧵", desc: "부속, 고장 점검, 기본 소품 만들기" },
        { name: "가죽공예 가이드", url: "https://youthline.co.kr", icon: "👜", desc: "가죽 고르기, 키트 비교, 공정별 문제 해결" },
        { name: "가구 배치 가이드", url: "https://youthlive.co.kr", icon: "🛋️", desc: "가구 반입 동선, 배치 간격, 체크리스트" },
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
