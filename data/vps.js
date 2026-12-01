OpenAtlas.add('vps', [
  {
    id: 'oracle-cloud-always-free', name: 'Oracle Cloud Always Free', url: 'https://www.oracle.com/cloud/free/', group: 'vps',
    summary: '평생 무료 Arm VM 2코어 12GB에 AMD VM 2대까지',
    description: 'Ampere A1 Arm 인스턴스를 월 1,500 OCPU-시간, 9,000 GB-시간까지 무료로 쓸 수 있어요. 2 OCPU·12 GB에 해당하는 양이에요. 2026년 6월 15일경 기존 4 OCPU·24 GB에서 절반으로 줄었으니 옛 글의 수치를 그대로 믿으면 안 돼요. AMD 마이크로 VM(1 GB) 2대와 200 GB 스토리지도 무료예요.',
    pricing: 'free', tags: ['ARM', '평생 무료', 'IPv4', 'Ubuntu', 'SSH'],
    specs: [
      { label: 'Arm VM', value: '2 OCPU · 12 GB (A1.Flex)' },
      { label: 'AMD VM', value: '1/8 OCPU · 1 GB × 2대' },
      { label: '스토리지', value: '200 GB (부팅+블록 합산)' },
      { label: '아웃바운드', value: '월 10 TB' }
    ],
    requirements: { card: true, phone: true, account: true }, platforms: ['Linux', 'Web', 'CLI'], openSource: false,
    pros: ['평생 무료 VM 중 가장 커요. 공인 IPv4도 붙어요.', '월 10 TB 아웃바운드라 트래픽 걱정이 적어요.'],
    catch: ['7일 동안 CPU, 네트워크, 메모리(A1) 사용률이 모두 20% 미만이면 유휴로 보고 회수될 수 있어요.', 'Arm 인스턴스는 "out of host capacity" 오류가 잦아 재시도하거나 다른 AD를 골라야 해요. 가입에 카드 인증이 필요하고 거절되는 경우도 있어요.', '한국 북부(춘천) 리전에서는 A1 무료 인스턴스를 못 만들고, 홈 리전은 가입 후 바꿀 수 없어요.'],
    setup: [
      { text: '계정을 만들고 가까운 홈 리전을 골라요. 나중에 못 바꿔요.' },
      { text: 'Compute에서 VM.Standard.A1.Flex(2 OCPU·12 GB) 인스턴스를 만들고 SSH 키를 등록해요.' },
      { text: '공인 IP로 SSH 접속해요.', code: 'ssh ubuntu@<public-ip>' }
    ],
    links: [{ label: 'Always Free 리소스 문서', url: 'https://docs.oracle.com/en-us/iaas/Content/FreeTier/resourceref.htm' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'google-cloud-e2-micro', name: 'Google Cloud e2-micro (Always Free)', url: 'https://cloud.google.com/free/docs/free-cloud-features', group: 'vps',
    summary: '미국 리전 e2-micro VM 1대와 30GB 디스크가 상시 무료',
    description: 'Compute Engine의 e2-micro 인스턴스 1대를 월 사용 시간 한도 안에서 계속 무료로 쓸 수 있어요. 작은 VPN, 봇, 개인 서비스를 돌리기에 알맞아요. 가입하면 별도로 $300 체험 크레딧도 받아요.',
    pricing: 'free', tags: ['평생 무료', 'IPv4', 'Debian', 'SSH', '미국'],
    specs: [
      { label: 'VM', value: 'e2-micro 1대 (월 730시간 상당)' },
      { label: '디스크', value: '표준 영구 디스크 30 GB-월' },
      { label: '리전', value: 'us-west1, us-central1, us-east1' }
    ],
    requirements: { card: true, phone: true, account: true }, platforms: ['Linux', 'Web', 'CLI'], openSource: false,
    pros: ['일반 VM이라 root 권한과 원하는 OS를 마음대로 써요.', '유휴 회수 정책이 없어서 24시간 켜 둘 수 있어요.'],
    catch: ['RAM 1 GB에 공유 vCPU라 무거운 작업은 힘들어요.', '무료 리전은 미국 3곳뿐이라 한국에서는 지연이 커요.', '외부 송신 등은 한도를 넘으면 과금되니 청구 알림을 꼭 설정해요.'],
    setup: [
      { text: '결제 계정을 만들고 프로젝트를 만들어요.' },
      { text: 'us-west1, us-central1, us-east1 중 한 곳에 e2-micro와 표준 디스크 30 GB 이하로 VM을 만들어요.' },
      { text: 'gcloud로 접속해요.', code: 'gcloud compute ssh <instance-name> --zone=us-central1-a' }
    ],
    links: [{ label: 'Free Tier 안내', url: 'https://cloud.google.com/free/docs/compute-getting-started' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'render-free-web-service', name: 'Render', url: 'https://render.com/free', group: 'paas',
    summary: '카드 없이 512MB 웹 서비스를 올리는 무료 호스팅',
    description: 'Git 저장소를 연결하면 Docker, Node, Python 같은 웹 서비스를 무료 인스턴스로 배포해 줘요. 워크스페이스당 월 750시간을 주고, 15분 동안 요청이 없으면 슬립해요. 무료 Postgres(1 GB)도 있지만 30일 뒤 만료돼요.',
    pricing: 'freemium', tags: ['PaaS', 'Docker', '슬립', 'HTTPS'],
    specs: [
      { label: 'RAM / CPU', value: '512 MB / 0.1 CPU' },
      { label: '월 시간', value: '750시간 (워크스페이스 공유)' },
      { label: '슬립', value: '15분 무요청 시 (재기동 약 1분)' },
      { label: '무료 DB', value: 'Postgres 1 GB, 30일 만료' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Docker'], openSource: false,
    pros: ['설정이 단순하고 HTTPS 주소를 바로 받아요.'],
    catch: ['슬립 뒤 첫 요청에 약 1분 걸리고 로컬 파일은 사라져요.', '영구 디스크와 SSH가 없고 SMTP 포트(25, 465, 587)가 막혀 있어요.', '무료 Postgres는 30일 뒤 만료되고 14일 유예 뒤 삭제돼요.'],
    links: [{ label: '무료 인스턴스 문서', url: 'https://render.com/docs/free' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'naver-cloud-new-customer', name: '네이버 클라우드 플랫폼 신규 혜택', url: 'https://www.ncloud.com/main/creditEvent?tab=1', group: 'vps',
    summary: '신규 가입 10만원 크레딧과 한국 거주자 Micro Server 1년 무료',
    description: '신규 가입하고 결제 수단을 등록하면 모든 서비스에 쓸 수 있는 10만원 할인 크레딧을 3개월 동안 줘요. 별도로 한국 거주자는 Micro Server 1대를 1년 동안 무료로 쓸 수 있어요. 한국어 콘솔에 원화 결제라 국내에서 시작하기 편해요.',
    pricing: 'trial', tags: ['한국', '체험', '크레딧', '원화', 'SSH'],
    specs: [
      { label: '크레딧', value: '10만원 (3개월 유효)' },
      { label: 'Micro Server', value: '1대, 결제 수단 등록 후 1년 무료' },
      { label: '대상', value: 'Micro Server는 한국 거주자만' },
      { label: '리전', value: '한국 (Micro Server)' }
    ],
    requirements: { card: true, phone: null, account: true }, platforms: ['Web', 'Linux', 'CLI'], openSource: false,
    pros: ['국내 서비스라 한국어 지원과 원화 결제가 돼요.', '한국 리전 서버라 국내에서 지연이 짧아요.'],
    catch: ['크레딧은 무료 체험 상품과 마켓플레이스 상품에는 못 써요.', '무료 1년이 끝나도 반납하지 않으면 자동으로 과금돼요.', 'Micro Server는 계정당 1대이고 체험용이라 가용성과 성능을 보장하지 않아요. 공인 IP나 추가 디스크는 따로 과금될 수 있어요.'],
    setup: [
      { text: '네이버 클라우드 플랫폼에 가입하고 결제 수단을 등록해요.' },
      { text: '이벤트 페이지에서 크레딧을 신청해요.' },
      { text: '콘솔의 Server에서 Micro 타입 서버를 만들고 SSH로 접속해요.' }
    ],
    links: [{ label: 'Server 사양 안내', url: 'https://guide.ncloud-docs.com/docs/server-spec-vpc' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'aws-free-plan', name: 'AWS Free Tier (Free Plan)', url: 'https://aws.amazon.com/free/', group: 'vps',
    summary: '신규 가입 시 최대 $200 크레딧, 무료 플랜은 6개월',
    description: '2025년 7월 이후 가입한 신규 계정은 12개월 무료 방식 대신 크레딧으로 시작해요. 가입하면 $100를 받고, 주요 서비스를 써 보면 $100를 더 받아 최대 $200까지 돼요. 이 크레딧으로 EC2 같은 서버를 띄워 볼 수 있어요. 무료 플랜은 가입 후 6개월이 지나거나 크레딧을 다 쓰면 끝나요.',
    pricing: 'credit', tags: ['크레딧', 'EC2', '체험', 'SSH'],
    specs: [
      { label: '크레딧', value: '최대 $200 ($100 + 활동 보상 $100)' },
      { label: '기간', value: '가입 후 6개월 또는 소진 시' },
      { label: '상시 무료', value: '일부 서비스 월 한도 내 (30개 이상)' }
    ],
    requirements: { card: null, phone: true, account: true }, platforms: ['Web', 'CLI', 'Linux'], openSource: false,
    pros: ['무료 플랜은 자동 과금이 없어서 요금 폭탄 걱정이 적어요.', '크레딧으로 EC2, Lightsail 같은 기본 서비스를 대부분 써 볼 수 있어요.'],
    catch: ['평생 무료 VM이 아니라 체험이에요. 6개월 뒤 유료 플랜으로 안 바꾸면 계정이 닫혀요.', '무료 플랜에서는 못 쓰는 서비스가 있고, 신규 고객만 받을 수 있어요.', '계정이 닫히기 전에 필요한 데이터를 미리 옮겨 둬요.'],
    setup: [
      { text: '가입할 때 Free 플랜을 골라요. 유료로 올리기 전에는 과금되지 않아요.' },
      { text: 'EC2에서 인스턴스를 만들고 키 페어로 접속해요.', code: 'ssh -i key.pem ec2-user@<public-ip>' }
    ],
    links: [{ label: 'Free Tier FAQ', url: 'https://aws.amazon.com/free/faqs/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'google-cloud-free-trial', name: 'Google Cloud 무료 체험 ($300)', url: 'https://cloud.google.com/free', group: 'vps',
    summary: '신규 고객에게 90일 동안 쓸 $300 크레딧',
    description: '신규 고객은 가입하면 90일 동안 쓸 $300 크레딧을 받아요. 크레딧은 무료 체험 대상 서비스에 쓰고, 무료 한도를 넘는 사용량도 여기서 빠져요. 유료 계정으로 올리기 전에는 청구되지 않아요.',
    pricing: 'credit', tags: ['크레딧', '체험', '90일', 'GCP'],
    specs: [
      { label: '크레딧', value: '$300' },
      { label: '기간', value: '90일' },
      { label: '상시 무료', value: 'e2-micro 등 20개 이상 제품' }
    ],
    requirements: { card: true, phone: null, account: true }, platforms: ['Web', 'CLI', 'Linux'], openSource: false,
    pros: ['큰 VM이나 GPU 말고도 여러 서비스를 한꺼번에 시험해 볼 수 있어요.', '체험이 끝나도 상시 무료 제품은 계속 써요.'],
    catch: ['90일이 지나거나 $300를 다 쓰면 체험 계정이 닫히고 리소스가 멈춰요.', '신용카드 같은 결제 수단 등록이 필요해요. 나라에 따라 계좌 확인도 해요.', '새 고객만 받을 수 있어요.'],
    links: [{ label: '무료 체험 안내', url: 'https://cloud.google.com/free/docs/free-cloud-features' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'azure-free-account', name: 'Azure 무료 계정', url: 'https://azure.microsoft.com/free/', group: 'vps',
    summary: '30일 $200 크레딧에 12개월 B1s 등 VM 750시간',
    description: '가입하면 30일 동안 쓸 $200 크레딧을 줘요. 그와 별도로 12개월 동안 B1S, B2pts v2(Arm), B2ats v2(AMD) VM 중에서 월 750시간을 무료로 돌릴 수 있어요. 기간이 끝나도 일부 서비스는 계속 무료예요.',
    pricing: 'trial', tags: ['체험', '12개월', 'Arm', 'SSH'],
    specs: [
      { label: '크레딧', value: '$200 (30일 이내 사용)' },
      { label: 'VM', value: 'B1S/B2pts v2/B2ats v2 월 750시간' },
      { label: '무료 기간', value: '가입 후 12개월' }
    ],
    requirements: { card: true, phone: true, account: true }, platforms: ['Web', 'CLI', 'Linux', 'Windows'], openSource: false,
    pros: ['Linux와 Windows VM을 둘 다 쓰고 리전도 자유롭게 골라요.', '크레딧이 끝나도 한도 안에서는 12개월 동안 무료예요.'],
    catch: ['12개월이 지나면 쓰던 서비스가 종량제로 과금돼요.', '선불카드는 안 되고 신용카드나 체크카드가 필요해요.', '"무료 서비스" 페이지에서 만들지 않으면 유료 사양이 골라질 수 있어요.'],
    setup: [
      { text: '무료 계정을 만들고 포털의 "무료 서비스" 페이지에서 VM을 만들어요.' },
      { text: 'SSH로 접속해요.', code: 'ssh azureuser@<public-ip>' }
    ],
    links: [{ label: '무료 서비스 만들기 문서', url: 'https://learn.microsoft.com/azure/cost-management-billing/manage/create-free-services' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'azure-for-students', name: 'Azure for Students', url: 'https://azure.microsoft.com/en-us/free/students', group: 'vps',
    summary: '학교 메일로 카드 없이 받는 $100 크레딧',
    description: '대학생이 학교 이메일로 가입하면 신용카드 없이 12개월 안에 쓸 $100 크레딧을 받아요. 20개 이상 서비스의 월별 무료 사용량과 65개 이상 상시 무료 서비스도 같이 줘요. 학생인 동안은 매년 갱신할 수 있어요.',
    pricing: 'credit', tags: ['학생', '크레딧', '카드 불필요', '12개월'],
    specs: [
      { label: '크레딧', value: '$100 (12개월 이내)' },
      { label: '월 무료 서비스', value: '20개 이상 (12개월)' },
      { label: '상시 무료', value: '65개 이상' },
      { label: '대상', value: '정규 대학생' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web', 'CLI', 'Linux', 'Windows'], openSource: false,
    pros: ['카드 없이 시작해서 실수로 과금될 일이 없어요.', '학생인 동안 매년 갱신돼요.'],
    catch: ['정규 대학생만 받을 수 있어요. 한국 학교 메일이 인증되는지는 가입해 봐야 알아요.', '크레딧은 12개월 안에 써야 해요.'],
    links: [{ label: 'Azure 무료 서비스', url: 'https://azure.microsoft.com/free/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'akamai-cloud-free-credit', name: 'Akamai Cloud (Linode) 신규 크레딧', url: 'https://www.linode.com/lp/refer/', group: 'vps',
    summary: '신규 계정에 60일 동안 쓰는 $100 크레딧',
    description: 'Linode로 알려진 Akamai Cloud는 신규 고객에게 $100 크레딧을 줘요. 크레딧은 활성화한 날부터 60일 뒤에 만료돼요. 한 달 $5짜리 작은 VM부터 시작할 수 있어서 VPS를 여러 개 시험해 보기 좋아요.',
    pricing: 'credit', tags: ['크레딧', '60일', 'VPS', 'SSH'],
    specs: [
      { label: '크레딧', value: '$100' },
      { label: '유효 기간', value: '활성화 후 60일' },
      { label: '제외', value: 'GPU 등 일부 서비스' }
    ],
    requirements: { card: true, phone: null, account: true }, platforms: ['Web', 'Linux', 'CLI'], openSource: false,
    pros: ['일반 VPS라 root 권한과 원하는 OS를 그대로 써요.', '도쿄, 오사카 같은 아시아 리전을 골라 지연을 줄일 수 있어요.'],
    catch: ['유효한 결제 수단을 등록해야 하고 GPU 같은 일부 서비스에는 못 써요.', '60일이 지나면 크레딧이 사라지고 이후에는 정상 요금이 청구돼요.', '프로모션 크레딧이 안 들어오는 경우가 있어서 그때는 Cloud Manager에서 지원 티켓을 열어야 해요.'],
    links: [{ label: '요금표', url: 'https://www.linode.com/pricing/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'ovhcloud-public-cloud-trial', name: 'OVHcloud Public Cloud 무료 체험', url: 'https://www.ovhcloud.com/en-ie/public-cloud/free-trial/', group: 'vps',
    summary: '첫 프로젝트에 한 달 동안 쓰는 €200 크레딧',
    description: 'Public Cloud 프로젝트를 처음 만드는 계정에 €200 크레딧을 한 달 동안 줘요. 인스턴스, 스토리지, 쿠버네티스 같은 Public Cloud 서비스를 시험해 볼 수 있어요. 프로젝트 하나에만 쓸 수 있어요.',
    pricing: 'credit', tags: ['크레딧', '체험', '1개월', '유럽'],
    specs: [
      { label: '크레딧', value: '€200' },
      { label: '기간', value: '1개월' },
      { label: '대상', value: '첫 Public Cloud 프로젝트' }
    ],
    requirements: { card: true, phone: null, account: true }, platforms: ['Web', 'Linux', 'CLI'], openSource: false,
    pros: ['큰 사양이나 여러 서비스를 한 달 동안 마음껏 시험해 볼 수 있어요.'],
    catch: ['이전에 Public Cloud 프로젝트를 만든 적이 있으면 받을 수 없어요.', '결제 수단을 등록해야 하고, 이미 있는 무료 서비스나 베타 서비스에는 못 써요.', '다른 프로모션과 합칠 수 없고 양도도 안 돼요.'],
    links: [], featured: false, checked: '2026-11'
  },
  {
    id: 'tencent-cloud-lighthouse-trial', name: 'Tencent Cloud 무료 체험', url: 'https://www.tencentcloud.com/act/pro/FreeTier', group: 'vps',
    summary: 'Lighthouse 2코어 2GB 서버를 3개월 무료 체험',
    description: '신규 사용자는 Lighthouse 2C2G나 CVM S5 2C4G를 3개월 동안 무료로 써 볼 수 있어요. 제품마다 한 번만 받을 수 있는 체험판이에요.',
    pricing: 'trial', tags: ['체험', '3개월', 'SSH'],
    specs: [
      { label: 'Lighthouse', value: '2 vCPU · 2 GB' },
      { label: 'CVM', value: 'S5 2 vCPU · 4 GB' },
      { label: '기간', value: '3개월' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web', 'Linux'], openSource: false,
    pros: ['체험판이지만 RAM이 2GB 이상이라 가벼운 서비스를 돌려 보기에 넉넉해요.'],
    catch: ['3개월 뒤 만료되고, 만료 전에 갱신하지 않으면 서버가 사라져요.', '제품별 신규 사용자만 받을 수 있고, 결제 안 한 주문도 체험 자격을 써 버려요.', '공식 체험 페이지는 카드가 필요 없다고 하지만 본인 인증(Identity Verification)을 요구할 수 있어요.'],
    links: [], featured: false, checked: '2026-11'
  },
  {
    id: 'alibaba-cloud-free-trial', name: 'Alibaba Cloud 무료 체험', url: 'https://www.alibabacloud.com/campaign/free-trial', group: 'vps',
    summary: 'ECS 체험용 $90 크레딧을 3개월 동안 주는 신규 혜택',
    description: '국제 사이트의 무료 체험 페이지는 신규 사용자에게 ECS 체험용 $90 크레딧을 3개월 동안 줘요. 여러 사양의 서버를 만들어 볼 수 있고, 컴퓨팅 제품을 한 번도 사거나 과금된 적 없는 신규 사용자만 받을 수 있어요.',
    pricing: 'credit', tags: ['체험', '크레딧', '3개월', 'SSH'],
    specs: [
      { label: '크레딧', value: 'ECS 체험용 $90' },
      { label: '유효 기간', value: '3개월' },
      { label: '대상', value: 'ECS, Simple Application Server 신규 사용자' },
      { label: '결제 수단', value: '신용·체크카드 필수 (PayPal 불가)' }
    ],
    requirements: { card: true, phone: true, account: true }, platforms: ['Web', 'Linux', 'Windows'], openSource: false,
    pros: ['사양을 자유롭게 골라 여러 인스턴스를 시험해 볼 수 있어요.'],
    catch: ['공식 규정상 휴대폰 인증과 카드 등록(신용·체크카드, PayPal 불가)이 둘 다 필요해요.', '자격이 없으면 인스턴스가 정지되고 15일 뒤 삭제돼요. 복수 계정은 제한돼요.', '체험이 끝나면 종량제로 과금되니 만료 전에 해지해요.'],
    links: [{ label: '무료 체험 규정', url: 'https://www.alibabacloud.com/help/en/user-center/product-overview/learn-about-free-trials' }], featured: false, checked: '2026-11'
  },
  {
    id: 'github-codespaces', name: 'GitHub Codespaces', url: 'https://github.com/features/codespaces', group: 'devbox',
    summary: '브라우저 VS Code 개발 박스, 매달 무료 120시간 (학생 180시간)',
    description: 'GitHub 저장소를 열면 클라우드 VM에 VS Code 환경이 바로 만들어져요. 개인 계정마다 Free는 월 120시간 컴퓨팅과 15 GB 스토리지, Pro는 월 180시간과 20 GB를 무료로 줘요. 검증된 학생은 GitHub Education으로 Pro 수준을 받아요.',
    pricing: 'freemium', tags: ['개발 환경', 'VS Code', 'GitHub', '학생'],
    specs: [
      { label: 'Free 계정', value: '월 120시간 · 15 GB' },
      { label: 'Pro 계정', value: '월 180시간 · 20 GB' },
      { label: '시간 계산', value: '코어 수만큼 곱해서 차감 (2코어는 2배)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Linux'], openSource: false,
    pros: ['설치 없이 브라우저나 로컬 VS Code로 바로 개발해요.', '저장소 안의 devcontainer 설정을 그대로 불러와요.'],
    catch: ['무료 시간은 머신 코어 수에 따라 빨리 줄어요. 2코어는 시간이 2배로 차감돼요.', '한도를 넘으면 지출 한도를 열어 두지 않는 한 멈춰요.', '서버를 상시 켜 두는 용도가 아니라 작업할 때만 켜는 환경이에요.'],
    links: [{ label: '요금 문서', url: 'https://docs.github.com/en/billing/concepts/product-billing/github-codespaces' }, { label: '학생 혜택', url: 'https://education.github.com/pack' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'google-cloud-shell', name: 'Google Cloud Shell', url: 'https://docs.cloud.google.com/shell/docs/quotas-limits', group: 'devbox',
    summary: '브라우저에서 바로 쓰는 리눅스 셸, 주 50시간에 디스크 5GB',
    description: 'Google 계정만 있으면 웹에서 열리는 리눅스 터미널이에요. 기본 주간 사용량이 50시간이고, $HOME에 5 GB 영구 디스크가 붙어요. 코드 에디터도 들어 있어서 간단한 서버 작업이나 실습에 편해요.',
    pricing: 'free', tags: ['개발 환경', '터미널', 'Google', 'Linux'],
    specs: [
      { label: '주간 사용', value: '50시간' },
      { label: '영구 디스크', value: '5 GB ($HOME)' },
      { label: '유휴 종료', value: '40분 비활성 시' },
      { label: '세션 최대', value: '12시간' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['설치도 카드도 필요 없고 접속하면 바로 터미널이 열려요.', '$HOME에 설치한 도구와 설정은 세션이 끝나도 남아요.'],
    catch: ['$HOME 밖의 변경은 VM이 종료되면 사라지고, 120일 동안 안 쓰면 $HOME도 삭제돼요.', '대화형 사용 전용이라 비대화형 작업은 40분 뒤 끝나고 코인 채굴과 네트워크 스캔은 금지돼요.', '18세 미만이거나 나이를 모르는 계정은 쓸 수 없어요.'],
    links: [], featured: false, checked: '2026-11'
  },
  {
    id: 'coder', name: 'Coder', url: 'https://github.com/coder/coder', group: 'devbox',
    summary: '내 서버에 직접 세우는 오픈소스 클라우드 개발 환경',
    description: 'Terraform으로 개발 환경 템플릿을 만들고 웹이나 SSH, IDE로 접속하는 자체 호스팅 플랫폼이에요. 쓰지 않으면 워크스페이스가 자동으로 꺼져요. 오라클 같은 무료 VM 위에 올려서 나만의 Codespaces를 만들 수 있어요.',
    pricing: 'open-source', tags: ['오픈소스', '자체 호스팅', '개발 환경', 'Terraform'],
    specs: [
      { label: '라이선스', value: 'AGPL-3.0' },
      { label: '설치', value: '한 줄 스크립트 또는 Docker' },
      { label: '정의 방식', value: 'Terraform 템플릿' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'macOS', 'Docker', 'CLI'], openSource: true, license: 'AGPL-3.0',
    pros: ['데이터와 코드가 내 서버에 남아요.', '자동 종료로 쓴 만큼만 자원을 써요.'],
    catch: ['직접 호스팅하는 방식이라 서버 비용과 관리는 내 몫이에요.', '관리형 서비스가 아니에요. 공식 문서도 SaaS가 아니라고 해요.', '무료 VM 1GB급으로는 돌리기 빠듯해서 Arm VM 정도는 필요해요.'],
    setup: [
      { text: '서버에 Coder를 설치해요.', code: 'curl -fsSL https://coder.com/install.sh | sh' },
      { text: '서버를 시작하고 첫 관리자 계정을 만들어요.', code: 'coder server' },
      { text: '템플릿으로 워크스페이스를 만들고 접속해요.' }
    ],
    links: [{ label: '문서', url: 'https://coder.com/docs' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'devpod', name: 'DevPod', url: 'https://github.com/loft-sh/devpod', group: 'devbox',
    summary: '내 PC나 아무 서버에 Codespaces식 환경을 만드는 클라이언트',
    description: 'devcontainer.json으로 재현 가능한 개발 환경을 컨테이너로 만드는 클라이언트 전용 도구예요. 로컬 PC, 원격 서버, 쿠버네티스, 클라우드 VM 어디든 백엔드로 고를 수 있어요. 서버 쪽 설치 없이 클라이언트만 있으면 돼요.',
    pricing: 'open-source', tags: ['오픈소스', '개발 환경', 'devcontainer', '자체 호스팅'],
    specs: [
      { label: '라이선스', value: 'MPL-2.0' },
      { label: '구조', value: '클라이언트 전용' },
      { label: '백엔드', value: '로컬, 원격 서버, 쿠버네티스, 클라우드 VM' },
      { label: 'IDE', value: 'VS Code, JetBrains, SSH' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'CLI'], openSource: true, license: 'MPL-2.0',
    pros: ['서버 쪽에 따로 설치할 게 없어요.', '공급자를 갈아 끼우면 같은 환경을 다른 서버에서 그대로 써요.'],
    catch: ['환경을 돌릴 서버는 따로 구해야 해요. 무료 VM이 필요하면 이 목록의 다른 항목을 보세요.', '관리형 서비스가 아니라서 문제가 생기면 직접 해결해야 해요.'],
    links: [{ label: '문서', url: 'https://devpod.sh/docs/what-is-devpod' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'google-colab', name: 'Google Colab', url: 'https://colab.research.google.com/', group: 'devbox',
    summary: '카드 없이 쓰는 노트북형 무료 GPU 환경',
    description: '브라우저에서 파이썬 노트북과 리눅스 런타임을 쓰는 서비스예요. 무료 버전에서도 GPU와 TPU를 고를 수 있지만, 공식 FAQ는 GPU가 크게 제한된다고 하고 모델은 밝히지 않아요(실사용 후기에서는 T4가 흔해요). 자원이 보장되지 않아서 GPU를 못 받을 때도 있어요.',
    pricing: 'freemium', tags: ['GPU', '노트북', 'Python', '임시'],
    specs: [
      { label: 'GPU', value: '무료 선택 가능, 보장 없음 (모델 비공개)' },
      { label: '런타임', value: '유휴 시 종료, 최대 12시간 (공식 FAQ)' },
      { label: '접근', value: 'Google 계정 + 브라우저' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['GPU 노트북을 설치 없이 바로 쓰고 Drive와 연동돼요.'],
    catch: ['Colab은 사용량 한도와 유휴 타임아웃을 공개하지 않고 시기에 따라 달라져요(FAQ).', '세션이 끊기면 디스크 내용이 사라져요.', '서버 상시 운영이나 웹 서비스 호스팅은 약관으로 제한돼요.'],
    links: [{ label: 'FAQ', url: 'https://research.google.com/colaboratory/faq.html' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'kaggle-notebooks', name: 'Kaggle Notebooks', url: 'https://www.kaggle.com/docs/notebooks', group: 'devbox',
    summary: '주 30시간 GPU(T4, P100)와 TPU 노트북이 무료',
    description: 'Kaggle 계정으로 GPU와 TPU 노트북을 무료로 돌려요. 공식 문서는 주간 GPU 한도가 30시간이고 수요에 따라 더 높을 수 있다고 해요. GPU는 T4 ×2나 P100 중에서 고르고 TPU는 v3-8이에요.',
    pricing: 'free', tags: ['GPU', 'TPU', '노트북', 'Python'],
    specs: [
      { label: 'GPU', value: 'T4 ×2 또는 P100' },
      { label: '주간 GPU 한도', value: '30시간 (수요에 따라 상향 가능)' },
      { label: '세션', value: 'CPU·GPU 12시간, TPU 9시간' },
      { label: '접근', value: 'Kaggle 계정 + 브라우저' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['Web'], openSource: false,
    pros: ['데이터셋 연동이 쉽고 GPU 시간이 꽤 넉넉해요.'],
    catch: ['GPU를 쓰려면 휴대폰 인증이 필요해요.', '세션은 CPU·GPU 12시간, TPU 9시간까지고 혼잡하면 무료 GPU에 대기열이 생겨요.', '서버 호스팅이나 장기 실행 서비스용이 아니에요.'],
    links: [], featured: false, checked: '2026-11'
  },
  {
    id: 'lightning-ai-studios', name: 'Lightning AI Studios', url: 'https://lightning.ai/pricing', group: 'devbox',
    summary: '무료 크레딧과 CPU 스튜디오 1개를 주는 클라우드 개발 환경',
    description: '요금 페이지 기준으로 무료 플랜은 50 GPU 시간 상당의 혜택과 가입 크레딧(최대 30)을 주고, CPU 스튜디오 1개를 무료로 쓰게 해 줘요. 크레딧으로 GPU 스튜디오도 쓸 수 있어요. VS Code 환경과 SSH 접속을 지원해요.',
    pricing: 'freemium', tags: ['GPU', '개발 환경', 'SSH', '크레딧'],
    specs: [
      { label: 'CPU', value: '4 CPU 스튜디오 1개 무료 (4시간마다 재시작)' },
      { label: 'GPU', value: '무료 크레딧 소진 시까지 (A100·H100·H200 세션 4시간)' },
      { label: '크레딧', value: '최대 30 (가입 시 5 + 카드 등록 25), 12개월 후 만료' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['Web', 'Linux'], openSource: false,
    pros: ['저장이 유지되는 스튜디오에서 GPU와 CPU를 오가며 써요.'],
    catch: ['무료 크레딧은 월 지급이 아니라 가입 때 한 번(5, 카드 등록하면 25 추가)이고 12개월 뒤 사라져요. Lightning이 조건을 언제든 바꿀 수 있다고 밝혀요.', '악용 방지를 위해 전화번호 인증이 필요해요(공식 FAQ).'],
    links: [{ label: '결제 FAQ', url: 'https://lightning.ai/docs/platform/overview/faq/billing' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'modal-starter', name: 'Modal Starter', url: 'https://modal.com/pricing', group: 'devbox',
    summary: '매달 $30 컴퓨팅 크레딧으로 CPU·GPU 코드를 돌리는 서버리스',
    description: 'Python 코드를 클라우드 CPU와 GPU에서 서버리스로 실행하는 플랫폼이에요. Starter 플랜은 월 구독료가 없고 매달 $30 컴퓨팅이 포함돼요. 컨테이너 250개, GPU 동시 10개까지 쓸 수 있고, 샌드박스와 웹 엔드포인트도 같은 크레딧을 써요.',
    pricing: 'credit', tags: ['GPU', '서버리스', 'Python', '샌드박스'],
    specs: [
      { label: '포함 크레딧', value: '월 $30 (컴퓨팅)' },
      { label: '컨테이너', value: '250개 · GPU 동시 10개' },
      { label: '송신 트래픽', value: '월 1 TiB' },
      { label: '좌석', value: '최대 3명' }
    ],
    requirements: { card: true, phone: null, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['쓴 초만큼만 과금돼서 단발 GPU 작업을 크레딧 안에서 돌리기 좋아요.'],
    catch: ['공식 문서상 결제 수단 등록이 필수고, $30를 넘기면 자동으로 과금돼요.', '2026-09-01부터 Model API 토큰은 무료 포함분 없이 첫 요청부터 과금돼요.', '켜 두는 VPS가 아니라 함수와 샌드박스 형태예요.'],
    setup: [
      { text: 'Modal CLI를 설치하고 로그인해요.', code: 'pip install modal && modal setup' },
      { text: '함수를 작성해 실행해요.', code: 'modal run app.py' }
    ],
    links: [{ label: '결제 문서', url: 'https://modal.com/docs/guide/billing' }], featured: false, checked: '2026-11'
  },
  {
    id: 'daytona-free-credit', name: 'Daytona', url: 'https://www.daytona.io/pricing', group: 'devbox',
    summary: '카드 없이 받는 $200 컴퓨팅으로 쓰는 클라우드 샌드박스',
    description: '개발과 AI 에이전트용 샌드박스를 밀리초 만에 만드는 서비스예요. 무료 체험에 가입하면 $200어치 컴퓨팅이 들어 있어요. 이메일 인증만 하면 Tier 1 한도(10 vCPU, 10 GiB RAM, 30 GiB 저장공간)가 열려요.',
    pricing: 'credit', tags: ['샌드박스', '개발 환경', '체험', 'SDK'],
    specs: [
      { label: '무료 컴퓨팅', value: '$200' },
      { label: 'Tier 1 한도', value: '10 vCPU · 10 GiB · 30 GiB' },
      { label: '요금', value: 'vCPU $0.0504/시간 · GiB $0.0162/시간' },
      { label: '과금 단위', value: '초 단위' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['SDK로 코드 실행 환경을 바로 만들고 지우기 좋아요.'],
    catch: ['$200는 일회성이고, 만료 시점은 문서에 없고 지갑 화면의 Balances에만 나와요.', 'GPU 샌드박스에는 무료 크레딧을 못 쓰고, 카드를 연결하거나 충전해야 상위 Tier가 열려요.', '24시간 켜 두는 서버가 아니라 단기 실행 환경이에요.'],
    links: [{ label: '한도 문서', url: 'https://www.daytona.io/docs/en/limits' }], featured: false, checked: '2026-11'
  },
  {
    id: 'railway-free-plan', name: 'Railway', url: 'https://railway.com/pricing', group: 'paas',
    summary: '카드 없이 월 $1 사용분과 30일 $5 체험, 서버리스형 앱',
    description: '신규 계정은 30일 동안 쓸 일회성 $5 크레딧으로 시작해요. 이후 무료 플랜에서는 매달 $1어치를 쓸 수 있어요. 프로젝트 1개, 서비스 3개까지 되고 유휴 시 슬립해요.',
    pricing: 'credit', tags: ['PaaS', '크레딧', '슬립', 'Docker'],
    specs: [
      { label: '월 크레딧', value: '$1 (이월 안 됨)' },
      { label: '체험', value: '30일 · 1회성 $5' },
      { label: '리소스', value: '서비스당 최대 0.5 GB RAM · 1 vCPU' },
      { label: '구성', value: '프로젝트 1개 · 서비스 3개' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web', 'Docker', 'CLI'], openSource: false,
    pros: ['Git만 연결하면 앱과 DB를 같이 배포해요.'],
    catch: ['월 $1은 24시간 가동하면 약 100 MB RAM 수준이라 상시 서비스는 어려워요.', '크레딧을 다 쓰면 다음 결제 주기까지 서비스가 멈춰요. 상시 가동과 리전 선택은 Hobby($5/월) 이상이 필요해요.'],
    links: [{ label: '무료 플랜 문서', url: 'https://docs.railway.com/pricing/free-plan' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'northflank-sandbox', name: 'Northflank Developer Sandbox', url: 'https://northflank.com/pricing', group: 'paas',
    summary: '서비스 2개, 잡 2개, DB 1개를 항상 켜 두는 무료 샌드박스',
    description: '무료 Sandbox 플랜은 컨테이너 서비스 2개, 잡 2개, 데이터베이스 1개를 줘요. 공식 요금 페이지는 sleep 없이 항상 켜져 있다고 안내해요. Docker 이미지나 Git 저장소를 배포하고 팀원도 초대할 수 있어요.',
    pricing: 'freemium', tags: ['PaaS', 'Docker', '컨테이너', '샌드박스'],
    specs: [
      { label: '서비스', value: '2개' },
      { label: '잡', value: '2개' },
      { label: '데이터베이스', value: '1개' }
    ],
    requirements: { card: true, phone: null, account: true }, platforms: ['Web', 'Docker', 'CLI'], openSource: false,
    pros: ['컨테이너 중심이라 Dockerfile 하나로 배포하기 쉬워요.'],
    catch: ['공식 문서는 무료 플랜도 신원 확인과 악용 방지를 위해 결제 수단 등록이 필수라고 해요. 과금은 설정에 따라 생겨요.', '무료 플랜에서는 GPU를 못 써요.'],
    links: [{ label: '프로젝트 유형 문서', url: 'https://northflank.com/docs/v1/application/billing/pricing-on-northflank' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'leapcell-free', name: 'Leapcell', url: 'https://leapcell.io/', group: 'paas',
    summary: '서버리스 앱과 Redis를 무료로 올리는 신흥 PaaS',
    description: '무료 플랜에서 프로젝트 수 제한 없이 앱을 서버리스로 배포해요. 앱 도메인 10개, 하루 100회 배포가 되고 Redis도 소규모로 줘요. 요금 페이지 기준 Hobby 플랜은 서비스 20개, 프로젝트당 최대 3 vCPU·4 GB, 무료 PostgreSQL 1개가 있고 서버리스 실행 시간은 월 3 GB-hour가 들어 있어요.',
    pricing: 'freemium', tags: ['PaaS', '서버리스', 'Redis', '컨테이너'],
    specs: [
      { label: '프로젝트', value: '무제한' },
      { label: '앱 도메인', value: '10개' },
      { label: '서버리스 시간', value: '월 3 GB-hour 포함' },
      { label: '요청 타임아웃', value: '15분' },
      { label: '빌드 시간', value: '배포당 10분' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web', 'Docker'], openSource: false,
    pros: ['서버리스라 놀 때 비용이 없고 프로젝트를 여럿 올려 둘 수 있어요.'],
    catch: ['파일은 /tmp에만 쓸 수 있어요.', '포함 시간(월 3 GB-hour)을 넘기면 GB-hour당 $0.18가 과금되니 한도를 걸어 둬요.', '상시 실행(Persistent) 서버는 유료 플랜에서만 돼요.'],
    links: [{ label: '한도 문서', url: 'https://docs.leapcell.io/limit' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'wasmer-edge-hobby', name: 'Wasmer Edge', url: 'https://wasmer.io/pricing', group: 'paas',
    summary: '월 150GB 트래픽과 앱 100개까지 쓰는 무료 Hobby 플랜',
    description: 'Hobby 플랜은 개인, 비상업 프로젝트용 무료 호스팅이에요. 월 150 GB 대역폭, 100만 요청, 앱 100개를 주지만 활성 CPU 시간은 월 6시간으로 아주 적어요.',
    pricing: 'freemium', tags: ['PaaS', '엣지', 'WebAssembly'],
    specs: [
      { label: '활성 CPU', value: '월 6시간' },
      { label: '대역폭', value: '월 150 GB' },
      { label: '요청', value: '월 100만' },
      { label: '앱', value: '최대 100개' }
    ],
    requirements: { card: null, phone: null, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['트래픽과 앱 수 한도가 넉넉해서 정적이거나 가벼운 앱에 잘 맞아요.'],
    catch: ['활성 CPU가 6시간뿐이라 연산이 많은 서비스는 금방 한도에 닿아요.', '개인, 비상업 용도만 되고 SSH와 cron이 없어요. 실행 우선순위도 낮아요.'],
    links: [], featured: false, checked: '2026-11'
  },
  {
    id: 'back4app-containers', name: 'Back4App Containers', url: 'https://www.back4app.com/pricing/container-as-a-service', group: 'paas',
    summary: '카드 없이 Docker 컨테이너를 올리는 0.25 CPU 무료 플랜',
    description: 'GitHub 저장소나 Dockerfile을 연결해 컨테이너를 배포하는 PaaS예요. 무료 플랜은 컨테이너당 0.25 CPU, 256 MB RAM, 월 100 GB 전송량이고 미국 리전에서 공유 CPU로 돌아가요. 공식 FAQ는 신용카드가 필요 없다고 안내해요.',
    pricing: 'freemium', tags: ['PaaS', 'Docker', '컨테이너', 'GitHub'],
    specs: [
      { label: 'CPU', value: '0.25 (공유)' },
      { label: 'RAM', value: '256 MB' },
      { label: '전송량', value: '월 100 GB' },
      { label: '리전', value: '미국' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web', 'Docker'], openSource: false,
    pros: ['Dockerfile만 있으면 GitHub 연동으로 무중단 배포되고, 로그와 메트릭을 실시간으로 봐요.'],
    catch: ['RAM이 256 MB라 무거운 프레임워크는 안 맞고 리전은 미국으로 고정이에요.', '무료 플랜은 테스트와 개인 프로젝트용이고 지원은 커뮤니티 채널뿐이에요.'],
    links: [], featured: false, checked: '2026-11'
  },
  {
    id: 'google-cloud-run', name: 'Google Cloud Run', url: 'https://cloud.google.com/run/pricing', group: 'paas',
    summary: '월 200만 요청, 18만 vCPU초까지 컨테이너를 무료로 실행',
    description: '컨테이너 이미지를 서버리스로 돌리고, 요청이 없으면 0으로 줄어요. 공식 요금 페이지 기준 요청 기반 과금 서비스는 월 180,000 vCPU-초, 360,000 GiB-초, 200만 요청이 청구 계정 단위로 무료예요. 무료 한도는 매달 초기화돼요.',
    pricing: 'freemium', tags: ['컨테이너', '서버리스', 'Docker', 'GCP'],
    specs: [
      { label: '요청', value: '월 200만 건 무료' },
      { label: 'CPU', value: '월 180,000 vCPU-초' },
      { label: 'RAM', value: '월 360,000 GiB-초' },
      { label: '기준', value: 'us-central1, 청구 계정 합산' }
    ],
    requirements: { card: true, phone: null, account: true }, platforms: ['Web', 'CLI', 'Docker'], openSource: false,
    pros: ['언어에 상관없이 컨테이너로 올리고, 놀 때 비용이 0이고, 커스텀 도메인도 붙여요.'],
    catch: ['청구 계정(카드) 등록이 필요하고, 한도를 넘으면 자동 과금되니 예산 알림을 꼭 설정해요.', '요청을 처리하는 동안에만 CPU가 할당되는 구조라 상시 서버나 백그라운드 작업에는 안 맞아요.'],
    links: [{ label: '요금표', url: 'https://cloud.google.com/run/pricing' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'fly-io-free-plan', name: 'Fly.io Free Plan', url: 'https://fly.io/docs/about/free-plan/', group: 'paas',
    summary: '카드를 등록하면 매달 $5어치 Machine과 볼륨을 쓰는 무료 플랜',
    description: '개인 조직은 만료 없는 Free 플랜으로 시작해요. 카드 없이 가입하면 $1 크레딧(7일 유효)만 받고, 카드를 등록하면 매달 $5어치 사용량이 생겨요. Machine 최대 3개, 볼륨 5 GB, Managed Postgres Developer 1개까지 쓸 수 있어요.',
    pricing: 'credit', tags: ['PaaS', '컨테이너', 'Machine', '크레딧'],
    specs: [
      { label: '월 크레딧', value: '카드 등록 시 $5, 미등록 시 $1 (7일)' },
      { label: 'Machine', value: '최대 3개 (performance 제외)' },
      { label: '볼륨', value: '개당 최대 5 GB' },
      { label: 'Postgres', value: 'Developer 클러스터 1개' }
    ],
    requirements: { card: null, phone: null, account: true }, platforms: ['Web', 'CLI', 'Docker'], openSource: false,
    pros: ['Docker 이미지를 여러 리전에 올릴 수 있어요.', '요금이 소진되면 자동 정지돼서 폭탄 요금 위험이 낮아요.'],
    catch: ['$5는 소형 Machine 한두 대를 상시 돌리는 정도라 여러 개를 24시간 켜기엔 부족해요.', '카드 없이는 $1 크레딧이 7일 뒤 사라지고 새 리소스를 못 만들어요.', '1인 조직만 되고 Tigris, Upstash 같은 확장 서비스와 전용 IPv4는 못 써요.'],
    links: [{ label: '요금표', url: 'https://fly.io/docs/about/pricing/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'sealos-free-trial', name: 'Sealos', url: 'https://sealos.io/pricing/', group: 'paas',
    summary: '카드 없이 4vCPU 4GB를 7일 동안 쓰는 컨테이너 클라우드 체험',
    description: '쿠버네티스 기반 컨테이너 클라우드로, 신규 사용자에게 7일 무료 체험을 줘요. 체험 자원은 4 vCPU, 4 GB RAM, 5 GB 저장공간이고 신용카드가 필요 없다고 안내해요.',
    pricing: 'trial', tags: ['체험', '7일', '컨테이너', 'Kubernetes'],
    specs: [
      { label: '기간', value: '7일' },
      { label: 'CPU·RAM', value: '4 vCPU · 4 GB' },
      { label: '저장공간', value: '5 GB' },
      { label: '대역폭', value: '500 MB' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web', 'Docker'], openSource: false,
    pros: ['고사양 컨테이너를 카드 없이 짧게 시험해 볼 수 있어요.'],
    catch: ['7일 체험일 뿐 상시 무료 플랜이 아니에요. 이후에는 월 요금제로 바꿔야 해요.', '대역폭이 500 MB라 트래픽이 많으면 체험 중에도 막혀요.'],
    links: [], featured: false, checked: '2026-11'
  },
  {
    id: 'huggingface-spaces', name: 'Hugging Face Spaces', url: 'https://huggingface.co/docs/hub/spaces-overview', group: 'paas',
    summary: '정적 Space와 ZeroGPU Space 2개를 무료로 호스팅',
    description: '머신러닝 데모와 앱을 올리는 호스팅이에요. 공식 문서 기준으로 정적(HTML) Space는 누구나 무료예요. 무료 개인 계정은 ZeroGPU에서 돌아가는 Gradio Space를 최대 2개까지 올려요. 일반 Gradio나 Docker CPU Space는 새로 만들 때 유료 플랜(PRO)이 필요해요.',
    pricing: 'freemium', tags: ['ML 데모', 'GPU', 'Gradio', '정적 호스팅'],
    specs: [
      { label: '정적 Space', value: '무료 (누구나)' },
      { label: 'ZeroGPU', value: '무료 계정당 Space 2개' },
      { label: 'GPU 쿼터', value: '무료 계정 하루 5분 (방문자 사용 기준)' },
      { label: '하드웨어', value: 'RTX Pro 6000 Blackwell 절반 (48 GB VRAM)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['GPU가 필요한 Gradio 데모를 카드 없이 공개하고 Git으로 배포해요.'],
    catch: ['ZeroGPU 호스팅은 이메일 인증을 마친 30일 이상 된 계정만 돼요.', 'CPU Basic(2 vCPU·16 GB)은 무료지만 Gradio나 Docker Space를 새로 만들려면 유료 플랜이 필요해요.', '무료 하드웨어의 Space는 오래 안 쓰면 자동 정지돼요.'],
    links: [{ label: 'ZeroGPU 문서', url: 'https://huggingface.co/docs/hub/spaces-zerogpu' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'streamlit-community-cloud', name: 'Streamlit Community Cloud', url: 'https://streamlit.io/cloud', group: 'paas',
    summary: 'GitHub 저장소의 Streamlit 앱을 무료로 호스팅',
    description: 'GitHub 저장소와 브랜치, 파일을 고르고 배포하면 push할 때마다 앱이 갱신돼요. 모든 사용자가 같은 자원과 한도를 쓰고, 비공개 앱은 시청자 허용 목록으로 접근을 제한할 수 있어요.',
    pricing: 'free', tags: ['Streamlit', 'Python', 'GitHub', '데이터 앱'],
    specs: [
      { label: '메모리', value: '최대 약 2.7 GB (2024-02 기준 문서)' },
      { label: 'CPU', value: '최대 약 2코어 (2024-02 기준 문서)' },
      { label: '저장공간', value: '최대 50 GB (2024-02 기준 문서)' },
      { label: '휴면', value: '12시간 트래픽 없으면 슬립' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['저장소만 연결하면 1분 안에 공개 URL이 생기고 서버를 따로 관리하지 않아요.'],
    catch: ['공식 문서가 한도는 예고 없이 바뀔 수 있다고 하고, 수치도 2024년 2월 기준 근사치예요.', '12시간 동안 접속이 없으면 앱이 잠들고 방문자가 직접 깨워야 해요.', 'Streamlit 앱 전용이고 저장소 관리자 권한이 필요해요.'],
    links: [{ label: '앱 자원·한도', url: 'https://docs.streamlit.io/deploy/streamlit-community-cloud/manage-your-app' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'serv00', name: 'Serv00', url: 'https://serv00.com/', group: 'shell',
    summary: 'SSH가 되는 FreeBSD 무료 호스팅, 3GB에 사이트 100개',
    description: '폴란드의 비영리 성격 프로젝트로, FreeBSD 기반 계정에 SSH와 패널을 줘요. 3 GB SSD, 512 MB RAM, 무제한 전송, 웹사이트 100개, 데이터베이스 16개(MySQL 10, PostgreSQL 3, MongoDB 3)를 쓸 수 있어요. Node나 Python 서비스를 포트로 열어 돌리는 용도로도 많이 써요.',
    pricing: 'free', tags: ['SSH', 'FreeBSD', '웹호스팅', '평생 무료'],
    specs: [
      { label: '디스크', value: '3 GB SSD' },
      { label: 'RAM', value: '512 MB' },
      { label: '사이트', value: '최대 100개' },
      { label: '데이터베이스', value: 'MySQL 10 + PostgreSQL 3 + MongoDB 3' },
      { label: '포트', value: 'TCP/UDP 3개' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['카드 없이 SSH 계정을 받고 광고도 없어요.'],
    catch: ['약관상 90일 동안 패널이나 SSH에 로그인하지 않으면 계정이 복구 못 하게 삭제돼요.', '프록시, VPN, 터널링 소프트웨어는 약관으로 금지돼요.', '홈페이지 기준 계정 수가 167,674/170,000이라 정원에 거의 찼어요.'],
    setup: [
      { text: '가입하고 패널에서 계정을 활성화해요.' },
      { text: 'SSH로 접속해서 devil 명령으로 포트와 도메인을 관리해요.', code: 'ssh <user>@<server>.serv00.com' }
    ],
    links: [], featured: false, checked: '2026-11'
  },
  {
    id: 'alwaysdata-free', name: 'alwaysdata', url: 'https://www.alwaysdata.com/en/', group: 'shell',
    summary: 'SSH를 지원하는 프랑스 호스팅, 1GB 무료 플랜',
    description: '무료 플랜은 개인용으로 1 GB 디스크, 256 MB RAM, 약 1/4 CPU를 줘요. SSH와 여러 언어 환경을 쓸 수 있어요. 요금 페이지 기준 백업은 3일치예요.',
    pricing: 'freemium', tags: ['웹호스팅', 'SSH', 'PHP', 'Python'],
    specs: [
      { label: '디스크', value: '1 GB' },
      { label: 'RAM', value: '256 MB' },
      { label: 'CPU', value: '약 1/4 코어' }
    ],
    requirements: { card: true, phone: false, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['SSH와 여러 런타임을 쓸 수 있고 유럽 데이터센터 기반이에요.'],
    catch: ['root 권한이 없고 개인용만 돼요.', '가입할 때 신용카드 검증이 필요해요(공식 가입 화면 기준, 과금은 없어요).', '백업은 3일치만 남아요.'],
    links: [{ label: 'SSH 문서', url: 'https://help.alwaysdata.com/en/docs/web-hosting/remote-access/ssh/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'pythonanywhere-beginner', name: 'PythonAnywhere (Beginner)', url: 'https://www.pythonanywhere.com/pricing/', group: 'shell',
    summary: '무료 Python 웹앱 1개와 브라우저 콘솔, SSH는 없음',
    description: '무료 Beginner 계정으로 your-username.pythonanywhere.com 도메인의 웹 앱 1개와 콘솔 2개를 쓸 수 있어요. Flask나 Django 앱을 빠르게 올려 보기에 편해요.',
    pricing: 'freemium', tags: ['Python', '웹호스팅', '콘솔', '무료'],
    specs: [
      { label: '디스크', value: '512 MB' },
      { label: '웹 앱', value: '1개 (워커 1)' },
      { label: 'CPU', value: '일일 100초 (콘솔·작업)' },
      { label: '외부 접속', value: '화이트리스트 사이트만' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['가입하자마자 파이썬 웹 앱을 올릴 수 있고 설정이 쉬워요.'],
    catch: ['SSH, 예약 작업, 상시 작업, MySQL이 없고 커스텀 도메인도 못 써요.', '외부 인터넷은 허용 목록에 있는 HTTP(S) 사이트로만 나가요.'],
    links: [], featured: false, checked: '2026-11'
  },
  {
    id: 'falixnodes-free', name: 'FalixNodes', url: 'https://falixnodes.net/', group: 'game',
    summary: '카드 없이 게임 서버 1GB, 앱 서버 512MB를 무료로',
    description: '계정당 무료 서버를 1개 받아요. 마인크래프트, Terraria, Factorio 같은 게임 서버나 Node.js, Python, PostgreSQL, Redis 같은 앱 서버 중 하나를 골라요. 게임 서버는 접속자가 없으면 멈추고, 앱 서버는 7일 타이머를 직접 연장하면서 계속 돌려요.',
    pricing: 'freemium', tags: ['마인크래프트', '게임 서버', '봇', '무료'],
    specs: [
      { label: '게임 서버', value: '1 GB RAM · 0.75 코어 · 10 GB 디스크' },
      { label: '앱 서버', value: '512 MB RAM · 0.25 코어 · 2 GB 디스크' },
      { label: '유지 방식', value: '게임: 접속자 없으면 약 10분 뒤 정지 / 앱: 7일 타이머' },
      { label: '무료 서버 수', value: '계정당 1개' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['카드 없이 가입하고 SFTP, 자동 HTTPS 리버스 프록시, 데이터베이스 5개가 무료예요.', '앱 서버는 접속과 상관없이 7일 동안 24시간 돌아서 가벼운 봇이나 웹사이트에 쓸 만해요.'],
    catch: ['2026-10-28 이후 만든 무료 게임 서버는 RAM 1 GB, 0.75 코어예요. 그 전에 만든 서버만 3 GB, 1코어를 유지해요.', '업타임 핑 서비스는 소용없고 앱 서버 타이머는 Add time으로만 연장돼요. 무료 마인크래프트는 "Are you still there?" 메시지에 응답하지 않으면 멈춰요.', '모드팩이나 접속자가 많은 서버에는 1 GB RAM이 모자라요.'],
    links: [{ label: '무료 vs 프리미엄', url: 'https://guides.falixnodes.net/start/free-vs-premium' }, { label: '무료 게임 서버 동작', url: 'https://guides.falixnodes.net/game-servers/free-plan-gaming' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'aternos', name: 'Aternos', url: 'https://aternos.org/', group: 'game',
    summary: '광고로 운영되는 가장 유명한 무료 마인크래프트 서버',
    description: '광고 수익으로 운영되는 무료 마인크래프트 서버 호스팅이에요. 모드와 플러그인을 쓸 수 있어요. 접속자가 없으면 자동으로 꺼지고, 혼잡하면 시작 전에 대기열에 들어가요.',
    pricing: 'free', tags: ['마인크래프트', '게임 서버', '무료'],
    specs: [
      { label: '비용', value: '무료 (광고 기반)' },
      { label: '종료', value: '접속자 없으면 자동 종료' },
      { label: '슬롯', value: '무제한 (홈페이지 표기)' },
      { label: '대기열', value: '혼잡 시 발생' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['설정이 쉽고 오래 운영돼서 자료와 커뮤니티가 많아요.'],
    catch: ['접속자가 없으면 서버가 꺼져서 24시간 운영은 안 돼요.', '피크 시간에는 대기열이 생기고 RAM 수치는 공식적으로 고정돼 있지 않아요.'],
    links: [{ label: '도움말', url: 'https://support.aternos.org/hc/en-us' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'weirdhost', name: 'Weirdhost', url: 'https://weirdhost.xyz/', group: 'game',
    summary: '카드 없이 4GB RAM 자바 서버를 주는 한국 무료 호스팅',
    description: '한국 업체가 운영하는 무료 호스팅이에요. 마인크래프트 자바 서버(4 GB RAM, 15 GB 저장공간)와 파이썬, Node.js 서버(1 GB RAM, 10 GB)를 줘요. 패널, 서브도메인, 디도스 방어가 무료로 들어 있고 서버는 직접 연장해야 해요.',
    pricing: 'freemium', tags: ['마인크래프트', '봇', '한국어', '무료'],
    specs: [
      { label: '자바 서버', value: '4 GB RAM · 15 GB 저장공간' },
      { label: '파이썬/Node.js', value: '1 GB RAM · 2 vCPU 상당 · 10 GB' },
      { label: '연장', value: '자바 24시간·120시간 한도, 봇 1주일' },
      { label: '네트워크', value: '100 Mbps 공유' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web'], openSource: false,
    pros: ['한국어 패널과 문서가 있고, 서브도메인, 웹 파일 관리자, 디도스 방어가 무료예요.'],
    catch: ['연장하지 않으면 자바 서버는 5일, 봇 서버는 1주일 뒤 자동 삭제돼요(공식 FAQ).', '무료 서버는 자동 백업과 UDP 포트가 없어요. 약관상 서버 종류에 따라 휴대폰 번호 인증을 요구할 수 있어요.', '채굴, 다중 계정으로 한도 우회, 자원 재판매는 약관으로 금지돼요.'],
    links: [{ label: '문서', url: 'https://docs.weirdhost.xyz/' }, { label: '요금제 비교', url: 'https://weirdhost.xyz/plans/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'hidencloud-free', name: 'HidenCloud Free', url: 'https://www.hidencloud.com/', group: 'game',
    summary: '카드 없이 마인크래프트 2.5GB, 봇 0.5GB 무료 서버',
    description: '공식 문서의 Free Tier는 마인크래프트(1.5 vCPU, 2.5 GB RAM, 10 GB SSD)와 Node.js, Python(0.5 vCPU, 0.5 GB RAM, 2 GB SSD) 서버를 무료로 줘요. 사용자당 무료 서비스는 1개고 대시보드에서 직접 갱신해야 해요.',
    pricing: 'freemium', tags: ['마인크래프트', '봇', '게임 서버', '무료'],
    specs: [
      { label: '마인크래프트', value: '1.5 vCPU · 2.5 GB · 10 GB SSD' },
      { label: 'Node.js/Python', value: '0.5 vCPU · 0.5 GB · 2 GB SSD' },
      { label: '갱신', value: '무료 청구서를 직접 결제 (5~7일 주기)' },
      { label: '개수', value: '사용자당 1개' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['AMD EPYC 7003 기반이고 무료 서브도메인을 만들 수 있어요. 디스코드 로그인으로 가입해요.'],
    catch: ['갱신 주기가 문서마다 달라요. 가이드는 7일, 이용약관은 5일이라고 하고, 기한을 넘기면 정지된 뒤 삭제돼요.', '약관상 무료 서버는 연속 6시간마다 자동 종료돼서 직접 다시 켜야 하고 패널에 광고가 떠요.', '자원 상황에 따라 생성이 안 될 수 있고 서비스 보장도 없어요.'],
    links: [{ label: 'Free Tier 문서', url: 'https://docs.hidencloud.com/free/free-tier' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'mcserverhost-free', name: 'MCServerHost', url: 'https://www.mcserverhost.com/', group: 'game',
    summary: '카드 없이 4GB RAM 마인크래프트 서버를 무료로',
    description: '무료 마인크래프트 서버를 4 GB RAM으로 열어 줘요. Paper, Fabric, Forge, NeoForge, Bedrock 등을 고를 수 있어요. 지역은 미국, 영국, 독일, 싱가포르, 인도 중에서 고르고, 접속자가 없으면 자동으로 잠드는 방식이에요.',
    pricing: 'freemium', tags: ['마인크래프트', '게임 서버', '무료'],
    specs: [
      { label: 'RAM', value: '4 GB' },
      { label: '유휴 시', value: '자동 슬립 후 접속하면 시작' },
      { label: '지역', value: '미국·영국·독일·싱가포르·인도' },
      { label: '접근', value: 'SFTP, 파일 관리자, 콘솔' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web'], openSource: false,
    pros: ['가입하고 1분 안에 서버가 열리고, 플러그인과 모드팩을 원클릭으로 설치해요.'],
    catch: ['무료 서버는 유휴 시 슬립하고 24시간 가동이 아니에요. 상시 운영은 유료 플랜이에요.', '자동 일일 백업은 유료 부가 기능이고, 무료 서버는 테스트와 소규모 그룹용으로 안내돼요.'],
    links: [{ label: '무료 서버 만들기', url: 'https://www.mcserverhost.com/create-free-server' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'freemchost', name: 'FreeMCHost', url: 'https://freemchost.com/', group: 'game',
    summary: '카드 없이 슬롯 대기열로 받는 무료 마인크래프트 서버',
    description: '무료 마인크래프트 호스팅으로, 공유 RAM 24 GB 풀에 1 vCPU, 1 GB 저장공간 플랜을 줘요. 무료 슬롯이 한정돼 있어서 자리가 없으면 결제 정보 없이 대기열에 올라 순서를 기다려요. 서버는 프랑스 그라블린과 로테르부르 쪽에 있어요.',
    pricing: 'freemium', tags: ['마인크래프트', '게임 서버', '대기열', '무료'],
    specs: [
      { label: '무료 플랜', value: '1 vCPU · 저장공간 1 GB' },
      { label: 'RAM', value: '24 GB 공유' },
      { label: '미니/패스트', value: '0.75 vCPU·448 MB / 1.5 vCPU·768 MB' },
      { label: '미니 갱신', value: '48시간마다 수동' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web'], openSource: false,
    pros: ['카드 없이 가입하고 플러그인 상점(Server Shop)과 백업 1개가 들어 있어요.'],
    catch: ['조사했을 때는 무료 슬롯이 다 차 있어서 대기열에 올라야 했어요.', '저장공간이 1 GB 이하라 월드가 커지면 못 쓰고 데이터베이스도 없어요.', '미니 플랜은 48시간마다 직접 갱신해야 해요.'],
    links: [{ label: '플랜 비교', url: 'https://freemchost.com/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'pella-free', name: 'pella.app', url: 'https://www.pella.app/', group: 'game',
    summary: '카드 없이 디스코드와 텔레그램 봇을 올리는 초소형 무료 플랜',
    description: 'Node.js, Python 앱과 디스코드, 텔레그램 봇을 GitHub 연동이나 직접 업로드로 올리는 호스팅이에요. 무료 플랜은 0.1 CPU, 100 MB RAM, 5 GB 디스크로 아주 작아요. 유료는 연 $3(256 MB)부터예요.',
    pricing: 'freemium', tags: ['봇', 'Python', 'Node.js', '무료'],
    specs: [
      { label: 'CPU', value: '0.1' },
      { label: 'RAM', value: '100 MB' },
      { label: '디스크', value: '5 GB' },
      { label: '대역폭', value: '무제한' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web'], openSource: false,
    pros: ['카드 없이 1분 안에 봇을 띄우고, 유료로 바꿔도 연 $3로 싸요.'],
    catch: ['RAM이 100 MB라 라이브러리가 큰 봇이나 웹앱은 안 돌아갈 수 있어요.', '디스코드 봇용 무료 플랜은 계정당 1회만 준다고 안내해요. 휴면과 갱신 정책은 공식 페이지에 적혀 있지 않아요.'],
    links: [{ label: '디스코드 봇 호스팅', url: 'https://www.pella.app/discord-bot-hosting' }],
    featured: false, checked: '2026-11'
  }
]);
