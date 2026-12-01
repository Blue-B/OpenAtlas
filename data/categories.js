/* Category + group definitions. `group` on every item must match one of its category's group ids. */
OpenAtlas.defineCategories([
  {
    id: 'vps',
    slug: 'free-vps',
    name: '무료 VPS',
    nameEn: 'Free VPS',
    icon: 'server',
    color: 'vps',
    blurb: '카드 없이, 혹은 평생 무료로 굴릴 수 있는 서버·컨테이너·개발 박스.',
    groups: [
      { id: 'vps', name: 'VPS' },
      { id: 'devbox', name: '개발 박스' },
      { id: 'paas', name: '앱·컨테이너' },
      { id: 'shell', name: '웹호스팅·셸' },
      { id: 'game', name: '봇·게임 서버' }
    ]
  },
  {
    id: 'free-ai',
    slug: 'free-ai',
    name: '무료 AI',
    nameEn: 'Free AI',
    icon: 'sparkles',
    color: 'ai',
    blurb: '돈 안 내고 쓰는 챗봇, 무료 API 크레딧, 코딩 어시스턴트와 생성 도구.',
    groups: [
      { id: 'chat', name: '챗봇' },
      { id: 'api', name: '무료 API' },
      { id: 'coding', name: '코딩' },
      { id: 'media', name: '이미지·영상·음성' },
      { id: 'search', name: '검색·리서치' }
    ]
  },
  {
    id: 'local-ai',
    slug: 'local-ai',
    name: '로컬 AI',
    nameEn: 'Local AI',
    icon: 'cpu',
    color: 'local',
    blurb: '내 컴퓨터에서 오프라인으로 돌리는 LLM 실행기, 웹 UI, 오픈 웨이트 모델.',
    groups: [
      { id: 'app', name: '데스크톱 앱' },
      { id: 'engine', name: '엔진·서버' },
      { id: 'webui', name: '웹 UI' },
      { id: 'model', name: '오픈 모델' },
      { id: 'media', name: '이미지·음성' }
    ]
  },
  {
    id: 'uncensored-ai',
    slug: 'uncensored-ai',
    name: '무검열 AI',
    nameEn: 'Uncensored AI',
    icon: 'unlock',
    color: 'uncensored',
    blurb: '거절 필터를 걷어낸 오픈 모델과 서비스. 책임은 쓰는 사람에게 있습니다.',
    groups: [
      { id: 'model', name: '오픈 모델' },
      { id: 'service', name: '온라인 서비스' },
      { id: 'tool', name: '도구·프런트엔드' }
    ]
  },
  {
    id: 'free-cloud',
    slug: 'free-cloud',
    name: '무료 클라우드',
    nameEn: 'Free Cloud',
    icon: 'cloud',
    color: 'cloud',
    blurb: '스토리지, 데이터베이스, 정적·엣지 호스팅, BaaS의 상시 무료 티어.',
    groups: [
      { id: 'storage', name: '스토리지' },
      { id: 'database', name: '데이터베이스' },
      { id: 'hosting', name: '정적·엣지 호스팅' },
      { id: 'baas', name: 'BaaS·인증' },
      { id: 'devtools', name: 'CI·개발 도구' }
    ]
  },
  {
    id: 'messenger',
    slug: 'encrypted-messenger',
    name: '암호화 메신저',
    nameEn: 'Encrypted Messengers',
    icon: 'message-square-lock',
    color: 'messenger',
    blurb: '종단간 암호화가 기본인 메신저와 메일. 전화번호·메타데이터 노출까지 비교.',
    groups: [
      { id: 'central', name: '중앙 서버형' },
      { id: 'federated', name: '연합형' },
      { id: 'p2p', name: 'P2P·익명형' },
      { id: 'mail', name: '암호화 메일' }
    ]
  }
]);
