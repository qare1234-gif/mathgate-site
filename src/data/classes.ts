// 메인 페이지 '학년별 과정' (CHANGES_v2 4번, 원장님 원고). 수강료는 교육지원청 신고 금액과 일치해야 합니다.
// 초등부 금액 매칭(낮은 금액 = 3·4학년)은 원장님 확인 필요 (PROJECT_STATE.md).
export type Course = {
  title: string;
  body: string;
  schedule: string;
  fees: { label?: string; amount: string }[];
};

export const courses: Course[] = [
  {
    title: '초등부',
    body: '문제를 끝까지 읽어내는 문해력과 논리적으로 식을 세우는 첫 습관을 만듭니다. 현행 과정의 깊이 있는 탐구로 중등 수학의 단단한 토대를 세웁니다.',
    schedule: '주 2~3회 (6~7시간) · 정원 6명',
    fees: [
      { label: '3·4학년', amount: '240,000' },
      { label: '5·6학년', amount: '270,000' },
    ],
  },
  {
    title: '중등부',
    body: '중상위권에서 최상위권으로 도약하는 결정적 시기, 학교별 내신과 현행 심화를 동시에 잡습니다. 깊이 있는 현행 학습의 탄력으로 고등 과정까지 자연스럽게 연결합니다.',
    schedule: '주 2~3회 (6~7시간) · 정원 6명',
    fees: [{ amount: '320,000' }],
  },
  {
    title: '고등부',
    body: '현행 진도의 심화 문항을 단계적으로 돌파하고, 매달 평가를 통해 실전 감각을 조율합니다. 정교한 풀이 과정 교정과 오답 관리로 흔들리지 않는 최상위권 실력을 완성합니다.',
    schedule: '주 2~3회 (6~7시간) · 정원 6명',
    fees: [{ amount: '370,000' }],
  },
];
