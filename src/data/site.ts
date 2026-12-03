// 사이트 전체에서 쓰는 기본 정보. 여기만 고치면 모든 페이지에 반영됩니다.
export const site = {
  name: '매쓰게이트 수학전문학원',
  shortName: '매쓰게이트',
  phone: '031-941-7877',
  sms: '010-5195-7877', // 문자 상담 번호 (상담 신청 페이지 '문자 남기기'). 전화는 phone
  registration: '파주교육지원청 등록 제1868호',
  address: '경기도 파주시 해올2길 2 태산W타워 704, 705호 (파리바게뜨 7층)',
  hours: '월–토 오후 2:00 – 10:00 / 일요일·공휴일 휴일', // 운영시간
  // 전화상담 시간. 평일 시작 시각은 원고의 '오전 12:00'을 오타로 보고 '오후'로 표기 (원장님 확인 필요)
  phoneHours: [
    { when: '평일 및 토요일', time: '오후 12:00 ~ 10:00' },
    { when: '일요일 및 공휴일', time: '오후 3:00 ~ 6:00' },
  ],
  kakao: '', // TODO: 카카오톡 채널 주소 (예: https://pf.kakao.com/_xxxx)
  naverMap: '', // TODO: 네이버 지도 공유 링크 (현재는 아래 naverPlace 사용)
  blog: '', // 블로그 주소는 아래 blogs 배열
  // 메인 페이지 검색 설명·og:description (다른 페이지는 각 페이지에서 따로 지정)
  description: '파주 운정 해오름마을 초·중·고 수학전문학원 매쓰게이트. 한 반 최대 6명, 학년별 전담 강사, 매월 학습 진단 리포트로 관리합니다. 상담 031-941-7877',
};

// 상단 메뉴 구조. 메뉴를 추가/삭제하려면 여기만 고치세요.
// '수업 안내' 메뉴는 삭제됨 (CHANGES_v2 1번). 단계별 학습·학년별 과정·내신·수능 섹션은 메인 페이지에 그대로 있음.
export const nav = [
  {
    label: '학원 소개',
    items: [
      { label: '인사말 · 원장 약력', href: 'about' },
      { label: '교육 철학', href: 'about/philosophy' },
      // '오시는 길'·'상담 안내'는 상담 신청 페이지(/contact/)로: 상담 안내는 맨 위, 오시는 길은 #location
      { label: '오시는 길', href: 'contact#location' },
      { label: '상담 안내', href: 'contact' },
      { label: '수강료', href: '#courses' }, // 메인 페이지 학년별 과정·수강료 섹션(id="courses")으로 이동
    ],
  },
  { label: '관리 시스템', href: 'system' },
  { label: 'Information', href: 'Information' }, // 기존 홈페이지와 같은 주소(대문자 I) 유지
  { label: '수강후기', href: 'reviews' },
];

// 헤더 바로가기 아이콘 (메인메뉴와 [상담 신청] 사이). 새 창으로 열림.
// 블로그 제목은 각 RSS의 채널 제목 (2026-12-02 기준). 호버 툴팁·스크린리더 라벨로 쓰임.
// TODO: 플레이스 링크는 검색 URL이라 환경에 따라 검색 목록이 뜰 수 있음. place ID 주소로 교체 권장.
export const blogs = [
  { href: 'https://blog.naver.com/mathgate100', title: '매쓰게이트(mathgate) 수학전문학원' },
  { href: 'https://blog.naver.com/mathgate_2023', title: '매쓰게이트 수학학원' },
];
export const naverPlace =
  'https://map.naver.com/p/search/%EB%A7%A4%EC%93%B0%EA%B2%8C%EC%9D%B4%ED%8A%B8?c=15.00,0,0,0,dh&placePath=%2Fhome%3Ffrom%3Dmap%26fromPanelNum%3D1%26additionalHeight%3D76%26timestamp%3D202612022113%26locale%3Dko%26svcName%3Dmap_pcv5%26searchText%3D%EB%A7%A4%EC%93%B0%EA%B2%8C%EC%9D%B4%ED%8A%B8';
export const shortcuts: { icon: 'pen' | 'pin'; href: string; title: string }[] = [
  ...blogs.map((b) => ({ icon: 'pen' as const, href: b.href, title: `${b.title} 블로그` })),
  { icon: 'pin', href: naverPlace, title: '네이버 플레이스' },
];

// base 경로를 붙여 주는 도우미 (BASE가 "/"가 아닐 때 대응)
export const url = (path = '') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path}`.replace(/\/+$/, '') || '/';
};
