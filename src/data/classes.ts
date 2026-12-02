// 학년별 수업 정보. [TODO]로 시작하는 문장은 아직 채워야 하는 부분이며 화면에 노란색으로 표시됩니다.
export type ClassInfo = {
  slug: string;
  title: string;
  lead: string;
  schedule: { group: string; time: string }[];
  weeklyHours: string;
  tracks: { name: string; body: string[] }[];
  steps?: string[];
  books?: string;
  notes: string[];
};

export const classes: ClassInfo[] = [
  {
    slug: 'elementary',
    title: '초등부',
    lead: '[TODO] 초등부 수업을 한두 문장으로 소개해 주세요. 예: 계산 습관과 문제를 끝까지 읽는 힘을 먼저 만듭니다.',
    schedule: [{ group: '[TODO] 초등 ○~○학년', time: '[TODO] 요일 · 시간' }],
    weeklyHours: '[TODO] 주 ○시간',
    tracks: [{ name: '[TODO] 과정 이름', body: ['[TODO] 수업 방식, 교재, 평가 방법을 적어 주세요.'] }],
    notes: ['학원 상황에 따라 시간표와 교재는 바뀔 수 있습니다.'],
  },
  {
    slug: 'middle',
    title: '중등부',
    lead: '[TODO] 중등부 수업을 한두 문장으로 소개해 주세요. 예: 학교별 내신 대비와 다음 학기 심화 연계를 함께 진행합니다.',
    schedule: [{ group: '[TODO] 중1~중3', time: '[TODO] 요일 · 시간' }],
    weeklyHours: '[TODO] 주 ○시간',
    tracks: [{ name: '[TODO] 과정 이름', body: ['[TODO] 내신 대비 기간 운영 방식, 대상 학교(다율중·산내중 등)를 적어 주세요.'] }],
    notes: ['학원 상황에 따라 시간표와 교재는 바뀔 수 있습니다.'],
  },
  {
    slug: 'high',
    title: '고등부',
    lead: '현행 진도를 단계적으로 쌓고, 매달 평가로 확인합니다. 다음 학기 과정은 단순 선행이 아닌 심화 연계 학습으로 진행합니다.',
    schedule: [
      { group: '고등 1·2·3학년', time: '월·수·금 또는 화·목·토 오후 7:30~10:00 (금요일 90분), 토 오후 1:00~2:30' },
      { group: '특목고', time: '토 오후 1:30~7:30' },
    ],
    weeklyHours: '주 7시간',
    steps: ['기본 연산', '개념 정리', '유형 학습', '모의고사'],
    tracks: [
      {
        name: '고등 1·2학년 (내신 + 모의고사)',
        body: [
          '주 3회 중 2회는 판서 강의로 현행 진도를 학습하고, 1회는 유형 분석과 평가 수업으로 진행합니다.',
          '매월 마지막 주에 정기 평가를 보고, 평가 결과와 학습 보고서를 매달 휴대폰으로 보내 드립니다.',
          '담당 선생님과 과정은 매년 1월에 바뀝니다.',
        ],
      },
      {
        name: '고등 3학년 · 특목고 1·2학년',
        body: [
          '주 2회 주말 수업이며, 진도와 수업 시간, 난이도는 학생마다 따로 정합니다.',
          '기본 개념이나 단순 진도가 아닌 고난도 문제를 체계적으로 다루는, 수능 고득점을 목표로 하는 수업입니다.',
        ],
      },
    ],
    books: '더개념 블랙라벨, EBS 수능특강, 고난도 올림포스, 메가스터디 등 시중 교재와 학원 자체 제작 교재',
    notes: ['상세 시간은 학원으로 문의해 주세요.', '학원 상황에 따라 시간표와 교재는 바뀔 수 있습니다.'],
  },
];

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

// 수강료 (교습비). 교육지원청에 신고된 금액·시간과 반드시 일치해야 합니다.
export const tuition = [
  { level: '초등부', fee: '240,000원 / 270,000원', detail: '[TODO] 과정별 구분과 월 교습시간' },
  { level: '중등부', fee: '320,000원', detail: '[TODO] 월 교습시간' },
  { level: '고등부', fee: '370,000원 / 395,000원', detail: '[TODO] 과정별 구분과 월 교습시간' },
];
