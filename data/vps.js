/* placeholder sample — replaced by research agent */
OpenAtlas.add('vps', [
  {
    id: 'oracle-cloud-always-free', name: 'Oracle Cloud Always Free', url: 'https://www.oracle.com/cloud/free/', group: 'vps',
    summary: 'ARM 코어와 넉넉한 램을 평생 무료로 주는 가장 강력한 무료 VM',
    description: 'Ampere A1 ARM 인스턴스를 상시 무료로 제공합니다. 가입 시 카드 인증이 필요하고 유휴 인스턴스는 회수될 수 있습니다.',
    pricing: 'free', tags: ['ARM', 'IPv4', 'Ubuntu'],
    specs: [{ label: 'CPU', value: '2 OCPU (Ampere A1)' }, { label: 'RAM', value: '12 GB' }, { label: '디스크', value: '200 GB' }],
    requirements: { card: true, phone: true, account: true }, platforms: ['Linux'], openSource: false,
    pros: ['무료 중 최고 사양'], catch: ['7일간 사용률 20% 미만이면 회수될 수 있음'],
    setup: [{ text: '계정 생성 후 홈 리전 선택' }, { text: 'SSH 접속', code: 'ssh ubuntu@<public-ip>' }],
    featured: true, checked: '2026-11'
  }
]);
