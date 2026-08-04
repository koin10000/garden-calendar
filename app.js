// ===== Crop Database (강화도 기준: 중부·서해안) =====
// Week numbers: 1-52 (Week 1 = 1월 첫째 주)

const CROP_DATA = [
  // ===== 잎채소 =====
  {
    id: 'lettuce', name: '상추', category: 'leaf', emoji: '🥬',
    sowingWeeks: [9, 12], transplantWeeks: [11, 14], harvestWeeks: [15, 22],
    repeatSowing: [[9,12],[20,24],[33,36]],
    phases: [
      { name: '파종 준비', weeks: [8,9], tasks: [
        { type: 'other', desc: '상토 준비, 상자나 트레이에 파종', freq: '1회' }
      ]},
      { name: '파종', weeks: [9,10], tasks: [
        { type: 'sow', desc: '파종상에 줄뿌림, 복토는 얇게 (0.5cm)', freq: '1회' },
        { type: 'water', desc: '파종 후 미스트로 관수, 표토 마르지 않게 유지', freq: '매일' }
      ]},
      { name: '생육 초기', weeks: [10,13], tasks: [
        { type: 'water', desc: '본엽 2-3매 때 포기 간격 15cm로 솎음', freq: '1회' },
        { type: 'other', desc: '잡초 제거, 해충(진딩물) 확인', freq: '주 2회' },
        { type: 'water', desc: '토양이 마르지 않도록 아침저녁 관수', freq: '매일' }
      ]},
      { name: '생육 중기', weeks: [13,15], tasks: [
        { type: 'fert', desc: '웃거름: 요소 0.5% 액비 10일 간격 살포', freq: '10일 간격' },
        { type: 'pest', desc: '진딩물, 굼벙이 방제: 유기농 살충제(마트유 등) 살포', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [15,22], tasks: [
        { type: 'harvest', desc: '바깥잎부터 수확, 속잎은 계속 자람', freq: '수시' },
        { type: 'water', desc: '수확 후 관수로 신선도 유지', freq: '매일' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '봄~가을', prevention: '천적(무당벌레) 유인, 유기농 비누액 분무' },
      { name: '군파리류', season: '봄', prevention: '피톤액스 분무, 황색 끈끈이 트랩 설치' }
    ],
    seasonal: {
      spring: ['파종상 준비 및 파종 (3~4월)', '솎음 및 웃거름', '진딩물 방제'],
      summer: ['여름철 차광막 설치 (고온 시 결구 불량)', '축부병 예방: 배수 관리'],
      autumn: '가을파종 (8~9월) 가능',
      winter: '하우스나 실내에서 겨울파종 가능'
    },
    tips: '상추는 햇빛 4-6시간이면 충분, 여름철 고온에서는 쓴맛이 강해짐'
  },
  {
    id: 'cabbage', name: '배추', category: 'leaf', emoji: '🥬',
    sowingWeeks: [32, 35], transplantWeeks: [35, 38], harvestWeeks: [45, 49],
    phases: [
      { name: '파종 준비', weeks: [31,32], tasks: [
        { type: 'other', desc: '밭 만들기: 퇴비 2kg/㎡, 석회 100g/㎡ 기비', freq: '1회' },
        { type: 'other', desc: '이랑 높이 20cm, 포기 간격 35cm', freq: '1회' }
      ]},
      { name: '파종', weeks: [32,33], tasks: [
        { type: 'sow', desc: '포트나 파종상에 파종, 3일이면 발아', freq: '1회' },
        { type: 'water', desc: '발아 전까지 표토 건조 방지', freq: '매일' }
      ]},
      { name: '정식', weeks: [35,36], tasks: [
        { type: 'sow', desc: '본엽 4-5매 때 정식, 간격 35cm', freq: '1회' },
        { type: 'water', desc: '정식 후 충분한 관수, 활착까지 매일', freq: '매일 3일' }
      ]},
      { name: '생육 초기', weeks: [36,40], tasks: [
        { type: 'water', desc: '토양 수분 유지, 아침 관수 권장', freq: '2일 간격' },
        { type: 'pest', desc: '배추좀나방, 청벌레 방제: Bt 유제 살포', freq: '주 1회' },
        { type: 'other', desc: '잡초 제거, 배추흰나방 애벌레 확인', freq: '주 2회' }
      ]},
      { name: '생육 중기 (결구기)', weeks: [40,44], tasks: [
        { type: 'fert', desc: '웃거름 1차: 복합비료 30g//㎡ (정식 20일 후)', freq: '1회' },
        { type: 'fert', desc: '웃거름 2차: 복합비료 20g/㎡ (정식 35일 후)', freq: '1회' },
        { type: 'water', desc: '결구기 수분 요구 증가, 풍부한 관수', freq: '매일' },
        { type: 'pest', desc: '균핵병, 무름병 예방: 과습 방지', freq: '주 1회 점검' }
      ]},
      { name: '수확', weeks: [45,49], tasks: [
        { type: 'harvest', desc: '결구가 단단해지면 수확, 아래에서 잘라냄', freq: '1회' },
        { type: 'other', desc: '수확 후 밭 정리, 잔해물 제거 (병해충 월동 방지)', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '배추좀나방', season: '가을', prevention: 'Bt 유제, 에마멕틴 유제 살포' },
      { name: '균핵병', season: '가을~겨울', prevention: '배수 관리, 다습 방지, 발병 포기 즉시 제거' },
      { name: '배추흰나방', season: '가을', prevention: 'Bt 유제, 페리프로닐 유제 살포' }
    ],
    seasonal: {
      spring: '봄재배는 2월 하우스 파종 가능 (조기재배)',
      summer: '여름 배추는 고랭지 재배 권장',
      autumn: ['본격 파종 (8~9월)', '정식 및 결구기 관리', '수확 (11~12월)'],
      winter: ['저장 배추 월동 관리', '비닐 터널 설치로 동해 방지']
    },
    tips: '배추는 질소 과잉 시 무름병 발생, 균형 시비가 중요'
  },
  {
    id: 'spinach', name: '시금치', category: 'leaf', emoji: '🥬',
    sowingWeeks: [8,10], harvestWeeks: [13,16],
    repeatSowing: [[8,10],[35,38]],
    phases: [
      { name: '파종', weeks: [8,9], tasks: [
        { type: 'sow', desc: '줄뿌림, 간격 15cm, 복토 1cm', freq: '1회' },
        { type: 'water', desc: '발아 전 관수, 7-10일 발아', freq: '매일' }
      ]},
      { name: '생육', weeks: [9,13], tasks: [
        { type: 'water', desc: '토양 마르지 않게 관수', freq: '2일 간격' },
        { type: 'fert', desc: '엽색이 옅으면 요소 0.3% 엽면시비', freq: '1회' },
        { type: 'pest', desc: '잎마름병, 진딩물 점검', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [13,16], tasks: [
        { type: 'harvest', desc: '포기째 뽑거나 바깥잎 수확, 20cm 이상일 때', freq: '수시' }
      ]}
    ],
    pests: [
      { name: '잎마름병', season: '봄', prevention: '동황·보르도액 예방 살포, 다습 방지' },
      { name: '진딩물', season: '봄~초여름', prevention: '유기농 비누액 분무' }
    ],
    seasonal: {
      spring: ['파종 (3월) 및 수확', '진딩물 방제'],
      summer: '여름 재배 부적합 (장일/고온 시 추대)',
      autumn: ['가을파종 (9~10월) 권장', '겨울까지 수확 가능'],
      winter: '비닐 터널로 월동 재배 가능'
    },
    tips: '시금치는 단일식물, 가을파종이 품질이 좋음'
  },
  {
    id: 'perilla', name: '깻잎', category: 'leaf', emoji: '🌿',
    sowingWeeks: [14,16], transplantWeeks: [19,21], harvestWeeks: [24,40],
    phases: [
      { name: '파종 및 육묘', weeks: [14,18], tasks: [
        { type: 'sow', desc: '파종상에 파종, 25°C 발아 적온', freq: '1회' },
        { type: 'water', desc: '육묘 중 과습 주의, 오후 관수', freq: '2일 간격' }
      ]},
      { name: '정식', weeks: [19,20], tasks: [
        { type: 'sow', desc: '본엽 4-5매 정식, 포기 간격 30cm', freq: '1회' },
        { type: 'water', desc: '활착까지 충분한 관수', freq: '매일 5일' }
      ]},
      { name: '생육 중기', weeks: [21,26], tasks: [
        { type: 'fert', desc: '웃거름: 요소 0.5% 액비 15일 간격', freq: '15일 간격' },
        { type: 'pest', desc: '진딩물, 응애 방제: 유기농 살충제', freq: '주 1회' },
        { type: 'water', desc: '여름 고온기 충분한 관수', freq: '매일' }
      ]},
      { name: '수확', weeks: [24,40], tasks: [
        { type: 'harvest', desc: '아래 잎부터 수확, 15cm 이상 잎 채엽', freq: '7-10일 간격' },
        { type: 'fert', desc: '수확 후 웃거름으로 새 잎 유도', freq: '15일 간격' },
        { type: 'pest', desc: '여름철 세균반점병 주의, 환기 철저', freq: '주 1회 점검' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '여름~가을', prevention: '무당벌레 유인, 마트유 살포' },
      { name: '세균반점병', season: '여름', prevention: '비산 살포 방지, 환기, 발병 잎 제거' }
    ],
    seasonal: {
      spring: ['파종 및 육묘 (4~5월)', '정식'],
      summer: ['수확 시작 (6월~)', '고온기 관수 및 병해충 방제'],
      autumn: ['수확 지속 (가을까지)', '수확 종료 후 밭 정리'],
      winter: '월동 불가, 종자 채취 후 건조 보관'
    },
    tips: '깻잎은 햇빛이 좋을수록 향이 강함, 반그늘에서도 재배 가능'
  },
  {
    id: 'chives', name: '부추', category: 'leaf', emoji: '🌿',
    sowingWeeks: [16,20], harvestWeeks: [22,45],
    phases: [
      { name: '파종', weeks: [16,18], tasks: [
        { type: 'sow', desc: '줄뿌림, 간격 20cm, 발아 10-14일', freq: '1회' },
        { type: 'water', desc: '발아까지 표토 건조 방지', freq: '매일' }
      ]},
      { name: '생육 초기', weeks: [18,22], tasks: [
        { type: 'other', desc: '본엽 3-4매 때 솎음', freq: '1회' },
        { type: 'water', desc: '약간 건조하게 관리 (과습 주의)', freq: '3일 간격' }
      ]},
      { name: '수확 (반복 가능)', weeks: [22,45], tasks: [
        { type: 'harvest', desc: '지표면 3cm 위에서 수확, 재생하여 반복 수확', freq: '20-25일 간격' },
        { type: 'fert', desc: '수확 후 웃거름: 복합비료 20g/㎡', freq: '수확 후마다' },
        { type: 'pest', desc: '부추검은무늬병, 녹병 점검', freq: '주 1회' }
      ]}
    ],
    pests: [
      { name: '녹병', season: '여름~가을', prevention: '통풍 좋게 재식 간격 유지, 황색유诱杀' },
      { name: '부추검은무늬병', season: '여름', prevention: '과습 방지, 발병 잎 제거' }
    ],
    seasonal: {
      spring: ['파종 (4~5월)', '솎음'],
      summer: ['수확 (6월~)', '고온기 병해충 관리'],
      autumn: ['수확 지속', '밑거름 시비로 세력 회복'],
      winter: '지상부 고사, 뿌리 월동 후 봄 재생'
    },
    tips: '부추는 다년생, 3-4년마다 포기 나누기로 갱신'
  },
  {
    id: 'swege', name: '쪽파', category: 'leaf', emoji: '🧅',
    sowingWeeks: [35, 37], harvestWeeks: [16, 20],
    phases: [
      { name: '파종', weeks: [35, 36], tasks: [
        { type: 'sow', desc: '주아(씨앗) 파종 또는 분구 정식, 간격 15cm', freq: '1회' },
        { type: 'water', desc: '발아 및 활착까지 관수', freq: '매일' }
      ]},
      { name: '월동 및 생육', weeks: [37, 14], tasks: [
        { type: 'water', desc: '가뭄 시 관수, 일반적으로 건조에 강함', freq: '주 1회' },
        { type: 'other', desc: '잡초 제거, 멀칭 권장', freq: '월 1회' }
      ]},
      { name: '생육 중기', weeks: [14, 18], tasks: [
        { type: 'fert', desc: '1차 웃거름: 복합비료 20g/㎡ (3월)', freq: '1회' },
        { type: 'water', desc: '생육기 균일 관수', freq: '3일 간격' }
      ]},
      { name: '수확', weeks: [16, 20], tasks: [
        { type: 'harvest', desc: '잎: 수시 채엽, 구: 5~6월 굴취', freq: '잎: 수시, 구: 1회' },
        { type: 'fert', desc: '잎 수확 후 웃거름으로 재생 유도', freq: '15일 간격' }
      ]}
    ],
    pests: [
      { name: '잎마름병', season: '봄', prevention: '다습 방지, 통풍 유지' },
      { name: '파밤나방', season: '가을~봄', prevention: 'Bt 유제 살포' }
    ],
    seasonal: {
      spring: ['잎 수확 (4~5월)', '구 수확 (5~6월)', '웃거름 시비'],
      summer: '수확 종료 후 건조 보관',
      autumn: ['파종/정식 (9~10월)', '멀칭 및 월동 준비'],
      winter: '월동 관리 (건조 시 가뭄 관수)'
    },
    tips: '쪽파는 가을 파종 후 월동, 봄에 잎과 구를 수확, 다년생 가능'
  },
  {
    id: 'yeolmu', name: '열무', category: 'leaf', emoji: '🥬',
    sowingWeeks: [14, 16], harvestWeeks: [19, 22],
    repeatSowing: [[14,16],[33,35]],
    phases: [
      { name: '파종', weeks: [14, 15], tasks: [
        { type: 'sow', desc: '줄뿌림, 간격 15cm, 복토 1cm', freq: '1회' },
        { type: 'water', desc: '발아까지 관수, 4-5일 발아', freq: '매일' }
      ]},
      { name: '생육', weeks: [15, 19], tasks: [
        { type: 'water', desc: '토양 마르지 않게 관수', freq: '매일' },
        { type: 'other', desc: '본엽 2-3매 솎음', freq: '1회' },
        { type: 'pest', desc: '배추좀나방, 진딩물 점검', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [19, 22], tasks: [
        { type: 'harvest', desc: '파종 후 25-30일, 포기째 수확', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '배추좀나방', season: '봄~가을', prevention: 'Bt 유제 살포' },
      { name: '진딩물', season: '봄', prevention: '유기농 살충제' }
    ],
    seasonal: {
      spring: ['봄파종 (4월) 및 수확 (5월)', '물김장지 열무 재배'],
      summer: '여름 재배 부적합 (고온시 추대)',
      autumn: ['가을파종 (8~9월) 권장', '열무김치용 수확'],
      winter: '김장 열무 활용'
    },
    tips: '열무는 어린 무, 수확 시기가 빠름 (25-30일), 열무김치용으로 인기'
  },
  {
    id: 'chinggyung', name: '청경채', category: 'leaf', emoji: '🥬',
    sowingWeeks: [10, 12], harvestWeeks: [15, 20],
    repeatSowing: [[10,12],[20,24],[33,36]],
    phases: [
      { name: '파종', weeks: [10, 11], tasks: [
        { type: 'sow', desc: '줄뿌림 또는 포트 파종, 복토 0.5cm', freq: '1회' },
        { type: 'water', desc: '발아까지 관수, 3-5일 발아', freq: '매일' }
      ]},
      { name: '생육', weeks: [12, 15], tasks: [
        { type: 'other', desc: '본엽 2-3매 솎음 (간격 15cm)', freq: '1회' },
        { type: 'water', desc: '토양 마르지 않게 관수', freq: '매일' },
        { type: 'fert', desc: '웃거름: 요소 0.3% 액비', freq: '10일 간격' }
      ]},
      { name: '수확', weeks: [15, 20], tasks: [
        { type: 'harvest', desc: '파종 후 30-40일, 포기째 수확', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '봄~가을', prevention: '유기농 살충제' },
      { name: '배추좀나방', season: '봄~가을', prevention: 'Bt 유제' }
    ],
    seasonal: {
      spring: ['봄파종 (3월) 및 수확', '여름까지 연속 수확 가능'],
      summer: '고온시 약간 쓴맛, 차광 권장',
      autumn: ['가을파종 (8~9월) 최적', '품질 좋음'],
      winter: '하우스에서 겨울 재배 가능'
    },
    tips: '청경채는 생육이 빠르고 관리 쉬움, 반그늘에서도 재배 가능'
  },
  {
    id: 'ssukgat', name: '쑥갓', category: 'leaf', emoji: '🌿',
    sowingWeeks: [14, 16], harvestWeeks: [18, 22],
    repeatSowing: [[14,16],[33,35]],
    phases: [
      { name: '파종', weeks: [14, 15], tasks: [
        { type: 'sow', desc: '줄뿌림, 간격 15cm, 복토 0.5cm', freq: '1회' },
        { type: 'water', desc: '발아까지 관수, 5-7일 발아', freq: '매일' }
      ]},
      { name: '생육', weeks: [16, 18], tasks: [
        { type: 'other', desc: '본엽 3매 솎음', freq: '1회' },
        { type: 'water', desc: '토양 마르지 않게 관수', freq: '매일' }
      ]},
      { name: '수확', weeks: [18, 22], tasks: [
        { type: 'harvest', desc: '파종 후 25-30일, 어린잎 수확', freq: '1회' },
        { type: 'water', desc: '수확 후 관수로 재생 유도', freq: '매일' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '봄~가을', prevention: '유기농 살충제' }
    ],
    seasonal: {
      spring: ['봄파종 (4월)', '수확 (5~6월)'],
      summer: '고온에서 향 강해짐, 약간 쓴맛',
      autumn: ['가을파종 (8~9월) 권장', '향이 부드러움'],
      winter: '하우스 재배 가능'
    },
    tips: '쑥갓은 특유 향이 특징, 샤브샤브·국·나물용으로 활용'
  },

  // ===== 열매채소 =====
  {
    id: 'pepper', name: '고추', category: 'fruit', emoji: '🌶️',
    sowingWeeks: [8,10], transplantWeeks: [18,20], harvestWeeks: [32,42],
    phases: [
      { name: '파종 및 육묘', weeks: [8,17], tasks: [
        { type: 'sow', desc: '파종상에 파종, 25-30°C 발아 적온, 7-10일 발아', freq: '1회' },
        { type: 'water', desc: '육묘 중 과습 주의, 오전 관수', freq: '2일 간격' },
        { type: 'other', desc: '본엽 2매 때 포트 이식, 온도 20-25°C 유지', freq: '1회' },
        { type: 'fert', desc: '육묘 후기 1회 엽면시비 (요소 0.2%)', freq: '1회' }
      ]},
      { name: '정식', weeks: [18,20], tasks: [
        { type: 'other', desc: '밭 만들기: 퇴비 3kg/㎡, 석회 기비, 이랑 60cm', freq: '1회' },
        { type: 'sow', desc: '서리 위험 지난 후 정식, 포기 간격 40cm', freq: '1회' },
        { type: 'water', desc: '정식 후 관수, 활착까지 매일', freq: '매일 5일' }
      ]},
      { name: '생육 초기', weeks: [20,26], tasks: [
        { type: 'water', desc: '건조에 강하지만 고르른 관수로 생육 촉진', freq: '3일 간격' },
        { type: 'other', desc: '지주대 설치 (정식 20일 후), 유인줄 설치', freq: '1회' },
        { type: 'prune', desc: '첫 분지 아래 곁순 제거 (3-4개 곁순 남김)', freq: '1회' },
        { type: 'fert', desc: '1차 웃거름: 복합비료 30g/㎡ (정식 20일 후)', freq: '1회' },
        { type: 'pest', desc: '진딩물, 탄저병 예방: 4월부터 방제 시작', freq: '주 1회' }
      ]},
      { name: '생육 중기 (개화결실)', weeks: [26,32], tasks: [
        { type: 'fert', desc: '2차 웃거름: 복합비료 20g/㎡ (정식 40일 후)', freq: '1회' },
        { type: 'prune', desc: '곁순 지속 제거, 햇빛 투과 좋게 정리', freq: '주 1회' },
        { type: 'water', desc: '결실기 수분 요구 증가, 고른 관수', freq: '2일 간격' },
        { type: 'pest', desc: '탄저병, 역병 방제: 발병 잎 즉시 제거', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [32,42], tasks: [
        { type: 'harvest', desc: '풋고추: 녹색일 때 수확, 홍고추: 완숙 후 수확', freq: '5-7일 간격' },
        { type: 'fert', desc: '3차 웃거름: 복합비료 15g/㎡ (수확 중)', freq: '1회' },
        { type: 'water', desc: '수확 후 관수로 세력 유지', freq: '3일 간격' },
        { type: 'pest', desc: '수확기 탄저병 집중 방제', freq: '주 1회' }
      ]}
    ],
    pests: [
      { name: '탄저병', season: '여름~가을', prevention: '비가림 재배, 발병 과실 즉시 제거, 다이센M-45 살포' },
      { name: '진딩물', season: '봄~여름', prevention: '마트유 등 유기농 살충제, 천적 유인' },
      { name: '역병', season: '여름 장마', prevention: '배수 철저, 정식 간격 유지, 과습 방지' },
      { name: '담배나방', season: '여름~가을', prevention: '성페로몬 트랩 설치, Bt 유제 살포' }
    ],
    seasonal: {
      spring: ['파종 및 육묘 (2~3월)', '정식 (5월)', '곁순 제거 및 지주 설치'],
      summer: ['개화결실기 관리', '탄저병·역병 방제', '풋고추 수확 시작'],
      autumn: ['홍고추 수확 (8~10월)', '건조 및 보관', '수확 종료 후 밭 정리'],
      winter: '종자 채취 및 보관, 밭 갈이 및 석회 시비'
    },
    tips: '고추는 비가림 재배 시 수량 30% 이상 증가, 품질 향상'
  },
  {
    id: 'tomato', name: '토마토', category: 'fruit', emoji: '🍅',
    sowingWeeks: [9,11], transplantWeeks: [17,19], harvestWeeks: [26,38],
    phases: [
      { name: '파종 및 육묘', weeks: [9,16], tasks: [
        { type: 'sow', desc: '파종상에 파종, 25-30°C 발아, 5-7일 발아', freq: '1회' },
        { type: 'water', desc: '육묘 중 과습 주의, 오전 관수', freq: '2일 간격' },
        { type: 'other', desc: '본엽 2매 포트 이식, 온도 주·야 20-25/15-18°C', freq: '1회' }
      ]},
      { name: '정식', weeks: [17,19], tasks: [
        { type: 'other', desc: '밭 만들기: 퇴비 4kg/㎡, 석회 기비, 이랑 70cm', freq: '1회' },
        { type: 'sow', desc: '서리 위험 지난 후 정식, 포기 간격 45cm', freq: '1회' },
        { type: 'water', desc: '정식 후 관수, 활착까지 매일', freq: '매일 5일' }
      ]},
      { name: '생육 초기', weeks: [19,24], tasks: [
        { type: 'other', desc: '지주대 설치 (정식 즉시 또는 10일 후), 유인줄', freq: '1회' },
        { type: 'prune', desc: '곁순 제거: 1-2본 주지 재배, 곁순은 3cm 이하에서 제거', freq: '주 2회' },
        { type: 'fert', desc: '1차 웃거름: 복합비료 20g/㎡ (정식 15일 후)', freq: '1회' },
        { type: 'water', desc: '균일한 관수로 배꼽썩음병 예방', freq: '3일 간격' }
      ]},
      { name: '개화결실기', weeks: [24,30], tasks: [
        { type: 'prune', desc: '계속 곁순 제거, 잎 따기 (하엽 2-3장 제거)', freq: '주 1-2회' },
        { type: 'fert', desc: '2차 웃거름: 복합비료 + 칼리 강화 (정식 35일 후)', freq: '1회' },
        { type: 'pest', desc: '잎곰팡이병, 흰가루병 예방: 환기 철저', freq: '주 1회' },
        { type: 'water', desc: '결실기 균일 관수 (급격한 건수 주의)', freq: '2일 간격' }
      ]},
      { name: '수확', weeks: [26,38], tasks: [
        { type: 'harvest', desc: '완숙: 전체 붉게 익은 후, 반숙: 어깨 붉은 색', freq: '3-5일 간격' },
        { type: 'prune', desc: '수확한 과실 아래 잎 제거로 통풍 개선', freq: '주 1회' },
        { type: 'fert', desc: '3차 웃거름: 엽면시비 (붕소, 칼슘)', freq: '2주 간격' },
        { type: 'pest', desc: '만부병, 칼라텍스바이러스 점검', freq: '주 1회' }
      ]}
    ],
    pests: [
      { name: '잎곰팡이병', season: '여름 장마', prevention: '비가림 재배, 환기, 다이센 살포' },
      { name: '진딩물 (바이러스 매개)', season: '봄~여름', prevention: '은색 필름멀칭, 살충제 살포' },
      { name: '배꼽썩음병', season: '여름', prevention: '칼슘 부족, 균일한 관수, 붕소 시비' },
      { name: '담배나방', season: '여름~가을', prevention: '성페로몬 트랩, Bt 유제' }
    ],
    seasonal: {
      spring: ['파종 육묘 (3월)', '정식 (5월)', '지주 설치 및 곁순 제거'],
      summer: ['개화결실기 관리', '고온기 수분관리', '잎곰팡이병 방제'],
      autumn: ['수확 (7~9월)', '반숙 수확 후 후숙 가능', '밭 정리'],
      winter: '하우스 재배 시 정식 가능 (12~1월)'
    },
    tips: '토마토는 곁순 제거가 수량과 품질의 핵심, 지주대 필수'
  },
  {
    id: 'cucumber', name: '오이', category: 'fruit', emoji: '🥒',
    sowingWeeks: [15,17], transplantWeeks: [19,21], harvestWeeks: [26,36],
    phases: [
      { name: '파종 및 육묘', weeks: [15,18], tasks: [
        { type: 'sow', desc: '포트 직파 권장, 발아 적온 25-30°C', freq: '1회' },
        { type: 'water', desc: '유택 중 과습 주의', freq: '2일 간격' }
      ]},
      { name: '정식', weeks: [19,20], tasks: [
        { type: 'other', desc: '밭 만들기: 퇴비 3kg/㎡, 석회 기비', freq: '1회' },
        { type: 'sow', desc: '포기 간격 40cm, 이랑 60cm', freq: '1회' },
        { type: 'water', desc: '정식 후 충분한 관수', freq: '매일 5일' }
      ]},
      { name: '생육 초기', weeks: [20,25], tasks: [
        { type: 'other', desc: '그물대/지주 설치, 줄기 유인', freq: '1회' },
        { type: 'prune', desc: '5마디 이하 곁순 제거, 암꽃 확인', freq: '주 2회' },
        { type: 'fert', desc: '1차 웃거름: 복합비료 20g/㎡ (정식 15일 후)', freq: '1회' },
        { type: 'water', desc: '오이는 수분 요구 높음, 충분한 관수', freq: '매일' }
      ]},
      { name: '결실기', weeks: [25,30], tasks: [
        { type: 'fert', desc: '2차 웃거름: 복합비료 20g/㎡', freq: '1회' },
        { type: 'prune', desc: '줄기 끝순지르기 (20마디 이상)', freq: '1회' },
        { type: 'water', desc: '결실기 수분 요구 최대', freq: '매일' },
        { type: 'pest', desc: '노균병, 흰가루병 예방: 환기 철저', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [26,36], tasks: [
        { type: 'harvest', desc: '크기 15-20cm에서 수확, 빠를수록 품질 좋음', freq: '2-3일 간격' },
        { type: 'fert', desc: '수확 중 웃거름: 엽면시비', freq: '10일 간격' },
        { type: 'water', desc: '수확 후 관수로 세력 유지', freq: '매일' }
      ]}
    ],
    pests: [
      { name: '노균병', season: '봄~여름', prevention: '비가림, 다습 방지, 다이센M-45' },
      { name: '흰가루병', season: '여름~가을', prevention: '통풍, 마피아 유제' },
      { name: '총채벌레', season: '여름', prevention: '블루/옐로 스틱 트랩, 아크타라' },
      { name: '진딩물', season: '봄~여름', prevention: '유기농 살충제, 무당벌레 유인' }
    ],
    seasonal: {
      spring: ['파종 육묘 (4월)', '정식 (5월)', '지주 설치 및 유인'],
      summer: ['수확 (7~9월)', '고온기 병해충 방제', '수분 관리 집중'],
      autumn: ['가을 재배 가능 (8월 파종)', '수확 후 밭 정리'],
      winter: '하우스 억제재배 가능'
    },
    tips: '오이는 물을 좋아하는 작물, 과습은 병해 원인이 되므로 배수 필수'
  },
  {
    id: 'eggplant', name: '가지', category: 'fruit', emoji: '🍆',
    sowingWeeks: [9,11], transplantWeeks: [18,20], harvestWeeks: [28,40],
    phases: [
      { name: '파종 및 육묘', weeks: [9,17], tasks: [
        { type: 'sow', desc: '파종상 파종, 25-30°C 발아 적온', freq: '1회' },
        { type: 'water', desc: '유택 중 과습 주의, 오전 관수', freq: '2일 간격' }
      ]},
      { name: '정식', weeks: [18,20], tasks: [
        { type: 'other', desc: '퇴비 3kg/㎡ 기비, 이랑 70cm', freq: '1회' },
        { type: 'sow', desc: '포기 간격 50cm, 서리 위험 지난 후 정식', freq: '1회' },
        { type: 'water', desc: '활착까지 매일 관수', freq: '매일 5일' }
      ]},
      { name: '생육 초기', weeks: [20,27], tasks: [
        { type: 'other', desc: '지주대 설치 (정식 15일 후)', freq: '1회' },
        { type: 'prune', desc: '첫 꽃 아래 곁순 2개 남기고 제거', freq: '1회' },
        { type: 'fert', desc: '1차 웃거름: 복합비료 25g/㎡ (정식 20일 후)', freq: '1회' },
        { type: 'water', desc: '고른 관수', freq: '3일 간격' }
      ]},
      { name: '결실기', weeks: [27,33], tasks: [
        { type: 'fert', desc: '2차 웃거름: 복합비료 20g/㎡', freq: '1회' },
        { type: 'prune', desc: '수확한 과실 아래 잎 제거로 통풍', freq: '주 1회' },
        { type: 'pest', desc: '진딩물, 응애, 잎말이나방 방제', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [28,40], tasks: [
        { type: 'harvest', desc: '과실 크기 15-20cm, 광택 있을 때 수확', freq: '5-7일 간격' },
        { type: 'fert', desc: '3차 웃거름: 엽면시비', freq: '2주 간격' },
        { type: 'water', desc: '결실기 충분한 관수', freq: '2일 간격' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '봄~여름', prevention: '유기농 살충제, 천적 유인' },
      { name: '응애', season: '여름', prevention: '예초·잡초 제거로 서식처 차단, 아크타라' },
      { name: '잎말이나방', season: '여름~가을', prevention: '말린 잎 제거, Bt 유제' }
    ],
    seasonal: {
      spring: ['파종 육묘 (2~3월)', '정식 (5월)', '지주 및 곁순 관리'],
      summer: ['수확 시작 (7월~)', '고온기 병해충 방제', '잎 따기로 통풍'],
      autumn: ['수확 지속 (가을까지)', '수확 종료 후 밭 정리'],
      winter: '밭 갈이 및 기비 시비, 종자 보관'
    },
    tips: '가지는 수확 후 가지치기로 세력 회복, 장기 수확 가능'
  },
  {
    id: 'pumpkin', name: '호박', category: 'fruit', emoji: '🎃',
    sowingWeeks: [16,18], transplantWeeks: [20,22], harvestWeeks: [32,44],
    phases: [
      { name: '파종 및 육묘', weeks: [16,19], tasks: [
        { type: 'sow', desc: '포트 파종, 발아 적온 25-30°C', freq: '1회' },
        { type: 'water', desc: '육묘 중 관수', freq: '2일 간격' }
      ]},
      { name: '정식', weeks: [20,22], tasks: [
        { type: 'other', desc: '퇴비 4kg/㎡ 기비, 포기 간격 1m (넓게)', freq: '1회' },
        { type: 'sow', desc: '서리 위험 지난 후 정식', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 (덩굴 신장)', weeks: [22,28], tasks: [
        { type: 'fert', desc: '1차 웃거름: 복합비료 25g/㎡ (정식 20일 후)', freq: '1회' },
        { type: 'prune', desc: '덩굴 유인, 곁순 제거 (주지 2-3본)', freq: '주 1회' },
        { type: 'water', desc: '고른 관수', freq: '3일 간격' },
        { type: 'other', desc: '잡초 제거, 멀칭 권장', freq: '주 1회' }
      ]},
      { name: '개화결실기', weeks: [28,33], tasks: [
        { type: 'fert', desc: '2차 웃거름: 복합비료 + 칼리 20g/㎡', freq: '1회' },
        { type: 'prune', desc: '과실 2-3개 남기고 순지르기', freq: '1회' },
        { type: 'water', desc: '결실기 충분한 관수', freq: '2일 간격' }
      ]},
      { name: '수확', weeks: [32,44], tasks: [
        { type: 'harvest', desc: '애호박: 어린 과실 15cm 수확, 늙호박: 껍질 단단해지면', freq: '애: 5일 간격, 늙: 1회' },
        { type: 'water', desc: '늙호박 수확 2주 전 관수 중단', freq: '수확 2주 전 중단' }
      ]}
    ],
    pests: [
      { name: '흰가루병', season: '여름~가을', prevention: '통풍, 마피아 유제' },
      { name: '진딩물', season: '봄~여름', prevention: '유기농 살충제' },
      { name: '총채벌레', season: '여름', prevention: '블루 스틱 트랩' }
    ],
    seasonal: {
      spring: ['파종 육묘 (4월)', '정식 (5월)', '덩굴 유인'],
      summer: ['개화결실기', '병해충 방제', '애호박 수확 시작'],
      autumn: ['늙호박 수확 (9~11월)', '충분히 익은 후 수확', '밭 정리'],
      winter: '저장 호박 관리 (서늘하고 건조한 곳)'
    },
    tips: '호박은 벌통 수분(인공수분)으로 착과율 향상, 멀칭으로 잡초 억제'
  },
  {
    id: 'paprika', name: '파프리카', category: 'fruit', emoji: '🫑',
    sowingWeeks: [10,12], transplantWeeks: [18,20], harvestWeeks: [30,42],
    phases: [
      { name: '파종 및 육묘', weeks: [10,17], tasks: [
        { type: 'sow', desc: '파종상 파종, 25-28°C 발아', freq: '1회' },
        { type: 'water', desc: '육묘 중 온도 관리 주의', freq: '2일 간격' }
      ]},
      { name: '정식', weeks: [18,20], tasks: [
        { type: 'other', desc: '퇴비 4kg/㎡, 이랑 70cm, 포기 간격 45cm', freq: '1회' },
        { type: 'sow', desc: '서리 위험 지난 후 정식', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 초기', weeks: [20,26], tasks: [
        { type: 'other', desc: '지주대 설치 (2본 또는 3본 V자)', freq: '1회' },
        { type: 'prune', desc: '2본 주지 유지, 첫 분지 아래 곁순 제거', freq: '주 2회' },
        { type: 'fert', desc: '1차 웃거름: 복합비료 25g/㎡', freq: '1회' },
        { type: 'water', desc: '균일한 관수', freq: '3일 간격' }
      ]},
      { name: '결실기', weeks: [26,33], tasks: [
        { type: 'fert', desc: '2차 웃거름: 복합비료 + 칼리 20g/㎡', freq: '1회' },
        { type: 'prune', desc: '과실 5-6개 남기고 순지르기', freq: '1회' },
        { type: 'pest', desc: '탄저병, 역병 방제', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [30,42], tasks: [
        { type: 'harvest', desc: '색이 완전히 변한 후 수확 (빨강/노랑/주황)', freq: '7-10일 간격' },
        { type: 'fert', desc: '수확 중 엽면시비', freq: '2주 간격' }
      ]}
    ],
    pests: [
      { name: '탄저병', season: '여름~가을', prevention: '비가림, 발병 과실 제거' },
      { name: '바이러스병', season: '봄~여름', prevention: '진딩물 방제 (매개곤충)' }
    ],
    seasonal: {
      spring: ['파종 육묘 (3월)', '정식 (5월)', '지주 및 곁순 관리'],
      summer: ['결실기 관리', '고온기 수분 관리'],
      autumn: ['수확 (8~10월)', '색별 수확', '밭 정리'],
      winter: '하우스 재배 권장'
    },
    tips: '파프리카는 색이 완전히 변해야 당도 높음, 수확 타이밍 중요'
  },
  {
    id: 'corn', name: '옥수수', category: 'fruit', emoji: '🌽',
    sowingWeeks: [17, 19], transplantWeeks: [19, 21], harvestWeeks: [30, 34],
    phases: [
      { name: '파종', weeks: [17, 18], tasks: [
        { type: 'sow', desc: '포트 파종 또는 직파, 복토 3cm, 발아 5-7일', freq: '1회' },
        { type: 'water', desc: '발아까지 관수', freq: '매일' }
      ]},
      { name: '정식', weeks: [19, 21], tasks: [
        { type: 'other', desc: '퇴비 4kg/㎡ 기비, 이랑 70cm, 포기 간격 30cm', freq: '1회' },
        { type: 'sow', desc: '본엽 3-4매 정식', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육', weeks: [21, 28], tasks: [
        { type: 'fert', desc: '1차 웃거름: 복합비료 30g/㎡ (정식 20일 후)', freq: '1회' },
        { type: 'water', desc: '옥수수는 수분 요구 높음, 충분한 관수', freq: '매일' },
        { type: 'other', desc: '배토 1-2회 (쓰러짐 방지)', freq: '2회' },
        { type: 'pest', desc: '거세미나방, 조명나방 방제', freq: '주 1회' }
      ]},
      { name: '개화결실기', weeks: [28, 31], tasks: [
        { type: 'fert', desc: '2차 웃거름: 복합비료 20g/㎡', freq: '1회' },
        { type: 'other', desc: '인공수분 (암이삭 나올 때)', freq: '1-2회' },
        { type: 'water', desc: '결실기 수분 요구 최대', freq: '매일' }
      ]},
      { name: '수확', weeks: [30, 34], tasks: [
        { type: 'harvest', desc: '암술이 갈색으로 마르면 수확, 이삭 털 확인', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '거세미나방', season: '여름', prevention: '카보입제 토양 혼화' },
      { name: '조명나방', season: '여름', prevention: '성페로몬 트랩, Bt 유제' }
    ],
    seasonal: {
      spring: ['파종 육묘 (5월)', '정식 및 배토'],
      summer: ['개화결실기', '인공수분 권장', '수확 (7~8월)'],
      autumn: '수확 후 줄기 정리',
      winter: '밭 갈이 및 기비 시비'
    },
    tips: '옥수수는 바람에 의한 수분, 여러 포기 함께 심으면 수분율 향상'
  },
  {
    id: 'watermelon', name: '수박', category: 'fruit', emoji: '🍉',
    sowingWeeks: [15, 17], transplantWeeks: [19, 21], harvestWeeks: [30, 35],
    phases: [
      { name: '파종 육묘', weeks: [15, 18], tasks: [
        { type: 'sow', desc: '포트 파종, 발아 적온 25-30°C', freq: '1회' },
        { type: 'water', desc: '육묘 중 과습 주의', freq: '2일 간격' }
      ]},
      { name: '정식', weeks: [19, 21], tasks: [
        { type: 'other', desc: '퇴비 5kg/㎡ 기비, 이랑 200cm (넓게), 멀칭 필름', freq: '1회' },
        { type: 'sow', desc: '포기 간격 80cm, 서리 위험 지난 후 정식', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 (덩굴 신장)', weeks: [21, 27], tasks: [
        { type: 'fert', desc: '1차 웃거름: 복합비료 25g/㎡ (정식 20일 후)', freq: '1회' },
        { type: 'prune', desc: '덩굴 유인, 곁순 제거 (주지 3-4본)', freq: '주 1회' },
        { type: 'water', desc: '충분한 관수', freq: '2일 간격' },
        { type: 'pest', desc: '진딩물, 역병 방제', freq: '주 1회' }
      ]},
      { name: '결실기', weeks: [27, 32], tasks: [
        { type: 'fert', desc: '2차 웃거름: 복합비료 + 칼리 20g/㎡', freq: '1회' },
        { type: 'prune', desc: '과실 2-3개 남기고 순지르기', freq: '1회' },
        { type: 'other', desc: '인공수분 (오전 6-9시)', freq: '1-2회' },
        { type: 'water', desc: '결실기 충분한 관수', freq: '매일' }
      ]},
      { name: '수확', weeks: [30, 35], tasks: [
        { type: 'harvest', desc: '수확 1주 전 관수 중단, 꼭지 마르고 소리 확인', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '봄~여름', prevention: '유기농 살충제' },
      { name: '역병', season: '여름 장마', prevention: '배수 관리, 과습 방지' },
      { name: '탄저병', season: '여름', prevention: '비가림, 발병 과실 제거' }
    ],
    seasonal: {
      spring: ['파종 육묘 (4월)', '정식 (5월)', '덩굴 유인'],
      summer: ['결실기 관리', '인공수분', '수확 (7~8월)'],
      autumn: '수확 후 밭 정리',
      winter: '밭 갈이 및 기비 시비'
    },
    tips: '수박은 넓은 재배 공간 필요, 과습이 최대 적, 배수 철저'
  },
  {
    id: 'melon', name: '참외', category: 'fruit', emoji: '🍈',
    sowingWeeks: [15, 17], transplantWeeks: [19, 21], harvestWeeks: [28, 34],
    phases: [
      { name: '파종 육묘', weeks: [15, 18], tasks: [
        { type: 'sow', desc: '포트 파종, 발아 25-30°C, 접목 권장', freq: '1회' },
        { type: 'water', desc: '육묘 중 과습 주의', freq: '2일 간격' }
      ]},
      { name: '정식', weeks: [19, 21], tasks: [
        { type: 'other', desc: '퇴비 4kg/㎡ 기비, 이랑 150cm, 멀칭 필름', freq: '1회' },
        { type: 'sow', desc: '포기 간격 50cm, 서리 위험 지난 후', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육', weeks: [21, 27], tasks: [
        { type: 'fert', desc: '1차 웃거름: 복합비료 25g/㎡', freq: '1회' },
        { type: 'prune', desc: '덩굴 유인, 곁순 제거 (주지 3본)', freq: '주 2회' },
        { type: 'water', desc: '충분한 관수', freq: '2일 간격' }
      ]},
      { name: '결실기', weeks: [27, 32], tasks: [
        { type: 'fert', desc: '2차 웃거름: 복합비료 15g/㎡', freq: '1회' },
        { type: 'other', desc: '인공수분 및 착과 (암꽃 3-4개)', freq: '1-2회' },
        { type: 'prune', desc: '착과 후 4-5마디 순지르기', freq: '1회' },
        { type: 'water', desc: '결실기 충분한 관수', freq: '매일' }
      ]},
      { name: '수확', weeks: [28, 34], tasks: [
        { type: 'harvest', desc: '과피 색 변화로 판단, 탈락부 확인', freq: '3-5일 간격' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '봄~여름', prevention: '유기농 살충제' },
      { name: '역병', season: '여름', prevention: '배수 관리, 접목 재배' },
      { name: '흰가루병', season: '여름~가을', prevention: '통풍, 마피아 유제' }
    ],
    seasonal: {
      spring: ['파종 육묘 (4월)', '정식 (5월)', '덩굴 유인'],
      summer: ['결실기 관리', '수확 (7~8월)', '연속 수확 가능'],
      autumn: '수확 종료 후 밭 정리',
      winter: '밭 갈이 및 기비 시비'
    },
    tips: '참외는 접목 재배 권장 (역병 방지), 착과 관리가 수량의 핵심'
  },
  {
    id: 'strawberry', name: '딸기', category: 'fruit', emoji: '🍓',
    sowingWeeks: [33, 35], transplantWeeks: [38, 40], harvestWeeks: [48, 20],
    phases: [
      { name: '육묘 (러너 채묘)', weeks: [33, 37], tasks: [
        { type: 'other', desc: '모주에서 러너(활착) 채취, 포트에 정식', freq: '1회' },
        { type: 'water', desc: '육묘 중 관수', freq: '매일' }
      ]},
      { name: '정식', weeks: [38, 40], tasks: [
        { type: 'other', desc: '퇴비 5kg/㎡, 이랑 50cm, 흑색 멀칭 필름', freq: '1회' },
        { type: 'sow', desc: '포기 간격 25cm, 가을 정식', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '월동 및 생육', weeks: [41, 47], tasks: [
        { type: 'water', desc: '가뭄 시 관수, 일반적으로 건조에 강함', freq: '주 1회' },
        { type: 'fert', desc: '1차 웃거름: 복합비료 15g/㎡ (10월)', freq: '1회' }
      ]},
      { name: '개화결실기', weeks: [48, 16], tasks: [
        { type: 'fert', desc: '2차 웃거름: 복합비료 10g/㎡ (12월)', freq: '1회' },
        { type: 'water', desc: '결실기 균일 관수 (급변 주의)', freq: '3일 간격' },
        { type: 'other', desc: '첫 꽃 제거 (관낭과 방지), 벌통 유입 권장', freq: '1회' },
        { type: 'pest', desc: '잿빛곰팡이병, 응애 방제', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [1, 20], tasks: [
        { type: 'harvest', desc: '과피 80% 이상 붉어지면 수확, 아침 수확 권장', freq: '2-3일 간격' },
        { type: 'fert', desc: '3차 웃거름: 엽면시비', freq: '2주 간격' },
        { type: 'pest', desc: '잿빛곰팡이병 집중 방제', freq: '주 1회' }
      ]}
    ],
    pests: [
      { name: '잿빛곰팡이병', season: '겨울~봄', prevention: '환기, 다습 방지, 발병 과실 제거' },
      { name: '응애', season: '봄~여름', prevention: '잡초 제거, 유기농 살충제' },
      { name: '진딩물', season: '봄', prevention: '유기농 살충제' }
    ],
    seasonal: {
      spring: ['수확 절정 (2~4월)', '잿빛곰팡이병 방제'],
      summer: '수확 종료, 러너 채묘 준비',
      autumn: ['러너 채묘 (8월)', '정식 (9~10월)'],
      winter: ['개화결실기', '하우스 관리 (온도·습도)']
    },
    tips: '딸기는 가을 정식 후 겨울~봄 수확, 하우스 재배시 품질 향상'
  },
  {
    id: 'soybean', name: '콩(대두)', category: 'fruit', emoji: '🫘',
    sowingWeeks: [19, 21], harvestWeeks: [38, 42],
    phases: [
      { name: '파종', weeks: [19, 21], tasks: [
        { type: 'other', desc: '밭 만들기: 퇴비 3kg/㎡, 석회 기비, 이랑 60cm', freq: '1회' },
        { type: 'sow', desc: '줄뿌림, 포기 간격 15cm, 복토 3cm', freq: '1회' },
        { type: 'water', desc: '발아까지 관수, 5-7일 발아', freq: '매일' }
      ]},
      { name: '생육 초기', weeks: [22, 28], tasks: [
        { type: 'other', desc: '본엽 2매 솎음 (1포기 남김)', freq: '1회' },
        { type: 'fert', desc: '웃거름: 복합비료 15g/㎡ (생육 초기)', freq: '1회' },
        { type: 'water', desc: '건조에 강하지만 고른 관수', freq: '주 1회' },
        { type: 'other', desc: '배토, 잡초 제거', freq: '2회' }
      ]},
      { name: '생육 중기 (개화결실)', weeks: [28, 38], tasks: [
        { type: 'water', desc: '개화결실기 수분 요구 증가', freq: '3일 간격' },
        { type: 'pest', desc: '진딩물, 콩나방 방제', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [38, 42], tasks: [
        { type: 'harvest', desc: '잎이 누렇게 마르고 꼬투리 갈색 되면 수확', freq: '1회' },
        { type: 'other', desc: '건조 후 탈곡, 종자 보관', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '여름~가을', prevention: '유기농 살충제' },
      { name: '콩나방', season: '여름~가을', prevention: '성페로몬 트랩, Bt 유제' }
    ],
    seasonal: {
      spring: '파종 준비 및 파종 (5월)',
      summer: ['생육 및 개화결실기', '병해충 방제'],
      autumn: ['수확 (9~10월)', '건조 및 탈곡'],
      winter: '종자 보관 (건조한 곳)'
    },
    tips: '콩은 뿌리혹박테리아로 질소 고정, 질소 비료 적게 시비'
  },
  {
    id: 'pea', name: '완두', category: 'fruit', emoji: '🫛',
    sowingWeeks: [12, 14], harvestWeeks: [24, 28],
    repeatSowing: [[12,14],[33,35]],
    phases: [
      { name: '파종', weeks: [12, 14], tasks: [
        { type: 'sow', desc: '줄뿌림, 포기 간격 10cm, 복토 3cm', freq: '1회' },
        { type: 'water', desc: '발아까지 관수, 7-10일 발아', freq: '매일' }
      ]},
      { name: '생육 초기', weeks: [15, 20], tasks: [
        { type: 'other', desc: '본엽 3-4매 솎음 (간격 15cm)', freq: '1회' },
        { type: 'other', desc: '지주대 설치 (줄기 유인, 키 큰 품종)', freq: '1회' },
        { type: 'water', desc: '균일한 관수', freq: '3일 간격' }
      ]},
      { name: '생육 중기 (개화결실)', weeks: [20, 26], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 15g/㎡ (질소 적게)', freq: '1회' },
        { type: 'water', desc: '결실기 수분 요구 증가', freq: '2일 간격' },
        { type: 'pest', desc: '진딩물, 완두나방 방제', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [24, 28], tasks: [
        { type: 'harvest', desc: '풋완두: 꼬투리 부풀면, 성숙: 마르면 수확', freq: '3-5일 간격' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '봄~여름', prevention: '유기농 살충제' },
      { name: '완두나방', season: '여름', prevention: 'Bt 유제, 성페로몬 트랩' }
    ],
    seasonal: {
      spring: ['파종 (3~4월)', '지주 설치 및 유인', '수확 (6~7월)'],
      summer: '여름 재배 부적합 (고온)',
      autumn: ['가을파종 가능 (남부, 9월)', '겨울 월동'],
      winter: '월동 후 봄 생육 재개 (남부 지역)'
    },
    tips: '완두는 냉량성 작물, 봄·가을 재배, 질소 비료 적게 시비'
  },

  // ===== 뿌리채소 =====
  {
    id: 'radish', name: '무', category: 'root', emoji: '🥬',
    sowingWeeks: [34,36], harvestWeeks: [44,48],
    repeatSowing: [[14,16],[34,36]],
    phases: [
      { name: '파종 준비', weeks: [33,34], tasks: [
        { type: 'other', desc: '밭 만들기: 퇴비 3kg/㎡, 깊이 갈이 25cm 이상', freq: '1회' },
        { type: 'other', desc: '이랑 60cm, 포기 간격 30cm', freq: '1회' }
      ]},
      { name: '파종', weeks: [34,35], tasks: [
        { type: 'sow', desc: '포기마다 3-4립 파종, 복토 1-2cm', freq: '1회' },
        { type: 'water', desc: '파종 후 관수, 4-5일 발아', freq: '매일 발아 전까지' }
      ]},
      { name: '생육 초기', weeks: [36,40], tasks: [
        { type: 'other', desc: '본엽 2-3매 솎음 (1포기 남김)', freq: '1회' },
        { type: 'water', desc: '토양 마르지 않게 관수', freq: '2일 간격' },
        { type: 'pest', desc: '배추좀나방, 무름병 점검', freq: '주 1회' }
      ]},
      { name: '생육 중기 (비대기)', weeks: [40,44], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 25g/㎡ (정식 25일 후)', freq: '1회' },
        { type: 'water', desc: '비대기 수분 요구 증가, 균일 관수 (급변 주의)', freq: '매일' },
        { type: 'pest', desc: '무름병, 균핵병 예방 (과습 방지)', freq: '주 1회 점검' }
      ]},
      { name: '수확', weeks: [44,48], tasks: [
        { type: 'harvest', desc: '뿌리 비대 후 서리 오기 전 수확', freq: '1회' },
        { type: 'other', desc: '수확 후 저장 (모래 묻기) 또는 김장', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '배추좀나방', season: '가을', prevention: 'Bt 유제 살포' },
      { name: '무름병', season: '가을', prevention: '배수 관리, 석회 시비로 토양 산도 교정' },
      { name: '근채류 뿌리파리', season: '가을', prevention: '노란색 끈끈이 트랩' }
    ],
    seasonal: {
      spring: '봄파종 (4월) - 조기재배, 작은 무',
      summer: '여름 재배 부적합 (고온시 비대 불량)',
      autumn: ['본격 파종 (8~9월)', '비대기 관수', '수확 (11월)'],
      winter: ['저장 관리 (모래 묻기)', '김장 무 활용']
    },
    tips: '무는 깊이 갈이가 필수, 급격한 수분 변화로 비대 균열 발생'
  },
  {
    id: 'carrot', name: '당근', category: 'root', emoji: '🥕',
    sowingWeeks: [14,16], harvestWeeks: [28,32],
    repeatSowing: [[14,16],[34,36]],
    phases: [
      { name: '파종 준비', weeks: [13,14], tasks: [
        { type: 'other', desc: '밭 만들기: 깊이 갈이 25cm, 퇴비 3kg/㎡, 멀칭', freq: '1회' },
        { type: 'other', desc: '이랑 30cm, 줄 파종', freq: '1회' }
      ]},
      { name: '파종', weeks: [14,15], tasks: [
        { type: 'sow', desc: '줄뿌림, 복토 얇게 0.5cm, 발아 10-14일', freq: '1회' },
        { type: 'water', desc: '발아까지 표토 건조 절대 방지', freq: '매일' },
        { type: 'other', desc: '발아 전 짚 멀칭으로 수분 유지', freq: '1회' }
      ]},
      { name: '생육 초기', weeks: [16,20], tasks: [
        { type: 'other', desc: '본엽 2-3매 솎음 (간격 5cm)', freq: '1회' },
        { type: 'other', desc: '본엽 5-6매 2차 솎음 (간격 10cm)', freq: '1회' },
        { type: 'water', desc: '균일한 관수', freq: '2일 간격' }
      ]},
      { name: '생육 중기', weeks: [20,26], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 20g/㎡ (곁뜸 후)', freq: '1회' },
        { type: 'water', desc: '비대기 균일 관수', freq: '2일 간격' },
        { type: 'pest', desc: '진딩물, 뿌리선충 점검', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [28,32], tasks: [
        { type: 'harvest', desc: '뿌리 굵기 3-5cm 수확', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '봄~여름', prevention: '유기농 살충제' },
      { name: '뿌리선충', season: '여름~가을', prevention: '돌려짓기, 토양 소독' }
    ],
    seasonal: {
      spring: ['파종 (4월) 및 수확 (7~8월)', '솎음 및 관수'],
      summer: '여름 재배 주의 (고온시 비대 불량)',
      autumn: ['가을파종 (8~9월) 권장', '겨울까지 비대'],
      winter: '비닐 멀칭으로 월동 후 봄 수확 가능'
    },
    tips: '당근은 발아율이 낮음, 종자를 손으로 비벼 털을 제거 후 파종'
  },
  {
    id: 'potato', name: '감자', category: 'root', emoji: '🥔',
    sowingWeeks: [11,13], harvestWeeks: [24,27],
    phases: [
      { name: '파종 준비', weeks: [10,11], tasks: [
        { type: 'other', desc: '종서 씨감자 자르기 (1개당 2-3눈), 절단면 말리기', freq: '1회' },
        { type: 'other', desc: '밭 만들기: 퇴비 4kg/㎡, 이랑 70cm, 포기 간격 30cm', freq: '1회' }
      ]},
      { name: '파종', weeks: [11,12], tasks: [
        { type: 'sow', desc: '씨감자 심기, 눈 방향 위로, 복토 10cm', freq: '1회' },
        { type: 'water', desc: '심은 후 충분한 관수', freq: '1회' }
      ]},
      { name: '생육 초기', weeks: [13,18], tasks: [
        { type: 'other', desc: '발아 후 배토 1차 (줄기 15cm)', freq: '1회' },
        { type: 'water', desc: '토양 마르지 않게 관수', freq: '3일 간격' },
        { type: 'fert', desc: '웃거름: 복합비료 20g/㎡ (발아 후 2주)', freq: '1회' }
      ]},
      { name: '생육 중기 (비대기)', weeks: [18,23], tasks: [
        { type: 'other', desc: '배토 2차 (줄기 25cm), 잡초 제거', freq: '1회' },
        { type: 'fert', desc: '칼리 강화 웃거름: 황산칼리 15g/㎡', freq: '1회' },
        { type: 'water', desc: '비대기 충분한 관수', freq: '2일 간격' },
        { type: 'pest', desc: '역병 예방: 비가림, 다이센 살포', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [24,27], tasks: [
        { type: 'harvest', desc: '줄기 노랗게 마르면 수확', freq: '1회' },
        { type: 'other', desc: '수확 후 그늘에서 말리기 (저장 전)', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '역병', season: '여름 장마', prevention: '비가림, 다이센M-45 예방 살포, 발병 포기 제거' },
      { name: '진딩물 (바이러스 매개)', season: '봄~여름', prevention: '살충제 살포' }
    ],
    seasonal: {
      spring: ['씨감자 심기 (3월)', '배토 및 관수', '수확 (6~7월)'],
      summer: '여름 재배는 고랭지 권장',
      autumn: '가을파종 가능 (남부 지역, 8월 파종)',
      winter: '저장 감자 관리 (서늘·암소)'
    },
    tips: '감자는 햇빛을 피해 재배 (표면 노출시 녹색, 독소 발생), 배토 필수'
  },
  {
    id: 'sweetpotato', name: '고구마', category: 'root', emoji: '🍠',
    sowingWeeks: [20,22], harvestWeeks: [42,46],
    phases: [
      { name: '정식 준비', weeks: [19,20], tasks: [
        { type: 'other', desc: '밭 만들기: 퇴비 3kg/㎡, 이랑 70cm, 높이 30cm (배수)', freq: '1회' },
        { type: 'other', desc: '묘 구입 또는 침상에서 발근시킨 묘 준비', freq: '1회' }
      ]},
      { name: '정식', weeks: [20,22], tasks: [
        { type: 'sow', desc: '묘 심기 (줄기 2-3마디 묻힘), 포기 간격 30cm', freq: '1회' },
        { type: 'water', desc: '정식 후 관수 (활착까지)', freq: '매일 5일' }
      ]},
      { name: '생육 초기', weeks: [22,30], tasks: [
        { type: 'water', desc: '가뭄 시 관수, 일반적으로 건조에 강함', freq: '주 1회' },
        { type: 'other', desc: '잡초 제거, 배토 1차', freq: '2회' },
        { type: 'prune', desc: '덩굴이 너무 번성하면 순지르기', freq: '1-2회' }
      ]},
      { name: '비대기', weeks: [30,42], tasks: [
        { type: 'water', desc: '비대기 수분 필요, 과습은 수량 감소', freq: '10일 간격' },
        { type: 'fert', desc: '칼리 비료 효과적 (질소 과잉시 덩굴만 번성)', freq: '1회' },
        { type: 'other', desc: '덩굴 솎기로 통풍 개선', freq: '1-2회' }
      ]},
      { name: '수확', weeks: [42,46], tasks: [
        { type: 'harvest', desc: '잎이 노랗게 변하고 줄기가 마르면 수확', freq: '1회' },
        { type: 'other', desc: '수확 후 상처 회복 (30°C 5일간 저장)', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '고구마뿌리혹선충', season: '여름', prevention: '돌려짓기, 저항성 품종' },
      { name: '거세미나방', season: '여름', prevention: '카보입제 토양 혼화' }
    ],
    seasonal: {
      spring: '묘 준비 및 정식 (5월)',
      summer: ['덩굴 신장 및 관리', '비대기 수분 관리'],
      autumn: ['수확 (10~11월)', '저장 전 상처 회복 처리'],
      winter: '저장 고구마 관리 (13-15°C, 습도 85-90%)'
    },
    tips: '고구마는 질소 비료를 적게, 칼리를 많이 시비해야 비대 좋음'
  },
  {
    id: 'onion', name: '양파', category: 'root', emoji: '🧅',
    sowingWeeks: [35,37], transplantWeeks: [44,46], harvestWeeks: [22,26],
    phases: [
      { name: '파종 (육묘)', weeks: [35,36], tasks: [
        { type: 'sow', desc: '파종상 줄뿌림, 발아 7-10일', freq: '1회' },
        { type: 'water', desc: '발아까지 관수', freq: '매일' }
      ]},
      { name: '육묘 관리', weeks: [36,44], tasks: [
        { type: 'water', desc: '묘상 관리, 과습 주의', freq: '3일 간격' },
        { type: 'fert', desc: '육묘 중 1-2회 엽면시비', freq: '2회' }
      ]},
      { name: '정식', weeks: [44,46], tasks: [
        { type: 'other', desc: '밭 만들기: 퇴비 4kg/㎡, 이랑 60cm', freq: '1회' },
        { type: 'sow', desc: '포기 간격 15cm, 흑색 멀칭 필름 권장', freq: '1회' },
        { type: 'water', desc: '정식 후 관수', freq: '매일 3일' }
      ]},
      { name: '월동 및 생육', weeks: [47,12], tasks: [
        { type: 'water', desc: '가뭄 시 관수, 일반적으로 건조에 강함', freq: '주 1회' },
        { type: 'pest', desc: '잎마름병, 노균병 점검', freq: '주 1회' }
      ]},
      { name: '비대기', weeks: [12,20], tasks: [
        { type: 'fert', desc: '1차 웃거름: 복합비료 25g/㎡ (2월)', freq: '1회' },
        { type: 'fert', desc: '2차 웃거름: 복합비료 15g/㎡ (3월)', freq: '1회' },
        { type: 'water', desc: '비대기 충분한 관수', freq: '3일 간격' }
      ]},
      { name: '수확', weeks: [22,26], tasks: [
        { type: 'harvest', desc: '줄기가 눕고 잎이 마르면 수확', freq: '1회' },
        { type: 'other', desc: '말리기: 햇빛 3-5일 통풍', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '잎마름병', season: '봄', prevention: '다이센M-45 살포, 통풍' },
      { name: '노균병', season: '봄~여름', prevention: '다습 방지, 리도밀 수화제' }
    ],
    seasonal: {
      spring: ['비대기 웃거름', '병해충 방제', '수확 (5~6월)'],
      summer: '저장 관리 (서늘·건조)',
      autumn: ['파종 및 육묘 (9월)', '정식 (10~11월)'],
      winter: '월동 관리 (가뭄 시 관수)'
    },
    tips: '양파는 멀칭 필름 사용시 잡초 억제 및 증수 효과, 수확 후 충분히 말려야 저장성 좋음'
  },
  {
    id: 'garlic', name: '마늘', category: 'root', emoji: '🧄',
    sowingWeeks: [41,43], harvestWeeks: [23,27],
    phases: [
      { name: '파종 준비', weeks: [40,41], tasks: [
        { type: 'other', desc: '씨마늘 준비 (통마늘 또는 쪽), 외피 제거', freq: '1회' },
        { type: 'other', desc: '밭 만들기: 퇴비 4kg/㎡, 이랑 60cm, 배수 중요', freq: '1회' }
      ]},
      { name: '파종', weeks: [41,43], tasks: [
        { type: 'sow', desc: '쪽 심기, 간격 15cm, 깊이 5cm, 흑색 멀칭 권장', freq: '1회' },
        { type: 'water', desc: '파종 후 관수', freq: '1회' }
      ]},
      { name: '월동 및 생육', weeks: [44,14], tasks: [
        { type: 'water', desc: '가뭄 시 관수, 일반적으로 건조에 강함', freq: '주 1회' },
        { type: 'other', desc: '잡초 제거 (멀칭 시 최소화)', freq: '월 1회' }
      ]},
      { name: '생육 중기', weeks: [14,20], tasks: [
        { type: 'fert', desc: '1차 웃거름: 복합비료 25g/㎡ (3월)', freq: '1회' },
        { type: 'fert', desc: '2차 웃거름: 복합비료 15g/㎡ (4월)', freq: '1회' },
        { type: 'water', desc: '생육기 균일 관수', freq: '3일 간격' },
        { type: 'pest', desc: '잎마름병, 흑색썩음병 점검', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [23,27], tasks: [
        { type: 'harvest', desc: '줄기가 마르고 잎이 1/3 누우면 수확', freq: '1회' },
        { type: 'other', desc: '말리기: 햇빛 5-7일, 그늘 말림 권장', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '잎마름병', season: '봄', prevention: '다이센M-45 살포' },
      { name: '흑색썩음병', season: '봄', prevention: '배수 관리, 정식 간격 유지' }
    ],
    seasonal: {
      spring: ['비대기 웃거름', '병해충 방제', '수확 (6월)'],
      summer: '저장 관리 (서늘·통풍)',
      autumn: ['파종 (10월)', '멀칭 및 배수 관리'],
      winter: '월동 관리 (피복으로 동해 방지)'
    },
    tips: '마늘은 쪽을 미리 떼어 1-2일 말린 후 심으면 부패 방지, 배토와 멀칭 필수'
  },
  {
    id: 'burdock', name: '우엉', category: 'root', emoji: '🌱',
    sowingWeeks: [14, 16], harvestWeeks: [44, 48],
    phases: [
      { name: '파종 준비', weeks: [13, 14], tasks: [
        { type: 'other', desc: '밭 만들기: 깊이 갈이 40cm 이상, 퇴비 4kg/㎡, 배토', freq: '1회' },
        { type: 'other', desc: '이랑 60cm, 깊고 부드러운 토양 필수', freq: '1회' }
      ]},
      { name: '파종', weeks: [14, 16], tasks: [
        { type: 'sow', desc: '줄뿌림, 간격 10cm, 복토 2-3cm, 발아 7-10일', freq: '1회' },
        { type: 'water', desc: '발아까지 관수', freq: '매일' }
      ]},
      { name: '생육', weeks: [17, 40], tasks: [
        { type: 'other', desc: '본엽 3-4매 솎음 (간격 15cm)', freq: '1회' },
        { type: 'fert', desc: '1차 웃거름: 복합비료 20g/㎡ (5월)', freq: '1회' },
        { type: 'fert', desc: '2차 웃거름: 복합비료 15g/㎡ (7월)', freq: '1회' },
        { type: 'water', desc: '건조에 강하지만 균일한 관수', freq: '주 1회' },
        { type: 'pest', desc: '진딩물, 잎마름병 점검', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [44, 48], tasks: [
        { type: 'harvest', desc: '서리 이후 잎이 마르면 굴취, 깊이 파야 함', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '봄~여름', prevention: '유기농 살충제' },
      { name: '잎마름병', season: '여름~가을', prevention: '통풍, 다습 방지' }
    ],
    seasonal: {
      spring: ['파종 (4월)', '솎음 및 웃거름'],
      summer: ['생육 관리', '고온기 병해충 방제'],
      autumn: ['수확 (11~12월)', '깊이 굴취 필요'],
      winter: '저장 관리 (모래 묻기)'
    },
    tips: '우엉은 깊이 갈이가 필수 (40cm+), 토양이 단단하면 뿌리 비대 불량'
  },
  {
    id: 'lotusroot', name: '연근', category: 'root', emoji: '🌸',
    sowingWeeks: [18, 21], harvestWeeks: [44, 50],
    phases: [
      { name: '정식 준비', weeks: [17, 18], tasks: [
        { type: 'other', desc: '연못 또는 수조 준비, 깊이 30-50cm, 퇴비 혼합', freq: '1회' },
        { type: 'other', desc: '종연 (뿌리줄기) 준비', freq: '1회' }
      ]},
      { name: '정식', weeks: [18, 21], tasks: [
        { type: 'sow', desc: '종연 심기, 수온 15°C 이상, 간격 1m', freq: '1회' },
        { type: 'water', desc: '수위 관리 (10-20cm 유지)', freq: '수시' }
      ]},
      { name: '생육', weeks: [22, 42], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 20g/㎡ (6월, 물갈이 후)', freq: '1회' },
        { type: 'water', desc: '수위 유지 (20-30cm)', freq: '주 1회 점검' },
        { type: 'pest', desc: '잎말이, 연부병 점검', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [44, 50], tasks: [
        { type: 'harvest', desc: '잎이 마르고 수온 낮아지면 굴취', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '잎말이', season: '여름', prevention: 'Bt 유제, 발병 잎 제거' },
      { name: '연부병', season: '여름', prevention: '수질 관리, 통풍' }
    ],
    seasonal: {
      spring: ['정식 (5월)', '수위 관리 시작'],
      summer: ['생육기', '수질 관리 및 병해충 방제'],
      autumn: ['수확 (11~12월)', '잎 마른 후 굴취'],
      winter: '저장 또는 연못에서 월동'
    },
    tips: '연근은 수심 30-50cm의 물에서 재배, 수질 관리가 핵심'
  },
  {
    id: 'ginger', name: '생강', category: 'root', emoji: '🫚',
    sowingWeeks: [16, 18], harvestWeeks: [44, 48],
    phases: [
      { name: '파종 준비', weeks: [15, 16], tasks: [
        { type: 'other', desc: '종강 준비, 1-2일 햇볕에 말려 싹틔움 (최아)', freq: '1회' },
        { type: 'other', desc: '밭 만들기: 퇴비 5kg/㎡, 깊이 갈이 25cm, 이랑 60cm', freq: '1회' }
      ]},
      { name: '파종', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '종강 심기, 간격 30cm, 복토 5cm, 멀칭 권장', freq: '1회' },
        { type: 'water', desc: '발아까지 관수 (20-25°C, 20-30일 발아)', freq: '매일' }
      ]},
      { name: '생육 초기', weeks: [20, 28], tasks: [
        { type: 'water', desc: '생강은 수분 요구 높음, 균일 관수', freq: '2일 간격' },
        { type: 'other', desc: '잡초 제거, 배토 1차', freq: '1-2회' },
        { type: 'fert', desc: '1차 웃거름: 복합비료 20g/㎡ (발아 후 30일)', freq: '1회' }
      ]},
      { name: '생육 중기 (비대기)', weeks: [28, 44], tasks: [
        { type: 'fert', desc: '2차 웃거름: 복합비료 + 칼리 20g/㎡ (8월)', freq: '1회' },
        { type: 'fert', desc: '3차 웃거름: 칼리 강화 15g/㎡ (9월)', freq: '1회' },
        { type: 'water', desc: '비대기 수분 요구 최대', freq: '매일' },
        { type: 'other', desc: '배토 2차, 멀칭 유지', freq: '1회' },
        { type: 'pest', desc: '마름병, 뿌리썩음병 예방 (과습 방지)', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [44, 48], tasks: [
        { type: 'harvest', desc: '줄기가 누렇게 마르면 굴취', freq: '1회' },
        { type: 'other', desc: '수확 후 음건 (상처 회복)', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '마름병', season: '여름', prevention: '돌려짓기, 발병 포기 제거' },
      { name: '뿌리썩음병', season: '여름 장마', prevention: '배수 관리, 과습 방지' }
    ],
    seasonal: {
      spring: ['종강 최아 및 파종 (4~5월)', '발아까지 관수'],
      summer: ['생육 및 비대기', '고온기 병해충 방제', '충분한 관수'],
      autumn: ['수확 (11월)', '줄기 마른 후 굴취'],
      winter: '저장 관리 (모래 묻기, 13-15°C)'
    },
    tips: '생강은 반그늘에서도 재배 가능, 질소 과잉 시 덩이 비대 불량'
  },

  // ===== 허브 =====
  {
    id: 'basil', name: '바질', category: 'herb', emoji: '🌿',
    sowingWeeks: [16,18], transplantWeeks: [20,22], harvestWeeks: [25,40],
    phases: [
      { name: '파종', weeks: [16,17], tasks: [
        { type: 'sow', desc: '파종상 파종, 20-25°C 발아, 얕게 복토', freq: '1회' },
        { type: 'water', desc: '발아까지 관수', freq: '매일' }
      ]},
      { name: '정식', weeks: [20,22], tasks: [
        { type: 'sow', desc: '본엽 4매 정식, 포기 간격 25cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 수확', weeks: [25,40], tasks: [
        { type: 'prune', desc: '순지르기로 분지 유도 (꽃봉오리 나오면)', freq: '주 1회' },
        { type: 'harvest', desc: '윗잎 3-4쌍 남기고 수확, 반복 가능', freq: '10일 간격' },
        { type: 'fert', desc: '웃거름: 요소 0.3% 액비', freq: '15일 간격' },
        { type: 'water', desc: '여름 고온기 충분한 관수', freq: '매일' },
        { type: 'pest', desc: '진딩물, 잎말이 방제', freq: '주 1회' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '여름', prevention: '유기농 살충제' },
      { name: '잎곰팡이병', season: '여름 장마', prevention: '통풍, 비가림' }
    ],
    seasonal: {
      spring: ['파종 (4~5월)', '정식'],
      summer: ['수확 (6월~)', '순지르기로 분지 유도', '고온기 관수'],
      autumn: ['수확 지속', '수확 종료 후 건조/냉동 보관'],
      winter: '실내에서 겨울 재배 가능 (18°C 이상)'
    },
    tips: '바질은 꽃이 피면 잎 향이 저하, 꽃봉오리 나오면 즉시 순지르기'
  },
  {
    id: 'mint', name: '민트', category: 'herb', emoji: '🌿',
    sowingWeeks: [16,20], harvestWeeks: [24,45],
    phases: [
      { name: '파종/정식', weeks: [16,20], tasks: [
        { type: 'sow', desc: '파종 또는 포기 나누기 정식, 간격 30cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 수확', weeks: [24,45], tasks: [
        { type: 'water', desc: '수분 요구 높음, 충분한 관수', freq: '매일' },
        { type: 'harvest', desc: '줄기 윗부분 수확, 반복 가능', freq: '15일 간격' },
        { type: 'prune', desc: '개화 전 수확, 꽃대 제거', freq: '주 1회' },
        { type: 'fert', desc: '웃거름: 복합비료 15g/㎡', freq: '월 1회' }
      ]}
    ],
    pests: [
      { name: '녹병', season: '여름~가을', prevention: '통풍, 발병 잎 제거' }
    ],
    seasonal: {
      spring: ['파종/정식 (4~5월)', '생육 시작'],
      summer: ['수확 (6월~)', '고온기 관수'],
      autumn: ['수확 지속', '가을 수확 후 건조'],
      winter: '다년생으로 지상부 고사 후 봄 재생'
    },
    tips: '민트는 번식력 강함, 포트 재배 또는 뿌리 장벽 설치 권장'
  },
  {
    id: 'rosemary', name: '로즈마리', category: 'herb', emoji: '🌿',
    sowingWeeks: [18,22], harvestWeeks: [25,50],
    phases: [
      { name: '파종/꺾꽂이', weeks: [18,22], tasks: [
        { type: 'sow', desc: '파종 또는 꺾꽂이 (꺾꽂이 발근율 높음)', freq: '1회' },
        { type: 'water', desc: '과습 주의 (건조 선호)', freq: '3일 간격' }
      ]},
      { name: '정식', weeks: [22,24], tasks: [
        { type: 'sow', desc: '포기 간격 40cm, 배수 좋은 토양', freq: '1회' },
        { type: 'water', desc: '활착 후 건조하게 관리', freq: '주 1회' }
      ]},
      { name: '생육 및 수확', weeks: [25,50], tasks: [
        { type: 'harvest', desc: '줄기 끝 5-10cm 수확, 연중 가능', freq: '수시' },
        { type: 'prune', desc: '가지치기로 모양 유지, 1/3까지만', freq: '월 1회' },
        { type: 'water', desc: '건조에 강함, 과습은 뿌리 썩음', freq: '주 1회' }
      ]}
    ],
    pests: [
      { name: '뿌리썩음병', season: '여름 장마', prevention: '배수 관리, 과습 절대 방지' }
    ],
    seasonal: {
      spring: ['꺾꽂이/정식 (5월)', '생육 시작'],
      summer: ['여름 장마 주의 (과습)', '배수 철저'],
      autumn: ['수확 및 가지치기', '가을 꺾꽂이 가능'],
      winter: '상록성, 심한 추위는 피해야 (남부 지역 권장)'
    },
    tips: '로즈마리는 건조와 햇빛을 좋아함, 여름 장마철 과습이 최대 적'
  },
  {
    id: 'parsley', name: '파슬리', category: 'herb', emoji: '🌿',
    sowingWeeks: [14,16], harvestWeeks: [22,46],
    phases: [
      { name: '파종', weeks: [14,16], tasks: [
        { type: 'sow', desc: '파종, 발아 느림 (15-20일), 미지근한 물 관수', freq: '1회' },
        { type: 'water', desc: '발아까지 표토 건조 방지', freq: '매일' }
      ]},
      { name: '생육 초기', weeks: [17,22], tasks: [
        { type: 'other', desc: '본엽 3-4매 솎음 (간격 15cm)', freq: '1회' },
        { type: 'water', desc: '균일한 관수', freq: '2일 간격' }
      ]},
      { name: '수확 (반복)', weeks: [22,46], tasks: [
        { type: 'harvest', desc: '바깥잎부터 수확, 속잎은 계속 자람', freq: '10일 간격' },
        { type: 'fert', desc: '웃거름: 복합비료 15g/㎡', freq: '월 1회' },
        { type: 'water', desc: '고온기 충분한 관수', freq: '매일' },
        { type: 'pest', desc: '진딩물 점검', freq: '주 1회' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '봄~여름', prevention: '유기농 살충제' }
    ],
    seasonal: {
      spring: ['파종 (4월)', '솎음 및 관수'],
      summer: ['수확 (6월~)', '고온기 관수'],
      autumn: ['수확 지속', '가을파종 가능'],
      winter: '비닐 터널로 월동 재배 가능'
    },
    tips: '파슬리는 발아가 느리므로 인내 필요, 종자를 하룻밤 물에 담근 후 파종'
  },
  {
    id: 'lavender', name: '라벤더', category: 'herb', emoji: '💜',
    sowingWeeks: [16, 18], transplantWeeks: [20, 22], bloomWeeks: [26, 34],
    phases: [
      { name: '파종/꺾꽂이', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '파종 또는 꺾꽂이 (발아 14-21일, 서늘한 곳)', freq: '1회' },
        { type: 'water', desc: '과습 주의 (건조 선호)', freq: '3일 간격' }
      ]},
      { name: '정식', weeks: [20, 22], tasks: [
        { type: 'sow', desc: '포기 간격 40cm, 배수 좋은 토양', freq: '1회' },
        { type: 'water', desc: '활착 후 건조하게 관리', freq: '주 1회' }
      ]},
      { name: '생육 및 개화', weeks: [24, 40], tasks: [
        { type: 'harvest', desc: '꽃봉오리 1/3 열렸을 때 수확, 오전 중', freq: '7-10일 간격' },
        { type: 'prune', desc: '개화 후 1/3 가지치기로 모양 유지', freq: '1회' },
        { type: 'water', desc: '건조에 강함, 과습 절대 금지', freq: '주 1회' }
      ]}
    ],
    pests: [
      { name: '뿌리썩음병', season: '여름 장마', prevention: '배수 관리, 과습 절대 방지' }
    ],
    seasonal: {
      spring: ['꺾꽂이/정식 (5월)', '생육 시작'],
      summer: ['개화 (7~8월)', '꽃 수확', '장마철 배수 철저'],
      autumn: ['가지치기', '가을 꺾꽂이 가능'],
      winter: '상록성, 추위에 약간 민감 (남부 권장)'
    },
    tips: '라벤더는 건조·햇빛·배수가 핵심, 여름 장마가 최대 적'
  },
  {
    id: 'thyme', name: '타임', category: 'herb', emoji: '🌿',
    sowingWeeks: [16, 18], transplantWeeks: [20, 22], harvestWeeks: [24, 46],
    phases: [
      { name: '파종/정식', weeks: [16, 22], tasks: [
        { type: 'sow', desc: '파종 또는 포기 나누기, 간격 25cm', freq: '1회' },
        { type: 'water', desc: '과습 주의, 건조 선호', freq: '3일 간격' }
      ]},
      { name: '생육 및 수확', weeks: [24, 46], tasks: [
        { type: 'harvest', desc: '줄기 끝 5cm 수확, 연중 가능', freq: '수시' },
        { type: 'prune', desc: '가지치기로 모양 유지, 1/3까지만', freq: '월 1회' },
        { type: 'water', desc: '건조에 강함, 과습 주의', freq: '주 1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['정식 (5월)', '생육 시작'],
      summer: ['수확', '고온기 약간 약해짐'],
      autumn: ['수확 지속', '가지치기'],
      winter: '상록성, 내한성 강함 (월동 가능)'
    },
    tips: '타임은 내한성 강한 다년생, 배수 좋은 토양에서 관리 쉬움'
  },
  {
    id: 'lemonbalm', name: '레몬밤', category: 'herb', emoji: '🍋',
    sowingWeeks: [16, 18], transplantWeeks: [20, 22], harvestWeeks: [24, 46],
    phases: [
      { name: '파종/정식', weeks: [16, 22], tasks: [
        { type: 'sow', desc: '파종 또는 포기 나누기, 간격 30cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 수확', weeks: [24, 46], tasks: [
        { type: 'harvest', desc: '줄기 끝 수확, 반복 가능', freq: '15일 간격' },
        { type: 'prune', desc: '꽃대 제거 (잎 품질 유지)', freq: '주 1회' },
        { type: 'water', desc: '수분 요구 보통', freq: '2일 간격' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['정식 (5월)', '생육 시작'],
      summer: ['수확 (6월~)', '꽃대 제거'],
      autumn: ['수확 지속', '가지치기'],
      winter: '다년생, 지상부 고사 후 봄 재생'
    },
    tips: '레몬밤은 민트와 같은 과, 번식력 강함 (포트 재배 권장)'
  },
  {
    id: 'oregano', name: '오레가노', category: 'herb', emoji: '🌿',
    sowingWeeks: [16, 18], transplantWeeks: [20, 22], harvestWeeks: [24, 46],
    phases: [
      { name: '파종/정식', weeks: [16, 22], tasks: [
        { type: 'sow', desc: '파종 또는 포기 나누기, 간격 30cm', freq: '1회' },
        { type: 'water', desc: '과습 주의, 건조 선호', freq: '3일 간격' }
      ]},
      { name: '생육 및 수확', weeks: [24, 46], tasks: [
        { type: 'harvest', desc: '개화 전 줄기 끝 수확, 향이 가장 강함', freq: '수시' },
        { type: 'prune', desc: '가지치기로 모양 유지', freq: '월 1회' },
        { type: 'water', desc: '건조에 강함, 과습 주의', freq: '주 1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['정식 (5월)', '생육 시작'],
      summer: ['수확 (6월~)', '개화 전 수확 권장'],
      autumn: ['수확 지속', '가지치기'],
      winter: '다년생, 내한성 강함 (월동 가능)'
    },
    tips: '오레가노는 개화 전에 수확해야 향이 가장 강함'
  },

  // ===== 꽃 =====
  {
    id: 'marigold', name: '메리곌드', category: 'flower', emoji: '🌼',
    sowingWeeks: [14,16], transplantWeeks: [18,20], bloomWeeks: [24,40],
    phases: [
      { name: '파종', weeks: [14,15], tasks: [
        { type: 'sow', desc: '파종상 파종, 발아 5-7일, 얕게 복토', freq: '1회' },
        { type: 'water', desc: '발아까지 관수', freq: '매일' }
      ]},
      { name: '정식', weeks: [18,20], tasks: [
        { type: 'sow', desc: '본엽 3-4매 정식, 포기 간격 25cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [22,40], tasks: [
        { type: 'prune', desc: '첫 꽃봉오리 제거 (분지 촉진)', freq: '1회' },
        { type: 'fert', desc: '웃거름: 복합비료 20g/㎡ (월 1회)', freq: '월 1회' },
        { type: 'water', desc: '고온기 충분한 관수', freq: '2일 간격' },
        { type: 'pest', desc: '진딩물, 붉은거미젖벌레 방제', freq: '주 1회' },
        { type: 'harvest', desc: '만개한 꽃 수확 (건조용 또는 관상용)', freq: '수시' },
        { type: 'prune', desc: '시든 꽃 제거 (개화 지속 유도)', freq: '주 1회' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '봄~여름', prevention: '유기농 살충제' },
      { name: '붉은거미젖벌레', season: '여름', prevention: '아크타라, 습도 유지' }
    ],
    seasonal: {
      spring: ['파종 육묘 (4월)', '정식 (5월)', '첫 꽃봉오리 제거'],
      summer: ['개화 (6월~)', '시든 꽃 제거로 연속 개화', '병해충 방제'],
      autumn: ['개화 지속', '종자 채취 가능'],
      winter: '일년생으로 월동 불가, 종자 보관'
    },
    tips: '메리곌드는 텃밭 주변에 심으면 선충 방제와 해충 퇴치 효과 (컴패니언 플랜트)'
  },
  {
    id: 'sunflower', name: '해바라기', category: 'flower', emoji: '🌻',
    sowingWeeks: [17,19], bloomWeeks: [28,35],
    phases: [
      { name: '파종', weeks: [17,19], tasks: [
        { type: 'sow', desc: '직파 또는 포트 파종, 복토 2-3cm', freq: '1회' },
        { type: 'water', desc: '발아까지 관수', freq: '매일' }
      ]},
      { name: '생육', weeks: [20,27], tasks: [
        { type: 'water', desc: '생육기 충분한 관수', freq: '2일 간격' },
        { type: 'fert', desc: '웃거름: 복합비료 25g/㎡ (월 1회)', freq: '월 1회' },
        { type: 'other', desc: '키 큰 품종 지주대 설치', freq: '1회' },
        { type: 'pest', desc: '진딩물, 새 (씨앗) 방제', freq: '주 1회' }
      ]},
      { name: '개화 및 수확', weeks: [28,35], tasks: [
        { type: 'harvest', desc: '꽃잎이 떨어지고 씨앗이 익으면 수확', freq: '1회' },
        { type: 'water', desc: '개화기 충분한 관수', freq: '2일 간격' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '봄~여름', prevention: '유기농 살충제' },
      { name: '잎말이나방', season: '여름', prevention: '말린 잎 제거' }
    ],
    seasonal: {
      spring: ['파종 (5월)', '생육 및 지주 설치'],
      summer: ['개화 (7~8월)', '씨앗 수확'],
      autumn: '씨앗 말리기 및 보관',
      winter: '종자 보관 (건조한 곳)'
    },
    tips: '해바라기는 햇빛을 좋아함 (일당 6시간 이상), 키 큰 품종은 지주 필수'
  },
  {
    id: 'cosmos', name: '코스모스', category: 'flower', emoji: '🌸',
    sowingWeeks: [17,19], bloomWeeks: [33,45],
    phases: [
      { name: '파종', weeks: [17,19], tasks: [
        { type: 'sow', desc: '직파 또는 포트 파종, 발아 5-7일', freq: '1회' },
        { type: 'water', desc: '발아까지 관수', freq: '매일' }
      ]},
      { name: '생육', weeks: [20,32], tasks: [
        { type: 'other', desc: '본엽 4매 솎음 (간격 20cm)', freq: '1회' },
        { type: 'water', desc: '건조에 강하지만 고른 관수', freq: '3일 간격' },
        { type: 'prune', desc: '순지르기 (10cm)로 분지 유도', freq: '1회' }
      ]},
      { name: '개화', weeks: [33,45], tasks: [
        { type: 'harvest', desc: '만개한 꽃 수확 또는 관상', freq: '수시' },
        { type: 'prune', desc: '시든 꽃 제거로 개화 지속', freq: '주 1회' },
        { type: 'water', desc: '개화기 관수', freq: '3일 간격' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '여름~가을', prevention: '유기농 살충제' }
    ],
    seasonal: {
      spring: ['파종 (5월)', '솎음 및 순지르기'],
      summer: ['생육 및 가지치기', '고온기 관수'],
      autumn: ['개화 (9~11월)', '시든 꽃 제거'],
      winter: '종자 채취 및 보관'
    },
    tips: '코스모스는 척박한 토양에서도 잘 자람, 비료 과잉시 줄기만 도장'
  },
  {
    id: 'balsam', name: '봉선화', category: 'flower', emoji: '🌸',
    sowingWeeks: [16,18], bloomWeeks: [30,40],
    phases: [
      { name: '파종', weeks: [16,18], tasks: [
        { type: 'sow', desc: '파종상 파종, 발아 7-10일', freq: '1회' },
        { type: 'water', desc: '발아까지 관수', freq: '매일' }
      ]},
      { name: '정식', weeks: [19,21], tasks: [
        { type: 'sow', desc: '포기 간격 20cm, 반그늘 가능', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [25,40], tasks: [
        { type: 'water', desc: '수분 요구 높음, 충분한 관수', freq: '매일' },
        { type: 'fert', desc: '웃거름: 복합비료 15g/㎡', freq: '월 1회' },
        { type: 'harvest', desc: '만개한 꽃 수확 또는 관상', freq: '수시' },
        { type: 'pest', desc: '흰가루병 점검', freq: '주 1회' }
      ]}
    ],
    pests: [
      { name: '흰가루병', season: '여름', prevention: '통풍, 마피아 유제' }
    ],
    seasonal: {
      spring: ['파종 (4~5월)', '정식'],
      summer: ['생육 및 개화 (7~9월)', '고온기 관수'],
      autumn: '종자 채취 가능',
      winter: '종자 보관 (건조한 곳)'
    },
    tips: '봉선화는 습기를 좋아함, 여름철 수분 관리가 핵심'
  },
  {
    id: 'pansy', name: '팬지', category: 'flower', emoji: '🌸',
    sowingWeeks: [35,37], transplantWeeks: [40,42], bloomWeeks: [47,16],
    phases: [
      { name: '파종', weeks: [35,37], tasks: [
        { type: 'sow', desc: '파종상 파종, 발아 10-14일, 서늘한 곳', freq: '1회' },
        { type: 'water', desc: '발아까지 관수', freq: '매일' }
      ]},
      { name: '육묘 및 정식', weeks: [40,42], tasks: [
        { type: 'sow', desc: '본엽 4-5매 정식, 포기 간격 20cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [43,16], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 15g/㎡ (월 1회)', freq: '월 1회' },
        { type: 'water', desc: '겨울철 건조 시 관수', freq: '주 1회' },
        { type: 'prune', desc: '시든 꽃 제거로 개화 지속', freq: '주 1회' },
        { type: 'pest', desc: '잿빛곰팡이병, 진딩물 점검', freq: '주 1회' }
      ]}
    ],
    pests: [
      { name: '잿빛곰팡이병', season: '겨울~봄', prevention: '통풍, 다습 방지, 발병 부위 제거' },
      { name: '진딩물', season: '봄', prevention: '유기농 살충제' }
    ],
    seasonal: {
      spring: ['개화 (3~5월, 절정)', '시든 꽃 제거로 연장'],
      summer: '고온에서 고사, 재배 불가',
      autumn: ['파종 (9월) 및 정식 (10월)', '개화 시작'],
      winter: '개화 지속 (서리에 강함), 관수 및 시든 꽃 제거'
    },
    tips: '팬지는 서늘한 기후를 좋아함, 가을 파종으로 겨울~봄 개화'
  },
  {
    id: 'chrysanthemum', name: '국화', category: 'perennial', emoji: '🌸',
    sowingWeeks: [18,20], bloomWeeks: [42,48],
    phases: [
      { name: '파종/정식', weeks: [18,20], tasks: [
        { type: 'sow', desc: '파종 또는 포기 나누기, 삽목 정식', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육', weeks: [21,38], tasks: [
        { type: 'prune', desc: '순지르기 2-3회 (분지 유도, 6~7월)', freq: '2-3회' },
        { type: 'fert', desc: '1차 웃거름: 복합비료 20g/㎡ (5월)', freq: '1회' },
        { type: 'fert', desc: '2차 웃거름: 복합비료 15g/㎡ (7월)', freq: '1회' },
        { type: 'water', desc: '균일한 관수', freq: '2일 간격' },
        { type: 'pest', desc: '흰가루병, 진딩물 방제', freq: '주 1회' }
      ]},
      { name: '개화', weeks: [42,48], tasks: [
        { type: 'harvest', desc: '만개한 꽃 수확 또는 관상', freq: '수시' },
        { type: 'prune', desc: '시든 꽃 제거', freq: '주 1회' }
      ]}
    ],
    pests: [
      { name: '흰가루병', season: '가을', prevention: '통풍, 마피아 유제' },
      { name: '진딩물', season: '봄~가을', prevention: '유기농 살충제' }
    ],
    seasonal: {
      spring: ['정식 (5월)', '순지르기로 분지 유도'],
      summer: ['생육기 가지치기', '고온기 관수 및 병해충 방제'],
      autumn: ['개화 (10~11월)', '시든 꽃 제거'],
      winter: '다년생으로 지상부 잘라내고 월동'
    },
    tips: '국화는 단일식물, 가을 짧은 날에 개화, 순지르기로 꽃 수 증가'
  },
  {
    id: 'zinnia', name: '백일홍', category: 'flower', emoji: '🌸',
    sowingWeeks: [17, 19], bloomWeeks: [28, 42],
    phases: [
      { name: '파종', weeks: [17, 19], tasks: [
        { type: 'sow', desc: '직파 또는 포트 파종, 발아 5-7일', freq: '1회' },
        { type: 'water', desc: '발아까지 관수', freq: '매일' }
      ]},
      { name: '생육', weeks: [20, 27], tasks: [
        { type: 'other', desc: '본엽 4매 솎음 (간격 20cm)', freq: '1회' },
        { type: 'fert', desc: '웃거름: 복합비료 20g/㎡', freq: '월 1회' },
        { type: 'water', desc: '건조에 강하지만 균일 관수', freq: '3일 간격' },
        { type: 'prune', desc: '순지르기로 분지 유도', freq: '1회' }
      ]},
      { name: '개화', weeks: [28, 42], tasks: [
        { type: 'harvest', desc: '만개한 꽃 수확 또는 관상', freq: '수시' },
        { type: 'prune', desc: '시든 꽃 제거로 연속 개화', freq: '주 1회' },
        { type: 'water', desc: '개화기 관수', freq: '3일 간격' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '여름~가을', prevention: '유기농 살충제' },
      { name: '흰가루병', season: '여름', prevention: '통풍, 마피아 유제' }
    ],
    seasonal: {
      spring: ['파종 (5월)', '솎음 및 순지르기'],
      summer: ['개화 (7~8월)', '시든 꽃 제거로 연속 개화'],
      autumn: ['개화 지속 (가을까지)', '종자 채취'],
      winter: '종자 보관 (건조한 곳)'
    },
    tips: '백일홍은 더위에 강하고 개화 기간이 김, 초보자에게 추천'
  },
  {
    id: 'cockscomb', name: '맨드라미', category: 'flower', emoji: '🌸',
    sowingWeeks: [16, 18], transplantWeeks: [20, 22], bloomWeeks: [28, 42],
    phases: [
      { name: '파종', weeks: [16, 17], tasks: [
        { type: 'sow', desc: '파종상 파종, 발아 7-10일', freq: '1회' },
        { type: 'water', desc: '발아까지 관수', freq: '매일' }
      ]},
      { name: '정식', weeks: [20, 22], tasks: [
        { type: 'sow', desc: '본엽 3-4매 정식, 포기 간격 25cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [24, 42], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 15g/㎡', freq: '월 1회' },
        { type: 'water', desc: '고온기 충분한 관수', freq: '2일 간격' },
        { type: 'harvest', desc: '꽃이 완전히 피면 수확', freq: '수시' },
        { type: 'prune', desc: '시든 꽃 제거', freq: '주 1회' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '여름', prevention: '유기농 살충제' }
    ],
    seasonal: {
      spring: ['파종 육묘 (4~5월)', '정식'],
      summer: ['개화 (7~9월)', '고온기 관수'],
      autumn: '종자 채취 가능',
      winter: '종자 보관'
    },
    tips: '맨드라미는 더위에 강함, 꽃이 빛깔이 선명하여 정원용으로 인기'
  },
  {
    id: 'dahlia', name: '달리아', category: 'bulb', emoji: '🌸',
    sowingWeeks: [17, 19], transplantWeeks: [19, 21], bloomWeeks: [28, 45], plantingType: '구근 식재',
    phases: [
      { name: '파종/정식', weeks: [17, 21], tasks: [
        { type: 'sow', desc: '종구 심기 또는 파종, 포기 간격 50cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' },
        { type: 'other', desc: '지주대 설치 (키 큰 품종)', freq: '1회' }
      ]},
      { name: '생육', weeks: [22, 27], tasks: [
        { type: 'fert', desc: '1차 웃거름: 복합비료 20g/㎡', freq: '1회' },
        { type: 'prune', desc: '순지르기 (분지 유도, 3-4본)', freq: '1회' },
        { type: 'water', desc: '균일한 관수', freq: '2일 간격' }
      ]},
      { name: '개화', weeks: [28, 45], tasks: [
        { type: 'fert', desc: '2차 웃거름: 복합비료 15g/㎡', freq: '1회' },
        { type: 'harvest', desc: '만개한 꽃 수확 또는 관상', freq: '수시' },
        { type: 'prune', desc: '시든 꽃 제거로 개화 지속', freq: '주 1회' },
        { type: 'water', desc: '개화기 충분한 관수', freq: '2일 간격' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '여름~가을', prevention: '유기농 살충제' },
      { name: '잎마름병', season: '여름', prevention: '통풍, 다습 방지' }
    ],
    seasonal: {
      spring: ['종구 심기 (5월)', '지주 설치 및 순지르기'],
      summer: ['개화 시작 (7월~)', '시든 꽃 제거'],
      autumn: ['개화 지속 (가을까지)', '서리 후 종구 굴취'],
      winter: '종구 저장 (서늘·건조한 곳, 톱밥 묻기)'
    },
    tips: '달리아는 서리에 약함, 가을 서리 후 종구 굴취하여 월동 보관'
  },
  {
    id: 'rose', name: '장미', category: 'shrub', emoji: '🌹',
    sowingWeeks: [16, 18], bloomWeeks: [22, 40], plantingType: '식재',
    phases: [
      { name: '정식', weeks: [16, 18], tasks: [
        { type: 'other', desc: '퇴비 5kg/㎡, 배수 좋은 토양, 포기 간격 60cm', freq: '1회' },
        { type: 'sow', desc: '묘목 정식 또는 삽목, 깊이 30cm 식재', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 7일' }
      ]},
      { name: '생육 및 가지치기', weeks: [18, 22], tasks: [
        { type: 'prune', desc: '봄 전정: 약한 가지·교차 가지 제거 (3~4월)', freq: '1회' },
        { type: 'fert', desc: '1차 웃거름: 복합비료 25g/㎡ (4월)', freq: '1회' },
        { type: 'water', desc: '생육기 균일 관수', freq: '3일 간격' }
      ]},
      { name: '개화', weeks: [22, 30], tasks: [
        { type: 'harvest', desc: '꽃봉오리 1/3 열렸을 때 절화 수확', freq: '수시' },
        { type: 'fert', desc: '2차 웃거름: 복합비료 15g/㎡ (개화 후)', freq: '1회' },
        { type: 'pest', desc: '흰가루병, 진딩물, 응애 집중 방제', freq: '주 1-2회' }
      ]},
      { name: '여름 가지치기', weeks: [30, 34], tasks: [
        { type: 'prune', desc: '여름 전정: 시든 꽃 아래 2-3눈 남기고 절단', freq: '주 1회' },
        { type: 'water', desc: '고온기 관수 (오전 관수 권장)', freq: '매일' }
      ]},
      { name: '가을 개화 및 관리', weeks: [34, 40], tasks: [
        { type: 'fert', desc: '3차 웃거름: 복합비료 15g/㎡ (9월)', freq: '1회' },
        { type: 'harvest', desc: '가을 개화 수확', freq: '수시' },
        { type: 'pest', desc: '가을 병해충 방제', freq: '주 1회' }
      ]},
      { name: '겨울 전정', weeks: [48, 4], tasks: [
        { type: 'prune', desc: '겨울 전정: 키 30-50cm로 강전정 (1~2월)', freq: '1회' },
        { type: 'other', desc: '낙엽 정리, 석회유황합제 살포 (휴면기 방제)', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '흰가루병', season: '봄~여름', prevention: '통풍, 마피아 유제, 저항성 품종' },
      { name: '진딩물', season: '봄~가을', prevention: '유기농 살충제' },
      { name: '응애', season: '여름', prevention: '아크타라, 습도 유지' },
      { name: '검은별무늬병', season: '여름 장마', prevention: '비가림, 배수, 발병 잎 제거' }
    ],
    seasonal: {
      spring: ['봄 전정 및 1차 웃거름', '봄 개화 (5~6월)'],
      summer: ['여름 전정 (시든 꽃 제거)', '고온기 병해충 집중 방제'],
      autumn: ['가을 개화 (9~10월)', '3차 웃거름'],
      winter: ['겨울 전정 (강전정)', '석회유황합제 살포']
    },
    tips: '장미는 연 3회 전정(봄·여름·겨울)이 핵심, 통풍과 햇빛이 병해충 예방의 열쇠'
  },
  // ===== 추가 작물: 방울토마토, 알타리무, 땅콩, 파, 양배추 =====
  {
    id: 'cherrytomato', name: '방울토마토', category: 'fruit', emoji: '🍅',
    sowingWeeks: [9, 11], transplantWeeks: [17, 19], harvestWeeks: [25, 40],
    phases: [
      { name: '파종 및 육묘', weeks: [9, 16], tasks: [
        { type: 'sow', desc: '파종상 파종, 25-30도 발아, 5-7일 발아', freq: '1회' },
        { type: 'water', desc: '육묘 중 과습 주의, 오전 관수', freq: '2일 간격' },
        { type: 'other', desc: '본엽 2매 포트 이식', freq: '1회' }
      ]},
      { name: '정식', weeks: [17, 19], tasks: [
        { type: 'other', desc: '퇴비 4kg, 이랑 70cm, 포기 간격 40cm', freq: '1회' },
        { type: 'sow', desc: '서리 위험 지난 후 정식', freq: '1회' },
        { type: 'water', desc: '정식 후 관수, 활착까지 매일', freq: '매일 5일' }
      ]},
      { name: '생육 초기', weeks: [19, 24], tasks: [
        { type: 'other', desc: '지주대 설치, 유인줄 감기', freq: '1회' },
        { type: 'prune', desc: '곁순 제거 (1본 주지 재배), 3cm 이하에서', freq: '주 2회' },
        { type: 'fert', desc: '1차 웃거름: 복합비료 20g', freq: '1회' },
        { type: 'water', desc: '균일한 관수로 배꼽썩음병 예방', freq: '3일 간격' }
      ]},
      { name: '개화결실기', weeks: [24, 30], tasks: [
        { type: 'prune', desc: '계속 곁순 제거, 하엽 제거로 통풍', freq: '주 1-2회' },
        { type: 'fert', desc: '2차 웃거름: 복합비료 + 칼리', freq: '1회' },
        { type: 'water', desc: '결실기 균일 관수', freq: '2일 간격' },
        { type: 'pest', desc: '잎곰팡이병, 흰가루병 예방', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [25, 40], tasks: [
        { type: 'harvest', desc: '완숙: 전체 붉게 익은 후, 반숙: 어깨 붉은 색', freq: '3-5일 간격' },
        { type: 'fert', desc: '3차 웃거름: 엽면시비 (붕소, 칼슘)', freq: '2주 간격' }
      ]}
    ],
    pests: [
      { name: '잎곰팡이병', season: '여름 장마', prevention: '비가림 재배, 환기, 다이센 살포' },
      { name: '배꼽썩음병', season: '여름', prevention: '칼슘 부족, 균일한 관수, 붕소 시비' },
      { name: '진딩물', season: '봄~여름', prevention: '은색 필름멀칭, 살충제' }
    ],
    seasonal: {
      spring: ['파종 육묘 (3월)', '정식 (5월)', '지주 설치 및 곁순 제거'],
      summer: ['개화결실기 관리', '수확 시작 (7월~)', '잎곰팡이병 방제'],
      autumn: ['수확 지속 (가을까지)', '밭 정리'],
      winter: '하우스 재배 시 정식 가능'
    },
    tips: '방울토마토는 일반 토마토보다 재배가 쉽고 수확 주기가 빠름, 곁순 제거 필수'
  },
  {
    id: 'altari', name: '알타리무', category: 'root', emoji: '🥬',
    sowingWeeks: [34, 36], harvestWeeks: [43, 47],
    phases: [
      { name: '파종 준비', weeks: [33, 34], tasks: [
        { type: 'other', desc: '밭 만들기: 퇴비 3kg, 깊이 갈이 20cm, 이랑 40cm', freq: '1회' }
      ]},
      { name: '파종', weeks: [34, 35], tasks: [
        { type: 'sow', desc: '줄뿌림, 포기 간격 15cm, 복토 1-2cm', freq: '1회' },
        { type: 'water', desc: '파종 후 관수, 4-5일 발아', freq: '매일' }
      ]},
      { name: '생육', weeks: [36, 42], tasks: [
        { type: 'other', desc: '본엽 2-3매 솎음 (1포기 남김)', freq: '1회' },
        { type: 'water', desc: '토양 마르지 않게 관수', freq: '2일 간격' },
        { type: 'fert', desc: '웃거름: 복합비료 20g (솎음 후)', freq: '1회' },
        { type: 'pest', desc: '배추좀나방, 무름병 점검', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [43, 47], tasks: [
        { type: 'harvest', desc: '뿌리 비대 후 수확, 김장용으로 적기', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '배추좀나방', season: '가을', prevention: 'Bt 유제 살포' },
      { name: '무름병', season: '가을', prevention: '배수 관리, 석회 시비' }
    ],
    seasonal: {
      spring: '봄파종 가능 (4월, 조기재배)',
      summer: '여름 재배 부적합',
      autumn: ['본격 파종 (8~9월)', '수확 (10~11월)', '김장용 알타리무'],
      winter: '김장 후 저장 또는 즉시 활용'
    },
    tips: '알타리무는 김장김치(총각김치)용으로 인기, 무보다 작고 길쭉한 형태'
  },
  {
    id: 'peanut', name: '땅콩', category: 'root', emoji: '🥜',
    sowingWeeks: [18, 20], harvestWeeks: [40, 44],
    phases: [
      { name: '파종 준비', weeks: [17, 18], tasks: [
        { type: 'other', desc: '밭 만들기: 퇴비 4kg, 석회 기비, 이랑 60cm', freq: '1회' },
        { type: 'other', desc: '종실 껍질 벗겨 1-2일 물에 담금', freq: '1회' }
      ]},
      { name: '파종', weeks: [18, 20], tasks: [
        { type: 'sow', desc: '포기 간격 25cm, 깊이 5cm, 1포기 2알', freq: '1회' },
        { type: 'water', desc: '발아까지 관수, 10-15일 발아', freq: '매일' }
      ]},
      { name: '생육 초기', weeks: [21, 28], tasks: [
        { type: 'other', desc: '본엽 3-4매 솎음 (1포기 남김)', freq: '1회' },
        { type: 'other', desc: '배토 1차 (줄기 기부 흙 덮기)', freq: '1회' },
        { type: 'water', desc: '건조에 강하지만 균일 관수', freq: '주 1회' },
        { type: 'fert', desc: '웃거름: 복합비료 15g (질소 적게)', freq: '1회' }
      ]},
      { name: '생육 중기 (개화 지하결실)', weeks: [28, 40], tasks: [
        { type: 'other', desc: '배토 2차 (밑줄기 흙 덮기, 결실층 형성)', freq: '1회' },
        { type: 'water', desc: '결실기 균일 관수', freq: '3일 간격' },
        { type: 'pest', desc: '잎말이나방, 진딩물 방제', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [40, 44], tasks: [
        { type: 'harvest', desc: '잎이 누렇게 마르면 굴취', freq: '1회' },
        { type: 'other', desc: '건조: 햇빛 5-7일 통풍', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '여름', prevention: '유기농 살충제' },
      { name: '잎말이나방', season: '여름~가을', prevention: 'Bt 유제' }
    ],
    seasonal: {
      spring: ['파종 (5월)', '솎음 및 배토'],
      summer: ['개화 결실기', '배토 및 관수', '병해충 방제'],
      autumn: ['수확 (10~11월)', '건조 및 보관'],
      winter: '건조 보관 (서늘 통풍)'
    },
    tips: '땅콩은 지하결실 작물, 배토가 핵심, 질소 비료 적게 (뿌리혹박테리아)'
  },
  {
    id: 'welshonion', name: '파', category: 'leaf', emoji: '🧅',
    sowingWeeks: [14, 16], transplantWeeks: [20, 22], harvestWeeks: [35, 48],
    phases: [
      { name: '파종 (육묘)', weeks: [14, 15], tasks: [
        { type: 'sow', desc: '줄뿌림, 발아 7-10일', freq: '1회' },
        { type: 'water', desc: '발아까지 관수', freq: '매일' }
      ]},
      { name: '육묘 관리', weeks: [16, 20], tasks: [
        { type: 'water', desc: '과습 주의', freq: '2일 간격' },
        { type: 'other', desc: '본엽 15cm 이상 육묘', freq: '점검' }
      ]},
      { name: '정식', weeks: [20, 22], tasks: [
        { type: 'other', desc: '밭 만들기: 퇴비 4kg, 이랑 60cm', freq: '1회' },
        { type: 'sow', desc: '포기 간격 10cm, 깊이 3cm 식재', freq: '1회' },
        { type: 'water', desc: '정식 후 관수', freq: '매일 5일' }
      ]},
      { name: '생육', weeks: [23, 35], tasks: [
        { type: 'fert', desc: '1차 웃거름: 복합비료 20g (정식 20일 후)', freq: '1회' },
        { type: 'fert', desc: '2차 웃거름: 복합비료 15g (정식 40일 후)', freq: '1회' },
        { type: 'other', desc: '배토 2-3회 (백화 유도, 연한 부분 길게)', freq: '2-3회' },
        { type: 'water', desc: '균일 관수', freq: '3일 간격' },
        { type: 'pest', desc: '녹병, 잎마름병 점검', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [35, 48], tasks: [
        { type: 'harvest', desc: '수시 수확 가능, 완숙은 가을~겨울', freq: '수시' }
      ]}
    ],
    pests: [
      { name: '녹병', season: '여름~가을', prevention: '통풍, 다이센M-45' },
      { name: '잎마름병', season: '여름', prevention: '과습 방지, 통풍' }
    ],
    seasonal: {
      spring: ['파종 육묘 (4월)', '정식 (5~6월)', '배토 시작'],
      summer: ['생육기', '녹병 잎마름병 방제', '배토 지속'],
      autumn: ['수확 (9월~)', '수시 수확 가능'],
      winter: '겨울 수확 가능 (내한성 강함)'
    },
    tips: '파는 배토로 백화(연한 흰 부분)를 길게 유도하는 것이 핵심'
  },
  {
    id: 'cabbage_western', name: '양배추', category: 'leaf', emoji: '🥬',
    sowingWeeks: [8, 10], transplantWeeks: [12, 14], harvestWeeks: [22, 28],
    phases: [
      { name: '파종 육묘', weeks: [8, 12], tasks: [
        { type: 'sow', desc: '파종상 파종, 발아 3-5일', freq: '1회' },
        { type: 'water', desc: '육묘 중 과습 주의', freq: '2일 간격' }
      ]},
      { name: '정식', weeks: [12, 14], tasks: [
        { type: 'other', desc: '퇴비 3kg, 석회 기비, 이랑 50cm', freq: '1회' },
        { type: 'sow', desc: '본엽 4-5매 정식, 포기 간격 40cm', freq: '1회' },
        { type: 'water', desc: '정식 후 관수', freq: '매일 5일' }
      ]},
      { name: '생육', weeks: [15, 22], tasks: [
        { type: 'fert', desc: '1차 웃거름: 복합비료 25g (정식 15일 후)', freq: '1회' },
        { type: 'fert', desc: '2차 웃거름: 복합비료 20g (정식 30일 후)', freq: '1회' },
        { type: 'water', desc: '결구기 수분 요구 증가', freq: '매일' },
        { type: 'pest', desc: '청벌레, 배추좀나방 방제', freq: '주 1회' }
      ]},
      { name: '수확', weeks: [22, 28], tasks: [
        { type: 'harvest', desc: '결구가 단단해지면 수확', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '청벌레', season: '봄~가을', prevention: 'Bt 유제, 잎 뒷면 확인' },
      { name: '배추좀나방', season: '봄~가을', prevention: 'Bt 유제' }
    ],
    seasonal: {
      spring: ['봄파종 (2~3월 하우스)', '정식 및 수확 (5~7월)'],
      summer: '여름 재배는 고랭지 권장',
      autumn: ['가을파종 (8~9월) 권장', '수확 (11~12월)'],
      winter: '저장 양배추 관리 (서늘 건조)'
    },
    tips: '양배추는 배추보다 결구가 둥글고 단단, 청벌레 방제가 핵심'
  },
  // ===== 관목 나무 =====
  {
    id: 'mudan', name: '모란', category: 'shrub', emoji: '🌺',
    sowingWeeks: [40, 42], bloomWeeks: [18, 22], plantingType: '식재',
    phases: [
      { name: '식재', weeks: [40, 42], tasks: [
        { type: 'sow', desc: '가을 식재 (10월), 배수 좋은 깊은 토양, 포기 간격 80cm', freq: '1회' },
        { type: 'water', desc: '식재 후 관수', freq: '매일 7일' }
      ]},
      { name: '봄 관리', weeks: [12, 18], tasks: [
        { type: 'prune', desc: '늦겨울~이른봄 전정: 약한 가지 겹치는 가지 제거', freq: '1회' },
        { type: 'fert', desc: '1차 웃거름: 복합비료 30g/포 (3월 새순)', freq: '1회' },
        { type: 'pest', desc: '진딩물 흰가루병 예방', freq: '주 1회' }
      ]},
      { name: '개화', weeks: [18, 22], tasks: [
        { type: 'harvest', desc: '꽃봉오리 1/3 열렸을 때 절화', freq: '수시' },
        { type: 'water', desc: '개화기 관수', freq: '3일 간격' }
      ]},
      { name: '여름 관리', weeks: [24, 36], tasks: [
        { type: 'fert', desc: '2차 웃거름: 복합비료 20g/포 (개화 후)', freq: '1회' },
        { type: 'prune', desc: '시든 꽃대 제거', freq: '1회' },
        { type: 'water', desc: '고온기 관수 (오전)', freq: '주 2회' }
      ]},
      { name: '가을 관리', weeks: [40, 46], tasks: [
        { type: 'fert', desc: '3차 웃거름: 유기물 퇴비 (10월)', freq: '1회' },
        { type: 'other', desc: '분주 가능 (3-4년 주기, 가을)', freq: '3-4년마다' }
      ]},
      { name: '겨울 관리', weeks: [48, 8], tasks: [
        { type: 'other', desc: '낙엽 정리 멀칭 (강화도 겨울 바람 주의)', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '흰가루병', season: '봄~여름', prevention: '통풍' },
      { name: '진딩물', season: '봄~여름', prevention: '유기농 살충제' }
    ],
    seasonal: {
      spring: ['전정 및 1차 웃거름', '개화 (4~5월)'],
      summer: ['시든 꽃대 제거', '2차 웃거름'],
      autumn: ['3차 웃거름 (유기물)', '분주 가능'],
      winter: ['낙엽 정리 멀칭', '강화도 해풍 냉해 대비 바람막이']
    },
    tips: '모란은 이식을 싫어함, 식재 장소 신중 선택, 배수가 가장 중요'
  },
  {
    id: 'azalea', name: '철쭉', category: 'shrub', emoji: '🌺',
    sowingWeeks: [14, 16], bloomWeeks: [16, 20], plantingType: '식재',
    phases: [
      { name: '식재', weeks: [14, 16], tasks: [
        { type: 'sow', desc: '이른 봄 또는 가을 식재, 산성토양 선호', freq: '1회' },
        { type: 'other', desc: '피트모스 혼합, 반그늘 가능, 포기 간격 1m', freq: '1회' },
        { type: 'water', desc: '식재 후 관수', freq: '매일 7일' }
      ]},
      { name: '개화', weeks: [16, 20], tasks: [
        { type: 'harvest', desc: '만개 시 관상', freq: '수시' },
        { type: 'water', desc: '개화기 관수', freq: '3일 간격' }
      ]},
      { name: '여름 관리', weeks: [22, 36], tasks: [
        { type: 'fert', desc: '웃거름: 철쭉전용 비료 또는 산성 비료 (개화 후)', freq: '1회' },
        { type: 'water', desc: '고온기 관수 (오전)', freq: '주 2회' },
        { type: 'pest', desc: '진딩물 응애 방제', freq: '주 1회' }
      ]},
      { name: '가을 전정', weeks: [40, 46], tasks: [
        { type: 'prune', desc: '가지치기: 형태 유지, 병든 가지 제거', freq: '1회' }
      ]},
      { name: '겨울 관리', weeks: [48, 12], tasks: [
        { type: 'other', desc: '강화도 해풍 대비 바람막이 멀칭', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '봄~여름', prevention: '유기농 살충제' },
      { name: '응애', season: '여름', prevention: '습도 유지' }
    ],
    seasonal: {
      spring: ['식재 (3월) 또는 개화 (4~5월)', '꽃 후 가지치기'],
      summer: ['전용 비료 시비', '고온기 관수 및 병해충 방제'],
      autumn: ['형태 유지 가지치기', '낙엽 정리'],
      winter: ['해풍 냉해 대비 멀칭', '바람막이 설치']
    },
    tips: '철쭉은 산성토양 선호, 피트모스 혼합 권장, 개화 후 전정만 가능'
  },
  {
    id: 'hydrangea', name: '수국', category: 'shrub', emoji: '💐',
    sowingWeeks: [14, 16], bloomWeeks: [26, 36], plantingType: '식재',
    phases: [
      { name: '식재', weeks: [14, 16], tasks: [
        { type: 'sow', desc: '이른 봄 또는 가을 식재, 반그늘 적지', freq: '1회' },
        { type: 'other', desc: '퇴비 5kg/포, 포기 간격 80cm, 수분 유지 토양', freq: '1회' },
        { type: 'water', desc: '식재 후 관수, 수국은 수분 요구 높음', freq: '매일 7일' }
      ]},
      { name: '봄 관리', weeks: [14, 24], tasks: [
        { type: 'prune', desc: '봄 전정: 작년 꽃대 아래 2-3눈 남기고 절단 (3월)', freq: '1회' },
        { type: 'fert', desc: '1차 웃거름: 복합비료 25g/포 (4월)', freq: '1회' },
        { type: 'water', desc: '충분한 관수 (수국은 물을 좋아함)', freq: '매일' }
      ]},
      { name: '개화', weeks: [26, 36], tasks: [
        { type: 'harvest', desc: '만개 시 절화 또는 관상', freq: '수시' },
        { type: 'water', desc: '개화기 풍부한 관수', freq: '매일' },
        { type: 'fert', desc: '2차 웃거름: 알루미늄 비료 (파란색 발색용)', freq: '1회' }
      ]},
      { name: '가을 관리', weeks: [38, 46], tasks: [
        { type: 'prune', desc: '시든 꽃 제거, 가지치기', freq: '1회' },
        { type: 'fert', desc: '3차 웃거름: 유기물 (10월)', freq: '1회' }
      ]},
      { name: '겨울 관리', weeks: [48, 12], tasks: [
        { type: 'other', desc: '강화도 동해 대비 멀칭 바람막이', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '봄~여름', prevention: '유기농 살충제' },
      { name: '흰가루병', season: '여름', prevention: '통풍' }
    ],
    seasonal: {
      spring: ['봄 전정 (작년 꽃대 아래 절단)', '1차 웃거름'],
      summer: ['개화 (7~9월)', '풍부한 관수 필수'],
      autumn: ['시든 꽃 제거', '3차 웃거름 (유기물)'],
      winter: ['멀칭 바람막이 (강화도 냉해 대비)']
    },
    tips: '수국은 물을 매우 좋아함, 토양 산도에 따라 꽃 색 변화 (산성=파랑, 알칼리=분홍)'
  },
  {
    id: 'buddleja', name: '붓들레아(나비나무)', category: 'shrub', emoji: '🌳',
    sowingWeeks: [16, 18], bloomWeeks: [28, 44], plantingType: '식재',
    phases: [
      { name: '식재', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '봄 식재, 햇빛 좋은 곳, 포기 간격 1.5m', freq: '1회' },
        { type: 'water', desc: '식재 후 관수', freq: '매일 7일' }
      ]},
      { name: '봄 전정', weeks: [12, 16], tasks: [
        { type: 'prune', desc: '강전정: 지표면 30cm에서 절단 (3월, 새 가지에서 개화)', freq: '1회' },
        { type: 'fert', desc: '웃거름: 복합비료 30g/포 (3월)', freq: '1회' }
      ]},
      { name: '개화', weeks: [28, 44], tasks: [
        { type: 'harvest', desc: '꽃 관상 (나비 유인)', freq: '수시' },
        { type: 'prune', desc: '시든 꽃 제거로 연속 개화', freq: '주 1회' },
        { type: 'water', desc: '고온기 관수', freq: '주 2회' }
      ]},
      { name: '겨울 관리', weeks: [48, 10], tasks: [
        { type: 'other', desc: '강화도 동해 대비 멀칭, 어린 가지 보온', freq: '1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['강전정 (지상 30cm)', '웃거름 시비'],
      summer: ['개화 (7~10월, 나비 유인)', '시든 꽃 제거로 연속 개화'],
      autumn: '개화 지속',
      winter: ['동해 대비 멀칭', '어린 가지 보온']
    },
    tips: '붓들레아는 나비를 유인하는 관목, 봄 강전정이 필수 (새 가지에서 개화)'
  },
  // ===== 구근식물 =====
  {
    id: 'muscari', name: '무스카리', category: 'bulb', emoji: '🫛',
    sowingWeeks: [41, 44], bloomWeeks: [14, 18], plantingType: '구근 식재',
    phases: [
      { name: '구근 식재', weeks: [41, 44], tasks: [
        { type: 'sow', desc: '가을 구근 식재 (10~11월), 깊이 5cm, 간격 8cm', freq: '1회' },
        { type: 'water', desc: '식재 후 관수', freq: '1회' }
      ]},
      { name: '월동 및 발아', weeks: [45, 14], tasks: [
        { type: 'water', desc: '가뭄 시 관수', freq: '월 1회' },
        { type: 'other', desc: '멀칭으로 동해 방지 (강화도)', freq: '1회' }
      ]},
      { name: '개화', weeks: [14, 18], tasks: [
        { type: 'harvest', desc: '만개 시 관상', freq: '수시' },
        { type: 'water', desc: '개화기 관수', freq: '주 1회' }
      ]},
      { name: '여름 휴면', weeks: [22, 40], tasks: [
        { type: 'other', desc: '잎이 마르면 자연 휴면, 구근 그대로 두거나 굴취', freq: '1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['개화 (4~5월)', '구근 비대기'],
      summer: '휴면기 (잎 마름)',
      autumn: ['구근 식재 (10~11월)', '멀칭'],
      winter: '월동 (구근 지하)'
    },
    tips: '무스카리는 가을 식재 후 이른 봄 개화, 휴면기 구근 그대로 월동 가능'
  },
  {
    id: 'lily', name: '백합', category: 'bulb', emoji: '🌸',
    sowingWeeks: [16, 18], bloomWeeks: [28, 36], plantingType: '구근 식재',
    phases: [
      { name: '구근 식재', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '봄 구근 식재 (4~5월), 깊이 15cm, 간격 25cm', freq: '1회' },
        { type: 'water', desc: '식재 후 관수', freq: '1회' },
        { type: 'other', desc: '배수 좋은 토양, 퇴비 3kg', freq: '1회' }
      ]},
      { name: '생육', weeks: [18, 28], tasks: [
        { type: 'fert', desc: '1차 웃거름: 복합비료 20g', freq: '1회' },
        { type: 'water', desc: '균일한 관수', freq: '3일 간격' },
        { type: 'pest', desc: '진딩물 잎마름병 점검', freq: '주 1회' }
      ]},
      { name: '개화', weeks: [28, 36], tasks: [
        { type: 'harvest', desc: '꽃봉오리 1/3 열렸을 때 절화', freq: '수시' },
        { type: 'water', desc: '개화기 관수', freq: '2일 간격' }
      ]},
      { name: '구근 비대 및 휴면', weeks: [36, 44], tasks: [
        { type: 'fert', desc: '잎 마르기 전 엽면시비로 구근 비대', freq: '1회' },
        { type: 'other', desc: '잎이 마르면 구근 굴취 또는 그대로 두기', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '진딩물', season: '봄~여름', prevention: '유기농 살충제' },
      { name: '잎마름병', season: '여름', prevention: '통풍, 다습 방지' }
    ],
    seasonal: {
      spring: ['구근 식재 (4월)', '생육 및 지주 설치'],
      summer: ['개화 (7~9월)', '절화 수확'],
      autumn: ['구근 비대', '굴취 또는 월동'],
      winter: '구근 월동 (지하 또는 굴취 보관)'
    },
    tips: '백합은 구근 심는 깊이가 중요 (15cm), 깊을수록 줄기 뿌리 발달'
  },
  {
    id: 'anemone', name: '바람꽃나리', category: 'bulb', emoji: '🌸',
    sowingWeeks: [40, 42], bloomWeeks: [16, 22], plantingType: '구근 식재',
    phases: [
      { name: '구근 식재', weeks: [40, 42], tasks: [
        { type: 'sow', desc: '가을 구근 식재 (10월), 깊이 5cm, 간격 15cm', freq: '1회' },
        { type: 'water', desc: '식재 후 관수', freq: '1회' }
      ]},
      { name: '월동 및 생육', weeks: [43, 16], tasks: [
        { type: 'water', desc: '가뭄 시 관수', freq: '월 1회' },
        { type: 'other', desc: '멀칭으로 동해 방지', freq: '1회' }
      ]},
      { name: '개화', weeks: [16, 22], tasks: [
        { type: 'harvest', desc: '만개 시 절화 또는 관상', freq: '수시' },
        { type: 'water', desc: '개화기 관수', freq: '주 1회' }
      ]},
      { name: '여름 휴면', weeks: [24, 40], tasks: [
        { type: 'other', desc: '잎 마르면 휴면, 구근 그대로 월동', freq: '1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['개화 (4~5월)', '관상 및 절화'],
      summer: '휴면기',
      autumn: ['구근 식재 (10월)', '멀칭'],
      winter: '월동 (구근 지하)'
    },
    tips: '바람꽃나리는 가을 식재 후 이른 봄 개화, 배수 좋은 곳에서 다년생 가능'
  },
  // ===== 숙근 다년생 =====
  {
    id: 'paeonia', name: '작약', category: 'perennial', emoji: '🌸',
    sowingWeeks: [40, 44], bloomWeeks: [22, 26], plantingType: '분주',
    phases: [
      { name: '식재/분주', weeks: [40, 44], tasks: [
        { type: 'sow', desc: '가을 분주 식재 (9~10월), 포기 나누기 (3-5눈), 간격 60cm', freq: '1회' },
        { type: 'water', desc: '식재 후 관수', freq: '매일 7일' }
      ]},
      { name: '봄 관리', weeks: [12, 22], tasks: [
        { type: 'fert', desc: '1차 웃거름: 복합비료 25g/포 (3월 새순)', freq: '1회' },
        { type: 'other', desc: '꽃봉오리 솎기 (1포기 3-4개 남김)', freq: '1회' },
        { type: 'water', desc: '생육기 균일 관수', freq: '3일 간격' }
      ]},
      { name: '개화', weeks: [22, 26], tasks: [
        { type: 'harvest', desc: '꽃봉오리 1/3 열렸을 때 절화', freq: '수시' },
        { type: 'water', desc: '개화기 관수', freq: '3일 간격' }
      ]},
      { name: '여름~가을 관리', weeks: [26, 40], tasks: [
        { type: 'fert', desc: '2차 웃거름: 복합비료 15g/포 (개화 후)', freq: '1회' },
        { type: 'prune', desc: '시든 꽃대 제거', freq: '1회' },
        { type: 'water', desc: '고온기 관수', freq: '주 2회' }
      ]},
      { name: '겨울 관리', weeks: [46, 10], tasks: [
        { type: 'other', desc: '지상부 잘라내기, 멀칭 (강화도 동해 대비)', freq: '1회' },
        { type: 'fert', desc: '유기물 퇴비 시비 (11월)', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '흰가루병', season: '여름', prevention: '통풍' },
      { name: '진딩물', season: '봄~여름', prevention: '유기농 살충제' }
    ],
    seasonal: {
      spring: ['새순 관리, 꽃봉오리 솎기', '개화 (5~6월)'],
      summer: ['시든 꽃대 제거', '2차 웃거름'],
      autumn: ['분주 식재 (9~10월)', '지상부 정리'],
      winter: ['멀칭으로 동해 방지', '강화도 냉해 대비']
    },
    tips: '작약은 모란과 비슷하지만 초본성, 가을 분주가 최적, 꽃봉오리 솎기로 대화 품질 향상'
  },
  {
    id: 'gaillardia', name: '천인국', category: 'perennial', emoji: '🌼',
    sowingWeeks: [16, 18], bloomWeeks: [26, 40], plantingType: '식재',
    phases: [
      { name: '파종/식재', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '파종 또는 포기나누기, 포기 간격 30cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [22, 40], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 15g (월 1회)', freq: '월 1회' },
        { type: 'harvest', desc: '만개 시 절화 또는 관상', freq: '수시' },
        { type: 'prune', desc: '시든 꽃 제거로 연속 개화', freq: '주 1회' },
        { type: 'water', desc: '건조에 강함', freq: '주 1회' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'other', desc: '지상부 정리, 멀칭 (강화도 동해 대비)', freq: '1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['식재 (5월)', '생육 시작'],
      summer: ['개화 (6~10월)', '시든 꽃 제거로 연속 개화'],
      autumn: ['개화 지속', '지상부 정리'],
      winter: '지상부 고사, 뿌리 월동'
    },
    tips: '천인국은 건조 척박에 강함, 해바르기와 비슷한 꽃'
  },
  {
    id: 'echinacea', name: '애키네시아', category: 'perennial', emoji: '🌸',
    sowingWeeks: [16, 18], bloomWeeks: [28, 42], plantingType: '식재',
    phases: [
      { name: '파종/식재', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '파종 또는 포기나누기, 포기 간격 40cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [22, 42], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 15g', freq: '월 1회' },
        { type: 'harvest', desc: '만개 시 절화 또는 관상', freq: '수시' },
        { type: 'prune', desc: '시든 꽃 제거로 연속 개화', freq: '주 1회' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'other', desc: '지상부 정리, 멀칭', freq: '1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['식재 (5월)', '생육 시작'],
      summer: ['개화 (7~10월)', '시든 꽃 제거'],
      autumn: ['개화 지속', '지상부 정리'],
      winter: '뿌리 월동, 멀칭'
    },
    tips: '애키네시아는 면역력 증진 허브로도 유명, 건조에 강하고 관리 쉬움'
  },
  {
    id: 'hosta', name: '비비추', category: 'perennial', emoji: '🌿',
    sowingWeeks: [16, 18], bloomWeeks: [26, 34], plantingType: '분주',
    phases: [
      { name: '식재/분주', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '봄 분주 식재, 반그늘 적지, 포기 간격 40cm', freq: '1회' },
        { type: 'water', desc: '수분 요구 높음', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [20, 34], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 15g', freq: '월 1회' },
        { type: 'water', desc: '수분 요구 높음', freq: '매일' },
        { type: 'harvest', desc: '만개 시 관상', freq: '수시' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'other', desc: '지상부 정리, 멀칭', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '달팽이', season: '여름 장마', prevention: '맥주 트랩, 구리 테이프' }
    ],
    seasonal: {
      spring: ['분주 식재 (5월)', '새잎 전개'],
      summer: ['개화 (7~8월)', '충분한 관수'],
      autumn: '지상부 정리',
      winter: '뿌리 월동, 멀칭'
    },
    tips: '비비추는 잎이 넓고 꽃이 보라색, 반그늘에서 잘 자람, 잎 관상용으로 인기'
  },
  {
    id: 'hosta_plantaginea', name: '옥잠화', category: 'perennial', emoji: '🌿',
    sowingWeeks: [16, 18], bloomWeeks: [32, 40], plantingType: '분주',
    phases: [
      { name: '식재/분주', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '봄 분주 식재, 반그늘 적지, 포기 간격 40cm', freq: '1회' },
        { type: 'water', desc: '수분 요구 높음', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [20, 40], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 15g', freq: '월 1회' },
        { type: 'water', desc: '수분 요구 높음', freq: '매일' },
        { type: 'harvest', desc: '밤에 피는 흰 꽃 관상', freq: '수시' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'other', desc: '지상부 정리, 멀칭', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '달팽이', season: '여름 장마', prevention: '맥주 트랩, 구리 테이프' }
    ],
    seasonal: {
      spring: ['분주 식재 (5월)', '새잎 전개'],
      summer: ['개화 (8~10월, 밤에 개화)', '충분한 관수'],
      autumn: '지상부 정리',
      winter: '뿌리 월동, 멀칭'
    },
    tips: '옥잠화는 비비추와 비슷하지만 꽃이 흰색이고 밤에 피며 향기가 강함, 8~10월 개화'
  },
  {
    id: 'dianthus', name: '패랭이(석죽패랭이)', category: 'perennial', emoji: '🌸',
    sowingWeeks: [16, 18], bloomWeeks: [24, 38], plantingType: '식재',
    phases: [
      { name: '파종/식재', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '파종 또는 포기나누기, 포기 간격 25cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [20, 38], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 15g', freq: '월 1회' },
        { type: 'harvest', desc: '만개 시 절화 또는 관상', freq: '수시' },
        { type: 'prune', desc: '시든 꽃 제거로 연속 개화', freq: '주 1회' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'other', desc: '지상부 약간 정리, 멀칭', freq: '1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['식재 (5월)', '생육 시작'],
      summer: ['개화 (6~9월)', '시든 꽃 제거'],
      autumn: '지상부 정리',
      winter: '상록성, 월동'
    },
    tips: '패랭이는 내한성 강함, 배수 좋은 곳에서 다년생 가능'
  },
  {
    id: 'platycodon', name: '도라지', category: 'perennial', emoji: '🌸',
    sowingWeeks: [16, 18], bloomWeeks: [28, 38], plantingType: '식재',
    phases: [
      { name: '파종/식재', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '파종 또는 포기나누기, 포기 간격 25cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [20, 38], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 15g', freq: '월 1회' },
        { type: 'harvest', desc: '꽃 및 뿌리 수확 (식용 가능)', freq: '수시' },
        { type: 'prune', desc: '시든 꽃 제거', freq: '주 1회' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'other', desc: '지상부 정리, 멀칭', freq: '1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['식재 (5월)', '생육 시작'],
      summer: ['개화 (7~9월)', '꽃 뿌리 수확'],
      autumn: ['뿌리 수확 (식용)', '지상부 정리'],
      winter: '뿌리 월동'
    },
    tips: '도라지는 꽃과 뿌리 모두 활용, 내한성 강한 다년생'
  },
  {
    id: 'aster_perennial', name: '아스타(국화과 숙근)', category: 'perennial', emoji: '🌸',
    sowingWeeks: [16, 18], bloomWeeks: [36, 46], plantingType: '식재',
    phases: [
      { name: '파종/식재', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '파종 또는 포기나누기, 포기 간격 30cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육', weeks: [20, 36], tasks: [
        { type: 'fert', desc: '1차 웃거름: 복합비료 20g (5월)', freq: '1회' },
        { type: 'prune', desc: '순지르기 1-2회로 분지 유도 (6~7월)', freq: '1-2회' },
        { type: 'water', desc: '균일한 관수', freq: '주 1회' }
      ]},
      { name: '개화', weeks: [36, 46], tasks: [
        { type: 'fert', desc: '2차 웃거름: 복합비료 15g', freq: '1회' },
        { type: 'harvest', desc: '만개 시 절화 또는 관상', freq: '수시' },
        { type: 'prune', desc: '시든 꽃 제거', freq: '주 1회' }
      ]},
      { name: '겨울 관리', weeks: [47, 12], tasks: [
        { type: 'other', desc: '지상부 정리, 멀칭', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '흰가루병', season: '가을', prevention: '통풍' }
    ],
    seasonal: {
      spring: ['식재 (5월)', '순지르기로 분지 유도'],
      summer: ['생육기', '순지르기'],
      autumn: ['개화 (9~11월)', '시든 꽃 제거'],
      winter: '지상부 고사, 뿌리 월동'
    },
    tips: '아스타 벌개미취 구절초 추명국은 모두 국화과 숙근, 가을 개화, 순지르기로 분지 유도'
  },
  {
    id: 'coreopsis', name: '숙근코스모스', category: 'perennial', emoji: '🌸',
    sowingWeeks: [16, 18], bloomWeeks: [26, 42], plantingType: '식재',
    phases: [
     
      { name: '파종/식재', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '파종 또는 포기나누기, 포기 간격 30cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [22, 42], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 15g', freq: '월 1회' },
        { type: 'harvest', desc: '만개 시 절화 또는 관상', freq: '수시' },
        { type: 'prune', desc: '시든 꽃 제거로 연속 개화', freq: '주 1회' }
      ]},
      { name: '겨울 관리', weeks:[46, 12], tasks: [
        { type: 'other', desc: '지상부 정리, 멀칭', freq: '1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['식재 (5월)', '생육 시작'],
      summer: ['개화 (6~10월)', '연속 개화'],
      autumn: ['개화 지속', '지상부 정리'],
      winter: '뿌리 월동, 멀칭'
    },
    tips: '숙근코스모스는 일년생 코스모스와 달리 매년 피는 다년생, 관리 쉬움'
  },
  {
    id: 'gypsophila', name: '잎안개꽃', category: 'perennial', emoji: '🌸',
    sowingWeeks: [16, 18], bloomWeeks: [24, 36], plantingType: '식재',
    phases: [
      { name: '파종/식재', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '파종 또는 포기나누기, 포기 간격 40cm, 알칼리성 토양', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [20, 36], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 10g (적게)', freq: '월 1회' },
        { type: 'harvest', desc: '만개 시 절화', freq: '수시' },
        { type: 'prune', desc: '개화 후 1/2 절단으로 2차 개화 유도', freq: '1회' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'other', desc: '지상부 정리, 멀칭', freq: '1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['식재 (5월)', '생육 시작'],
      summer: ['개화 (6~9월)', '절단으로 2차 개화'],
      autumn: '지상부 정리',
      winter: '뿌리 월동'
    },
    tips: '잎안개꽃은 석회(알칼리성)를 좋아함, 배수 철저, 비료 적게'
  },
  {
    id: 'liriope', name: '맥문동', category: 'perennial', emoji: '🌿',
    sowingWeeks: [16, 18], bloomWeeks: [32, 40], plantingType: '분주',
    phases: [
      { name: '식재/분주', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '봄 분주 식재, 반그늘 가능, 포기 간격 25cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [20, 40], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 15g', freq: '월 1회' },
        { type: 'harvest', desc: '꽃 열매 관상', freq: '수시' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'prune', desc: '잎 정리 (갈변된 잎 제거)', freq: '1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['분주 식재 (5월)', '생육 시작'],
      summer: ['개화 (8~10월)', '관상'],
      autumn: '열매 관상',
      winter: '상록성, 잎 정리'
    },
    tips: '맥문동은 상록 지피식물, 반그늘에서도 잘 자람, 관리 매우 쉬움'
  },
  {
    id: 'heuchera', name: '휴케라', category: 'perennial', emoji: '🌿',
    sowingWeeks: [16, 18], bloomWeeks: [22, 36], plantingType: '분주',
    phases: [
      { name: '식재/분주', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '봄 분주 식재, 반그늘 적지, 포기 간격 30cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [20, 36], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 10g', freq: '월 1회' },
        { type: 'water', desc: '과습 주의, 배수 중요', freq: '주 1회' },
        { type: 'harvest', desc: '잎 관상 및 꽃 관상', freq: '수시' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'other', desc: '상록성, 멀칭으로 보온', freq: '1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['분주 식재 (5월)', '잎 전개'],
      summer: ['개화 (6~9월)', '잎 색상 관상'],
      autumn: '잎 색상 가을 최고조',
      winter: '상록성, 보온 멀칭'
    },
    tips: '휴케라는 잎 색상이 다양한 관상 식물, 반그늘에서 색이 잘 나옴'
  },
  {
    id: 'iris_perennial', name: '붓꽃류', category: 'perennial', emoji: '🌸',
    sowingWeeks: [16, 18], bloomWeeks: [22, 30], plantingType: '분주',
    phases: [
      { name: '식재/분주', weeks:[16, 18], tasks: [
        { type: 'sow', desc: '봄 또는 가을 분주 식재, 포기 간격 30cm, 배수 중요', freq: '1회' },
       
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [20, 30], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 15g', freq: '월 1회' },
        { type: 'harvest', desc: '만개 시 절화 또는 관상', freq: '수시' }
      ]},
      { name: '가을 분주', weeks: [40, 44], tasks: [
        { type: 'other', desc: '3-4년마다 포기 나누기', freq: '3-4년마다' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'other', desc: '지상부 정리, 멀칭', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '잎마름병', season: '여름', prevention: '통풍, 다습 방지' }
    ],
    seasonal: {
      spring: ['분주 식재 (5월)', '개화 (5~7월)'],
      summer: '잎마름병 주의',
      autumn: ['포기 나누기 가능', '지상부 정리'],
      winter: '뿌리 구근 월동'
    },
    tips: '붓꽃류는 배수가 가장 중요, 과습시 뿌리 썩음'
  },
  {
    id: 'primula', name: '앵초 삼색앵초', category: 'perennial', emoji: '🌸',
    sowingWeeks: [16, 18], bloomWeeks: [14, 22], plantingType: '분주',
    phases: [
      { name: '식재/분주', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '봄 또는 가을 식재, 반그늘, 포기 간격 20cm', freq: '1회' },
        { type: 'water', desc: '수분 요구 높음', freq: '매일 5일' }
      ]},
      { name: '개화', weeks: [14, 22], tasks: [
        { type: 'harvest', desc: '만개 시 관상', freq: '수시' },
        { type: 'water', desc: '충분한 관수', freq: '매일' }
      ]},
      { name: '여름 관리', weeks: [24, 40], tasks: [
        { type: 'water', desc: '고온기 반그늘, 충분한 관수', freq: '매일' },
        { type: 'pest', desc: '잿빛곰팡이병 주의 (과습)', freq: '주 1회' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'other', desc: '상록성, 멀칭으로 보온', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '잿빛곰팡이병', season: '봄~여름', prevention: '통풍, 다습 방지' }
    ],
    seasonal: {
      spring: ['개화 (4~5월)', '분주 가능'],
      summer: '반그늘 서늘한 곳에서 관리',
      autumn: ['식재 (9~10월)', '분주'],
      winter: '상록성, 보온 멀칭'
    },
    tips: '앵초류는 서늘하고 습한 곳을 좋아함, 고온기 반그늘 필수'
  },
  {
    id: 'sedum', name: '기린초 다육식물', category: 'perennial', emoji: '🪴',
    sowingWeeks: [16, 18], bloomWeeks: [28, 40], plantingType: '삽목',
    phases: [
      { name: '식재/삽목', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '잎꽂이 또는 줄기 삽목, 배수 좋은 모래질 토양', freq: '1회' },
        { type: 'water', desc: '과습 절대 금지, 건조 선호', freq: '주 1회' }
      ]},
      { name: '생육 및 개화', weeks: [20, 40], tasks: [
        { type: 'fert', desc: '웃거름: 적게 (복합비료 5g)', freq: '월 1회' },
        { type: 'harvest', desc: '만개 시 관상', freq: '수시' },
        { type: 'water', desc: '건조에 매우 강함, 과습 주의', freq: '주 1회' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'other', desc: '지상부 정리, 멀칭 (내한성 품종별 차이)', freq: '1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['삽목/식재 (5월)', '생육 시작'],
      summer: ['개화 (7~10월)', '과습 주의'],
      autumn: '지상부 정리',
      winter: '품종에 따라 월동 또는 실내 보관'
    },
    tips: '기린초 다육식물은 배수가 생명, 물을 적게 주고 햇빛을 충분히'
  },
  {
    id: 'geranium', name: '쥐손이풀', category: 'perennial', emoji: '🌸',
    sowingWeeks: [16, 18], bloomWeeks: [22, 38], plantingType: '분주',
    phases: [
      { name: '식재/분주', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '봄 분주 식재, 포기 간격 30cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [20, 38], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 15g', freq: '월 1회' },
        { type: 'harvest', desc: '만개 시 관상', freq: '수시' },
        { type: 'prune', desc: '시든 꽃 제거로 연속 개화', freq: '주 1회' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'other', desc: '지상부 정리, 멀칭', freq: '1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['분주 식재 (5월)', '개화 시작 (5월~)'],
      summer: ['연속 개화', '시든 꽃 제거'],
      autumn: '지상부 정리',
      winter: '뿌리 월동'
    },
    tips: '쥐손이풀 자주달개비는 관리 쉬운 지피식물, 꽃이 오래 지속됨'
  },
  {
    id: 'lambsear', name: '램스이어(우단동자)', category: 'perennial', emoji: '🌿',
    sowingWeeks: [16, 18], bloomWeeks: [24, 34], plantingType: '분주',
    phases: [
      { name: '식재/분주', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '봄 분주 식재, 포기 간격 30cm, 배수 좋은 토양', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [20, 34], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 10g', freq: '월 1회' },
        { type: 'water', desc: '건조에 강함, 과습 주의', freq: '주 1회' },
        { type: 'harvest', desc: '잎 및 꽃 관상', freq: '수시' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'other', desc: '지상부 정리, 멀칭', freq: '1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['분주 식재 (5월)', '잎 전개'],
      summer: ['개화 (6~8월)', '잎 관상'],
      autumn: '지상부 정리',
      winter: '뿌리 월동, 멀칭'
    },
    tips: '램스이어는 부드러운 은색 잎이 특징, 건조에 강하고 관리 쉬움'
  },
  {
    id: 'pulsatilla', name: '할미꽃', category: 'perennial', emoji: '🌸',
    sowingWeeks: [16, 18], bloomWeeks: [14, 20], plantingType: '분주',
    phases: [
      { name: '식재/분주', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '봄 분주 식재, 배수 좋은 토양, 포기 간격 25cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '개화', weeks: [14, 20], tasks: [
        { type: 'harvest', desc: '만개 시 관상', freq: '수시' },
        { type: 'water', desc: '개화기 관수', freq: '주 1회' }
      ]},
      { name: '여름 관리', weeks: [22, 40], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 10g', freq: '월 1회' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'other', desc: '지상부 정리, 멀칭', freq: '1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['분주 식재 (5월)', '개화 (4~5월)'],
      summer: '잎 관상',
      autumn: '지상부 정리',
      winter: '뿌리 월동'
    },
    tips: '할미꽃은 이른 봄에 피는 야생화, 배수 좋은 곳에서 다년생 가능'
  },
  {
    id: 'phlox', name: '플록스', category: 'perennial', emoji: '🌸',
    sowingWeeks: [16, 18], bloomWeeks: [26, 40], plantingType: '분주',
    phases: [
      { name: '식재/분주', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '봄 또는 가을 분주 식재, 포기 간격 30cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [20, 40], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 15g', freq: '월 1회' },
        { type: 'water', desc: '균일한 관수', freq: '주 1회' },
        { type: 'harvest', desc: '만개 시 절화 또는 관상', freq: '수시' },
        { type: 'prune', desc: '시든 꽃 제거로 연속 개화', freq: '주 1회' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'other', desc: '지상부 정리, 멀칭', freq: '1회' }
      ]}
    ],
    pests: [
      { name: '흰가루병', season: '여름', prevention: '통풍' }
    ],
    seasonal: {
      spring: ['분주 식재 (5월)', '생육 시작'],
      summer: ['개화 (7~10월)', '흰가루병 주의'],
      autumn: '지상부 정리',
      winter: '뿌리 월동'
    },
    tips: '플록스는 통풍이 중요 (흰가루병 예방), 여름 개화가 화려함'
  },
  {
    id: 'dracocephalum', name: '용머리', category: 'perennial', emoji: '💜',
    sowingWeeks: [16, 18], bloomWeeks: [26, 36], plantingType: '분주',
    phases: [
      { name: '식재/분주', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '봄 분주 식재, 포기 간격 25cm, 배수 좋은 토양', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [20, 36], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 10g', freq: '월 1회' },
        { type: 'water', desc: '건조에 강함', freq: '주 1회' },
        { type: 'harvest', desc: '만개 시 관상', freq: '수시' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'other', desc: '지상부 정리, 멀칭', freq: '1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['분주 식재 (5월)', '생육 시작'],
      summer: ['개화 (7~9월)', '관상'],
      autumn: '지상부 정리',
      winter: '뿌리 월동'
    },
    tips: '용머리는 꽃이 용의 머리를 닮아 이름 붙여짐, 건조에 강함'
  },
  {
    id: 'adonis', name: '아주가', category: 'perennial', emoji: '🌸',
    sowingWeeks: [16, 18], bloomWeeks: [14, 20], plantingType: '분주',
    phases: [
      { name: '식재/분주', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '봄 분주 식재, 배수 좋은 토양, 포기 간격 20cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '개화', weeks: [14, 20], tasks: [
        { type: 'harvest', desc: '만개 시 관상', freq: '수시' },
        { type: 'water', desc: '개화기 관수', freq: '주 1회' }
      ]},
      { name: '여름 관리', weeks: [22, 40], tasks: [
        { type: 'water', desc: '반그늘, 서늘한 곳', freq: '주 1회' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'other', desc: '지상부 정리, 멀칭', freq: '1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['분주 식재 (5월)', '개화 (4~5월)'],
      summer: '반그늘 관리',
      autumn: '지상부 정리',
      winter: '뿌리 월동'
    },
    tips: '아주가는 이른 봄 개화하는 숙근, 서늘한 곳 선호'
  },
  // ===== 일년생 꽃 (추가) =====
  {
    id: 'gomphrena', name: '천일홍', category: 'flower', emoji: '🌸',
    sowingWeeks: [16, 18], transplantWeeks: [20, 22], bloomWeeks: [28, 44],
    phases: [
      { name: '파종', weeks: [16, 17], tasks: [
        { type: 'sow', desc: '파종상 파종, 발아 7-10일, 따뜻한 곳', freq: '1회' },
        { type: 'water', desc: '발아까지 관수', freq: '매일' }
      ]},
      { name: '정식', weeks: [20, 22], tasks: [
        { type: 'sow', desc: '본엽 3-4매 정식, 포기 간격 25cm', freq: '1회' },
        { type: 'water', desc: '활착까지 관수', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [24, 44], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 15g', freq: '월 1회' },
        { type: 'harvest', desc: '꽃 색이 완전히 들으면 수확 (건조용)', freq: '수시' },
        { type: 'prune', desc: '시든 꽃 제거로 연속 개화', freq: '주 1회' },
        { type: 'water', desc: '건조에 강함', freq: '주 1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['파종 육묘 (4~5월)', '정식'],
      summer: ['개화 (7~10월)', '건조 더위에 강함'],
      autumn: ['개화 지속', '건조용 수확 종자 채취'],
      winter: '종자 보관'
    },
    tips: '천일홍은 건조 더위에 매우 강함, 말려도 색이 유지되어 드라이플라워용 인기'
  },
  {
    id: 'tradescantia', name: '자주달개비', category: 'perennial', emoji: '💜',
    sowingWeeks: [16, 18], bloomWeeks: [24, 38], plantingType: '분주',
    phases: [
      { name: '식재/분주', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '봄 분주 식재, 반그늘, 포기 간격 30cm', freq: '1회' },
        { type: 'water', desc: '수분 요구 보통', freq: '매일 5일' }
      ]},
      { name: '생육 및 개화', weeks: [20, 38], tasks: [
        { type: 'fert', desc: '웃거름: 복합비료 15g', freq: '월 1회' },
        { type: 'water', desc: '균일한 관수', freq: '주 1회' },
        { type: 'harvest', desc: '만개 시 관상', freq: '수시' }
      ]},
      { name: '겨울 관리', weeks: [46, 12], tasks: [
        { type: 'other', desc: '지상부 정리, 멀칭', freq: '1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['분주 식재 (5월)', '생육 시작'],
      summer: ['개화 (6~9월)', '관상'],
      autumn: '지상부 정리',
      winter: '뿌리 월동'
    },
    tips: '자주달개비는 반그늘에서 잘 자라는 지피식물, 꽃이 오래 지속됨'
  },
  {
    id: 'mirabilis', name: '분꽃', category: 'flower', emoji: '🌸',
    sowingWeeks: [16, 18], bloomWeeks: [26, 40],
    phases: [
      { name: '파종', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '직파 또는 포트 파종, 복토 1cm, 발아 5-7일', freq: '1회' },
        { type: 'water', desc: '발아까지 관수', freq: '매일' }
      ]},
      { name: '생육 및 개화', weeks: [22, 40], tasks: [
        { type: 'other', desc: '본엽 4매 솎음 (간격 30cm)', freq: '1회' },
        { type: 'fert', desc: '웃거름: 복합비료 15g', freq: '월 1회' },
        { type: 'water', desc: '고온기 충분한 관수', freq: '매일' },
        { type: 'harvest', desc: '오후~저녁 개화, 관상', freq: '수시' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['파종 (4~5월)', '솎음'],
      summer: ['개화 (7~10월, 오후 개화)', '충분한 관수'],
      autumn: '종자 채취 (검은 씨앗)',
      winter: '종자 보관'
    },
    tips: '분꽃은 오후 4시 이후에 피는 꽃, 씨앗이 검은색이어서 분꽃이라 함'
  },
  {
    id: 'linaria', name: '리나리아', category: 'flower', emoji: '🌸',
    sowingWeeks: [16, 18], bloomWeeks: [24, 34],
    phases: [
      { name: '파종', weeks: [16, 18], tasks: [
        { type: 'sow', desc: '직파 또는 포트 파종, 복토 얇게, 발아 7-10일', freq: '1회' },
        { type: 'water', desc: '발아까지 관수', freq: '매일' }
      ]},
      { name: '생육 및 개화', weeks: [20, 34], tasks: [
        { type: 'other', desc: '본엽 4매 솎음 (간격 15cm)', freq: '1회' },
        { type: 'fert', desc: '웃거름: 복합비료 10g', freq: '월 1회' },
        { type: 'harvest', desc: '만개 시 관상 또는 절화', freq: '수시' },
        { type: 'water', desc: '건조에 강함', freq: '주 1회' }
      ]}
    ],
    pests: [],
    seasonal: {
      spring: ['파종 (4~5월)', '생육'],
      summer: ['개화 (6~8월)', '시든 꽃 제거로 연속 개화'],
      autumn: '종자 채취',
      winter: '종자 보관'
    },
    tips: '리나리아는 작은 금어초 모양의 꽃, 건조에 강하고 관리 쉬움'
  }

];

// ===== Task Type Metadata =====
const TASK_TYPES = {
  water: { label: '물주기', icon: '💧', color: 'water' },
  pest: { label: '병해충', icon: '🐛', color: 'pest' },
  fert: { label: '비료', icon: '🧪', color: 'fert' },
  prune: { label: '가지치기', icon: '✂️', color: 'prune' },
  harvest: { label: '수확/개화', icon: '🌾', color: 'harvest' },
  sow: { label: '파종/정식', icon: '🌱', color: 'sow' },
  other: { label: '기타', icon: '🔧', color: 'other' }
};

const CATEGORIES = {
  leaf: { label: '잎채소', emoji: '🥬' },
  fruit: { label: '열매채소', emoji: '🍅' },
  root: { label: '뿌리채소', emoji: '🥔' },
  herb: { label: '허브', emoji: '🌿' },
  flower: { label: '일년생 꽃', emoji: '🌸' },
  perennial: { label: '숙근·다년생', emoji: '🌷' },
  bulb: { label: '구근식물', emoji: '🫛' },
  shrub: { label: '관목·나무', emoji: '🌳' }
};

const MONTHS = ['1월','2월','3월','4월','5월','6월','7월','8월','9월','10월','11월','12월'];
const WEEK_TO_MONTH = [
  0,0,0,0, // 1-4
  1,1,1,1, // 5-8
  2,2,2,2, // 9-12
  3,3,3,3, // 13-16
  4,4,4,4, // 17-20
  5,5,5,5, // 21-24
  6,6,6,6, // 25-28
  7,7,7,7, // 29-32
  8,8,8,8, // 33-36
  9,9,9,9, // 37-40
  10,10,10,10, // 41-44
  11,11,11,11 // 45-48
];

const SEASONS = {
  spring: { label: '봄', emoji: '🌸', months: [2,3,4] }, // 3-5월 (weeks 9-20)
  summer: { label: '여름', emoji: '☀️', months: [5,6,7] }, // 6-8월 (weeks 21-32)
  autumn: { label: '가을', emoji: '🍂', months: [8,9,10] }, // 9-11월 (weeks 33-44)
  winter: { label: '겨울', emoji: '❄️', months: [11,0,1] } // 12-2월 (weeks 45-52, 1-8)
};

// ===== State =====
let selectedCrops = new Set();
let currentCategory = 'all';
let currentView = 'alerts';
let cropSearchQuery = '';
const CROP_PREVIEW_LIMIT = 5;
let visibleCropCount = CROP_PREVIEW_LIMIT;
const CUSTOM_CROPS_STORAGE_KEY = 'garden-calendar-custom-crops-v1';
let toastTimer = null;

function sanitizeCustomText(value, maxLength = 500) {
  return String(value || '')
    .replace(/[<>&"'`]/g, '')
    .trim()
    .slice(0, maxLength);
}

function monthStartWeek(month) {
  return (Number(month) - 1) * 4 + 1;
}

function monthEndWeek(month) {
  return Number(month) === 12 ? 52 : Number(month) * 4;
}

function createCustomCrop(values) {
  const name = sanitizeCustomText(values.name, 30);
  const category = CATEGORIES[values.category] ? values.category : 'leaf';
  const emoji = sanitizeCustomText(values.emoji, 8) || CATEGORIES[category].emoji;
  const plantingType = sanitizeCustomText(values.plantingType, 30) || '파종';
  const careNotes = sanitizeCustomText(values.careNotes, 500);
  const sowingWeeks = [monthStartWeek(values.sowStartMonth), monthEndWeek(values.sowEndMonth)];
  const finishWeeks = [monthStartWeek(values.harvestStartMonth), monthEndWeek(values.harvestEndMonth)];
  const growthStartWeek = sowingWeeks[1] === 52 ? 1 : sowingWeeks[1] + 1;
  const growthEndWeek = finishWeeks[0] === 1 ? 52 : finishWeeks[0] - 1;
  const isFloweringCrop = ['flower', 'perennial', 'bulb', 'shrub'].includes(category);

  const crop = {
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    category,
    emoji,
    isCustom: true,
    plantingType,
    sowingWeeks,
    phases: [
      {
        name: `${plantingType} 시기`,
        weeks: sowingWeeks,
        tasks: [{ type: 'sow', desc: `${name} ${plantingType} 및 초기 상태 확인`, freq: '1회' }]
      },
      {
        name: '생육 관리',
        weeks: [growthStartWeek, growthEndWeek],
        tasks: [{
          type: 'other',
          desc: careNotes || '생육 상태를 살피고 토양 수분과 영양 상태를 필요에 따라 관리',
          freq: '필요 시'
        }]
      },
      {
        name: isFloweringCrop ? '개화기' : '수확기',
        weeks: finishWeeks,
        tasks: [{
          type: 'harvest',
          desc: `${name} ${isFloweringCrop ? '개화 상태' : '수확 적기'} 확인`,
          freq: '적기'
        }]
      }
    ],
    pests: [],
    seasonal: {},
    tips: careNotes || '사용자가 직접 추가한 작물입니다.'
  };

  if (isFloweringCrop) crop.bloomWeeks = finishWeeks;
  else crop.harvestWeeks = finishWeeks;
  return crop;
}

function loadCustomCrops() {
  try {
    const saved = JSON.parse(localStorage.getItem(CUSTOM_CROPS_STORAGE_KEY) || '[]');
    if (!Array.isArray(saved)) return;
    const validCrops = saved.filter(crop =>
      crop &&
      crop.isCustom === true &&
      typeof crop.id === 'string' &&
      typeof crop.name === 'string' &&
      CATEGORIES[crop.category] &&
      Array.isArray(crop.sowingWeeks) &&
      Array.isArray(crop.phases) &&
      Array.isArray(crop.pests)
    );
    const newCrops = validCrops.filter(crop => !CROP_DATA.some(existing => existing.id === crop.id));
    CROP_DATA.unshift(...newCrops);
  } catch (error) {
    console.warn('저장된 사용자 작물을 불러오지 못했습니다.', error);
  }
}

function saveCustomCrops() {
  try {
    const customCrops = CROP_DATA.filter(crop => crop.isCustom === true);
    localStorage.setItem(CUSTOM_CROPS_STORAGE_KEY, JSON.stringify(customCrops));
    return true;
  } catch (error) {
    console.warn('사용자 작물을 브라우저에 저장하지 못했습니다.', error);
    return false;
  }
}

function showToast(message) {
  const toast = document.getElementById('appToast');
  if (!toast) return;
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('show');
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function setupCustomCropForm() {
  const modal = document.getElementById('cropModal');
  const form = document.getElementById('cropForm');
  const openButton = document.getElementById('openCropModal');
  if (!modal || !form || !openButton) return;

  form.querySelectorAll('.month-select').forEach(select => {
    select.innerHTML = MONTHS.map((month, index) =>
      `<option value="${index + 1}">${month}</option>`
    ).join('');
    select.value = select.dataset.default;
  });
  form.elements.name.addEventListener('input', () => {
    form.elements.name.setCustomValidity('');
  });

  const closeModal = () => {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    openButton.focus();
  };

  const openModal = () => {
    modal.hidden = false;
    document.body.classList.add('modal-open');
    window.requestAnimationFrame(() => form.elements.name.focus());
  };

  openButton.addEventListener('click', openModal);
  modal.querySelectorAll('[data-close-crop-modal]').forEach(button => {
    button.addEventListener('click', closeModal);
  });
  modal.addEventListener('click', event => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !modal.hidden) closeModal();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = sanitizeCustomText(formData.get('name'), 30);
    if (!name) return;

    const duplicate = CROP_DATA.some(crop =>
      crop.name.toLocaleLowerCase('ko-KR') === name.toLocaleLowerCase('ko-KR')
    );
    if (duplicate) {
      form.elements.name.setCustomValidity('이미 등록된 작물입니다.');
      form.elements.name.reportValidity();
      return;
    }
    form.elements.name.setCustomValidity('');

    const crop = createCustomCrop(Object.fromEntries(formData.entries()));
    CROP_DATA.unshift(crop);
    selectedCrops.add(crop.id);
    const saved = saveCustomCrops();

    currentCategory = 'all';
    cropSearchQuery = '';
    visibleCropCount = CROP_PREVIEW_LIMIT;
    document.getElementById('cropSearchInput').value = '';
    document.querySelectorAll('.cat-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.cat === 'all');
    });
    renderCropGrid();
    updateSelectionSummary();
    renderContent();

    form.reset();
    form.querySelectorAll('.month-select').forEach(select => {
      select.value = select.dataset.default;
    });
    closeModal();
    showToast(saved ? `${crop.emoji} ${crop.name} 작물을 추가했습니다.` : `${crop.name} 작물을 이번 화면에 추가했습니다.`);
  });
}

// ===== Init =====
function init() {
  // Theme
  const themeToggle = document.querySelector('[data-theme-toggle]');
  let theme = matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', theme);
  updateThemeIcon(theme);
  themeToggle.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeIcon(theme);
  });

  // Current week
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const weekNum = Math.ceil(((now - startOfYear) / 86400000 + startOfYear.getDay() + 1) / 7);
  document.getElementById('currentWeekDisplay').textContent = `${now.getMonth()+1}월 ${Math.ceil(now.getDate()/7)}주차 (주차 ${weekNum})`;

  // User-added crops saved in this browser
  loadCustomCrops();
  setupCustomCropForm();

  // Render crops
  renderCropGrid();

  // Crop search
  const cropSearchInput = document.getElementById('cropSearchInput');
  cropSearchInput.addEventListener('input', (event) => {
    cropSearchQuery = event.target.value.trim().toLocaleLowerCase('ko-KR');
    visibleCropCount = CROP_PREVIEW_LIMIT;
    renderCropGrid();
  });

  // Category tabs
  document.querySelectorAll('.cat-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.dataset.cat;
      visibleCropCount = CROP_PREVIEW_LIMIT;
      renderCropGrid();
    });
  });

  // View tabs
  document.querySelectorAll('.view-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.view-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentView = tab.dataset.view;
      renderContent();
    });
  });

  renderContent();
}

function updateThemeIcon(theme) {
  const icon = document.getElementById('themeIcon');
  if (theme === 'dark') {
    icon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  } else {
    icon.innerHTML = '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>';
  }
}

// ===== Render Crop Selection =====
function renderCropGrid() {
  const grid = document.getElementById('cropGrid');
  const actions = document.getElementById('cropListActions');
  let crops = currentCategory === 'all'
    ? CROP_DATA
    : CROP_DATA.filter(c => c.category === currentCategory);

  if (cropSearchQuery) {
    crops = crops.filter(crop =>
      crop.name.toLocaleLowerCase('ko-KR').includes(cropSearchQuery)
    );
  }

  const visibleCrops = crops.slice(0, visibleCropCount);

  grid.innerHTML = visibleCrops.length > 0 ? visibleCrops.map(crop => `
    <div class="crop-chip ${selectedCrops.has(crop.id) ? 'selected' : ''}" data-crop="${crop.id}" role="button" tabindex="0">
      <span class="crop-chip-emoji">${crop.emoji}</span>
      <span class="crop-chip-name">${crop.name}</span>
    </div>
  `).join('') : `
    <div class="crop-grid-empty">검색 결과가 없습니다.</div>
  `;

  const shownCount = Math.min(visibleCropCount, crops.length);
  const remainingCount = crops.length - shownCount;
  const nextCount = Math.min(CROP_PREVIEW_LIMIT, remainingCount);

  actions.innerHTML = `
    ${remainingCount > 0 ? `
      <button class="crop-more-btn" type="button">
        ${nextCount}개 더보기 (${shownCount}/${crops.length})
      </button>
    ` : ''}
    ${shownCount > CROP_PREVIEW_LIMIT ? `
      <button class="crop-collapse-btn" type="button">처음 5개만 보기</button>
    ` : ''}
  `;

  const moreButton = actions.querySelector('.crop-more-btn');
  if (moreButton) {
    moreButton.addEventListener('click', () => {
      visibleCropCount += CROP_PREVIEW_LIMIT;
      renderCropGrid();
    });
  }

  const collapseButton = actions.querySelector('.crop-collapse-btn');
  if (collapseButton) {
    collapseButton.addEventListener('click', () => {
      visibleCropCount = CROP_PREVIEW_LIMIT;
      renderCropGrid();
      document.getElementById('cropSearchInput').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  grid.querySelectorAll('.crop-chip').forEach(chip => {
    const toggle = () => {
      const id = chip.dataset.crop;
      if (selectedCrops.has(id)) {
        selectedCrops.delete(id);
      } else {
        selectedCrops.add(id);
      }
      chip.classList.toggle('selected');
      updateSelectionSummary();
      renderContent();
    };
    chip.addEventListener('click', toggle);
    chip.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });
}

function updateSelectionSummary() {
  const summary = document.getElementById('selectionSummary');
  const count = selectedCrops.size;
  if (count === 0) {
    summary.innerHTML = '선택된 작물이 없습니다. 위에서 재배할 작물을 선택해 주세요.';
  } else {
    const names = [...selectedCrops].map(id => {
      const crop = CROP_DATA.find(c => c.id === id);
      return crop ? `${crop.emoji} ${crop.name}` : '';
    }).filter(Boolean).join(', ');
    summary.innerHTML = `<strong>${count}개</strong> 작물 선택됨: ${names} <button class="clear-btn" onclick="clearSelection()">전체 해제</button>`;
  }
}

function clearSelection() {
  selectedCrops.clear();
  renderCropGrid();
  updateSelectionSummary();
  renderContent();
}

// ===== Get Selected Crops =====
function getSelectedCrops() {
  return CROP_DATA.filter(c => selectedCrops.has(c.id));
}

// ===== Generate Weekly Tasks for Selected Crops =====
function generateWeeklyTasks() {
  const crops = getSelectedCrops();
  const weeklyMap = {}; // weekNum -> [{crop, task}]

  crops.forEach(crop => {
    crop.phases.forEach(phase => {
      const startWeek = phase.weeks[0];
      const endWeek = phase.weeks[1];
      // Handle wrap-around (weeks > 52)
      const weeks = [];
      if (startWeek > endWeek) {
        for (let w = startWeek; w <= 52; w++) weeks.push(w);
        for (let w = 1; w <= endWeek; w++) weeks.push(w);
      } else {
        for (let w = startWeek; w <= endWeek; w++) weeks.push(w);
      }
      weeks.forEach(week => {
        if (!weeklyMap[week]) weeklyMap[week] = [];
        phase.tasks.forEach(task => {
          weeklyMap[week].push({ crop, task, phaseName: phase.name });
        });
      });
    });
  });

  return weeklyMap;
}

// ===== Get Current Week Number =====
function getCurrentWeek() {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  return Math.ceil(((now - startOfYear) / 86400000 + startOfYear.getDay() + 1) / 7);
}

// ===== Render Content =====
function renderContent() {
  const area = document.getElementById('contentArea');
  const crops = getSelectedCrops();

  if (crops.length === 0) {
    area.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🌱</div>
        <div class="empty-state-title">작물을 선택해 주세요</div>
        <div class="empty-state-desc">위에서 재배하려는 작물을 선택하면 맞춤형 관리 일정이 자동으로 생성됩니다.</div>
      </div>`;
    return;
  }

  switch (currentView) {
    case 'alerts': renderAlerts(area); break;
    case 'calendar': renderCalendar(area); break;
    case 'checklist': renderChecklist(area); break;
    case 'crops': renderCropMgmt(area); break;
  }
}

// ===== Render: This Week's Alerts =====
function renderAlerts(area) {
  const currentWeek = getCurrentWeek();
  const weeklyMap = generateWeeklyTasks();
  
  // Get tasks for current week and ±1 week
  const alertWeeks = [currentWeek - 1, currentWeek, currentWeek + 1].filter(w => w >= 1 && w <= 52);
  const allAlerts = [];

  alertWeeks.forEach(week => {
    const tasks = weeklyMap[week] || [];
    tasks.forEach(({ crop, task, phaseName }) => {
      const isCurrent = week === currentWeek;
      const weekLabel = isCurrent ? '이번 주' : (week < currentWeek ? '지난주' : '다음 주');
      allAlerts.push({
        week, weekLabel, isCurrent, crop, task, phaseName,
        sortKey: (isCurrent ? 0 : (week < currentWeek ? 1 : 2))
      });
    });
  });

  if (allAlerts.length === 0) {
    area.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">✅</div>
        <div class="empty-state-title">이번 주 알림이 없습니다</div>
        <div class="empty-state-desc">선택하신 작물의 이번 주 관리 작업이 없습니다. 연간 캘린더에서 전체 일정을 확인해 보세요.</div>
      </div>`;
    return;
  }

  allAlerts.sort((a, b) => a.sortKey - b.sortKey);

  // Update badge count
  const currentAlerts = allAlerts.filter(a => a.isCurrent);
  const tab = document.querySelector('[data-view="alerts"]');
  const existingBadge = tab.querySelector('.badge');
  if (currentAlerts.length > 0) {
    if (existingBadge) {
      existingBadge.textContent = currentAlerts.length;
    } else {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = currentAlerts.length;
      tab.appendChild(badge);
    }
  } else if (existingBadge) {
    existingBadge.remove();
  }

  area.innerHTML = `
    <div class="section-card" style="padding: var(--space-5) var(--space-6);">
      <h2 class="section-title">이번 주 관리 알림</h2>
      <p class="section-subtitle">현재 주차(${currentWeek}주차) 기준, 선택하신 작물의 관리 작업을 알려드립니다</p>
      <div class="alert-list">
        ${allAlerts.map(alert => {
          const typeInfo = TASK_TYPES[alert.task.type];
          return `
            <div class="alert-card ${alert.task.type}">
              <div class="alert-icon">${typeInfo.icon}</div>
              <div class="alert-body">
                <div class="alert-title">
                  <span>${typeInfo.label}: ${alert.crop.name}</span>
                  <span class="alert-type-tag ${alert.task.type}">${typeInfo.label}</span>
                  <span class="alert-crop-tag">${alert.crop.emoji} ${alert.crop.name} · ${alert.phaseName}</span>
                </div>
                <div class="alert-desc">${alert.task.desc}</div>
                <div class="alert-time">${alert.weekLabel} (${alert.task.freq})</div>
              </div>
            </div>`;
        }).join('')}
      </div>
    </div>`;
}

// ===== Render: Annual Weekly Calendar =====
function renderCalendar(area) {
  const weeklyMap = generateWeeklyTasks();
  const currentWeek = getCurrentWeek();
  let activeSeason = 'all';

  function renderCalendarContent(season) {
    let weeks = [];
    if (season === 'all') {
      weeks = Array.from({length: 52}, (_, i) => i + 1);
    } else {
      const seasonMonths = SEASONS[season].months;
      weeks = [];
      for (let w = 1; w <= 52; w++) {
        const monthIdx = WEEK_TO_MONTH[w - 1] || 0;
        if (seasonMonths.includes(monthIdx)) weeks.push(w);
      }
    }

    let html = `
      <div class="calendar-controls">
        <div class="cal-season-filter">
          <button class="season-btn ${season === 'all' ? 'active' : ''}" data-season="all">전체</button>
          <button class="season-btn ${season === 'spring' ? 'active' : ''}" data-season="spring">${SEASONS.spring.emoji} 봄 (3~5월)</button>
          <button class="season-btn ${season === 'summer' ? 'active' : ''}" data-season="summer">${SEASONS.summer.emoji} 여름 (6~8월)</button>
          <button class="season-btn ${season === 'autumn' ? 'active' : ''}" data-season="autumn">${SEASONS.autumn.emoji} 가을 (9~11월)</button>
          <button class="season-btn ${season === 'winter' ? 'active' : ''}" data-season="winter">${SEASONS.winter.emoji} 겨울 (12~2월)</button>
        </div>
      </div>
      <div class="calendar-table-wrap">
        <div class="calendar-table">
    `;

    weeks.forEach(week => {
      const tasks = weeklyMap[week] || [];
      const monthIdx = WEEK_TO_MONTH[week - 1] || 0;
      const isCurrent = week === currentWeek;
      const weekMonth = MONTHS[monthIdx];

      html += `
        <div class="cal-row ${isCurrent ? 'current-week' : ''}">
          <div class="cal-week-label">
            <span class="cal-week-num">${week}주</span>
            <span class="cal-week-month">${weekMonth}</span>
          </div>
          <div class="cal-week-tasks">
            ${tasks.length === 0
              ? '<span class="no-tasks">—</span>'
              : tasks.map(({crop, task}) => {
                  const typeInfo = TASK_TYPES[task.type];
                  return `<span class="cal-task-chip ${task.type}" title="${task.desc}">${crop.emoji} ${typeInfo.icon} ${crop.name}</span>`;
                }).join('')
            }
          </div>
        </div>`;
    });

    html += '</div></div>';
    return html;
  }

  area.innerHTML = `
    <div class="section-card" style="padding: var(--space-5) var(--space-6);">
      <h2 class="section-title">연간 주간 관리 캘린더</h2>
      <p class="section-subtitle">선택하신 작물의 주별 관리 일정입니다 (강화도 기준: 중부·서해안, 해풍·늦서리·겨울 냉해를 고려해 ±1~2주 조정)</p>
      <div id="calendarContent">${renderCalendarContent('all')}</div>
    </div>`;

  // Season filter events
  area.querySelectorAll('.season-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      area.querySelectorAll('.season-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeSeason = btn.dataset.season;
      document.getElementById('calendarContent').innerHTML = renderCalendarContent(activeSeason);
    });
  });
}

// ===== Render: Seasonal Checklist =====
function renderChecklist(area) {
  const crops = getSelectedCrops();

  // Collect seasonal tasks from all selected crops
  const seasonalTasks = {
    spring: [],
    summer: [],
    autumn: [],
    winter: []
  };

  crops.forEach(crop => {
    if (!crop.seasonal) return;
    Object.entries(crop.seasonal).forEach(([season, tasks]) => {
      if (Array.isArray(tasks)) {
        tasks.forEach(task => {
          seasonalTasks[season].push({ crop, task });
        });
      } else if (typeof tasks === 'string') {
        seasonalTasks[season].push({ crop, task: tasks });
      }
    });
  });

  // Also add tasks from phases by season
  crops.forEach(crop => {
    crop.phases.forEach(phase => {
      const startWeek = phase.weeks[0];
      const monthIdx = WEEK_TO_MONTH[startWeek - 1] || 0;
      let season = 'spring';
      if ([5,6,7].includes(monthIdx)) season = 'summer';
      else if ([8,9,10].includes(monthIdx)) season = 'autumn';
      else if ([11,0,1].includes(monthIdx)) season = 'winter';

      phase.tasks.forEach(task => {
        const exists = seasonalTasks[season].some(st =>
          st.crop.id === crop.id && st.task === task.desc
        );
        if (!exists) {
          seasonalTasks[season].push({ crop, task: task.desc, type: task.type });
        }
      });
    });
  });

  area.innerHTML = `
    <div class="season-grid">
      ${Object.entries(SEASONS).map(([seasonKey, seasonInfo]) => {
        const tasks = seasonalTasks[seasonKey];
        return `
          <div class="season-card">
            <div class="season-header ${seasonKey}">
              <span class="season-emoji">${seasonInfo.emoji}</span>
              <span>${seasonInfo.label}</span>
              <span style="margin-left:auto; font-size:var(--text-sm); opacity:0.8;">${tasks.length}개</span>
            </div>
            <div class="checklist">
              ${tasks.length === 0
                ? '<div style="padding:var(--space-4); text-align:center; color:var(--color-text-faint); font-size:var(--text-sm);">해당 계절 작업이 없습니다</div>'
                : tasks.map((item, idx) => {
                    const typeInfo = item.type ? TASK_TYPES[item.type] : null;
                    return `
                      <div class="checklist-item" data-season="${seasonKey}" data-idx="${idx}">
                        <input type="checkbox" class="checklist-checkbox" id="chk-${seasonKey}-${idx}">
                        <label for="chk-${seasonKey}-${idx}" class="checklist-text">
                          ${typeInfo ? `<span class="task-type ${typeInfo.color}">${typeInfo.label}</span>` : ''}
                          ${item.task}
                          <span class="checklist-crop-tag">${item.crop.emoji} ${item.crop.name}</span>
                        </label>
                      </div>`;
                  }).join('')
              }
            </div>
          </div>`;
      }).join('')}
    </div>`;

  // Checkbox toggle
  area.querySelectorAll('.checklist-checkbox').forEach(cb => {
    cb.addEventListener('change', (e) => {
      e.target.closest('.checklist-item').classList.toggle('checked', e.target.checked);
    });
  });
}

// ===== Render: Crop Management Table =====
function renderCropMgmt(area) {
  const crops = getSelectedCrops();

  area.innerHTML = `
    <div class="crop-mgmt-grid">
      ${crops.map(crop => {
        const plantingLabel = crop.plantingType || (crop.category === 'bulb' ? '구근 식재' : crop.category === 'shrub' || crop.category === 'perennial' ? '식재/분주' : '파종');
        const sowingRange = `${MONTHS[WEEK_TO_MONTH[crop.sowingWeeks[0]-1]||0]}~${MONTHS[WEEK_TO_MONTH[crop.sowingWeeks[1]-1]||0]}`;
        const harvestLabel = crop.harvestWeeks ? '수확' : '개화';
        const harvestRange = crop.harvestWeeks
          ? `${MONTHS[WEEK_TO_MONTH[crop.harvestWeeks[0]-1]||0]}~${MONTHS[WEEK_TO_MONTH[crop.harvestWeeks[1]-1]||0]}`
          : `${MONTHS[WEEK_TO_MONTH[crop.bloomWeeks[0]-1]||0]}~${MONTHS[WEEK_TO_MONTH[crop.bloomWeeks[1]-1]||0]}`;
        return `
          <div class="crop-mgmt-card" data-crop-id="${crop.id}">
            <div class="crop-mgmt-header">
              <span class="crop-mgmt-emoji">${crop.emoji}</span>
              <div class="crop-mgmt-title">
                <div class="crop-mgmt-name">${crop.name}</div>
                <div class="crop-mgmt-cat">${CATEGORIES[crop.category].label}</div>
              </div>
              <button class="crop-print-btn" type="button" onclick="printCropCard('${crop.id}')" aria-label="${crop.name} 관리표 인쇄">
                <span aria-hidden="true">🖨️</span> 인쇄
              </button>
            </div>
            <div class="crop-mgmt-body">
              <div class="mgmt-section">
                <div class="mgmt-label">📅 재배 시기</div>
                <div class="mgmt-timeline">
                  <span class="timeline-item sow">${plantingLabel}: ${sowingRange}</span>
                  ${crop.transplantWeeks ? `<span class="timeline-item">정식: ${MONTHS[WEEK_TO_MONTH[crop.transplantWeeks[0]-1]||0]}~${MONTHS[WEEK_TO_MONTH[crop.transplantWeeks[1]-1]||0]}</span>` : ''}
                  <span class="timeline-item harvest">${harvestLabel}: ${harvestRange}</span>
                </div>
              </div>

              <div class="mgmt-section">
                <div class="mgmt-label">🌱 생육 단계별 관리</div>
                <div class="mgmt-content">
                  ${crop.phases.map(phase => `
                    <div style="margin-bottom:var(--space-3);">
                      <strong style="font-size:var(--text-sm); color:var(--color-primary);">▸ ${phase.name}</strong>
                      <ul style="list-style:none; padding-left:var(--space-4); margin-top:var(--space-1);">
                        ${phase.tasks.map(task => {
                          const typeInfo = TASK_TYPES[task.type];
                          return `<li style="font-size:var(--text-sm); margin-bottom:var(--space-1); line-height:1.5;">
                            ${typeInfo.icon} <span class="task-type ${typeInfo.color}" style="font-size:var(--text-xs); font-weight:600; padding:1px 6px; border-radius:var(--radius-sm);">${typeInfo.label}</span>
                            ${task.desc} <em style="color:var(--color-text-faint); font-size:var(--text-xs);">(${task.freq})</em>
                          </li>`;
                        }).join('')}
                      </ul>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div class="mgmt-section">
                <div class="mgmt-label">🐛 주요 병해충</div>
                <div class="mgmt-content">
                  ${crop.pests.map(pest => `
                    <div style="margin-bottom:var(--space-2);">
                      <strong style="font-size:var(--text-sm);">${pest.name}</strong>
                      <span style="font-size:var(--text-xs); color:var(--color-text-faint); margin-left:var(--space-2);">(${pest.season})</span>
                      <br><span style="font-size:var(--text-sm); color:var(--color-text-muted);">예방: ${pest.prevention}</span>
                    </div>
                  `).join('')}
                </div>
              </div>

              ${crop.tips ? `
                <div class="mgmt-section">
                  <div class="mgmt-label">💡 재배 팁</div>
                  <div class="mgmt-content" style="background:var(--color-surface-2); padding:var(--space-3); border-radius:var(--radius-md); font-size:var(--text-sm); line-height:1.6;">${crop.tips}</div>
                </div>
              ` : ''}
            </div>
          </div>`;
      }).join('')}
    </div>`;
}

// ===== Print: One Crop Management Card =====
function printCropCard(cropId) {
  const card = document.querySelector(`.crop-mgmt-card[data-crop-id="${cropId}"]`);
  if (!card) return;

  const printableCard = card.cloneNode(true);
  printableCard.querySelectorAll('.crop-print-btn').forEach(button => button.remove());
  const cropName = card.querySelector('.crop-mgmt-name')?.textContent.trim() || '작물';
  const safeTitle = cropName.replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
  })[character]);

  // A separate document is more reliable than hiding the current page on mobile print previews.
  const printWindow = window.open('', '_blank', 'width=900,height=1000');
  if (!printWindow) {
    window.alert('인쇄 화면을 열 수 없습니다. 브라우저의 팝업 차단을 해제해 주세요.');
    return;
  }

  const styleLinks = [...document.querySelectorAll('link[rel="stylesheet"]')]
    .map(link => `<link rel="stylesheet" href="${link.href}">`)
    .join('');
  const documentStyles = [...document.querySelectorAll('style')]
    .map(style => style.textContent)
    .join('\n');

  printWindow.document.open();
  printWindow.document.write(`<!DOCTYPE html>
    <html lang="ko" data-theme="light">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${safeTitle} 관리표</title>
        ${styleLinks}
        <style>
          ${documentStyles}
          @page { size: A4; margin: 12mm; }
          html, body { background: #fff !important; color: #111 !important; }
          body { min-height: 0; margin: 0; padding: 0; }
          .print-page { width: 100%; max-width: 190mm; margin: 0 auto; }
          .crop-mgmt-card { display: block !important; width: 100%; margin: 0; box-shadow: none; }
          .crop-print-btn { display: none !important; }
          .mgmt-section, li { break-inside: avoid; page-break-inside: avoid; }
        </style>
      </head>
      <body>
        <main class="print-page">${printableCard.outerHTML}</main>
      </body>
    </html>`);
  printWindow.document.close();

  const openPrintDialog = () => {
    printWindow.focus();
    printWindow.print();
  };

  printWindow.addEventListener('afterprint', () => printWindow.close(), { once: true });
  if (printWindow.document.readyState === 'complete') {
    window.setTimeout(openPrintDialog, 300);
  } else {
    printWindow.addEventListener('load', () => window.setTimeout(openPrintDialog, 300), { once: true });
  }
}

// Start
init();
