OpenAtlas.add('vpn', [
  {
    id: 'proton-vpn-free', name: 'Proton VPN Free', url: 'https://protonvpn.com/free-vpn', group: 'vpn',
    summary: '데이터 제한도 광고도 없는 무료 VPN',
    description: '스위스 Proton이 운영하는 VPN이에요. 무료 플랜에도 데이터 제한, 속도 제한, 광고가 없다고 공식 페이지에서 밝혀요. 노로그 정책은 Securitum의 연례 외부 감사를 받아 왔고, 2026년 보고서로 5년 연속 통과했다고 Proton이 발표했어요.',
    pricing: 'freemium', tags: ['노로그 감사', '무제한 데이터', '광고 없음', '스위스', '오픈소스 앱'],
    specs: [
      { label: '데이터', value: '무제한 (속도 제한 없음)' },
      { label: '동시 기기', value: '1대' },
      { label: '노로그 감사', value: 'Securitum, 2022~2026 매년' },
      { label: '관할', value: '스위스' },
      { label: '광고', value: '없음' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: true, license: 'GPL-3.0 (앱)',
    pros: ['무료인데 데이터 한도와 광고가 없고 앱 코드도 공개돼 있어요.', '외부 감사 결과를 매년 공개해요.', '카드도 전화번호도 없이 가입할 수 있어요.'],
    catch: ['동시 접속은 1대뿐이고 서버 국가를 직접 못 골라요.', 'P2P, 스트리밍 해제, 광고 차단(NetShield), Secure Core는 유료예요.', '무료 서버는 사람이 몰려서 속도가 들쭉날쭉할 수 있어요.'],
    setup: [
      { text: 'protonvpn.com에서 무료 계정을 만들고 앱 설치' },
      { text: '로그인 후 빠른 연결(Quick Connect) 누르기' }
    ],
    links: [{ label: '노로그 감사 안내', url: 'https://protonvpn.com/blog/no-logs-audit' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'windscribe-free', name: 'Windscribe Free', url: 'https://windscribe.com/features/use-for-free', group: 'vpn',
    summary: '월 10GB, 10개국, 기기 수 제한 없는 무료 플랜',
    description: '이메일을 인증하면 월 10GB, 이메일 없이 가입하면 월 2GB를 줘요. 서버는 10개국이고 기기 수 제한이 없어요. 데스크톱 앱 소스가 공개돼 있고, 활동 로그를 남기지 않으며 외부 감사를 받았다고 회사가 안내해요.',
    pricing: 'freemium', tags: ['월 10GB', '기기 무제한', '오픈소스 앱', '이메일 선택'],
    specs: [
      { label: '데이터', value: '월 10GB (이메일 인증 시), 미인증 2GB' },
      { label: '서버 국가', value: '10개국' },
      { label: '동시 기기', value: '무제한' },
      { label: '광고', value: '없음' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: true, license: 'GPL-2.0 (데스크톱 앱)',
    pros: ['이메일 없이도 가입되고 기기 수 제한이 없어요.', '무료 서버 10개국 중에서 직접 고를 수 있어요.'],
    catch: ['월 한도를 넘으면 연결이 끊기고, 한도는 매달 초기화돼요.', '무료 서버 10개국에 홍콩이 들어 있어서 관할을 따져 보고 골라야 해요.', '캐나다 법인이라 Five Eyes 국가 관할이에요.'],
    setup: [
      { text: '앱 설치 후 계정을 만들고 이메일을 인증해서 한도를 10GB로 올리기' }
    ],
    links: [{ label: '요금제', url: 'https://windscribe.com/features/use-for-free' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'privadovpn-free', name: 'PrivadoVPN Free', url: 'https://privadovpn.com/free-vpn/', group: 'vpn',
    summary: '월 10GB를 속도 제한 없이, 기기도 무제한',
    description: '무료 플랜으로 매달 10GB를 제한 없는 속도로 쓸 수 있고 기기 수 제한도 없다고 공식 페이지가 안내해요. 광고가 없고 WireGuard와 OpenVPN을 지원해요. 노로그를 내세우지만 독립 감사 보고서는 찾을 수 없었어요.',
    pricing: 'freemium', tags: ['월 10GB', '기기 무제한', '광고 없음', 'WireGuard'],
    specs: [
      { label: '데이터', value: '월 10GB (초기화 30일)' },
      { label: '동시 기기', value: '무제한' },
      { label: '프로토콜', value: 'WireGuard, OpenVPN' },
      { label: '노로그 감사', value: '공개된 보고서 없음' },
      { label: '광고', value: '없음' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Android', 'iOS'], openSource: false,
    pros: ['월 10GB가 속도 제한 없이 나와서 스트리밍을 시험해 보기 좋아요.', '무료 서버 위치를 직접 고를 수 있어요.'],
    catch: ['독립 노로그 감사가 없어서 로그 정책은 회사 말을 믿는 수밖에 없어요.', '10GB를 다 쓰면 다음 초기화 때까지 연결이 제한돼요.'],
    links: [{ label: '공식 무료 VPN 페이지', url: 'https://privadovpn.com/free-vpn/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'hide-me-free', name: 'hide.me Free', url: 'https://hide.me/en/free-vpn', group: 'vpn',
    summary: '가입 없이 쓰는 무제한 데이터 무료 VPN',
    description: '공식 페이지에 따르면 가입 없이 쓸 수 있고, 데이터 제한과 광고가 없고, 무료 사용자도 24시간 지원을 받아요. 서버 위치는 8곳이고 한 번에 1대만 연결돼요. 시스템이 사용자 데이터를 저장할 수 없다는 독립 감사를 받았다고 회사가 밝혀요.',
    pricing: 'freemium', tags: ['무제한 데이터', '가입 불필요', '광고 없음', '노로그'],
    specs: [
      { label: '데이터', value: '무제한' },
      { label: '서버 위치', value: '8곳 (유료 92곳 이상)' },
      { label: '동시 기기', value: '1대' },
      { label: '광고', value: '없음' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Android', 'iOS'], openSource: false,
    pros: ['가입 없이 설치만 하면 되고 데이터도 무제한이에요.', '무료 사용자도 24시간 지원을 받아요.'],
    catch: ['무료는 유료보다 속도가 제한돼요.', '동시 접속 1대, 서버 위치 8곳뿐이에요.', '말레이시아 기반 회사고, 감사 보고서는 회사 사이트에 올라와 있어요.'],
    links: [{ label: '공식 무료 VPN 페이지', url: 'https://hide.me/en/free-vpn' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'adguard-vpn-free', name: 'AdGuard VPN Free', url: 'https://adguard-vpn.com/en/free-vpn.html', group: 'vpn',
    summary: '월 3GB 무료, 광고 차단과 같이 쓰는 VPN',
    description: '무료로 월 3GB를 주고, 추가 활동으로 더 받을 수 있다고 안내해요. 자체 개발한 TrustTunnel 프로토콜은 오픈소스예요. Windows, Mac, 모바일, 브라우저 확장을 지원해서 같은 회사의 광고 차단과 함께 쓰기 좋아요.',
    pricing: 'freemium', tags: ['월 3GB', '광고 차단', 'TrustTunnel', '브라우저 확장'],
    specs: [
      { label: '데이터', value: '월 3GB' },
      { label: '서버 위치', value: '4곳 이상' },
      { label: '동시 기기', value: '2대' },
      { label: '프로토콜', value: 'TrustTunnel (오픈소스)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Android', 'iOS', 'Linux'], openSource: false,
    pros: ['DNS 수준 광고·추적기 차단이 같이 돌아가요.', '특정 사이트만 VPN을 타게 하는 제외 목록을 쓸 수 있어요.'],
    catch: ['월 3GB라 계속 켜 두기엔 부족해요.', '무료 서버 위치가 적어요.', '앱 자체는 오픈소스가 아니고 프로토콜만 공개돼 있어요.'],
    links: [{ label: '공식 무료 VPN 페이지', url: 'https://adguard-vpn.com/en/free-vpn.html' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'tunnelbear-free', name: 'TunnelBear Free', url: 'https://www.tunnelbear.com/pricing', group: 'vpn',
    summary: '월 2GB, 곰 캐릭터로 가볍게 써 보는 VPN',
    description: '무료 플랜은 월 2GB라서 맛보기나 가벼운 용도에 맞아요. 2026년 1월부터 무료 사용자는 국가를 고를 수 없고 무작위로 배정돼요. 연례 보안 감사를 받고 결과를 공개한다고 회사가 밝히는데, 캐나다 회사고 McAfee 소속이에요.',
    pricing: 'freemium', tags: ['월 2GB', '초보용', '공개 감사'],
    specs: [
      { label: '데이터', value: '월 2GB' },
      { label: '국가 선택', value: '불가 (무작위 배정)' },
      { label: '동시 기기', value: '무제한 (계정당)' },
      { label: '보안 감사', value: '연 1회 공개 (회사 주장)' },
      { label: '관할', value: '캐나다' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Android', 'iOS'], openSource: false,
    pros: ['설정이 거의 없어서 처음 써도 바로 연결돼요.', '공개된 보안 감사 이력이 있어요.'],
    catch: ['2GB는 하루 이틀이면 다 써요.', '2026년 1월부터 무료 사용자는 국가 선택과 스플릿 터널링을 못 써요.'],
    links: [{ label: '요금제 페이지', url: 'https://www.tunnelbear.com/pricing' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'cloudflare-warp', name: 'Cloudflare WARP (1.1.1.1 앱)', url: 'https://one.one.one.one/', group: 'vpn',
    summary: '공용 Wi-Fi 보호용 무료 앱, 익명성 목적은 아니에요',
    description: '1.1.1.1 앱의 WARP 모드는 기기 트래픽을 WireGuard 기반으로 Cloudflare 네트워크까지 암호화해요. 공용 Wi-Fi 보호와 빠른 DNS에는 좋지만 개인정보 보호용 VPN은 아니에요. 접속하는 사이트는 Cloudflare 출구 IP를 보고, Cloudflare는 요청 내용을 볼 수 있어요.',
    pricing: 'freemium', tags: ['WireGuard', 'DNS', '공용 Wi-Fi', '무제한'],
    specs: [
      { label: '데이터', value: '무료 사용 제한 없음' },
      { label: '위치 선택', value: '불가 (가까운 Cloudflare 노드)' },
      { label: '프로토콜', value: 'WireGuard 기반 (MASQUE 등 병행)' },
      { label: '유료', value: 'WARP+ (속도 최적화)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: false,
    pros: ['설치만 하면 되고 공용 Wi-Fi 트래픽이 암호화돼요.', '무료 사용 한도가 없어요.'],
    catch: ['다른 나라 IP로 바꾸는 용도가 아니라서 지역 제한 우회는 안 돼요.', '트래픽을 Cloudflare 한 곳이 다 중계하니까 익명성 도구로 보면 안 돼요.', '일부 서비스는 WARP를 켜면 접속을 막아요.'],
    links: [{ label: 'Cloudflare 개인정보 처리방침', url: 'https://www.cloudflare.com/application/privacypolicy/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'opera-browser-vpn', name: 'Opera 브라우저 내장 VPN', url: 'https://www.opera.com/features/free-vpn', group: 'vpn',
    summary: '계정도 한도도 없는 Opera 전용 무료 VPN',
    description: '로그인 없이, 데이터 제한 없이 Opera 브라우저 안에서만 켜지는 VPN이에요. 시스템 전체가 아니라 브라우저 트래픽만 보호하는 프록시 방식이라는 평가가 많아요. Opera는 노로그 정책이 독립 감사를 받았고 Deloitte가 감사했다고 공식 페이지에서 밝혀요.',
    pricing: 'free', tags: ['브라우저 전용', '계정 불필요', '프록시'],
    specs: [
      { label: '데이터', value: '제한 없음' },
      { label: '적용 범위', value: 'Opera 브라우저만' },
      { label: '계정', value: '불필요' },
      { label: '감사', value: 'Deloitte (Opera 주장)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: false,
    pros: ['설정에서 켜기만 하면 돼서 따로 앱이 필요 없어요.', '지역은 아메리카, 유럽, 아시아 중에서 골라요.'],
    catch: ['브라우저 밖 앱의 트래픽은 보호되지 않아요.', '국가를 세세하게 고를 수 없어요.', '대주주가 중국계 컨소시엄이라 신뢰 판단에 참고할 만해요.'],
    links: [{ label: 'Opera VPN 안내', url: 'https://www.opera.com/features/free-vpn' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'riseup-vpn', name: 'RiseupVPN', url: 'https://riseup.net/en/vpn', group: 'vpn',
    summary: '계정도 설정도 없는 후원 기반 무료 VPN',
    description: '활동가 단체 Riseup이 운영하는 VPN이에요. 설치하고 켜기만 하면 되고 계정 등록이 없어요. 이용자 후원으로만 운영하는 실험이라고 Riseup이 설명하고, IP 주소를 로그로 남기지 않는다고 밝혀요.',
    pricing: 'free', tags: ['후원 기반', '계정 불필요', '노로그', '오픈소스', '검열 우회'],
    specs: [
      { label: '비용', value: '무료 (후원 권장)' },
      { label: '권장 후원', value: '연 약 $60 (1인당 운영비)' },
      { label: '계정', value: '불필요' },
      { label: '앱', value: 'Windows, macOS, Linux, Android' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'GPL-3.0 (Bitmask 코드)',
    pros: ['가입도 설정도 없이 앱만 켜면 돼요.', '광고나 데이터 판매 없이 후원으로 굴러가는 비영리 서비스예요.'],
    catch: ['공식 안내에 iOS 앱이 없어요.', '서버 규모가 작고 후원에 의존해서 속도와 안정성은 상용 VPN만 못할 수 있어요.', '독립 감사 보고서는 공식 페이지에서 찾지 못했어요.'],
    setup: [
      { text: 'riseup.net/vpn에서 내 운영체제용 앱 받기' },
      { text: '트레이 아이콘에서 켜기 선택' }
    ],
    links: [{ label: 'VPN 작동 방식', url: 'https://riseup.net/en/vpn' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'bitmask-vpn', name: 'Bitmask', url: 'https://bitmask.net/', group: 'vpn',
    summary: 'Riseup, Calyx 같은 신뢰 공급자만 잇는 무료 VPN 앱',
    description: 'LEAP이 만든 오픈소스 VPN 앱이에요. 계정과 추적 없이 Riseup, The Calyx Institute처럼 오래된 비영리 단체의 서버에만 연결해요. 초대 코드나 URL로 직접 운영하는 서버에도 붙을 수 있어서 검열이 심한 곳에서 쓰기 좋아요.',
    pricing: 'free', tags: ['오픈소스', '계정 불필요', '검열 우회', '자체 서버 가능', '비영리'],
    specs: [
      { label: '연결 대상', value: 'Riseup, Calyx 등 검증된 공급자' },
      { label: '계정', value: '불필요' },
      { label: '개발', value: 'LEAP (2012년부터)' },
      { label: '자체 운영', value: '지원 (초대 코드로 연결)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'GPL-3.0',
    pros: ['운영 주체를 알 수 있는 비영리 서버로만 연결돼요.', '개인이나 모임이 직접 우회용 VPN을 열고 초대 코드로 나눌 수 있어요.'],
    catch: ['공식 사이트는 제3자 감사를 받았다고 하지만 감사 기관과 보고서는 밝히지 않아요.', '플랫폼마다 지원 공급자와 앱 이름(RiseupVPN, CalyxVPN)이 달라서 헷갈릴 수 있어요.'],
    links: [{ label: '개발자 문서', url: 'https://docs.leap.se/' }],
    featured: false, checked: '2026-11'
  },

  {
    id: 'wireguard', name: 'WireGuard', url: 'https://www.wireguard.com/', group: 'selfhost',
    summary: '리눅스 커널에 들어간 가볍고 빠른 VPN 프로토콜',
    description: '코드가 작고 빠른 현대적 VPN 프로토콜이고 리눅스 커널에 들어 있어요. 직접 만드는 개인 VPN은 물론 Tailscale, Proton, Mullvad 같은 상용 VPN의 바탕이기도 해요. 설정은 키 한 쌍과 짧은 설정 파일이 전부예요.',
    pricing: 'open-source', tags: ['프로토콜', '리눅스 커널', '셀프호스팅', '경량'],
    specs: [
      { label: '암호', value: 'ChaCha20-Poly1305, Curve25519' },
      { label: '전송', value: 'UDP' },
      { label: '지원', value: 'Linux, Windows, macOS, Android, iOS' },
      { label: '서버 비용', value: '저렴한 VPS 1대' }
    ],
    requirements: { card: null, phone: null, account: false }, platforms: ['Linux', 'Windows', 'macOS', 'Android', 'iOS', 'CLI'], openSource: true, license: 'GPL-2.0',
    pros: ['설정이 짧고 연결이 빨라요. 와이파이에서 LTE로 넘어가도 끊기지 않아요.', '공식 앱이 주요 플랫폼에 다 있어요.'],
    catch: ['UDP만 써서 UDP를 막는 네트워크에서는 연결이 안 돼요.', '서버 IP가 고정이라 IP를 숨기는 효과는 VPS가 있는 나라로 한정돼요.', '사용자 관리 화면이 없어서 직접 만들거나 wg-easy 같은 도구를 얹어야 해요.'],
    setup: [
      { text: '서버에 설치하고 키 만들기', code: 'sudo apt install wireguard\nwg genkey | tee privatekey | wg pubkey > publickey' },
      { text: '/etc/wireguard/wg0.conf를 쓰고 인터페이스 켜기', code: 'sudo wg-quick up wg0' }
    ],
    links: [{ label: '빠른 시작', url: 'https://www.wireguard.com/quickstart/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'wg-easy', name: 'wg-easy', url: 'https://github.com/wg-easy/wg-easy', group: 'selfhost',
    summary: 'WireGuard를 웹 UI로 관리하는 Docker 한 줄 구축',
    description: 'WireGuard 서버와 클라이언트 생성, QR 코드, 사용자 관리를 웹 UI로 해 주는 도구예요. v15에서 전면 재작성되면서 IPv6, 2단계 인증, CLI가 들어왔고 대부분의 설정이 관리자 화면으로 옮겨 갔어요.',
    pricing: 'open-source', tags: ['WireGuard', 'Docker', '웹 UI', '셀프호스팅'],
    specs: [
      { label: '배포', value: 'Docker / Docker Compose' },
      { label: '현재 버전대', value: 'v15 계열' },
      { label: '기능', value: 'QR 코드, 사용자 관리, 2FA, IPv6' }
    ],
    requirements: { card: null, phone: null, account: false }, platforms: ['Docker', 'Linux', 'Web'], openSource: true, license: 'AGPL-3.0',
    pros: ['설치 후 브라우저에서 클라이언트를 추가하고 QR로 폰에 바로 등록해요.', '직접 구축하는 VPN 중 입문하기 가장 쉬워요.'],
    catch: ['v14에서 v15로는 제자리 업그레이드가 안 돼서 새로 설정해야 해요.', '웹 UI를 인터넷에 그대로 열면 위험해서 HTTPS와 접근 제한이 필요해요.'],
    setup: [
      { text: '서버에 Docker를 깔고 공식 문서의 compose 파일 받기' },
      { text: '컨테이너를 띄우고 관리자 화면에서 클라이언트 만들기', code: 'docker compose up -d' }
    ],
    links: [{ label: '문서', url: 'https://wg-easy.github.io/wg-easy/latest/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'openvpn', name: 'OpenVPN', url: 'https://openvpn.net/community/', group: 'selfhost',
    summary: 'TCP 443도 되는 오래된 표준, 방화벽에 강해요',
    description: '오래 검증된 오픈소스 VPN이고 UDP와 TCP를 둘 다 써요. 그래서 방화벽이 빡빡한 네트워크에서 유리해요. 커뮤니티 에디션을 직접 설치해 개인 서버를 만들 수 있고, 거의 모든 기기에 클라이언트가 있어요.',
    pricing: 'open-source', tags: ['프로토콜', 'TCP 443', '셀프호스팅', '레거시 호환'],
    specs: [
      { label: '전송', value: 'UDP, TCP' },
      { label: '암호', value: 'OpenSSL 기반 TLS' },
      { label: '인증', value: '인증서, 사용자/암호' }
    ],
    requirements: { card: null, phone: null, account: false }, platforms: ['Linux', 'Windows', 'macOS', 'Android', 'iOS', 'CLI'], openSource: true, license: 'GPL-2.0',
    pros: ['TCP 443으로 돌릴 수 있어서 UDP가 막힌 곳에서도 연결돼요.', '클라이언트와 문서가 가장 풍부해요.'],
    catch: ['WireGuard보다 느리고 설정 파일과 PKI가 복잡해요.', '속도와 배터리는 대체로 WireGuard가 나아요.'],
    setup: [
      { text: '서버에 설치', code: 'sudo apt install openvpn easy-rsa' },
      { text: '공식 문서대로 인증서와 server.conf를 만들고 서비스 시작' }
    ],
    links: [{ label: '커뮤니티 문서', url: 'https://community.openvpn.net/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'outline-vpn', name: 'Outline', url: 'https://getoutline.org/', group: 'selfhost',
    summary: 'Shadowsocks 서버를 클릭 몇 번으로 만들어 가족과 공유',
    description: 'Jigsaw(Google)에서 시작한 프로젝트예요. Outline Manager가 클라우드 서버에 Shadowsocks 서버를 깔고 접속 키를 만들어 줘요. 클라이언트는 Windows, macOS, Linux, Android, iOS용이 있고 일반 Shadowsocks 서버와도 호환돼요. 정식 VPN이 아니라 프록시 방식이에요.',
    pricing: 'open-source', tags: ['Shadowsocks', '검열 우회', '셀프호스팅', '접속 키'],
    specs: [
      { label: '프로토콜', value: 'Shadowsocks' },
      { label: '구성', value: 'Manager + Server + Client' },
      { label: '지원 클라이언트', value: 'Windows, macOS, Linux, Android, iOS' }
    ],
    requirements: { card: null, phone: null, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: true, license: 'Apache-2.0',
    pros: ['비전문가도 접속 키만 받으면 바로 연결돼서 가족을 챙기기 좋아요.', '트래픽이 평범한 암호 트래픽처럼 보여서 단순한 차단은 잘 피해요.'],
    catch: ['VPN이 아니라 프록시라서 앱 단위 지원은 클라이언트에 달려 있어요.', '저장소가 옮겨 간 적이 있어서 오래된 설치 안내는 경로가 다를 수 있어요.'],
    links: [{ label: '개발자 문서', url: 'https://developers.google.com/outline' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'algo-vpn', name: 'Algo VPN', url: 'https://github.com/trailofbits/algo', group: 'selfhost',
    summary: '보안업체 Trail of Bits의 개인 VPN 자동 구축 스크립트',
    description: 'Ansible 스크립트가 클라우드 서버 한 대에 WireGuard와 IPsec VPN을 안전한 기본값으로 깔아 줘요. 꼭 필요한 구성만 설치해서 공격 표면을 줄이는 게 목표예요. 개인 사용자 수십 명 정도가 쓰는 규모를 노려요.',
    pricing: 'open-source', tags: ['WireGuard', 'IPsec', 'Ansible', '셀프호스팅'],
    specs: [
      { label: '프로토콜', value: 'WireGuard, IPsec' },
      { label: '도구', value: 'Ansible 기반' },
      { label: '대상 서버', value: 'Ubuntu 서버 (클라우드/기존 서버)' }
    ],
    requirements: { card: null, phone: null, account: false }, platforms: ['CLI', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['안전한 기본값이라 보안 설정을 직접 고민할 일이 줄어요.', '여러 클라우드 제공자에 자동 배포해요.'],
    catch: ['명령줄과 Ansible에 익숙해야 하고 관리 화면은 없어요.', '사용자 추가와 삭제는 스크립트를 다시 돌리는 방식이에요.'],
    setup: [
      { text: '저장소를 받고 의존성 설치', code: 'git clone https://github.com/trailofbits/algo.git\ncd algo' },
      { text: '안내대로 설정 파일을 채우고 설치 스크립트 실행', code: './algo' }
    ],
    links: [{ label: '저장소', url: 'https://github.com/trailofbits/algo' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'amnezia-vpn', name: 'Amnezia VPN', url: 'https://amnezia.org/en', group: 'selfhost',
    summary: '내 서버에 깔아 쓰는 검열 우회 VPN, 무료 서비스도 있어요',
    description: '앱이 SSH로 서버에 들어가 VPN을 자동으로 깔아 주는 오픈소스 클라이언트예요. WireGuard를 변형해 탐지를 어렵게 만든 AmneziaWG 프로토콜을 써요. 차단이 심한 나라 사용자를 위한 무료 서비스(Amnezia Free)도 앱 안에 있어요.',
    pricing: 'freemium', tags: ['AmneziaWG', '검열 우회', '셀프호스팅', '오픈소스'],
    specs: [
      { label: '프로토콜', value: 'AmneziaWG, WireGuard, OpenVPN 등' },
      { label: '감사', value: '7ASecurity, 2022·2024·2025' },
      { label: 'Amnezia Free', value: '최대 8 Mbps, 위치 선택 불가' },
      { label: '자체 서버', value: '무료 (앱이 자동 설치)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: true, license: 'GPL-3.0',
    pros: ['서버 IP와 SSH 정보만 넣으면 앱이 알아서 구성해요.', '독립 보안 감사를 받았다고 공식 사이트가 밝혀요.'],
    catch: ['무료 서비스는 차단이 심한 나라 사용자용이라 속도와 위치 선택에 제한이 있어요.', 'AmneziaWG는 표준 WireGuard 서버와 호환되지 않아요.'],
    links: [{ label: '공식 사이트', url: 'https://amnezia.org/en' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'xray-core', name: 'Xray-core', url: 'https://github.com/XTLS/Xray-core', group: 'selfhost',
    summary: 'VLESS와 REALITY로 차단을 피하는 프록시 엔진',
    description: 'Project X가 만드는 오픈소스 네트워크 도구예요. XTLS 계열 프로토콜, VLESS, REALITY를 써서 트래픽이 평범한 TLS처럼 보이게 해요. 서버를 직접 세워야 하고 v2rayN 같은 클라이언트와 같이 쓰는 경우가 많아요. 인터넷 검열이 있는 환경에서 접속을 확보하는 용도의 중립적인 도구예요.',
    pricing: 'open-source', tags: ['VLESS', 'REALITY', '프록시', '검열 우회', '셀프호스팅'],
    specs: [
      { label: '핵심 프로토콜', value: 'VLESS, REALITY, XTLS' },
      { label: '구성', value: '서버 + 클라이언트(별도 앱)' },
      { label: '문서', value: 'xtls.github.io' }
    ],
    requirements: { card: null, phone: null, account: false }, platforms: ['Linux', 'Windows', 'macOS', 'Android', 'iOS', 'CLI'], openSource: true, license: 'MPL-2.0',
    pros: ['REALITY는 트래픽을 평범한 TLS 접속처럼 보이게 하려고 만든 프로토콜이에요.', '클라이언트 앱이 많아요.'],
    catch: ['VPN 앱이 아니라 엔진이라 JSON 설정과 서버 운영을 직접 해야 해요.', '나라에 따라 우회 도구 사용을 제한할 수 있어서 현지 법을 확인해야 해요.'],
    links: [{ label: '공식 문서', url: 'https://xtls.github.io/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'sing-box', name: 'sing-box', url: 'https://sing-box.sagernet.org/', group: 'selfhost',
    summary: '프록시 프로토콜을 하나로 묶은 범용 플랫폼',
    description: '여러 프록시 프로토콜을 한 설정으로 다루는 오픈소스 플랫폼이에요. 서버와 클라이언트, 라우팅 규칙, TUN 모드까지 한 바이너리에 들어 있어요. 설정 파일을 직접 쓸 줄 아는 사람을 위한 도구예요.',
    pricing: 'open-source', tags: ['프록시', 'TUN', '라우팅', '셀프호스팅', '범용'],
    specs: [
      { label: '성격', value: '범용 프록시 플랫폼' },
      { label: '구성', value: '서버, 클라이언트, 라우팅' },
      { label: '설정', value: 'JSON 파일' }
    ],
    requirements: { card: null, phone: null, account: false }, platforms: ['Linux', 'Windows', 'macOS', 'Android', 'iOS', 'CLI'], openSource: true, license: 'GPL-3.0+ (이름 사용 제한 조항 포함)',
    pros: ['한 앱에서 여러 프로토콜과 분기 규칙을 쓸 수 있어요.', '문서가 공식 사이트에 정리돼 있어요.'],
    catch: ['GUI가 기본이 아니라서 설정 파일과 규칙 문법을 배워야 해요.', '버전마다 설정 형식이 바뀐 적이 있어 오래된 예제가 안 먹을 수 있어요.'],
    links: [{ label: '공식 문서', url: 'https://sing-box.sagernet.org/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'hysteria-2', name: 'Hysteria 2', url: 'https://v2.hysteria.network/', group: 'selfhost',
    summary: 'QUIC 기반으로 손실 많은 회선에서도 빠른 프록시',
    description: '맞춤형 QUIC 프로토콜로 만든 프록시예요. HTTP/3 트래픽처럼 보이도록 위장해서 검열 장비가 구분하기 어렵게 해요. SOCKS5, HTTP 프록시, TCP/UDP 포워딩, TUN 같은 모드를 쓸 수 있어요.',
    pricing: 'open-source', tags: ['QUIC', 'HTTP/3', '프록시', '셀프호스팅'],
    specs: [
      { label: '전송', value: 'QUIC (UDP)' },
      { label: '모드', value: 'SOCKS5, HTTP, TUN, 포워딩' },
      { label: '구성', value: '서버 + 클라이언트' }
    ],
    requirements: { card: null, phone: null, account: false }, platforms: ['Linux', 'Windows', 'macOS', 'Android', 'iOS', 'CLI'], openSource: true, license: 'MIT',
    pros: ['패킷 손실이 많은 회선에서 속도를 잘 유지하도록 설계됐어요.', '서버와 클라이언트가 단일 바이너리라 설치가 간단해요.'],
    catch: ['UDP를 막는 네트워크에서는 연결되지 않아요.', 'VPN 앱이 아니라서 서버 운영과 설정을 직접 해야 해요.'],
    links: [{ label: '공식 문서', url: 'https://v2.hysteria.network/' }],
    featured: false, checked: '2026-11'
  },

  {
    id: 'tor-browser', name: 'Tor Browser', url: 'https://www.torproject.org/', group: 'anon',
    summary: '3중 릴레이로 IP를 숨기는, 가장 오래 검증된 익명 브라우저',
    description: '트래픽을 자원봉사자들의 릴레이 세 곳으로 중계해서 누가 어디에 접속하는지 분리하는 익명 브라우저예요. 비영리 Tor Project가 만들고 Windows, macOS, Linux, Android용으로 나와 있어요. 모든 사용자가 비슷한 브라우저 환경을 갖게 해서 지문 추적을 줄여요.',
    pricing: 'open-source', tags: ['익명', '양파 라우팅', '검열 우회', '브라우저'],
    specs: [
      { label: '구조', value: '3홉 릴레이 (Tor 네트워크)' },
      { label: '현재 버전대', value: 'Tor Browser 16.x' },
      { label: '검열 우회', value: 'Snowflake, obfs4 브리지' },
      { label: '비용', value: '무료' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'MPL-2.0 (브라우저) / BSD-3-Clause (tor)',
    pros: ['로그를 믿어야 하는 중앙 운영자가 없어서 상용 VPN보다 구조적으로 안전해요.', '차단 지역용 브리지와 Snowflake 같은 우회 수단이 들어 있어요.'],
    catch: ['느려서 영상 스트리밍이나 큰 파일 다운로드에는 안 맞아요.', '공식 iOS용 Tor Browser는 없어요. Tor에서 개인 계정에 로그인하면 익명성도 사라져요.', '일부 서비스는 Tor 출구 IP를 막고, 나라에 따라 쓰는 것 자체가 제한될 수 있어요.'],
    setup: [
      { text: 'torproject.org에서 설치 파일을 받고 서명 검증' },
      { text: '연결이 막히면 설정에서 Snowflake나 브리지 켜기' }
    ],
    links: [{ label: '다운로드', url: 'https://www.torproject.org/download/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'i2p', name: 'I2P', url: 'https://geti2p.net/', group: 'anon',
    summary: '네트워크 안의 사이트와 서비스용 마늘 라우팅 익명망',
    description: '참여자 모두가 라우터가 돼서 암호화된 터널로 서로 통신하는 분산 익명 네트워크예요. .i2p 사이트, 메일, 토렌트 같은 내부 서비스에 맞춰져 있고, 일반 웹으로 나가는 아웃프록시는 제한적이에요. Java 구현과 C++ 구현(i2pd)이 있어요.',
    pricing: 'open-source', tags: ['익명', '마늘 라우팅', '분산', 'P2P'],
    specs: [
      { label: '구조', value: '터널 기반 분산 라우팅' },
      { label: '구현', value: 'Java I2P, i2pd (C++)' },
      { label: '주 용도', value: '네트워크 내부 서비스 (.i2p)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: '퍼블릭 도메인 및 여러 라이선스 혼합 (i2pd는 BSD-3-Clause)',
    pros: ['토렌트 같은 P2P를 네트워크 안에서 익명으로 쓸 수 있어요.', '쓸수록 네트워크에 기여하는 구조예요.'],
    catch: ['일반 웹 서핑용이 아니고, 처음 연결한 뒤 안정되기까지 시간이 걸려요.', 'Tor보다 이용자도 연구도 적어요.'],
    links: [{ label: '다운로드', url: 'https://geti2p.net/en/download' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'psiphon', name: 'Psiphon', url: 'https://psiphon.ca/', group: 'anon',
    summary: '검열 우회가 목적인 무료 프록시, 광고로 운영돼요',
    description: '캐나다 Psiphon Inc.가 2006년부터 운영하는 검열 우회 도구예요. 여러 터널 방식을 자동으로 바꿔 가며 차단을 피해요. 공식 FAQ에서 감사와 소스 코드 공개를 안내해요. 익명 도구가 아니라 막힌 사이트에 접근하기 위한 도구예요.',
    pricing: 'freemium', tags: ['검열 우회', '무료', '광고', '자동 프로토콜'],
    specs: [
      { label: '목적', value: '검열 우회' },
      { label: '운영', value: 'Psiphon Inc. (캐나다)' },
      { label: '지원', value: 'Windows, Android, iOS' },
      { label: '무료 방식', value: '광고 지원' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'Android', 'iOS'], openSource: true, license: 'GPL-3.0',
    pros: ['계정 없이 설치하면 바로 연결되고, 차단된 환경에서도 연결이 잘 돼요.', '소스 코드와 감사 정보를 공개해요.'],
    catch: ['광고가 붙고 속도가 느린 편이에요. 빠른 서버는 유료예요.', '운영사가 연결 메타데이터를 다루니까 익명성이 목적이면 Tor가 나아요.'],
    links: [{ label: '공식 FAQ', url: 'https://psiphon.ca/en/faq.html' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'lantern', name: 'Lantern', url: 'https://lantern.io/en', group: 'anon',
    summary: '검열 지역은 무제한, 그 밖에는 하루 약 244MB 무료',
    description: '비영리가 만든 오픈소스 검열 우회 앱이에요. 공식 지원 문서에 따르면 무료 플랜은 하루 약 244MB고, 넘으면 약 128 Kbit/s로 느려져요. 이란, 러시아, 벨라루스에서는 무료도 무제한이에요. 감사 결과를 공식 사이트에 공개한다고 밝혀요.',
    pricing: 'freemium', tags: ['검열 우회', '오픈소스', '일 한도', '비영리'],
    specs: [
      { label: '무료 한도', value: '일 약 244MB (초과 시 약 128 Kbit/s)' },
      { label: '무제한 지역', value: '이란, 러시아, 벨라루스' },
      { label: 'Pro', value: '최대 5대, 서버 선택, 광고 차단' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: true, license: 'GPL-3.0',
    pros: ['차단 지역에서는 무료로 무제한이고 코드도 공개돼 있어요.', '주요 플랫폼 앱이 다 있어요.'],
    catch: ['한국에서는 일 한도가 걸려서 일상용으로는 부족해요.', '서버 선택은 Pro에서만 돼요.'],
    links: [{ label: '무료 한도 안내', url: 'https://lantern.io/pricing' }],
    featured: false, checked: '2026-11'
  },

  {
    id: 'tailscale-personal', name: 'Tailscale (Personal)', url: 'https://tailscale.com/pricing', group: 'mesh',
    summary: '내 기기를 WireGuard 메시로 묶는 개인 무료 플랜',
    description: 'Personal 플랜은 무료고, 사용자 기기 수 제한이 없고 최대 6명까지 쓸 수 있어요. 집이나 VPS를 exit node로 지정하면 어디서든 그 회선으로 인터넷을 쓰는 개인 VPN으로도 써요. 클라이언트는 오픈소스고 조정 서버는 Tailscale이 운영해요.',
    pricing: 'freemium', tags: ['WireGuard', 'Exit node', '메시', 'SSH'],
    specs: [
      { label: '사용자', value: '최대 6명' },
      { label: '기기', value: '사용자 기기 무제한' },
      { label: 'ACL 그룹', value: '최대 3개' },
      { label: 'Exit node', value: '지원 (개인 VPN 용도)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'CLI'], openSource: false,
    pros: ['NAT 뒤에 있는 기기끼리도 설정 없이 직접 연결돼요.', 'exit node로 집 회선을 해외에서 VPN처럼 쓸 수 있어요.'],
    catch: ['로그인에 Google, GitHub 같은 외부 계정이 필요하고 조정 서버는 Tailscale 소유예요.', '전부 직접 운영하고 싶으면 Headscale 같은 대안이 있어요.'],
    setup: [
      { text: '서버에 설치하고 로그인', code: 'curl -fsSL https://tailscale.com/install.sh | sh\nsudo tailscale up --advertise-exit-node' },
      { text: '관리 콘솔에서 exit node를 승인하고 다른 기기에서 지정', code: 'tailscale set --exit-node=<exit-node-ip>' }
    ],
    links: [{ label: 'Exit node 문서', url: 'https://tailscale.com/kb/1103/exit-nodes' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'zerotier-personal', name: 'ZeroTier (Personal)', url: 'https://www.zerotier.com/pricing/', group: 'mesh',
    summary: '가상 이더넷으로 기기를 잇는 개인 무료 10대',
    description: 'Personal 플랜은 비상업 용도로 기기 10대, 네트워크 1개까지 무료예요. 계층 2 가상 네트워크를 만들어서 게임 LAN이나 원격 접속에 쓸 수 있어요. 지원은 커뮤니티 위주고 CLI, UI, 웹훅을 줘요.',
    pricing: 'freemium', tags: ['가상 LAN', '메시', '비상업', '이더넷'],
    specs: [
      { label: '기기', value: '10대' },
      { label: '네트워크', value: '1개' },
      { label: '관리자', value: '1명' },
      { label: '용도', value: '비상업 개인용' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'CLI'], openSource: false,
    pros: ['이더넷 수준으로 연결돼서 LAN 게임 같은 용도에 호환성이 좋아요.', '자체 컨트롤러를 둘 수 있어요.'],
    catch: ['개인 무료는 기기 10대, 네트워크 1개고 상업적 이용은 유료예요.', '핵심 코드는 MPL-2.0이지만 일부는 소스만 공개된 비자유 라이선스(BSL)라 완전한 오픈소스는 아니에요.'],
    links: [{ label: '요금제', url: 'https://www.zerotier.com/pricing/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'netbird', name: 'NetBird', url: 'https://netbird.io/', group: 'mesh',
    summary: '오픈소스 WireGuard 메시, 클라우드 무료 5명 100대',
    description: 'NetBird 클라우드 Free 플랜은 최대 5명, 기기 100대까지 무료예요. P2P 암호화, 접근 제어, 비공개 DNS, SSH, 라우팅을 줘요. 서버를 직접 깔아 운영하는 셀프호스팅도 돼요.',
    pricing: 'freemium', tags: ['WireGuard', '메시', '셀프호스팅', '접근 제어'],
    specs: [
      { label: '무료 사용자', value: '최대 5명' },
      { label: '무료 기기', value: '100대' },
      { label: '기능', value: '접근 제어, DNS, SSH, 라우트' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'Docker'], openSource: true, license: 'BSD-3-Clause (서버 구성요소는 AGPL-3.0)',
    pros: ['무료 한도(100대)가 넉넉하고 자체 서버로도 돌릴 수 있어요.', '코드가 공개돼 있어서 Tailscale 대안으로 자주 꼽혀요.'],
    catch: ['무료 플랜은 5명까지고 SSO 같은 기능은 유료예요.', '셀프호스팅은 관리 서버와 로그인 공급자를 직접 운영해야 해요.'],
    links: [{ label: '요금제', url: 'https://netbird.io/pricing' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'headscale', name: 'Headscale', url: 'https://headscale.net/', group: 'mesh',
    summary: 'Tailscale 조정 서버를 내 서버로 대체하는 오픈소스',
    description: 'Tailscale의 비공개 조정 서버를 오픈소스로 다시 구현한 프로젝트예요. 공식 Tailscale 클라이언트를 그대로 쓰면서 로그인과 키 관리만 내 서버로 가져올 수 있어요. 개인이나 소규모 단일 tailnet용이에요.',
    pricing: 'open-source', tags: ['Tailscale 호환', '셀프호스팅', '메시', 'WireGuard'],
    specs: [
      { label: '범위', value: '단일 tailnet 지향' },
      { label: '클라이언트', value: '공식 Tailscale 클라이언트' },
      { label: '배포', value: '단일 바이너리, Docker' }
    ],
    requirements: { card: null, phone: null, account: false }, platforms: ['Linux', 'Docker', 'CLI'], openSource: true, license: 'BSD-3-Clause',
    pros: ['제어 서버까지 전부 내 소유라 외부 계정이 필요 없어요.', '쓰던 Tailscale 앱을 그대로 써요.'],
    catch: ['Tailscale 공식 프로젝트가 아니라서 일부 기능은 지원이 안 될 수 있어요.', '서버 운영, 업데이트, 백업을 직접 해야 해요.'],
    setup: [
      { text: '공식 문서대로 서버에 설치하고 사용자 만들기', code: 'headscale users create me' },
      { text: '클라이언트에서 서버 주소를 지정해 로그인', code: 'tailscale up --login-server https://<your-headscale-domain>' }
    ],
    links: [{ label: '문서', url: 'https://headscale.net/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'nebula', name: 'Nebula', url: 'https://github.com/slackhq/nebula', group: 'mesh',
    summary: 'Slack이 만든 인증서 기반 오버레이 네트워크',
    description: '각 노드가 인증 기관(CA)이 서명한 인증서를 갖고 서로 직접 연결하는 오버레이 네트워크예요. 중앙 로그인 서버 대신 연결을 중개하는 lighthouse 노드만 공인 IP로 두면 돼요. 전부 직접 운영하는 메시가 필요할 때 맞아요.',
    pricing: 'open-source', tags: ['메시', '인증서', '셀프호스팅', 'Noise 프로토콜'],
    specs: [
      { label: '인증', value: '자체 CA 인증서' },
      { label: '중개', value: 'Lighthouse (공인 IP 필요)' },
      { label: '지원', value: 'Linux, Windows, macOS, iOS, Android 등' }
    ],
    requirements: { card: null, phone: null, account: false }, platforms: ['Linux', 'Windows', 'macOS', 'Android', 'iOS', 'CLI'], openSource: true, license: 'MIT',
    pros: ['외부 서비스 없이 인증서만으로 접근을 제어해요.', '큰 규모에서 검증된 설계예요.'],
    catch: ['UI가 없어서 인증서 발급과 설정 파일을 직접 관리해야 해요.', 'lighthouse로 쓸 공인 IP 서버가 1대 필요해요.'],
    setup: [
      { text: 'CA와 호스트 인증서 만들기', code: 'nebula-cert ca -name "my-net"\nnebula-cert sign -name "host1" -ip "192.168.100.1/24"' },
      { text: '각 노드에 설정 파일을 두고 실행', code: 'nebula -config /etc/nebula/config.yml' }
    ],
    links: [{ label: '문서', url: 'https://nebula.defined.net/docs/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'firezone', name: 'Firezone', url: 'https://www.firezone.dev/pricing', group: 'mesh',
    summary: '최대 6명까지 무료인 WireGuard 기반 접근 제어',
    description: 'WireGuard 기반의 제로 트러스트 원격 접속 서비스예요. Starter 플랜은 카드 없이 최대 6명과 서비스 계정 10개까지 무료예요. 리소스 단위로 접근 정책을 정하고 이메일이나 OpenID Connect로 로그인해요.',
    pricing: 'freemium', tags: ['WireGuard', '제로 트러스트', '접근 제어', '소규모 팀'],
    specs: [
      { label: '무료 사용자', value: '최대 6명' },
      { label: '서비스 계정', value: '10개' },
      { label: '인증', value: '이메일, OpenID Connect' },
      { label: '기능', value: '감사 로그, REST API, 게이트웨이 장애 조치' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: false, license: '클라이언트 Apache-2.0 / 포털 Elastic License 2.0',
    pros: ['카드 없이 소규모 팀의 사내 서비스 접근을 리소스별로 나눌 수 있어요.', '무료에도 감사 로그와 API가 들어 있어요.'],
    catch: ['전체 트래픽을 보내는 풀터널 라우팅은 Team 플랜(연 $50/인)부터예요.', '포털은 Elastic License라서 완전한 오픈소스가 아니에요.', '무료는 커뮤니티 지원뿐이에요.'],
    links: [{ label: '요금제', url: 'https://www.firezone.dev/pricing' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'twingate-starter', name: 'Twingate Starter', url: 'https://www.twingate.com/pricing', group: 'mesh',
    summary: '5명까지 무료인 홈랩, 소규모 팀용 원격 접속',
    description: '사내망이나 홈랩에 안전하게 접속하게 해 주는 제로 트러스트 서비스예요. Starter 플랜은 무료로 최대 5명까지 쓰고 macOS, Windows, Linux, iOS, Android를 지원해요. 스플릿 터널링과 조건부 접근 제어가 들어 있어요.',
    pricing: 'freemium', tags: ['제로 트러스트', '홈랩', '스플릿 터널링', '접근 제어'],
    specs: [
      { label: '무료 사용자', value: '최대 5명' },
      { label: '기능', value: '스플릿 터널링, 조건부 접근' },
      { label: '지원 OS', value: 'macOS, Windows, Linux, iOS, Android' },
      { label: '유료 시작', value: 'Home $15/월 (7명), Teams 인당 $5/월' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: false,
    pros: ['포트 개방 없이 집이나 사무실 서비스에 접속할 수 있어요.', '무료 플랜에도 스플릿 터널링과 접근 제어가 있어요.'],
    catch: ['서비스는 클로즈드 소스고 Twingate 클라우드에 의존해요.', '무료는 5명까지고 서비스 계정, exit network, 기기 상태 검사는 유료예요.'],
    links: [{ label: '요금제', url: 'https://www.twingate.com/pricing' }],
    featured: false, checked: '2026-11'
  }
]);
