/* Category + group definitions. `group` on every item must match one of its category's group ids.
 * Order here = order on the home map and nav. */
OpenAtlas.sections = [
  { id: 'infra', name: '인프라', nameEn: 'Infrastructure' },
  { id: 'ai', name: 'AI', nameEn: 'AI' },
  { id: 'privacy', name: '프라이버시', nameEn: 'Privacy' },
  { id: 'tools', name: '도구', nameEn: 'Tools' }
];

OpenAtlas.defineCategories([
  {
    id: 'vps',
    section: 'infra',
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
    id: 'free-cloud',
    section: 'infra',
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
      { id: 'devtools', name: 'CI·개발 도구' },
      { id: 'service', name: '메일·검색·미디어 API' }
    ]
  },
  {
    id: 'domain',
    section: 'infra',
    slug: 'free-domain',
    name: '무료 도메인·DNS',
    nameEn: 'Free Domains & DNS',
    icon: 'at-sign',
    color: 'domain',
    blurb: '돈 안 드는 서브도메인, 무료 DNS 호스팅, 동적 DNS. 갱신 조건과 회수 위험까지.',
    groups: [
      { id: 'subdomain', name: '무료 서브도메인' },
      { id: 'dns', name: 'DNS 호스팅' },
      { id: 'ddns', name: '동적 DNS' },
      { id: 'resolver', name: '공개 DNS 리졸버' }
    ]
  },
  {
    id: 'selfhost',
    section: 'infra',
    slug: 'self-hosted',
    name: '셀프호스팅',
    nameEn: 'Self-hosted',
    icon: 'house',
    color: 'selfhost',
    blurb: '무료 VPS나 집 서버에 직접 올려 쓰는 오픈소스 대체재. 구글·드롭박스 없이 살기.',
    groups: [
      { id: 'files', name: '파일·사진' },
      { id: 'media', name: '미디어' },
      { id: 'productivity', name: '문서·생산성' },
      { id: 'infra', name: '관리·인프라' },
      { id: 'security', name: '보안·네트워크' }
    ]
  },
  {
    id: 'free-ai',
    section: 'ai',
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
    section: 'ai',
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
    section: 'ai',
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
    id: 'messenger',
    section: 'privacy',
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
  },
  {
    id: 'vpn',
    section: 'privacy',
    slug: 'free-vpn',
    name: '무료 VPN·익명망',
    nameEn: 'Free VPN & Anonymity',
    icon: 'shield',
    color: 'vpn',
    blurb: '로그 정책·관할·데이터 한도를 따져 본 무료 VPN과 Tor 같은 익명 네트워크.',
    groups: [
      { id: 'vpn', name: '무료 VPN' },
      { id: 'selfhost', name: '직접 구축' },
      { id: 'anon', name: '익명 네트워크' },
      { id: 'mesh', name: '메시·터널' }
    ]
  },
  {
    id: 'password',
    section: 'privacy',
    slug: 'password-manager',
    name: '비밀번호 관리자',
    nameEn: 'Password Managers',
    icon: 'key-round',
    color: 'pass',
    blurb: '무료로 기기 간 동기화되는 비밀번호·패스키·2FA 관리 도구.',
    groups: [
      { id: 'cloud', name: '클라우드 동기화' },
      { id: 'local', name: '로컬·오프라인' },
      { id: 'otp', name: '2FA·OTP' }
    ]
  },
  {
    id: 'browser',
    section: 'privacy',
    slug: 'privacy-browser',
    name: '프라이버시 브라우저·검색',
    nameEn: 'Private Browsers & Search',
    icon: 'compass',
    color: 'browser',
    blurb: '추적 차단이 기본인 브라우저, 기록을 남기지 않는 검색엔진, 광고·추적 차단 확장.',
    groups: [
      { id: 'browser', name: '브라우저' },
      { id: 'search', name: '검색엔진' },
      { id: 'extension', name: '차단 확장·DNS 필터' }
    ]
  },
  {
    id: 'email-alias',
    section: 'privacy',
    slug: 'email-alias',
    name: '이메일 별칭·임시메일',
    nameEn: 'Email Aliases',
    icon: 'mail-check',
    color: 'alias',
    blurb: '진짜 메일 주소를 숨기고 가입하는 별칭 서비스와, 한 번 쓰고 버리는 임시메일.',
    groups: [
      { id: 'alias', name: '별칭 서비스' },
      { id: 'temp', name: '임시메일' },
      { id: 'selfhost', name: '직접 운영' }
    ]
  },
  {
    id: 'privacy-os',
    section: 'privacy',
    slug: 'privacy-os',
    name: '프라이버시 OS',
    nameEn: 'Privacy OS',
    icon: 'smartphone',
    color: 'os',
    blurb: '구글·애플 추적에서 벗어나는 모바일 OS와, 흔적을 남기지 않는 데스크톱 OS.',
    groups: [
      { id: 'mobile', name: '모바일' },
      { id: 'desktop', name: '데스크톱·라이브' },
      { id: 'linux', name: '입문용 리눅스' }
    ]
  },
  {
    id: 'notes',
    section: 'tools',
    slug: 'notes-office',
    name: '노트·오피스',
    nameEn: 'Notes & Office',
    icon: 'notebook-pen',
    color: 'notes',
    blurb: '구독 없이 쓰는 노트 앱, 문서·스프레드시트, 협업 도구.',
    groups: [
      { id: 'notes', name: '노트·지식관리' },
      { id: 'office', name: '오피스' },
      { id: 'collab', name: '협업·화이트보드' }
    ]
  },
  {
    id: 'creative',
    section: 'tools',
    slug: 'creative',
    name: '디자인·영상·음악',
    nameEn: 'Creative Tools',
    icon: 'palette',
    color: 'creative',
    blurb: '포토샵·프리미어·피그마 대신 쓸 수 있는 무료 디자인·영상·음악 도구.',
    groups: [
      { id: 'design', name: '디자인·UI' },
      { id: 'image', name: '사진·그림' },
      { id: 'video', name: '영상·방송' },
      { id: 'audio', name: '음악·오디오' },
      { id: '3d', name: '3D' }
    ]
  },
  {
    id: 'transfer',
    section: 'tools',
    slug: 'file-transfer',
    name: '파일 전송',
    nameEn: 'File Transfer',
    icon: 'send',
    color: 'transfer',
    blurb: '큰 파일 보내기, 기기끼리 바로 주고받기. 가입 없이, 암호화해서.',
    groups: [
      { id: 'web', name: '웹으로 보내기' },
      { id: 'local', name: '같은 네트워크' },
      { id: 'p2p', name: 'P2P·CLI' }
    ]
  }
]);
