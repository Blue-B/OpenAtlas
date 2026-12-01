OpenAtlas.add('vps', [
  {
    id: 'oracle-cloud-always-free', name: 'Oracle Cloud Always Free', url: 'https://www.oracle.com/cloud/free/', group: 'vps',
    summary: '평생 무료 Arm VM 2코어·12GB와 AMD 마이크로 VM 2대',
    description: 'Ampere A1 Arm 인스턴스를 월 1,500 OCPU-시간·9,000 GB-시간까지 무료로 제공하며, 2 OCPU·12 GB에 해당합니다. 2026년 6월 15일경 기존 4 OCPU·24 GB에서 절반으로 줄었으므로 옛 글의 수치를 그대로 믿으면 안 됩니다. AMD 마이크로 VM(1 GB) 2대와 200 GB 스토리지도 함께 무료입니다.',
    pricing: 'free', tags: ['ARM', '평생 무료', 'IPv4', 'Ubuntu', 'SSH'],
    specs: [
      { label: 'Arm VM', value: '2 OCPU · 12 GB (A1.Flex)' },
      { label: 'AMD VM', value: '1/8 OCPU · 1 GB × 2대' },
      { label: '스토리지', value: '200 GB (부팅+블록 합산)' },
      { label: '아웃바운드', value: '월 10 TB' }
    ],
    requirements: { card: true, phone: true, account: true }, platforms: ['Linux', 'Web', 'CLI'], openSource: false,
    pros: ['평생 무료 중 가장 큰 상시 VM이며 공인 IPv4가 붙습니다.', '월 10 TB 아웃바운드로 트래픽 부담이 적습니다.'],
    catch: ['7일간 CPU·네트워크·메모리(A1) 사용률이 모두 20% 미만이면 유휴로 보고 회수될 수 있습니다.', 'Arm 인스턴스는 "out of host capacity" 오류가 잦아 재시도나 다른 AD 선택이 필요하며, 가입 시 카드 인증이 필요하고 가입이 거절되는 경우도 있습니다.', '한국 북부(춘천) 리전에서는 A1 무료 인스턴스를 만들 수 없고, 홈 리전은 가입 후 바꿀 수 없습니다.'],
    setup: [
      { text: '계정을 만들고 가까운 홈 리전을 고릅니다. 홈 리전은 변경할 수 없습니다.' },
      { text: 'Compute에서 VM.Standard.A1.Flex(2 OCPU·12 GB) 인스턴스를 만들고 SSH 키를 등록합니다.' },
      { text: '공인 IP로 SSH 접속합니다.', code: 'ssh ubuntu@<public-ip>' }
    ],
    links: [{ label: 'Always Free 리소스 문서', url: 'https://docs.oracle.com/en-us/iaas/Content/FreeTier/resourceref.htm' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'google-cloud-e2-micro', name: 'Google Cloud e2-micro (Always Free)', url: 'https://cloud.google.com/free/docs/free-cloud-features', group: 'vps',
    summary: '미국 리전 e2-micro VM 1대와 30GB 디스크 상시 무료',
    description: 'Compute Engine의 e2-micro 인스턴스 1대를 월 사용 시간 한도 안에서 계속 무료로 쓸 수 있습니다. 가입 시 별도의 $300 체험 크레딧도 받습니다. 작은 VPN, 봇, 개인 서비스용으로 적당합니다.',
    pricing: 'free', tags: ['평생 무료', 'IPv4', 'Debian', 'SSH', '미국'],
    specs: [
      { label: 'VM', value: 'e2-micro 1대 (월 730시간 상당)' },
      { label: '디스크', value: '표준 영구 디스크 30 GB-월' },
      { label: '리전', value: 'us-west1 · us-central1 · us-east1' }
    ],
    requirements: { card: true, phone: true, account: true }, platforms: ['Linux', 'Web', 'CLI'], openSource: false,
    pros: ['정상적인 VM이라 root 권한과 원하는 OS를 마음대로 쓸 수 있습니다.', '유휴 회수 정책이 없어 24시간 켜 둘 수 있습니다.'],
    catch: ['RAM 1 GB에 공유 vCPU라 무거운 작업은 어렵습니다.', '무료는 미국 3개 리전뿐이라 한국에서는 지연이 큽니다.', '외부 네트워크 송신 등은 한도를 넘으면 과금되므로 청구 알림을 설정해야 합니다.'],
    setup: [
      { text: '결제 계정을 만들고 프로젝트를 생성합니다.' },
      { text: 'us-west1/us-central1/us-east1 중 한 곳에 e2-micro와 표준 디스크 30 GB 이하로 VM을 만듭니다.' },
      { text: 'gcloud로 접속합니다.', code: 'gcloud compute ssh <instance-name> --zone=us-central1-a' }
    ],
    links: [{ label: 'Free Tier 안내', url: 'https://cloud.google.com/free/docs/compute-getting-started' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'aws-free-plan', name: 'AWS Free Tier (Free Plan)', url: 'https://aws.amazon.com/free/', group: 'vps',
    summary: '신규 가입 시 최대 $200 크레딧, 무료 플랜은 6개월',
    description: '2025년 7월 이후 가입한 신규 계정은 12개월 무료 방식 대신 크레딧 기반으로 시작합니다. 가입 시 $100를 받고 주요 서비스를 써 보면 최대 $100를 더 받아 총 $200까지 얻으며, EC2 등으로 서버를 띄워 볼 수 있습니다. 무료 플랜은 가입 후 6개월 또는 크레딧 소진 시 종료됩니다.',
    pricing: 'credit', tags: ['크레딧', 'EC2', '체험', 'SSH'],
    specs: [
      { label: '크레딧', value: '최대 $200 ($100 + 활동 보상 $100)' },
      { label: '기간', value: '가입 후 6개월 또는 소진 시' },
      { label: '상시 무료', value: '일부 서비스 월 한도 내 (30개 이상)' }
    ],
    requirements: { card: null, phone: true, account: true }, platforms: ['Web', 'CLI', 'Linux'], openSource: false,
    pros: ['무료 플랜에서는 자동 과금이 되지 않아 요금 폭탄 위험이 낮습니다.', '크레딧으로 EC2·Lightsail 등 대부분의 기본 서비스를 시험할 수 있습니다.'],
    catch: ['평생 무료 VM이 아니라 체험이며, 6개월 후 유료 플랜으로 전환하지 않으면 계정이 닫힙니다.', '무료 플랜에서는 일부 서비스를 쓸 수 없고, 신규 고객만 대상입니다.', '크레딧 유효 기간 표기가 문서마다 달라(6개월/12개월) 계정의 결제 콘솔에서 만료일을 확인해야 합니다.'],
    setup: [
      { text: '가입할 때 Free 플랜을 선택합니다. 유료 플랜으로 업그레이드하기 전까지는 과금되지 않습니다.' },
      { text: 'EC2에서 인스턴스를 만든 뒤 키 페어로 접속합니다.', code: 'ssh -i key.pem ec2-user@<public-ip>' }
    ],
    links: [{ label: 'Free Tier FAQ', url: 'https://aws.amazon.com/free/faqs/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'azure-free-account', name: 'Azure 무료 계정', url: 'https://azure.microsoft.com/free/', group: 'vps',
    summary: '30일 $200 크레딧과 12개월 B1s 등 VM 750시간',
    description: '가입 후 30일간 $200 크레딧을 쓸 수 있고, 12개월 동안 B1S·B2pts v2(Arm)·B2ats v2(AMD) VM 중 월 750시간을 무료로 쓸 수 있습니다. 일부 서비스는 이후에도 상시 무료입니다.',
    pricing: 'trial', tags: ['체험', '12개월', 'Arm', 'SSH'],
    specs: [
      { label: '크레딧', value: '$200 (30일 이내 사용)' },
      { label: 'VM', value: 'B1S/B2pts v2/B2ats v2 월 750시간' },
      { label: '무료 기간', value: '가입 후 12개월' }
    ],
    requirements: { card: true, phone: true, account: true }, platforms: ['Web', 'CLI', 'Linux', 'Windows'], openSource: false,
    pros: ['Linux와 Windows VM 모두 쓸 수 있고 리전을 자유롭게 고를 수 있습니다.', '크레딧이 끝나도 한도 내에서는 12개월간 무료입니다.'],
    catch: ['12개월이 지나면 쓰던 서비스가 종량제로 과금됩니다.', '체크카드 포함 선불카드가 아닌 신용·체크카드가 필요하고, 무료 서비스 페이지에서 만들지 않으면 유료 사양이 선택될 수 있습니다.'],
    setup: [
      { text: '무료 계정을 만들고 포털의 "무료 서비스" 페이지에서 VM을 생성합니다.' },
      { text: 'SSH로 접속합니다.', code: 'ssh azureuser@<public-ip>' }
    ],
    links: [{ label: '무료 서비스 만들기 문서', url: 'https://learn.microsoft.com/azure/cost-management-billing/manage/create-free-services' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'tencent-cloud-lighthouse-trial', name: 'Tencent Cloud 무료 체험', url: 'https://www.tencentcloud.com/act/pro/FreeTier', group: 'vps',
    summary: 'Lighthouse 2코어 2GB 서버를 3개월 무료 체험',
    description: '신규 사용자는 Lighthouse 2C2G 또는 CVM S5 2C4G를 3개월간 무료로 써 볼 수 있습니다. 제품별로 한 번만 받을 수 있는 체험판입니다.',
    pricing: 'trial', tags: ['체험', '3개월', 'SSH'],
    specs: [
      { label: 'Lighthouse', value: '2 vCPU · 2 GB' },
      { label: 'CVM', value: 'S5 2 vCPU · 4 GB' },
      { label: '기간', value: '3개월' }
    ],
    requirements: { card: null, phone: null, account: true }, platforms: ['Web', 'Linux'], openSource: false,
    pros: ['체험판이지만 2GB 이상 램이라 가볍게 서비스를 돌려 보기에 넉넉합니다.'],
    catch: ['3개월 뒤 만료되며 만료 전에 갱신하지 않으면 서버가 사라집니다.', '제품별 신규 사용자만 대상이고 미결제 주문도 체험 자격을 소진시킵니다.', '결제 수단이나 본인 인증 요건은 가입 화면에서 확인해야 합니다.'],
    links: [], featured: false, checked: '2026-11'
  },
  {
    id: 'alibaba-cloud-free-trial', name: 'Alibaba Cloud 무료 체험', url: 'https://www.alibabacloud.com/help/en/user-center/product-overview/learn-about-free-trials', group: 'vps',
    summary: 'ECS t5 1코어 1GB를 1년 무료 체험 (신규 계정)',
    description: '신규 사용자에게 ECS 등 150개 이상의 제품 체험을 제공합니다. 국제 사이트 기준으로 ECS t5 1C1G 서버가 1년 무료로 안내되어 있습니다. 체험 조건은 지역과 시기에 따라 달라집니다.',
    pricing: 'trial', tags: ['체험', '12개월', 'SSH'],
    specs: [
      { label: 'ECS', value: 't5 · 1 vCPU · 1 GB' },
      { label: '기간', value: '약 12개월' },
      { label: '대상', value: '신규 계정' }
    ],
    requirements: { card: null, phone: null, account: true }, platforms: ['Web', 'Linux', 'Windows'], openSource: false,
    pros: ['1년이라는 비교적 긴 체험 기간이 주어집니다.'],
    catch: ['신규 계정만 대상이며 지역·시기별로 조건이 달라질 수 있습니다.', '기간이 지나면 종량제로 과금되므로 만료 전 해지가 필요합니다.'],
    links: [], featured: false, checked: '2026-11'
  },
  {
    id: 'github-codespaces', name: 'GitHub Codespaces', url: 'https://github.com/features/codespaces', group: 'devbox',
    summary: '개인 계정에 월 120 코어-시간·15GB 무료, 브라우저 개발 환경',
    description: 'GitHub 개인 무료 계정은 매달 120 코어-시간 컴퓨트와 15 GB-월 스토리지를 받습니다. 2코어 머신이면 월 60시간 정도 쓸 수 있습니다. 브라우저나 VS Code에서 바로 리눅스 컨테이너 개발 환경을 엽니다.',
    pricing: 'freemium', tags: ['개발 환경', 'VS Code', 'Docker', '월 할당'],
    specs: [
      { label: '컴퓨트', value: '월 120 코어-시간' },
      { label: '스토리지', value: '월 15 GB' },
      { label: '2코어 환산', value: '월 약 60시간' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Linux'], openSource: false,
    pros: ['저장소 설정 한 번으로 재현 가능한 개발 환경을 얻습니다.', 'Dev Container 설정을 지원하고 포트 포워딩으로 웹 앱 미리보기도 됩니다.'],
    catch: ['한도를 넘으면 사용이 막히거나 과금 설정 시 청구됩니다.', '쓰지 않는 codespace와 prebuild도 스토리지 한도를 차지합니다.', '장시간 켜 두는 서버 용도로는 맞지 않습니다.'],
    links: [{ label: '요금 안내', url: 'https://docs.github.com/en/billing/concepts/product-billing/github-codespaces' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'google-cloud-shell', name: 'Google Cloud Shell', url: 'https://cloud.google.com/shell/docs', group: 'devbox',
    summary: '카드 없이 주 50시간, 영구 5GB 홈이 있는 무료 리눅스 셸',
    description: 'Google 계정만 있으면 브라우저에서 Debian 기반 리눅스 셸과 에디터를 바로 씁니다. 홈 디렉터리 5 GB가 유지되고 주 50시간 한도가 있습니다. 간단한 빌드와 실험, 서버 접속 중계용으로 편합니다.',
    pricing: 'free', tags: ['셸', '브라우저', '임시', 'Docker'],
    specs: [
      { label: '사용 한도', value: '주 50시간' },
      { label: '영구 저장', value: '홈 디렉터리 5 GB' },
      { label: '접근', value: '브라우저(웹 터미널)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Linux'], openSource: false,
    pros: ['설치와 결제 없이 즉시 열 수 있고 gcloud·docker 등이 미리 깔려 있습니다.'],
    catch: ['VM은 유휴 시 종료되며 홈 디렉터리 외 파일은 사라집니다.', '장시간 서비스를 띄우는 용도는 약관상 허용되지 않습니다.'],
    links: [{ label: '할당량 안내', url: 'https://docs.cloud.google.com/shell/docs/quotas-limits' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'google-colab', name: 'Google Colab', url: 'https://colab.research.google.com/', group: 'devbox',
    summary: '카드 없이 쓰는 노트북형 무료 T4 GPU 환경',
    description: '브라우저에서 파이썬 노트북과 리눅스 런타임을 쓰는 서비스이며, 무료 사용자는 보통 T4 GPU를 배정받습니다. 자원이 보장되지 않아 상황에 따라 GPU를 못 받을 수 있습니다.',
    pricing: 'freemium', tags: ['GPU', '노트북', 'Python', '임시'],
    specs: [
      { label: 'GPU', value: 'T4 (무료, 보장 없음)' },
      { label: '런타임', value: '유휴 시 종료, 최대 약 12시간 (공식 FAQ)' },
      { label: '접근', value: 'Google 계정 + 브라우저' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['GPU 노트북을 별도 설치 없이 바로 쓸 수 있고 Drive와 연동됩니다.'],
    catch: ['사용량 한도가 고정이 아니고 Colab이 한도를 공개하지 않으며 GPU 종류도 수시로 바뀝니다.', '세션이 끊기면 디스크 내용이 사라집니다.', '서버 상시 운영이나 웹 서비스 호스팅은 약관상 제한됩니다.'],
    links: [{ label: 'FAQ', url: 'https://research.google.com/colaboratory/faq.html' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'kaggle-notebooks', name: 'Kaggle Notebooks', url: 'https://www.kaggle.com/docs/notebooks', group: 'devbox',
    summary: '주 약 30시간 GPU(T4/P100)·TPU 노트북이 무료',
    description: 'Kaggle 계정으로 GPU/TPU 노트북을 무료로 돌릴 수 있습니다. 주간 GPU 한도는 약 30시간으로 알려져 있으나 Kaggle이 고정 수치를 문서에 명시하지 않아 계정 화면에서 확인해야 합니다.',
    pricing: 'free', tags: ['GPU', 'TPU', '노트북', 'Python'],
    specs: [
      { label: 'GPU', value: 'T4 ×2 또는 P100' },
      { label: '주간 한도', value: '약 30시간 (계정별 확인)' },
      { label: '접근', value: 'Kaggle 계정 + 브라우저' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['Web'], openSource: false,
    pros: ['데이터셋 연동이 쉽고 GPU 시간이 비교적 넉넉합니다.'],
    catch: ['GPU 사용 시 휴대폰 인증이 필요합니다.', '세션 시간 제한이 있고 한도가 시기에 따라 변동됩니다.', '서버 호스팅이나 장기 실행 서비스용이 아닙니다.'],
    links: [], featured: false, checked: '2026-11'
  },
  {
    id: 'lightning-ai-studios', name: 'Lightning AI Studios', url: 'https://lightning.ai/pricing', group: 'devbox',
    summary: '월 무료 크레딧과 CPU 스튜디오 1개를 주는 클라우드 개발 환경',
    description: '무료 플랜은 가입 시 소량의 크레딧(공식 요금 페이지 기준 최대 30, 카드 등록 시 추가분 포함)을 주고 CPU 스튜디오 1개를 무료로 쓸 수 있게 하며, 크레딧으로 GPU 스튜디오도 짧게 쓸 수 있습니다. VS Code 환경과 SSH 접속을 지원합니다.',
    pricing: 'freemium', tags: ['GPU', '개발 환경', 'SSH', '크레딧'],
    specs: [
      { label: 'CPU', value: '스튜디오 1개 무료 (세션 4시간 제한)' },
      { label: 'GPU', value: '월 무료 크레딧 소진 시까지' },
      { label: '크레딧', value: '최대 30 (가입 시 5 + 카드 등록 25), 12개월 후 만료' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['Web', 'Linux'], openSource: false,
    pros: ['영구 저장되는 스튜디오에서 GPU와 CPU를 오가며 쓸 수 있습니다.'],
    catch: ['무료 크레딧 제도는 최근 월 지급에서 가입 시 1회성으로 바뀐 것으로 보이며 언제든 조건이 바뀔 수 있습니다.', '남용 방지를 위해 전화번호 인증이 요구됩니다(공식 FAQ 기준).'],
    links: [{ label: '결제 FAQ', url: 'https://lightning.ai/docs/platform/overview/faq/billing' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'render-free-web-service', name: 'Render', url: 'https://render.com/free', group: 'paas',
    summary: '카드 없이 쓰는 512MB 무료 웹 서비스, 유휴 시 슬립',
    description: 'Git 저장소를 연결하면 Docker·Node·Python 등 웹 서비스를 무료 인스턴스로 배포합니다. 워크스페이스당 월 750시간이 주어지고 15분간 요청이 없으면 슬립합니다. 무료 Postgres(1 GB)도 있으나 30일 뒤 만료됩니다.',
    pricing: 'freemium', tags: ['PaaS', 'Docker', '슬립', 'HTTPS'],
    specs: [
      { label: 'RAM / CPU', value: '512 MB / 0.1 CPU' },
      { label: '월 시간', value: '750시간 (워크스페이스 공유)' },
      { label: '슬립', value: '15분 무요청 시 (재기동 약 1분)' },
      { label: '무료 DB', value: 'Postgres 1 GB, 30일 만료' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Docker'], openSource: false,
    pros: ['설정이 단순하고 HTTPS 주소를 바로 받습니다.'],
    catch: ['슬립 후 첫 요청이 약 1분 걸리고 로컬 파일은 사라집니다.', '영구 디스크와 SSH가 없고 SMTP 포트(25·465·587)가 막혀 있습니다.', '무료 Postgres는 30일 후 만료되고 14일 유예 뒤 삭제됩니다.'],
    links: [{ label: '무료 인스턴스 문서', url: 'https://render.com/docs/free' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'railway-free-plan', name: 'Railway', url: 'https://railway.com/pricing', group: 'paas',
    summary: '카드 없이 월 $1 사용분과 30일 $5 체험, 서버리스형 앱',
    description: '신규 계정은 30일 동안 1회성 $5 크레딧으로 시작하고, 이후 무료 플랜에서 매달 $1어치를 사용할 수 있습니다. 사이드 프로젝트 1개와 서비스 3개까지 가능하며 유휴 시 슬립합니다.',
    pricing: 'credit', tags: ['PaaS', '크레딧', '슬립', 'Docker'],
    specs: [
      { label: '월 크레딧', value: '$1 (이월 안 됨)' },
      { label: '체험', value: '30일 · 1회성 $5' },
      { label: '리소스', value: '서비스당 최대 0.5 GB RAM · 1 vCPU' },
      { label: '구성', value: '프로젝트 1개 · 서비스 3개' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web', 'Docker', 'CLI'], openSource: false,
    pros: ['Git 연결만으로 앱과 DB를 함께 배포할 수 있습니다.'],
    catch: ['월 $1은 24시간 가동 시 약 100 MB RAM에 해당해 상시 서비스는 어렵습니다.', '크레딧을 다 쓰면 다음 결제 주기까지 서비스가 멈추고, 상시 가동과 리전 선택은 Hobby($5/월) 이상이 필요합니다.'],
    links: [{ label: '무료 플랜 문서', url: 'https://docs.railway.com/pricing/free-plan' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'northflank-sandbox', name: 'Northflank Developer Sandbox', url: 'https://northflank.com/pricing', group: 'paas',
    summary: '카드 없이 서비스 2개·잡 2개·DB 1개를 쓰는 샌드박스',
    description: '무료 Developer Sandbox는 컨테이너 서비스 2개, 잡 2개, 데이터베이스 1개를 제공합니다. Docker 이미지나 Git 저장소를 배포할 수 있으며 팀원도 초대할 수 있습니다.',
    pricing: 'freemium', tags: ['PaaS', 'Docker', '컨테이너', '샌드박스'],
    specs: [
      { label: '서비스', value: '2개' },
      { label: '잡', value: '2개' },
      { label: '데이터베이스', value: '1개' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web', 'Docker', 'CLI'], openSource: false,
    pros: ['컨테이너 중심이라 Dockerfile 하나로 배포하기 쉽습니다.'],
    catch: ['공식 문서가 운영(프로덕션) 용도로는 쓰지 말라고 안내합니다.', 'GPU는 무료 프로젝트에서 지원되지 않고, 카드 요구 여부는 자료마다 달라 가입 시 확인이 필요합니다.'],
    links: [{ label: '프로젝트 유형 문서', url: 'https://northflank.com/docs/v1/application/billing/project-types' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'leapcell-free', name: 'Leapcell', url: 'https://leapcell.io/', group: 'paas',
    summary: '서버리스형 앱·Redis를 무료로 올리는 신흥 PaaS',
    description: '무료 플랜에서 프로젝트 수 제한 없이 서버리스 방식으로 앱을 배포할 수 있습니다. 앱 도메인 10개와 하루 100회 배포가 가능하며 Redis도 소규모로 제공됩니다. 공식 한도표 기준이며 월 사용량 쿼터는 직접 확인해야 합니다.',
    pricing: 'freemium', tags: ['PaaS', '서버리스', 'Redis', '컨테이너'],
    specs: [
      { label: '프로젝트', value: '무제한' },
      { label: '앱 도메인', value: '10개' },
      { label: '요청 타임아웃', value: '15분' },
      { label: '빌드 시간', value: '배포당 10분' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web', 'Docker'], openSource: false,
    pros: ['서버리스라 유휴 시 비용이 없고 여러 프로젝트를 올릴 수 있습니다.'],
    catch: ['파일 쓰기는 /tmp만 가능합니다.', '무료 월 사용량 쿼터는 자료마다 달라 확정하지 못했습니다.'],
    links: [{ label: '한도 문서', url: 'https://docs.leapcell.io/limit' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'wasmer-edge-hobby', name: 'Wasmer Edge', url: 'https://wasmer.io/pricing', group: 'paas',
    summary: '월 150GB 트래픽·앱 100개까지 쓰는 무료 Hobby 플랜',
    description: 'Hobby 플랜은 개인·비상업 프로젝트용 무료 호스팅입니다. 월 150 GB 대역폭, 100만 요청, 앱 100개를 제공하지만 활성 CPU 시간은 월 6시간으로 매우 적습니다.',
    pricing: 'freemium', tags: ['PaaS', '엣지', 'WebAssembly'],
    specs: [
      { label: '활성 CPU', value: '월 6시간' },
      { label: '대역폭', value: '월 150 GB' },
      { label: '요청', value: '월 100만' },
      { label: '앱', value: '최대 100개' }
    ],
    requirements: { card: null, phone: null, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['트래픽과 앱 수 한도가 넉넉하고 정적·가벼운 앱에 잘 맞습니다.'],
    catch: ['활성 CPU 6시간뿐이라 연산이 많은 서비스는 금방 한도에 도달합니다.', '개인·비상업 용도 한정이며 SSH, cron이 없고 실행 우선순위도 낮습니다.'],
    links: [], featured: false, checked: '2026-11'
  },
  {
    id: 'serv00', name: 'Serv00', url: 'https://serv00.com/', group: 'shell',
    summary: 'SSH가 되는 FreeBSD 무료 호스팅, 3GB·사이트 100개',
    description: '폴란드의 비영리 성격 프로젝트로 FreeBSD 기반 계정에 SSH와 패널을 제공합니다. 3 GB SSD, 무제한 전송, 웹사이트 100개, DB 16개까지 지원합니다. 직접 서비스(Node, Python 등)를 포트로 열어 돌리는 용도로도 쓰입니다.',
    pricing: 'free', tags: ['SSH', 'FreeBSD', '웹호스팅', '평생 무료'],
    specs: [
      { label: '디스크', value: '3 GB SSD' },
      { label: '사이트', value: '최대 100개' },
      { label: '데이터베이스', value: '최대 16개' },
      { label: '전송량', value: '무제한' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['카드 없이 SSH 계정을 받고 광고도 없습니다.'],
    catch: ['장기간(약 3개월) 미접속하면 계정이 삭제되며 SLA와 보장은 없습니다.', '서버 정원이 차면 가입이 막히고, 이용 규정 위반 시 계정이 정지될 수 있습니다.'],
    setup: [
      { text: '가입 후 패널에서 계정을 활성화합니다.' },
      { text: 'SSH로 접속해 devil 명령으로 포트와 도메인을 관리합니다.', code: 'ssh <user>@<server>.serv00.com' }
    ],
    links: [], featured: false, checked: '2026-11'
  },
  {
    id: 'alwaysdata-free', name: 'alwaysdata', url: 'https://www.alwaysdata.com/en/', group: 'shell',
    summary: 'SSH를 지원하는 프랑스 호스팅, 1GB 무료 플랜',
    description: '무료 플랜은 개인용으로 1 GB 디스크와 256 MB RAM, 1/4 CPU 정도를 제공하며 SSH와 다양한 언어 환경을 지원합니다. 변경 이력 기준으로 예전 100 MB에서 1 GB로 확대되었습니다.',
    pricing: 'freemium', tags: ['웹호스팅', 'SSH', 'PHP', 'Python'],
    specs: [
      { label: '디스크', value: '1 GB' },
      { label: 'RAM', value: '256 MB' },
      { label: 'CPU', value: '약 1/4 코어' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['SSH와 여러 런타임을 제공하고 유럽 데이터센터 기반입니다.'],
    catch: ['root 권한이 없고 개인용 한정입니다.', '일부 자료는 옛 100 MB 수치를 적고 있어 공식 changelog 기준으로 확인해야 합니다.'],
    links: [{ label: 'SSH 문서', url: 'https://help.alwaysdata.com/en/docs/web-hosting/remote-access/ssh/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'pythonanywhere-beginner', name: 'PythonAnywhere (Beginner)', url: 'https://www.pythonanywhere.com/pricing/', group: 'shell',
    summary: '무료 Python 웹앱 1개와 브라우저 콘솔, SSH는 없음',
    description: '무료 Beginner 계정으로 your-username.pythonanywhere.com 도메인의 웹 앱 1개와 콘솔 2개를 쓸 수 있습니다. Flask·Django 같은 앱을 빠르게 올려 보기에 편합니다.',
    pricing: 'freemium', tags: ['Python', '웹호스팅', '콘솔', '무료'],
    specs: [
      { label: '디스크', value: '512 MB' },
      { label: '웹 앱', value: '1개 (워커 1)' },
      { label: 'CPU', value: '일일 100초 (콘솔·작업)' },
      { label: '외부 접속', value: '화이트리스트 사이트만' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['가입 즉시 파이썬 웹 앱을 호스팅할 수 있고 설정이 쉽습니다.'],
    catch: ['SSH, 예약 작업, 상시 작업, MySQL이 없고 커스텀 도메인도 불가합니다.', '외부 인터넷은 허용 목록의 HTTP(S) 사이트로 제한됩니다.'],
    links: [], featured: false, checked: '2026-11'
  },
  {
    id: 'falixnodes-free', name: 'FalixNodes', url: 'https://falixnodes.net/', group: 'game',
    summary: '카드 없이 쓰는 무료 마인크래프트·게임 서버 호스팅',
    description: '이메일로 가입하면 무료 마인크래프트 등 게임 서버를 받습니다. 무료 사양(RAM·CPU)은 공식 페이지, 가이드, 외부 리뷰마다 수치가 달라 이 페이지에서는 확정하지 않으며 대시보드에서 확인해야 합니다. 무료 서버는 세션 타이머 방식으로 유지됩니다.',
    pricing: 'freemium', tags: ['마인크래프트', '게임 서버', '봇', '무료'],
    specs: [
      { label: 'RAM', value: '공유 RAM (자료마다 상이, 대시보드 확인)' },
      { label: '세션', value: '타이머 방식으로 연장' },
      { label: '플레이어 슬롯', value: '제한 없음으로 안내' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['카드 없이 가입하고 마인크래프트 서버를 바로 열 수 있습니다.'],
    catch: ['세션 타이머를 타이머 페이지에서 연장해야 하며 업타임 핑 서비스는 소용이 없습니다.', '봇이나 AFK 계정으로 유지하려는 시도는 정지 사유가 될 수 있습니다.', '사양 수치가 자료마다 다르므로 대시보드에서 확인해야 합니다.'],
    links: [{ label: '무료 플랜 안내', url: 'https://client.falixnodes.net/guides/game-servers/free-plan-gaming' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'aternos', name: 'Aternos', url: 'https://aternos.org/', group: 'game',
    summary: '광고로 운영되는 가장 유명한 무료 마인크래프트 서버',
    description: '광고 수익으로 운영되는 무료 마인크래프트 서버 호스팅으로, 모드와 플러그인을 쓸 수 있습니다. 접속자가 없으면 자동으로 종료되고, 혼잡하면 시작 전 대기열에 들어갑니다.',
    pricing: 'free', tags: ['마인크래프트', '게임 서버', '무료'],
    specs: [
      { label: '비용', value: '무료 (광고 기반)' },
      { label: '종료', value: '접속자 없으면 자동 종료' },
      { label: '대기열', value: '혼잡 시 발생' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['설정이 쉽고 오래 운영되어 자료와 커뮤니티가 풍부합니다.'],
    catch: ['접속자가 없으면 서버가 꺼지므로 24시간 운영이 안 됩니다.', '피크 시간에는 대기열이 생기고 RAM 수치는 공식적으로 고정되어 있지 않습니다.'],
    links: [{ label: '도움말', url: 'https://support.aternos.org/hc/en-us' }],
    featured: false, checked: '2026-11'
  }
]);
