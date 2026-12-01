OpenAtlas.add('vpn', [
  {
    id: 'proton-vpn-free', name: 'Proton VPN Free', url: 'https://protonvpn.com/free-vpn', group: 'vpn',
    summary: '데이터·속도 제한과 광고가 없는 거의 유일한 무료 VPN',
    description: '스위스 Proton이 운영하며 무료 플랜에도 데이터 제한, 속도 제한, 광고가 없다고 공식 페이지에서 밝힙니다. 노로그 정책은 Securitum의 연례 외부 감사를 받아 왔고, Proton은 2026년 보고서로 5년 연속 통과했다고 발표했습니다. 앱 코드는 공개돼 있고 서버 국가는 앱이 자동으로 배정합니다.',
    pricing: 'freemium', tags: ['노로그 감사', '무제한 데이터', '광고 없음', '스위스', '오픈소스 앱'],
    specs: [
      { label: '데이터', value: '무제한 (속도 제한 없음)' },
      { label: '동시 기기', value: '1대' },
      { label: '노로그 감사', value: 'Securitum, 2022~2026 매년' },
      { label: '관할', value: '스위스' },
      { label: '광고', value: '없음' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: true, license: 'GPL-3.0 (앱)',
    pros: ['무료인데도 데이터 한도와 광고가 없고 앱이 오픈소스입니다.', '매년 외부 감사를 공개하며 스위스 개인정보 보호법 아래에 있습니다.', '가입에 전화번호나 카드가 필요하지 않습니다.'],
    catch: ['동시 접속은 1대뿐이며 서버 국가를 직접 고를 수 없습니다.', 'P2P, 스트리밍 해제, NetShield 광고 차단, Secure Core는 유료 기능입니다.', '유료 전용 서버보다 혼잡해 속도가 들쭉날쭉할 수 있습니다.'],
    setup: [
      { text: 'protonvpn.com에서 무료 계정을 만들고 앱을 설치합니다.' },
      { text: '로그인한 뒤 빠른 연결(Quick Connect)을 누릅니다.' }
    ],
    links: [{ label: '노로그 감사 안내', url: 'https://protonvpn.com/blog/no-logs-audit' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'windscribe-free', name: 'Windscribe Free', url: 'https://windscribe.com/features/use-for-free', group: 'vpn',
    summary: '월 10GB, 10개국, 기기 수 무제한인 무료 플랜',
    description: '이메일을 인증하면 월 10GB, 이메일 없이 가입하면 월 2GB를 받으며 서버는 10개국입니다. 기기 수 제한이 없고 데스크톱 앱 소스가 공개돼 있습니다. 활동 로그를 남기지 않는다고 밝히며 외부 감사를 받았다고 안내합니다.',
    pricing: 'freemium', tags: ['월 10GB', '기기 무제한', '오픈소스 앱', '이메일 선택'],
    specs: [
      { label: '데이터', value: '월 10GB (이메일 인증 시), 미인증 2GB' },
      { label: '서버 국가', value: '10개국' },
      { label: '동시 기기', value: '무제한' },
      { label: '광고', value: '없음' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: true,
    pros: ['이메일 없이도 가입할 수 있고 기기 수 제한이 없습니다.', '무료 서버 10개국 중에서 직접 고를 수 있습니다.'],
    catch: ['월 한도를 넘으면 연결이 끊기며 한도는 매달 초기화됩니다.', '무료 서버 10개국에 홍콩이 포함되어 있어 관할 선택에 주의가 필요합니다.', '캐나다 법인이라 Five Eyes 국가 관할입니다.'],
    setup: [
      { text: '앱을 설치하고 계정을 만든 뒤 이메일을 인증해 한도를 10GB로 올립니다.' }
    ],
    links: [{ label: '요금제', url: 'https://windscribe.com/features/use-for-free' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'privadovpn-free', name: 'PrivadoVPN Free', url: 'https://privadovpn.com/free-vpn/', group: 'vpn',
    summary: '월 10GB를 속도 제한 없이 쓰는 무료 VPN, 기기 무제한',
    description: '무료 플랜은 매달 10GB를 제한 없는 속도로 제공하고 기기 수 제한이 없다고 공식 페이지에서 안내합니다. 광고가 없고 WireGuard와 OpenVPN을 지원합니다. 노로그를 표방하지만 독립 감사 보고서는 찾을 수 없습니다.',
    pricing: 'freemium', tags: ['월 10GB', '기기 무제한', '광고 없음', 'WireGuard'],
    specs: [
      { label: '데이터', value: '월 10GB (초기화 30일)' },
      { label: '동시 기기', value: '무제한' },
      { label: '프로토콜', value: 'WireGuard, OpenVPN' },
      { label: '노로그 감사', value: '공개된 보고서 없음' },
      { label: '광고', value: '없음' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Android', 'iOS'], openSource: false,
    pros: ['월 10GB가 제한 속도 없이 제공되어 스트리밍 시험에도 쓸 수 있습니다.', '무료 서버 위치를 직접 선택할 수 있습니다.'],
    catch: ['독립 노로그 감사 결과가 공개돼 있지 않아 로그 정책은 회사의 주장에 의존합니다.', '10GB를 다 쓰면 다음 초기화까지 연결이 제한됩니다.'],
    links: [{ label: '공식 무료 VPN 페이지', url: 'https://privadovpn.com/free-vpn/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'hide-me-free', name: 'hide.me Free', url: 'https://hide.me/en/free-vpn', group: 'vpn',
    summary: '가입 없이 쓰는 무제한 데이터 무료 VPN, 기기 1대',
    description: '공식 페이지는 가입 없이 쓸 수 있고 데이터 제한과 광고가 없으며 무료도 24시간 지원한다고 안내합니다. 서버 위치는 8곳이고 동시에 1대만 연결할 수 있습니다. 시스템이 사용자 데이터를 저장할 수 없다는 독립 감사를 받았다고 밝힙니다.',
    pricing: 'freemium', tags: ['무제한 데이터', '가입 불필요', '광고 없음', '노로그'],
    specs: [
      { label: '데이터', value: '무제한' },
      { label: '서버 위치', value: '8곳 (유료 92곳 이상)' },
      { label: '동시 기기', value: '1대' },
      { label: '광고', value: '없음' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Android', 'iOS'], openSource: false,
    pros: ['가입 없이 설치만으로 쓸 수 있고 데이터가 무제한입니다.', '무료 사용자도 24시간 지원을 받습니다.'],
    catch: ['무료는 속도가 유료보다 제한됩니다.', '동시 접속이 1대로 제한되고 서버 위치가 8곳뿐입니다.', '말레이시아 기반 회사이며 감사 보고서는 회사 사이트에서 공개합니다.'],
    links: [{ label: '공식 무료 VPN 페이지', url: 'https://hide.me/en/free-vpn' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'adguard-vpn-free', name: 'AdGuard VPN Free', url: 'https://adguard-vpn.com/en/free-vpn.html', group: 'vpn',
    summary: '월 3GB, 광고 차단 DNS를 겸하는 오픈 프로토콜 VPN',
    description: '월 3GB를 무료로 제공하며 추가 활동으로 더 받을 수 있다고 안내합니다. 자체 개발한 TrustTunnel 프로토콜은 오픈소스이고 Windows, Mac, 모바일과 브라우저 확장을 지원합니다. 같은 회사의 광고 차단과 함께 쓰기 좋습니다.',
    pricing: 'freemium', tags: ['월 3GB', '광고 차단', 'TrustTunnel', '브라우저 확장'],
    specs: [
      { label: '데이터', value: '월 3GB' },
      { label: '서버 위치', value: '4곳 이상' },
      { label: '동시 기기', value: '2대' },
      { label: '프로토콜', value: 'TrustTunnel (오픈소스)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Android', 'iOS', 'Linux'], openSource: false,
    pros: ['DNS 수준 광고·추적기 차단이 함께 동작합니다.', '앱에서 특정 사이트만 VPN을 타게 하는 제외 목록을 쓸 수 있습니다.'],
    catch: ['월 3GB라 상시 사용에는 부족합니다.', '무료 서버 위치가 적습니다.'],
    links: [{ label: '공식 무료 VPN 페이지', url: 'https://adguard-vpn.com/en/free-vpn.html' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'tunnelbear-free', name: 'TunnelBear Free', url: 'https://www.tunnelbear.com/pricing', group: 'vpn',
    summary: '월 2GB, 가볍게 써 보는 곰 캐릭터 VPN',
    description: '무료 플랜은 월 2GB의 시험·간단 사용용입니다. 2026년 1월부터 무료 사용자는 국가를 직접 고를 수 없고 무작위로 배정됩니다. 연례 보안 감사를 받고 결과를 공개한다고 회사가 밝히지만, 캐나다 회사이며 McAfee 소속입니다.',
    pricing: 'freemium', tags: ['월 2GB', '초보용', '공개 감사'],
    specs: [
      { label: '데이터', value: '월 2GB' },
      { label: '국가 선택', value: '불가 (무작위 배정)' },
      { label: '동시 기기', value: '무제한 (계정당)' },
      { label: '보안 감사', value: '연 1회 공개 (회사 주장)' },
      { label: '관할', value: '캐나다' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Android', 'iOS'], openSource: false,
    pros: ['설정이 거의 없어 처음 쓰는 사람도 바로 연결합니다.', '공개된 보안 감사 이력이 있습니다.'],
    catch: ['2GB는 하루 이틀이면 소진됩니다.', '2026년 1월 이후 무료 사용자는 국가 선택과 스플릿 터널링을 쓸 수 없습니다.'],
    links: [{ label: '요금제 페이지', url: 'https://www.tunnelbear.com/pricing' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'cloudflare-warp', name: 'Cloudflare WARP (1.1.1.1 앱)', url: 'https://one.one.one.one/', group: 'vpn',
    summary: 'Cloudflare 경유로 암호화하는 무료 앱, 익명성 목적은 아님',
    description: '1.1.1.1 앱의 WARP 모드는 기기 트래픽을 WireGuard 기반으로 Cloudflare 네트워크까지 암호화합니다. 공용 Wi-Fi 보호와 빠른 DNS에 유용하지만 개인정보 보호용 VPN은 아닙니다. 접속하는 사이트는 Cloudflare 출구 IP를 보게 되고 Cloudflare는 요청을 볼 수 있습니다.',
    pricing: 'freemium', tags: ['WireGuard', 'DNS', '공용 Wi-Fi', '무제한'],
    specs: [
      { label: '데이터', value: '무료 사용 제한 없음' },
      { label: '위치 선택', value: '불가 (가까운 Cloudflare 노드)' },
      { label: '프로토콜', value: 'WireGuard 기반 (MASQUE 등 병행)' },
      { label: '유료', value: 'WARP+ (속도 최적화)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: false,
    pros: ['설치만 하면 되고 공용 Wi-Fi에서 트래픽이 암호화됩니다.', '무료 사용 한도가 없습니다.'],
    catch: ['다른 나라 IP로 바꾸는 용도가 아니고 지역 제한 우회가 되지 않습니다.', 'Cloudflare 한 곳이 모든 트래픽을 중계하므로 익명성 도구로 보면 안 됩니다.', '일부 서비스는 WARP를 켜면 접속을 막습니다.'],
    links: [{ label: 'Cloudflare 개인정보 처리방침', url: 'https://www.cloudflare.com/application/privacypolicy/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'opera-browser-vpn', name: 'Opera 브라우저 내장 VPN', url: 'https://www.opera.com/features/free-vpn', group: 'vpn',
    summary: '계정·한도 없는 브라우저 전용 무료 프록시 VPN',
    description: '로그인과 데이터 제한 없이 Opera 브라우저 안에서만 켜지는 VPN입니다. 시스템 전체가 아니라 브라우저 트래픽만 보호하는 프록시 방식이라는 평가가 많습니다. 노로그는 Deloitte 감사를 받았다고 Opera가 밝힙니다.',
    pricing: 'free', tags: ['브라우저 전용', '계정 불필요', '프록시'],
    specs: [
      { label: '데이터', value: '제한 없음' },
      { label: '적용 범위', value: 'Opera 브라우저만' },
      { label: '계정', value: '불필요' },
      { label: '감사', value: 'Deloitte (Opera 주장)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: false,
    pros: ['설정에서 켜기만 하면 되고 별도 앱이 필요 없습니다.', '지역은 아메리카, 유럽, 아시아 중에서 고릅니다.'],
    catch: ['브라우저 밖 앱의 트래픽은 보호되지 않습니다.', '국가를 세부적으로 고를 수 없습니다.', 'Opera 계열 회사는 중국계 컨소시엄이 대주주여서 신뢰 판단에 참고할 만합니다.'],
    links: [{ label: 'Opera VPN 안내', url: 'https://www.opera.com/features/free-vpn' }],
    featured: false, checked: '2026-11'
  },

  {
    id: 'wireguard', name: 'WireGuard', url: 'https://www.wireguard.com/', group: 'selfhost',
    summary: '리눅스 커널에 들어간 가볍고 빠른 VPN 프로토콜',
    description: '코드가 작고 빠른 현대적 VPN 프로토콜로 리눅스 커널에 포함되어 있습니다. 직접 구축하는 개인 VPN과 Tailscale, Proton, Mullvad 등 상용 VPN의 기반이기도 합니다. 설정은 키 한 쌍과 짧은 설정 파일이 전부입니다.',
    pricing: 'open-source', tags: ['프로토콜', '리눅스 커널', '셀프호스팅', '경량'],
    specs: [
      { label: '암호', value: 'ChaCha20-Poly1305, Curve25519' },
      { label: '전송', value: 'UDP' },
      { label: '지원', value: 'Linux, Windows, macOS, Android, iOS' },
      { label: '서버 비용', value: '저렴한 VPS 1대' }
    ],
    requirements: { card: null, phone: null, account: false }, platforms: ['Linux', 'Windows', 'macOS', 'Android', 'iOS', 'CLI'], openSource: true, license: 'GPL-2.0',
    pros: ['설정이 짧고 연결이 빠르며 로밍(와이파이↔LTE)에 강합니다.', '공식 앱이 모든 주요 플랫폼에 있습니다.'],
    catch: ['UDP만 쓰므로 UDP를 막는 네트워크에서는 연결되지 않습니다.', '서버 IP가 고정이라 상용 VPN처럼 IP를 숨기는 효과는 VPS 위치에 한정됩니다.', '기본 설정이 단순해 사용자 관리 UI는 직접 만들거나 wg-easy 같은 도구를 얹어야 합니다.'],
    setup: [
      { text: '서버에 설치하고 키를 만듭니다.', code: 'sudo apt install wireguard\nwg genkey | tee privatekey | wg pubkey > publickey' },
      { text: '/etc/wireguard/wg0.conf를 작성하고 인터페이스를 켭니다.', code: 'sudo wg-quick up wg0' }
    ],
    links: [{ label: '빠른 시작', url: 'https://www.wireguard.com/quickstart/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'wg-easy', name: 'wg-easy', url: 'https://github.com/wg-easy/wg-easy', group: 'selfhost',
    summary: 'WireGuard를 웹 UI로 관리하는 Docker 한 줄 구축 도구',
    description: 'WireGuard 서버와 클라이언트 생성, QR 코드, 사용자 관리를 웹 UI로 제공합니다. v15에서 전면 재작성되어 IPv6, 2단계 인증, CLI가 추가되었고 대부분의 설정이 관리자 화면으로 옮겨졌습니다.',
    pricing: 'open-source', tags: ['WireGuard', 'Docker', '웹 UI', '셀프호스팅'],
    specs: [
      { label: '배포', value: 'Docker / Docker Compose' },
      { label: '현재 버전대', value: 'v15 계열' },
      { label: '기능', value: 'QR 코드, 사용자 관리, 2FA, IPv6' }
    ],
    requirements: { card: null, phone: null, account: false }, platforms: ['Docker', 'Linux', 'Web'], openSource: true, license: 'AGPL-3.0',
    pros: ['설치 후 브라우저에서 클라이언트를 추가하고 QR로 폰에 바로 등록합니다.', '직접 구축 VPN 중 가장 입문이 쉽습니다.'],
    catch: ['v14에서 v15로는 제자리 업그레이드가 되지 않아 새로 설정해야 합니다.', '웹 UI를 인터넷에 그대로 공개하면 위험하므로 HTTPS와 접근 제한이 필요합니다.'],
    setup: [
      { text: '서버에 Docker를 설치하고 공식 문서의 compose 파일을 받습니다.' },
      { text: '컨테이너를 실행한 뒤 관리자 화면에서 클라이언트를 만듭니다.', code: 'docker compose up -d' }
    ],
    links: [{ label: '문서', url: 'https://wg-easy.github.io/wg-easy/latest/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'openvpn', name: 'OpenVPN', url: 'https://openvpn.net/community/', group: 'selfhost',
    summary: 'TCP 443도 되는 오래된 표준, 방화벽 통과에 강한 VPN',
    description: '오래 검증된 오픈소스 VPN으로 UDP와 TCP 모두 쓸 수 있어 방화벽이 엄격한 네트워크에서 유리합니다. 커뮤니티 에디션을 직접 설치해 개인 서버를 만들 수 있고 거의 모든 기기에 클라이언트가 있습니다.',
    pricing: 'open-source', tags: ['프로토콜', 'TCP 443', '셀프호스팅', '레거시 호환'],
    specs: [
      { label: '전송', value: 'UDP, TCP' },
      { label: '암호', value: 'OpenSSL 기반 TLS' },
      { label: '인증', value: '인증서, 사용자/암호' }
    ],
    requirements: { card: null, phone: null, account: false }, platforms: ['Linux', 'Windows', 'macOS', 'Android', 'iOS', 'CLI'], openSource: true, license: 'GPL-2.0',
    pros: ['TCP 443에서 돌릴 수 있어 UDP가 막힌 환경에서도 연결됩니다.', '클라이언트와 문서가 가장 풍부합니다.'],
    catch: ['WireGuard보다 느리고 설정 파일과 PKI가 복잡합니다.', '속도와 배터리 면에서는 WireGuard가 대체로 유리합니다.'],
    setup: [
      { text: '서버에 설치합니다.', code: 'sudo apt install openvpn easy-rsa' },
      { text: '공식 문서에 따라 인증서와 server.conf를 만들고 서비스를 시작합니다.' }
    ],
    links: [{ label: '커뮤니티 문서', url: 'https://community.openvpn.net/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'outline-vpn', name: 'Outline', url: 'https://getoutline.org/', group: 'selfhost',
    summary: 'Shadowsocks 서버를 클릭 몇 번으로 만들어 가족과 공유',
    description: 'Jigsaw(Google)에서 시작한 프로젝트로 Outline Manager가 클라우드 서버에 Shadowsocks 서버를 설치하고 접속 키를 만들어 줍니다. 클라이언트는 Windows, macOS, Linux, Android, iOS를 지원하고 일반 Shadowsocks 서버와도 호환됩니다. 정식 VPN이 아니라 프록시 방식입니다.',
    pricing: 'open-source', tags: ['Shadowsocks', '검열 우회', '셀프호스팅', '접속 키'],
    specs: [
      { label: '프로토콜', value: 'Shadowsocks' },
      { label: '구성', value: 'Manager + Server + Client' },
      { label: '지원 클라이언트', value: 'Windows, macOS, Linux, Android, iOS' }
    ],
    requirements: { card: null, phone: null, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: true, license: 'Apache-2.0',
    pros: ['비전문가도 접속 키만 보내면 가족을 연결할 수 있습니다.', '트래픽이 일반 암호 트래픽처럼 보여 단순한 차단은 잘 피합니다.'],
    catch: ['VPN이 아니라 프록시여서 앱 단위 지원이 클라이언트에 의존합니다.', '저장소가 이전된 적이 있어 오래된 설치 안내는 경로가 달라졌을 수 있습니다.'],
    links: [{ label: '개발자 문서', url: 'https://developers.google.com/outline' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'algo-vpn', name: 'Algo VPN', url: 'https://github.com/trailofbits/algo', group: 'selfhost',
    summary: 'Trail of Bits가 만든 보안 중심 개인 VPN 자동 구축 스크립트',
    description: 'Ansible 스크립트가 클라우드 서버 한 대에 WireGuard와 IPsec VPN을 안전한 기본값으로 구성해 줍니다. 필요한 최소한의 구성만 설치해 공격 표면을 줄이는 것이 목표입니다. 개인 사용자 수십 명 정도를 대상으로 합니다.',
    pricing: 'open-source', tags: ['WireGuard', 'IPsec', 'Ansible', '셀프호스팅'],
    specs: [
      { label: '프로토콜', value: 'WireGuard, IPsec' },
      { label: '도구', value: 'Ansible 기반' },
      { label: '대상 서버', value: 'Ubuntu 서버 (클라우드/기존 서버)' }
    ],
    requirements: { card: null, phone: null, account: false }, platforms: ['CLI', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['안전한 기본값으로 구성되어 직접 보안 설정을 고민할 일이 줄어듭니다.', '여러 클라우드 제공자에 자동 배포를 지원합니다.'],
    catch: ['명령줄과 Ansible에 익숙해야 하고 GUI 관리 화면이 없습니다.', '사용자 추가·삭제는 스크립트를 다시 실행하는 방식입니다.'],
    setup: [
      { text: '저장소를 받아 의존성을 설치합니다.', code: 'git clone https://github.com/trailofbits/algo.git\ncd algo' },
      { text: '안내에 따라 설정 파일을 채우고 설치 스크립트를 실행합니다.', code: './algo' }
    ],
    links: [{ label: '저장소', url: 'https://github.com/trailofbits/algo' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'amnezia-vpn', name: 'Amnezia VPN', url: 'https://amnezia.org/en', group: 'selfhost',
    summary: '내 서버에 설치하는 검열 우회 VPN, 무료 서비스도 있음',
    description: '앱이 SSH로 서버에 접속해 VPN을 자동 설치해 주는 오픈소스 클라이언트입니다. WireGuard를 변형해 탐지를 어렵게 한 AmneziaWG 프로토콜을 제공합니다. 앱에는 차단이 심한 국가를 위한 무료 서비스(Amnezia Free)도 있습니다.',
    pricing: 'freemium', tags: ['AmneziaWG', '검열 우회', '셀프호스팅', '오픈소스'],
    specs: [
      { label: '프로토콜', value: 'AmneziaWG, WireGuard, OpenVPN 등' },
      { label: '감사', value: '7ASecurity, 2022·2024·2025' },
      { label: 'Amnezia Free', value: '최대 8 Mbps, 위치 선택 불가' },
      { label: '자체 서버', value: '무료 (앱이 자동 설치)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: true, license: 'GPL-3.0',
    pros: ['IP와 SSH 정보만 넣으면 앱이 서버를 구성합니다.', '독립 보안 감사를 받았다고 공식 사이트가 밝힙니다.'],
    catch: ['무료 서비스는 차단이 심한 국가 사용자를 위한 것이며 속도와 위치 선택에 제한이 있습니다.', 'AmneziaWG는 표준 WireGuard 서버와 호환되지 않습니다.'],
    links: [{ label: '공식 사이트', url: 'https://amnezia.org/en' }],
    featured: false, checked: '2026-11'
  },

  {
    id: 'tor-browser', name: 'Tor Browser', url: 'https://www.torproject.org/', group: 'anon',
    summary: '3중 릴레이로 IP를 숨기는 가장 검증된 무료 익명 브라우저',
    description: '트래픽을 세 개의 자원봉사 릴레이로 중계해 접속 대상과 출발지를 분리하는 익명 네트워크용 브라우저입니다. 비영리 Tor Project가 개발하고 15.x 버전이 Windows, macOS, Linux, Android용으로 제공됩니다. 지문 추적을 줄이도록 모든 사용자가 비슷한 브라우저 환경을 갖게 합니다.',
    pricing: 'open-source', tags: ['익명', '양파 라우팅', '검열 우회', '브라우저'],
    specs: [
      { label: '구조', value: '3홉 릴레이 (Tor 네트워크)' },
      { label: '현재 버전대', value: 'Tor Browser 15.x' },
      { label: '검열 우회', value: 'Snowflake, obfs4 브리지' },
      { label: '비용', value: '무료' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'MPL-2.0 / BSD-3-Clause',
    pros: ['어떤 상용 VPN보다 로그 신뢰 문제가 구조적으로 작습니다.', '차단 지역용 브리지와 Snowflake 같은 우회 수단을 내장합니다.'],
    catch: ['속도가 느리고 영상 스트리밍이나 대용량 다운로드에는 맞지 않습니다.', '공식 iOS용 Tor Browser는 없고 Tor 위에서 개인 계정에 로그인하면 익명성이 사라집니다.', '일부 서비스는 Tor 출구 IP를 차단하며, 국가에 따라 사용 자체가 제한되거나 감시 대상이 될 수 있어 현지 법을 알아야 합니다.'],
    setup: [
      { text: 'torproject.org에서 설치 파일을 받아 서명을 검증합니다.' },
      { text: '연결이 막히면 설정에서 Snowflake 또는 브리지를 켭니다.' }
    ],
    links: [{ label: '다운로드', url: 'https://www.torproject.org/download/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'i2p', name: 'I2P', url: 'https://geti2p.net/', group: 'anon',
    summary: '네트워크 안의 사이트·서비스에 특화된 마늘 라우팅 익명망',
    description: 'I2P는 참여자 모두가 라우터가 되어 암호화된 터널로 서로 통신하는 분산 익명 네트워크입니다. .i2p 사이트, 메일, 토렌트 같은 내부 서비스에 최적화되어 있고 일반 웹 접속용 아웃프록시는 제한적입니다. Java 구현과 C++ 구현(i2pd)이 있습니다.',
    pricing: 'open-source', tags: ['익명', '마늘 라우팅', '분산', 'P2P'],
    specs: [
      { label: '구조', value: '터널 기반 분산 라우팅' },
      { label: '구현', value: 'Java I2P, i2pd (C++)' },
      { label: '주 용도', value: '네트워크 내부 서비스 (.i2p)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true,
    pros: ['토렌트 같은 P2P를 네트워크 안에서 익명으로 쓸 수 있습니다.', '내가 쓸수록 네트워크에 기여하는 구조입니다.'],
    catch: ['일반 웹 서핑용이 아니며 처음 연결 후 통합까지 시간이 걸립니다.', 'Tor보다 이용자와 연구 규모가 작습니다.'],
    links: [{ label: '다운로드', url: 'https://geti2p.net/en/download' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'psiphon', name: 'Psiphon', url: 'https://psiphon.ca/', group: 'anon',
    summary: '검열 우회에 특화된 무료 프록시, 광고 지원 방식',
    description: '캐나다 Psiphon Inc.가 2006년부터 운영하는 검열 우회 도구로, 여러 터널 방식을 자동 전환해 차단을 피합니다. 공식 FAQ에서 감사와 소스 코드 공개를 안내합니다. 익명 도구가 아니라 접근 차단을 넘기 위한 것입니다.',
    pricing: 'freemium', tags: ['검열 우회', '무료', '광고', '자동 프로토콜'],
    specs: [
      { label: '목적', value: '검열 우회' },
      { label: '운영', value: 'Psiphon Inc. (캐나다)' },
      { label: '지원', value: 'Windows, Android, iOS' },
      { label: '무료 방식', value: '광고 지원' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'Android', 'iOS'], openSource: true,
    pros: ['계정 없이 설치하면 바로 연결되고 차단 환경에서 연결 성공률이 높습니다.', '소스 코드와 감사 정보를 공개합니다.'],
    catch: ['광고가 붙고 속도가 느린 편이며 고속 서버는 유료입니다.', '운영사가 연결 메타데이터를 다루므로 익명성이 목적이면 Tor가 낫습니다.'],
    links: [{ label: '공식 FAQ', url: 'https://psiphon.ca/en/faq.html' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'lantern', name: 'Lantern', url: 'https://lantern.io/en', group: 'anon',
    summary: '검열 지역에는 무제한, 그 외 하루 약 244MB를 주는 오픈소스 VPN',
    description: '비영리가 만든 오픈소스 검열 우회 앱으로 공식 지원 문서는 무료 플랜이 하루 약 244MB이며 초과하면 약 128 Kbit/s로 느려진다고 안내합니다. 이란, 러시아, 벨라루스에서는 무료도 데이터가 무제한입니다. 감사 결과를 공식 사이트에 공개한다고 밝힙니다.',
    pricing: 'freemium', tags: ['검열 우회', '오픈소스', '일 한도', '비영리'],
    specs: [
      { label: '무료 한도', value: '일 약 244MB (초과 시 약 128 Kbit/s)' },
      { label: '무제한 지역', value: '이란, 러시아, 벨라루스' },
      { label: 'Pro', value: '최대 5대, 서버 선택, 광고 차단' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: true,
    pros: ['차단 지역에서는 무료 무제한이고 코드가 공개되어 있습니다.', '모든 주요 플랫폼 앱이 있습니다.'],
    catch: ['한국에서는 일 한도가 있어 일상용으로는 부족합니다.', '서버 선택은 Pro에서만 됩니다.'],
    links: [{ label: '무료 한도 안내', url: 'https://support.lantern.io/en/support/solutions/articles/156000385078-free-tier-data-cap' }],
    featured: false, checked: '2026-11'
  },

  {
    id: 'tailscale-personal', name: 'Tailscale (Personal)', url: 'https://tailscale.com/pricing', group: 'mesh',
    summary: '내 기기를 WireGuard 메시로 묶는 개인 무료 플랜',
    description: 'Personal 플랜은 무료이며 사용자 기기 수 제한이 없고 최대 6명의 사용자까지 쓸 수 있습니다. 집이나 VPS를 exit node로 지정하면 어디서든 그 회선으로 인터넷을 쓰는 개인 VPN으로도 쓸 수 있습니다. 클라이언트는 오픈소스이고 조정 서버는 Tailscale이 운영합니다.',
    pricing: 'freemium', tags: ['WireGuard', 'Exit node', '메시', 'SSH'],
    specs: [
      { label: '사용자', value: '최대 6명' },
      { label: '기기', value: '사용자 기기 무제한' },
      { label: 'ACL 그룹', value: '최대 3개' },
      { label: 'Exit node', value: '지원 (개인 VPN 용도)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'CLI'], openSource: false,
    pros: ['NAT 뒤 기기끼리도 설정 없이 직접 연결됩니다.', 'exit node로 집 회선을 해외 여행 중 VPN으로 쓸 수 있습니다.'],
    catch: ['로그인에 Google, GitHub 등 외부 계정이 필요하고 조정 서버는 Tailscale 소유입니다.', '완전 자체 구축을 원하면 Headscale 같은 대안이 있습니다.'],
    setup: [
      { text: '서버에 설치하고 로그인합니다.', code: 'curl -fsSL https://tailscale.com/install.sh | sh\nsudo tailscale up --advertise-exit-node' },
      { text: '관리 콘솔에서 exit node를 승인한 뒤 다른 기기에서 지정합니다.', code: 'tailscale set --exit-node=<exit-node-ip>' }
    ],
    links: [{ label: 'Exit node 문서', url: 'https://tailscale.com/kb/1103/exit-nodes' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'zerotier-personal', name: 'ZeroTier (Personal)', url: 'https://www.zerotier.com/pricing/', group: 'mesh',
    summary: '가상 이더넷 네트워크로 기기를 연결, 개인 무료 10대',
    description: 'Personal 플랜은 비상업 용도로 기기 10대와 네트워크 1개까지 무료입니다. 계층 2 가상 네트워크를 만들어 게임 LAN이나 원격 접속에 쓸 수 있습니다. 커뮤니티 지원이며 CLI와 UI, 웹훅을 제공합니다.',
    pricing: 'freemium', tags: ['가상 LAN', '메시', '비상업', '이더넷'],
    specs: [
      { label: '기기', value: '10대' },
      { label: '네트워크', value: '1개' },
      { label: '관리자', value: '1명' },
      { label: '용도', value: '비상업 개인용' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'CLI'], openSource: false,
    pros: ['이더넷 수준 연결이라 LAN 게임 등에 호환성이 높습니다.', '자체 컨트롤러를 둘 수 있는 구조입니다.'],
    catch: ['개인 무료는 기기 10대, 네트워크 1개이며 상업적 이용은 유료입니다.', '일부 구성 요소는 BSL 라이선스라 완전한 오픈소스가 아닙니다.'],
    links: [{ label: '요금제', url: 'https://www.zerotier.com/pricing/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'netbird', name: 'NetBird', url: 'https://netbird.io/', group: 'mesh',
    summary: '오픈소스 WireGuard 메시, 클라우드 무료 5명·100대',
    description: 'NetBird 클라우드 Free 플랜은 최대 5명, 기기 100대까지 무료입니다. P2P 암호화, 접근 제어, 비공개 DNS, SSH, 라우팅을 제공합니다. 서버를 직접 설치하는 셀프호스팅도 지원합니다.',
    pricing: 'freemium', tags: ['WireGuard', '메시', '셀프호스팅', '접근 제어'],
    specs: [
      { label: '무료 사용자', value: '최대 5명' },
      { label: '무료 기기', value: '100대' },
      { label: '기능', value: '접근 제어, DNS, SSH, 라우트' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'Docker'], openSource: true,
    pros: ['무료 한도(100대)가 넉넉하고 자체 서버로도 돌릴 수 있습니다.', '코드가 공개된 점에서 Tailscale 대안으로 자주 꼽힙니다.'],
    catch: ['무료 플랜은 5명까지이며 SSO 등은 유료입니다.', '셀프호스팅은 관리 서버와 로그인 공급자를 직접 운영해야 합니다.'],
    links: [{ label: '요금제', url: 'https://netbird.io/pricing' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'headscale', name: 'Headscale', url: 'https://headscale.net/', group: 'mesh',
    summary: 'Tailscale 조정 서버를 내 서버에서 대체하는 오픈소스',
    description: 'Tailscale의 클로즈드 조정 서버를 오픈소스로 다시 구현한 프로젝트입니다. 공식 Tailscale 클라이언트를 그대로 쓰면서 로그인과 키 관리를 내 서버로 가져올 수 있습니다. 개인 또는 소규모 단일 tailnet용입니다.',
    pricing: 'open-source', tags: ['Tailscale 호환', '셀프호스팅', '메시', 'WireGuard'],
    specs: [
      { label: '범위', value: '단일 tailnet 지향' },
      { label: '클라이언트', value: '공식 Tailscale 클라이언트' },
      { label: '배포', value: '단일 바이너리, Docker' }
    ],
    requirements: { card: null, phone: null, account: false }, platforms: ['Linux', 'Docker', 'CLI'], openSource: true, license: 'BSD-3-Clause',
    pros: ['제어 서버까지 모두 내 소유라 외부 계정이 필요 없습니다.', '기존 Tailscale 앱을 그대로 씁니다.'],
    catch: ['Tailscale 공식 프로젝트가 아니며 일부 기능은 지원되지 않을 수 있습니다.', '서버 운영, 업데이트, 백업을 직접 해야 합니다.'],
    setup: [
      { text: '공식 문서에 따라 서버에 설치하고 사용자를 만듭니다.', code: 'headscale users create me' },
      { text: '클라이언트에서 서버 주소를 지정해 로그인합니다.', code: 'tailscale up --login-server https://<your-headscale-domain>' }
    ],
    links: [{ label: '문서', url: 'https://headscale.net/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'nebula', name: 'Nebula', url: 'https://github.com/slackhq/nebula', group: 'mesh',
    summary: 'Slack이 만든 인증서 기반 오버레이 네트워크, 중앙 서버 최소화',
    description: 'Slack이 만든 오버레이 네트워크로 각 노드가 인증 기관(CA)이 서명한 인증서를 가지고 서로 직접 연결합니다. 중앙 로그인 서버 대신 연결을 중개하는 lighthouse 노드만 공인 IP로 두면 됩니다. 완전히 직접 운영하는 메시가 필요할 때 적합합니다.',
    pricing: 'open-source', tags: ['메시', '인증서', '셀프호스팅', 'Noise 프로토콜'],
    specs: [
      { label: '인증', value: '자체 CA 인증서' },
      { label: '중개', value: 'Lighthouse (공인 IP 필요)' },
      { label: '지원', value: 'Linux, Windows, macOS, iOS, Android 등' }
    ],
    requirements: { card: null, phone: null, account: false }, platforms: ['Linux', 'Windows', 'macOS', 'Android', 'iOS', 'CLI'], openSource: true, license: 'MIT',
    pros: ['외부 서비스 의존 없이 인증서만으로 접근 제어가 됩니다.', '큰 규모에서 검증된 설계입니다.'],
    catch: ['UI가 없고 인증서 발급과 설정 파일을 직접 관리해야 합니다.', '공인 IP를 가진 서버 1대가 lighthouse로 필요합니다.'],
    setup: [
      { text: 'CA와 호스트 인증서를 만듭니다.', code: 'nebula-cert ca -name "my-net"\nnebula-cert sign -name "host1" -ip "192.168.100.1/24"' },
      { text: '각 노드에 설정 파일을 배치하고 실행합니다.', code: 'nebula -config /etc/nebula/config.yml' }
    ],
    links: [{ label: '문서', url: 'https://nebula.defined.net/docs/' }],
    featured: false, checked: '2026-11'
  }
]);
