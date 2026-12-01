OpenAtlas.add('password', [
  {
    id: 'bitwarden', name: 'Bitwarden (Free)', url: 'https://bitwarden.com/pricing/', group: 'cloud',
    summary: '비밀번호와 기기 수 무제한, 패스키까지 무료인 오픈소스',
    description: '무료 계정도 비밀번호 개수와 기기 수에 제한이 없어요. 패스키 저장과 사용, 메모·카드·신원 정보, Bitwarden Send, 암호화 내보내기도 돼요. 다른 사용자 1명과 항목을 공유할 수 있고 브라우저 확장, 모바일, 데스크톱 앱이 전부 무료예요. 클라이언트와 서버 코드가 공개돼 있고 매년 외부 보안 감사를 받아요.',
    pricing: 'freemium', tags: ['동기화', '패스키', '오픈소스', '셀프호스팅', '크로스플랫폼'],
    specs: [
      { label: '동기화 방식', value: 'Bitwarden 클라우드 (EU 서버 선택 가능, 셀프호스팅 가능)' },
      { label: '암호화', value: 'AES-256, 종단간 암호화 (PBKDF2 또는 Argon2id로 키 생성)' },
      { label: '패스키', value: '무료에서 저장·사용 지원' },
      { label: '감사', value: 'Cure53 등 외부 업체가 매년 수행, 2025년 브라우저 확장·코어 앱 감사 보고서 공개' },
      { label: '무료 한도', value: '비밀번호·기기 무제한, 공유는 1명까지' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'iOS', 'Android', 'CLI'], openSource: true, license: 'GPL-3.0 (클라이언트)',
    pros: ['무료 한도가 사실상 없어서 개인이 쓰기엔 유료가 필요 없어요.', '코드가 공개돼 있고 감사 보고서도 매년 올라와요.'],
    catch: ['내장 인증 코드(TOTP) 생성, 보안 점검 리포트, 파일 첨부는 Premium(연 $19.80) 기능이에요.', '마스터 비밀번호를 잊으면 Bitwarden도 복구해 줄 수 없어요.'],
    setup: [
      { text: 'bitwarden.com에서 무료 계정을 만들고 마스터 비밀번호 정하기' },
      { text: '브라우저 확장과 모바일 앱을 깔고 같은 계정으로 로그인' },
      { text: '쓰던 관리자에서 내보낸 파일을 웹 보관함의 가져오기 메뉴로 불러오기' }
    ],
    links: [{ label: '보안 감사·인증 문서', url: 'https://bitwarden.com/help/is-bitwarden-audited/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'proton-pass', name: 'Proton Pass (Free)', url: 'https://proton.me/pass/pricing', group: 'cloud',
    summary: '로그인 무제한에 이메일 별칭 10개까지 주는 스위스 관리자',
    description: '무료 플랜에서 로그인, 메모, 카드를 무제한으로 저장하고 기기 수 제한 없이 패스키도 써요. 이메일 주소를 숨겨 주는 Hide-my-email 별칭도 10개까지 무료예요. 앱과 확장 프로그램 코드가 공개돼 있고 Cure53 감사 보고서도 볼 수 있어요.',
    pricing: 'freemium', tags: ['동기화', '패스키', '이메일 별칭', '오픈소스', '스위스'],
    specs: [
      { label: '동기화 방식', value: 'Proton 계정 클라우드 (자동 동기화)' },
      { label: '암호화', value: '종단간 암호화, AES-256-GCM 기반' },
      { label: '패스키', value: '모든 기기에서 지원 (무료 포함)' },
      { label: '감사', value: 'Cure53이 2023년 모바일 앱·확장·API 감사, 전체 보고서 공개' },
      { label: '무료 한도', value: '로그인 무제한, 숨은 이메일 별칭 10개, 저장 공간 1 GB' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: true, license: 'GPL-3.0',
    pros: ['가입하는 사이트마다 다른 이메일 별칭을 쓸 수 있어요.', '요금 페이지 기준으로 카드 없이 무료로 시작해요.'],
    catch: ['내장 2FA 인증기, 보관함 공유, 파일 첨부, 별칭 무제한은 유료(Pass Plus)예요.', 'Proton 계정 로그인이 필요하고 오프라인 전용으로 쓰는 앱은 아니에요.'],
    setup: [
      { text: 'Proton 계정을 만들고 Proton Pass 앱이나 브라우저 확장 설치' },
      { text: '쓰던 관리자의 CSV 같은 파일을 가져오기 메뉴로 불러오기' }
    ],
    links: [{ label: 'Proton Pass 오픈소스 감사 글', url: 'https://proton.me/blog/pass-open-source-security-audit' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'vaultwarden', name: 'Vaultwarden', url: 'https://github.com/dani-garcia/vaultwarden', group: 'cloud',
    summary: 'Bitwarden 앱 그대로 쓰는 가벼운 자체 서버',
    description: 'Rust로 만든 Bitwarden 호환 서버예요. 공식 Bitwarden 앱과 확장을 그대로 연결해서 쓸 수 있어요. 자원을 적게 먹어서 소형 VPS나 NAS에 Docker로 올리기 좋아요. Bitwarden 본사와는 별개인 커뮤니티 프로젝트예요.',
    pricing: 'open-source', tags: ['셀프호스팅', 'Docker', '오픈소스', '동기화', '패스키'],
    specs: [
      { label: '동기화 방식', value: '직접 운영하는 서버 (Docker 등)' },
      { label: '암호화', value: 'Bitwarden 클라이언트 측 종단간 암호화(AES-256)를 그대로 사용' },
      { label: '패스키', value: 'Bitwarden 클라이언트의 패스키 저장 사용' },
      { label: '감사', value: '자체 외부 감사 보고서는 없음 (코드 공개, 클라이언트는 Bitwarden 감사 대상)' },
      { label: '비용', value: '소프트웨어 무료, 서버 비용만 부담' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['데이터를 내 서버에만 두고 Bitwarden의 모든 앱을 쓸 수 있어요.', '유료 기능인 TOTP, 첨부 파일 같은 것도 서버 쪽 제한 없이 써요.'],
    catch: ['백업, 업데이트, HTTPS 인증서, 서버 보안을 전부 직접 책임져야 해요.', 'Bitwarden 공식 지원 대상이 아니고 서버 구현은 외부 감사를 받지 않았어요.'],
    setup: [
      { text: 'Docker로 컨테이너 실행', code: 'docker run -d --name vaultwarden -v /vw-data/:/data/ -p 80:80 vaultwarden/server:latest' },
      { text: '앞단에 리버스 프록시로 HTTPS를 붙이고, Bitwarden 앱에서 서버 URL을 내 주소로 바꿔 로그인' }
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/dani-garcia/vaultwarden' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'google-password-manager', name: 'Google 비밀번호 관리자', url: 'https://passwords.google.com/', group: 'cloud',
    summary: 'Chrome과 Android에 들어 있는 무료 관리자, 패스키 동기화 지원',
    description: 'Google 계정으로 로그인하면 Chrome과 Android에서 비밀번호와 패스키를 알아서 저장하고 동기화해요. 패스키는 종단간 암호화로 백업되고, 새 기기에서는 PIN이나 화면 잠금으로 복원해요. 따로 설치할 게 없어서 가장 간편해요.',
    pricing: 'free', tags: ['동기화', '패스키', '내장', 'Chrome', '구글'],
    specs: [
      { label: '동기화 방식', value: 'Google 계정 클라우드 (Chrome, Android, iOS용 Chrome)' },
      { label: '암호화', value: '비밀번호는 전송·저장 시 암호화, 온디바이스 암호화를 켜면 구글도 열 수 없음. 패스키는 종단간 암호화' },
      { label: '패스키', value: '동기화 지원 (GPM PIN 사용)' },
      { label: '감사', value: '별도 공개 감사 보고서 없음 (Google 자체 보안 검토)' },
      { label: '비용', value: '무료, 한도 없음' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: false,
    pros: ['설치도 설정도 거의 필요 없고 Android 자동 완성과 잘 맞아요.', '패스키가 Android, Windows, macOS, Linux의 Chrome끼리 동기화돼요.'],
    catch: ['Google 계정과 Chrome에 묶이고, 온디바이스 암호화를 직접 켜지 않으면 구글이 복호화할 수 있는 방식이에요.', '내보내기와 가져오기는 평문 CSV라서 다룰 때 조심해야 해요.'],
    setup: [
      { text: 'Chrome에서 Google 계정으로 로그인하고 동기화 켜기' },
      { text: '설정의 비밀번호 관리자에서 온디바이스 암호화 켜기' }
    ],
    links: [{ label: '온디바이스 암호화 안내', url: 'https://support.google.com/accounts/answer/11350823' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'apple-passwords', name: 'Apple 암호 (Passwords 앱)', url: 'https://support.apple.com/en-us/120758', group: 'cloud',
    summary: 'iOS 18과 macOS에 들어 있는 무료 관리자, 인증 코드도 지원',
    description: 'iOS 18, iPadOS 18, macOS Sequoia부터 별도 앱으로 나온 비밀번호 관리자예요. 비밀번호, 패스키, 인증 코드, Wi-Fi 암호를 한곳에서 관리해요. iCloud 키체인으로 Apple 기기끼리 동기화하고 가족과 공유 그룹도 만들 수 있어요. Windows에서는 iCloud for Windows와 브라우저 확장으로 써요.',
    pricing: 'free', tags: ['동기화', '패스키', '내장', 'Apple', '인증 코드'],
    specs: [
      { label: '동기화 방식', value: 'iCloud 키체인 (Apple 기기, Windows는 iCloud 앱+확장)' },
      { label: '암호화', value: '종단간 암호화' },
      { label: '패스키', value: '저장·동기화 지원' },
      { label: '감사', value: '별도 공개 감사 보고서 없음' },
      { label: '비용', value: '무료 (iCloud 기본 용량 안에서 사용)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['iOS', 'macOS', 'Windows'], openSource: false,
    pros: ['Apple 기기에서 설정이 가장 쉽고 인증 코드(TOTP) 생성까지 무료로 들어 있어요.', '패스키와 비밀번호 공유 그룹을 지원해요.'],
    catch: ['Android 앱이 없고 Windows는 Chrome, Edge 확장 수준이에요. Linux는 지원하지 않아요.', 'Apple 계정에 묶여서 다른 관리자로 옮기려면 내보내기 파일을 거쳐야 해요.'],
    setup: [
      { text: '설정에서 iCloud 키체인(암호 및 키체인) 켜기' },
      { text: '설정의 일반, 자동 완성 및 암호에서 암호와 패스키 자동 완성 켜기' }
    ],
    links: [{ label: '공식 안내', url: 'https://support.apple.com/en-us/120758' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'edge-password-manager', name: 'Microsoft Edge 비밀번호 관리자', url: 'https://www.microsoft.com/edge/features/passkeys', group: 'cloud',
    summary: 'Edge에 들어 있는 무료 관리자, 패스키 동기화도 지원',
    description: 'Edge 브라우저에 들어 있는 Microsoft Password Manager예요. 비밀번호와 패스키를 저장하고 Microsoft 계정으로 동기화해요. 2025년 8월에 Microsoft Authenticator의 자동 완성이 끝나면서 이쪽이 그 역할을 이어받았어요. 휴대폰에서는 Edge를 자동 완성 공급자로 지정해서 써요.',
    pricing: 'free', tags: ['동기화', '패스키', '내장', 'Edge', 'Microsoft'],
    specs: [
      { label: '동기화 방식', value: 'Microsoft 계정 (Edge 로그인 시)' },
      { label: '패스키', value: '저장·동기화 지원 (2025년 11월 도입, PIN 사용)' },
      { label: '비용', value: '무료, 브라우저 기능' },
      { label: '감사', value: '별도 공개 감사 보고서 없음' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: false,
    pros: ['Windows 사용자는 따로 깔 게 없고 Edge 기반이라 Chrome 확장도 같이 써요.', 'Microsoft 계정만 있으면 비용이 들지 않아요.'],
    catch: ['패스키 동기화는 Windows에서 먼저 시작했고, Microsoft 문서는 이후 iOS와 Android까지 안내하지만 지원 범위는 계속 바뀌고 있어요.', '별도 커스텀 기본 암호(Custom Primary Password) 옵션은 단계적으로 없어지는 중이에요.'],
    setup: [
      { text: 'Edge에 Microsoft 계정으로 로그인하고 동기화에서 비밀번호 켜기' },
      { text: '휴대폰은 설정의 자동 완성에서 Edge 지정' }
    ],
    links: [{ label: 'Edge 패스키 안내', url: 'https://www.microsoft.com/edge/features/passkeys' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'firefox-password-manager', name: 'Firefox 비밀번호 관리자', url: 'https://support.mozilla.org/kb/using-primary-password-sync', group: 'cloud',
    summary: 'Firefox에 들어 있는 무료 관리자, 기본 암호로 잠글 수 있어요',
    description: 'Firefox가 저장해 주는 로그인 정보를 Firefox 계정으로 동기화해요. 데스크톱에서 기본 암호(Primary Password)를 켜면 저장된 비밀번호를 그 암호 없이는 못 열어요. Sync는 전송과 서버 저장 때 따로 암호화하고, 기기 안의 암호화는 기본 암호가 맡아요.',
    pricing: 'free', tags: ['동기화', '내장', 'Firefox', '오픈소스', '기본 암호'],
    specs: [
      { label: '동기화 방식', value: 'Firefox 계정 Sync (선택)' },
      { label: '기기 잠금', value: '기본 암호(Primary Password), 기기별 설정' },
      { label: '비용', value: '무료' },
      { label: '감사', value: '별도 공개 감사 보고서는 이 항목에서 다루지 않음' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: true, license: 'MPL-2.0 (Firefox)',
    pros: ['계정 없이도 쓰고, 동기화할 때만 Firefox 계정을 만들면 돼요.', 'Firefox 안에서 바로 되고 광고나 유료 단계가 없어요.'],
    catch: ['기본 암호는 기기마다 따로 설정해야 하고 동기화되지 않아요.', '모바일 Firefox는 기본 암호 대신 기기 자체 보안에 기대요.', '비밀번호를 잊어서 계정 암호를 재설정하면 다시 동기화할 때까지 Sync 데이터에 접근할 수 없어요.'],
    setup: [
      { text: '설정의 개인정보 및 보안에서 기본 암호 사용 켜기' },
      { text: '동기화가 필요하면 Firefox 계정으로 로그인하고 로그인 정보 항목 켜기' }
    ],
    links: [{ label: 'Primary Password와 Sync', url: 'https://support.mozilla.org/kb/using-primary-password-sync' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'nordpass-free', name: 'NordPass (Free)', url: 'https://nordpass.com/', group: 'cloud',
    summary: 'XChaCha20 암호화, 무료는 한 번에 한 기기만 로그인',
    description: '무료 플랜은 비밀번호를 무제한 저장하고 패스키도 쓸 수 있어요. 다만 한 번에 한 기기에서만 로그인돼요. 다른 기기에 로그인하면 쓰던 기기는 로그아웃돼요. 주로 한 대만 쓰는 사람한테 맞아요.',
    pricing: 'freemium', tags: ['동기화', '패스키', 'XChaCha20', '기기 제한'],
    specs: [
      { label: '동기화 방식', value: 'NordPass 클라우드 (무료는 활성 기기 1대)' },
      { label: '암호화', value: 'XChaCha20 기반 종단간 암호화' },
      { label: '패스키', value: '플랜과 무관하게 지원' },
      { label: '감사', value: 'Cure53이 감사했다고 공식 홍보 (2020년 감사 이력)' },
      { label: '무료 한도', value: '비밀번호 무제한, 동시 로그인 기기 1대' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: false,
    pros: ['저장 개수 제한이 없고 화면이 단순해요.', '최신 암호 방식인 XChaCha20을 써요.'],
    catch: ['무료는 동시에 한 기기만 로그인돼서 PC와 폰을 같이 쓰기엔 안 맞아요.', '코드가 공개돼 있지 않고 데이터 유출 모니터링 같은 건 유료예요.'],
    setup: [
      { text: 'nordpass.com에서 무료 계정을 만들고 앱이나 확장 설치' }
    ],
    links: [{ label: 'NordPass 공식 사이트', url: 'https://nordpass.com/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'lastpass-free', name: 'LastPass (Free)', url: 'https://www.lastpass.com/pricing', group: 'cloud',
    summary: '무료는 컴퓨터 또는 모바일 중 한 종류만, 2022년 유출 이력',
    description: '무료 플랜은 컴퓨터와 모바일 중 한 종류의 기기에서만 쓰고 기본 관리 기능만 줘요. 2022년에 개발 환경이 뚫려 소스코드가 유출됐고, 이어서 고객 보관함 백업이 클라우드 저장소에서 복사됐다고 회사가 공지했어요. 보관함 내용은 암호화돼 있었지만 사이트 주소 같은 건 평문이었어요.',
    pricing: 'freemium', tags: ['동기화', '기기 제한', '유출 이력'],
    specs: [
      { label: '동기화 방식', value: 'LastPass 클라우드 (무료는 기기 종류 1개)' },
      { label: '암호화', value: '제로 지식 모델, 클라이언트 측 암호화' },
      { label: '감사', value: '정기 외부 감사를 받는다고 공개하나, 2022년 유출 사건이 있었음' },
      { label: '무료 한도', value: '기기 종류 1개, 기본 기능' },
      { label: '2022 사건', value: '8월 소스코드 유출, 12월 고객 보관함 백업 복사 공지' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'iOS', 'Android'], openSource: false,
    pros: ['사용자가 많아서 대부분의 사이트와 가져오기 도구가 호환돼요.', '컴퓨터 한 종류만 쓴다면 기본 기능이 단순하게 돌아가요.'],
    catch: ['2022년 사건으로 보관함 백업이 유출돼서, 당시 마스터 비밀번호가 약했다면 무차별 대입 위험이 있었어요.', '무료는 PC와 폰을 같이 못 써요. 새로 시작한다면 Bitwarden 같은 대안이 나아요.'],
    setup: [
      { text: '무료 계정을 만들 때 쓸 기기 종류(컴퓨터 또는 모바일)를 신중하게 고르기' }
    ],
    links: [{ label: '2022년 사고 공지', url: 'https://blog.lastpass.com/2022/12/notice-of-recent-security-incident/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'enpass-free', name: 'Enpass (Free)', url: 'https://www.enpass.io/pricing/', group: 'cloud',
    summary: '보관함을 내 클라우드에 두는 관리자, 무료는 25개까지',
    description: 'Enpass는 보관함을 Enpass 서버가 아니라 iCloud, Google Drive, OneDrive, Dropbox 같은 내 클라우드에 둬요. Free 플랜은 평생 무료지만 항목 25개, 보관함 1개까지예요. 25개를 넘으면 Premium(연 $23.99)이 필요해요.',
    pricing: 'freemium', tags: ['동기화', '내 클라우드', '패스키', '항목 제한'],
    specs: [
      { label: '무료 한도', value: '항목 25개, 보관함 1개' },
      { label: '저장 위치', value: '내 클라우드 (Enpass 서버 아님)' },
      { label: '기능', value: '비밀번호 생성, 자동 완성, 가져오기 25개까지' },
      { label: 'Premium', value: '연 $23.99 (할인 전 공식 가격)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: false,
    pros: ['Enpass 서버에 데이터가 올라가지 않아요.', '계정 없이 시작할 수 있어요.'],
    catch: ['무료는 25개까지라서 대부분의 사람한테는 맛보기예요.', '보안 대시보드, 내장 인증기, 문서 보관, 유출 모니터링은 무료에 없어요.', '앱 코드는 공개돼 있지 않아요.'],
    setup: [
      { text: 'enpass.io에서 앱을 받아 보관함 만들기' },
      { text: '쓸 클라우드 계정을 연결해 기기끼리 동기화' }
    ],
    links: [{ label: '요금제', url: 'https://www.enpass.io/pricing/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'keeper-free', name: 'Keeper (Free)', url: 'https://www.keepersecurity.com/personal.html', group: 'cloud',
    summary: '무료는 모바일 1대, 10개 항목까지만',
    description: 'Keeper의 무료 플랜은 모바일 기기 1대에서 비밀번호와 패스키 10개까지 저장해요. 신원과 결제 정보는 그 기기에만 저장하고 2단계 인증을 지원해요. 웹 보관함, 브라우저 확장, 기기 간 동기화를 쓰려면 Keeper Unlimited(연 $42.99)가 필요해요.',
    pricing: 'freemium', tags: ['동기화', '모바일', '항목 제한', '체험'],
    specs: [
      { label: '무료 한도', value: '모바일 1대, 비밀번호·패스키 10개' },
      { label: '무료 기능', value: '신원·결제 정보 로컬 저장, 2단계 인증' },
      { label: 'Unlimited', value: '연 $42.99 (기기·동기화 무제한)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['iOS', 'Android'], openSource: false,
    pros: ['모바일 한 대만 쓰는 가벼운 용도는 무료로 충분해요.', '체험판이 끝나면 무료 플랜으로 돌아가고 데이터는 남아요.'],
    catch: ['무료는 모바일 1대, 항목 10개라 실제로 쓰기엔 빠듯해요.', '웹 보관함, 데스크톱, 브라우저 확장은 유료예요.', '코드는 공개돼 있지 않아요.'],
    links: [{ label: '요금제', url: 'https://www.keepersecurity.com/personal.html' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'passbolt-ce', name: 'Passbolt Community Edition', url: 'https://www.passbolt.com/pricing', group: 'cloud',
    summary: '사용자 수 제한 없는 팀용 자체 서버, OpenPGP 기반',
    description: 'Community Edition은 AGPL 라이선스라서 사용자 수 제한 없이 직접 서버를 세울 수 있는 팀용 비밀번호 관리자예요. 개인, 공유 폴더, 그룹, 권한 관리, 브라우저 확장, CLI, API를 써요. 팀 계정 공유를 스프레드시트나 메신저에서 옮기고 싶을 때 좋아요.',
    pricing: 'open-source', tags: ['팀', '셀프호스팅', '오픈소스', 'OpenPGP', 'API'],
    specs: [
      { label: '동기화 방식', value: '직접 운영하는 서버, 브라우저 확장·앱으로 접속' },
      { label: '암호화', value: 'OpenPGP 종단간 암호화' },
      { label: '무료 한도', value: '사용자 무제한 (Community Edition)' },
      { label: '유료 기능', value: 'SSO, LDAP, 계정 복구, 활동 로그는 Pro' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Linux', 'Docker', 'CLI'], openSource: true, license: 'AGPL-3.0',
    pros: ['팀과 그룹 단위 공유, 권한 관리가 무료에 들어 있어요.', '오픈 API와 CLI로 자동화할 수 있어요.'],
    catch: ['서버 설치, 백업, 보안 업데이트를 직접 책임져야 해요.', 'SSO와 활동 로그 같은 관리 기능은 Pro(사용자당 월 $4.9, 최소 10명)부터예요.'],
    setup: [
      { text: '공식 문서의 Docker나 패키지 설치 가이드로 서버 올리기' },
      { text: '관리자 계정을 만들고 팀원 초대' }
    ],
    links: [{ label: '공식 사이트', url: 'https://www.passbolt.com/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'psono-ce', name: 'Psono Community Edition', url: 'https://www.psono.com/', group: 'cloud',
    summary: '무료 자체 서버 팀용 관리자, 웹과 모바일과 확장 제공',
    description: 'Psono는 웹 보관함, 브라우저 확장, 모바일 앱이 있는 오픈소스 셀프호스팅 비밀번호 관리자예요. Community Edition은 무료고 YubiKey, TOTP, Duo 같은 다중 인증과 패스키를 지원해요. 팀 공유가 필요하고 서버를 직접 굴릴 수 있을 때 쓸 만해요.',
    pricing: 'open-source', tags: ['팀', '셀프호스팅', '오픈소스', '패스키'],
    specs: [
      { label: '동기화 방식', value: '직접 운영하는 서버' },
      { label: '암호화', value: '클라이언트 측 종단간 암호화' },
      { label: '패스키', value: '지원' },
      { label: '무료 한도', value: 'Community Edition 무료' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Android', 'iOS', 'Docker', 'Linux'], openSource: true,
    pros: ['팀 공유와 여러 다중 인증 방식을 무료 에디션에서 써요.', '웹, 확장, 모바일 앱이 다 있어요.'],
    catch: ['서버 운영과 백업은 직접 해야 해요.', 'Bitwarden보다 사용자도 문서도 적어요.'],
    setup: [
      { text: '공식 문서의 Docker 설치 가이드로 서버를 올리고 관리자 계정 만들기' }
    ],
    links: [{ label: '공식 사이트', url: 'https://www.psono.com/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'keepassxc', name: 'KeePassXC', url: 'https://keepassxc.org/', group: 'local',
    summary: '오프라인 파일 기반, 패스키와 TOTP까지 되는 데스크톱 표준',
    description: 'KeePass 데이터베이스(.kdbx)를 쓰는 크로스플랫폼 오픈소스 관리자예요. 서버 없이 파일 하나에 다 저장하고, 브라우저 연동, TOTP, SSH 에이전트, 패스키 저장을 지원해요. 2023년 외부 컨설턴트의 감사를 받았고 2025년에는 프랑스 ANSSI의 1단계 보안 인증(2.7.9, Windows 10)을 받았어요.',
    pricing: 'open-source', tags: ['로컬', 'KeePass', '패스키', 'TOTP', '오프라인'],
    specs: [
      { label: '동기화 방식', value: '없음, 파일을 Syncthing·클라우드 폴더 등으로 직접 동기화' },
      { label: '암호화', value: 'AES-256, ChaCha20, Twofish, KDF는 Argon2' },
      { label: '패스키', value: '지원 (2.7.7부터)' },
      { label: '감사', value: '2023년 Zaur Molotnikov 감사(2.7.4), 2025년 ANSSI 1단계 인증(2.7.9)' },
      { label: '무료 한도', value: '완전 무료, 제한 없음' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-2.0 / GPL-3.0',
    pros: ['데이터가 내 파일에만 있어서 계정 유출이나 서비스 종료 걱정이 없어요.', '키 파일, YubiKey 같은 여러 잠금 해제 방식을 써요.'],
    catch: ['동기화는 직접 구성해야 하고 충돌 파일이 생길 수 있어요.', '공식 모바일 앱이 없어서 모바일은 KeePassDX, Strongbox 같은 호환 앱을 써야 해요.'],
    setup: [
      { text: 'keepassxc.org에서 설치 파일을 받아 새 데이터베이스 만들기' },
      { text: '.kdbx 파일을 Syncthing이나 클라우드 폴더에 두고 모바일 앱에서 같은 파일 열기' }
    ],
    links: [{ label: '2023 감사 보고서 공지', url: 'https://launchpad.net/keepassxc/+announcement/54004' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'keepassdx', name: 'KeePassDX', url: 'https://github.com/Kunzisoft/KeePassDX', group: 'local',
    summary: 'Android용 오픈소스 KeePass 앱, 자동 완성 지원',
    description: 'Android용 KeePass(.kdbx) 호환 앱이에요. 자동 완성 서비스, 생체 인식 잠금 해제, 패스키 저장을 지원해요. 광고와 추적이 없고 데이터베이스는 내 기기와 내가 고른 동기화 방식으로만 다뤄요. KeePassXC와 같은 파일을 같이 쓰는 구성이 흔해요.',
    pricing: 'open-source', tags: ['로컬', 'KeePass', 'Android', '패스키', '오프라인'],
    specs: [
      { label: '동기화 방식', value: '없음, 파일을 클라우드·Syncthing 등으로 직접 동기화' },
      { label: '암호화', value: 'AES, ChaCha20, Twofish (KDBX 4의 Argon2 KDF 사용 가능)' },
      { label: '패스키', value: '지원' },
      { label: '감사', value: '공개된 외부 감사 보고서 없음' },
      { label: '무료 한도', value: '코어 기능 무료 (일부 부가 기능은 후원 시 개방)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android'], openSource: true, license: 'GPL-3.0',
    pros: ['KeePassXC 데이터베이스를 그대로 모바일에서 써요.', '계정도 서버도 필요 없어요.'],
    catch: ['Android 전용이라 iOS에서는 못 써요.', '동기화를 직접 구성해야 하고, 개인 개발 프로젝트라 감사 보고서가 없어요.'],
    setup: [
      { text: 'F-Droid나 Google Play에서 설치하고 .kdbx 파일을 열거나 새로 만들기' },
      { text: '설정에서 자동 완성 서비스를 KeePassDX로 지정' }
    ],
    links: [{ label: '공식 사이트', url: 'https://www.keepassdx.com/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'strongbox', name: 'Strongbox', url: 'https://strongboxsafe.com/', group: 'local',
    summary: 'iOS와 macOS용 KeePass 앱, 90일 Pro 체험 가능',
    description: 'iPhone, iPad, Mac에서 KeePass 데이터베이스를 여는 오픈소스 앱이에요. 기본 기능은 무료예요. Pro는 App Store에서 구독이나 평생 라이선스로 팔고 90일 무료 체험이 있어요. App Store 설명에는 패스키 지원과 Face ID, Touch ID 잠금 해제가 소개돼 있어요.',
    pricing: 'freemium', tags: ['로컬', 'KeePass', 'iOS', 'macOS', '패스키'],
    specs: [
      { label: '동기화 방식', value: '없음, iCloud Drive·Dropbox 등 파일 동기화' },
      { label: '지원 형식', value: 'KeePass 1(KDB), KeePass 2(KDBX 3.1/4.0), Password Safe 3' },
      { label: '패스키', value: '지원 (App Store 소개)' },
      { label: '유료', value: 'Pro 월 $2.99, 연 $24.99, 평생 $99.99 (스토어 표기)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['iOS', 'macOS'], openSource: true, license: 'Apache-2.0',
    pros: ['Apple 기기에서 KeePass 데이터베이스를 쓰는 대표 앱이에요.', '90일 Pro 체험이 있어서 결제 전에 써 볼 수 있어요.'],
    catch: ['Touch ID, PIN 잠금 같은 편의 기능 일부가 Pro에 묶여 있어요.', '공식 감사 보고서는 찾지 못했어요.'],
    setup: [
      { text: 'App Store에서 Strongbox를 깔고 .kdbx 파일을 불러오거나 새로 만들기' }
    ],
    links: [{ label: 'App Store', url: 'https://apps.apple.com/app/id897283731' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'keepassium', name: 'KeePassium', url: 'https://keepassium.com/', group: 'local',
    summary: 'iOS용 오픈소스 KeePass 앱, 무료는 데이터베이스 1개',
    description: 'iPhone과 iPad에서 KeePass 데이터베이스를 여는 GPL 오픈소스 앱이에요. 무료 플랜은 영원히 무료고 데이터베이스 1개를 써요. Files 앱의 저장소와 개인 클라우드 연결도 돼요. Premium은 데이터베이스 여러 개, YubiKey, 기업용 저장소 연결을 더해 줘요.',
    pricing: 'freemium', tags: ['로컬', 'KeePass', 'iOS', '오픈소스', '오프라인'],
    specs: [
      { label: '동기화 방식', value: '없음, Files 앱·개인 클라우드 연결' },
      { label: '무료 한도', value: '데이터베이스 1개' },
      { label: 'Premium', value: '연 €19.99 또는 평생 €69.99 (공식 가격 페이지)' },
      { label: '요구 사항', value: 'iOS 17 이상' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['iOS', 'macOS'], openSource: true, license: 'GPL-3.0',
    pros: ['데이터베이스 1개면 대부분의 개인에게 충분하고 광고가 없어요.', 'Premium을 1년 낸 뒤 해지해도 그동안 받은 기능은 유지돼요.'],
    catch: ['데이터베이스 여러 개와 YubiKey는 유료예요.', 'Android에서는 못 써요.'],
    setup: [
      { text: 'App Store에서 설치하고 .kdbx 파일 불러오기' }
    ],
    links: [{ label: '무료 한도 안내', url: 'https://keepassium.com/articles/is-keepassium-free/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'pass-password-store', name: 'pass (password-store)', url: 'https://www.passwordstore.org/', group: 'local',
    summary: 'GPG 파일과 git으로 쓰는 유닉스식 CLI 관리자',
    description: '비밀번호 하나가 GPG로 암호화된 파일 하나로 저장되는, 짧은 셸 스크립트 기반 관리자예요. 복사, 이동 같은 표준 명령으로 다루고 git으로 변경 이력과 기기 간 동기화를 처리해요. 커뮤니티가 만든 GUI와 모바일 클라이언트도 많아요.',
    pricing: 'open-source', tags: ['CLI', 'GPG', 'git', '오프라인', '리눅스'],
    specs: [
      { label: '동기화 방식', value: '없음, git 저장소로 직접 동기화' },
      { label: '암호화', value: 'GPG (키 선택에 따라)' },
      { label: '패스키', value: '지원 안 함' },
      { label: '감사', value: '공식 외부 감사 없음' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'macOS', 'CLI'], openSource: true, license: 'GPL-2.0+',
    pros: ['파일 형식이 단순해서 도구가 사라져도 gpg만 있으면 읽을 수 있어요.', 'git과 셸 스크립트에 쉽게 엮여요.'],
    catch: ['GPG 키 관리에 익숙해야 하고 파일 이름(사이트 이름)은 암호화되지 않아요.', '브라우저와 모바일 연동은 서드파티 도구에 기대요.'],
    setup: [
      { text: 'GPG 키를 만들고 저장소 초기화', code: 'pass init <gpg-id>' },
      { text: '비밀번호를 추가하고 꺼내 쓰기', code: 'pass insert example.com && pass -c example.com' }
    ],
    links: [{ label: '공식 사이트', url: 'https://www.passwordstore.org/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'ente-auth', name: 'Ente Auth', url: 'https://ente.io/auth/', group: 'otp',
    summary: '종단간 암호화 클라우드 백업을 무료로 주는 2FA 앱',
    description: 'iOS, Android, 데스크톱, 웹에서 쓰는 오픈소스 인증 코드 앱이에요. 종단간 암호화로 기기끼리 동기화하고 오프라인으로도 써요. 앱 코드가 공개돼 있고 Ente는 2023년 Cure53과 Symbolic Software의 암호 감사, 2025년 CERN 후원 Cure53 감사를 공개했어요.',
    pricing: 'free', tags: ['2FA', '동기화', '오픈소스', '종단간 암호화', '백업'],
    specs: [
      { label: '동기화 방식', value: 'Ente 클라우드 (종단간 암호화), 오프라인 모드 가능' },
      { label: '암호화', value: '종단간 암호화' },
      { label: '감사', value: '2023 Cure53·Symbolic Software, 2025 Cure53 (Photos·Auth 포함)' },
      { label: '무료 한도', value: 'Ente가 Auth를 무료로 유지한다고 명시' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['iOS', 'Android', 'Windows', 'macOS', 'Linux', 'Web'], openSource: true, license: 'AGPL-3.0',
    pros: ['모든 플랫폼에 앱이 있어서 Authy 같은 앱에서 옮겨 오기 좋아요.', '감사 보고서가 공개돼 있어요.'],
    catch: ['동기화를 쓰려면 Ente 계정이 필요해요.', '계정 복구 키를 잃으면 서버에서도 복구할 수 없어요.'],
    setup: [
      { text: '앱을 설치하고 계정을 만들거나 오프라인 모드로 시작' },
      { text: '쓰던 앱에서 내보낸 코드나 QR 가져오기' }
    ],
    links: [{ label: '2023 감사 글', url: 'https://ente.io/blog/cryptography-audit' }, { label: '2025 CERN 후원 감사', url: 'https://ente.com/blog/cern-audit' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'aegis-authenticator', name: 'Aegis Authenticator', url: 'https://getaegis.app/', group: 'otp',
    summary: '계정 없이 쓰는 Android 오픈소스 2FA, 암호화 백업',
    description: 'Android 전용 오픈소스 인증 코드 앱이에요. 볼트를 AES-256-GCM으로 암호화하고 비밀번호는 scrypt로 처리해요. 자동 백업을 원하는 위치에 저장하고, 평문과 암호화 내보내기를 둘 다 지원하며 생체 인식으로 잠금을 풀 수 있어요.',
    pricing: 'open-source', tags: ['2FA', 'Android', '오픈소스', '오프라인', '백업'],
    specs: [
      { label: '동기화 방식', value: '없음, 자동 백업을 원하는 폴더에 저장' },
      { label: '암호화', value: 'AES-256-GCM, scrypt (생체 인식은 Android Keystore)' },
      { label: '감사', value: '공개된 외부 감사 보고서 없음' },
      { label: '무료 한도', value: '완전 무료, 광고 없음' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android'], openSource: true, license: 'GPL-3.0',
    pros: ['계정이 필요 없고 데이터가 기기 안에만 있어요.', '다른 앱의 암호화 백업을 가져오는 지원이 넓어요.'],
    catch: ['iOS와 데스크톱은 지원하지 않아요.', '자동 동기화가 없어서 백업 파일을 직접 관리해야 해요.'],
    setup: [
      { text: 'F-Droid나 Google Play에서 설치' },
      { text: '볼트 비밀번호를 정하고 자동 백업 폴더 지정' }
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/beemdevelopment/Aegis' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'stratum-authenticator', name: 'Stratum (Authenticator Pro)', url: 'https://github.com/stratumauth/app', group: 'otp',
    summary: '암호화 백업, 카테고리, Wear OS까지 되는 Android 2FA',
    description: 'Authenticator Pro에서 이름을 바꾼 Android용 오픈소스 인증 코드 앱이에요. TOTP와 HOTP를 SHA1, SHA256, SHA512로 지원하고 Steam, Yandex, mOTP도 돼요. 암호화 백업, 아이콘, 카테고리, Wear OS 앱이 있어요.',
    pricing: 'open-source', tags: ['2FA', 'Android', '오픈소스', '암호화 백업', 'Wear OS'],
    specs: [
      { label: '지원 방식', value: 'TOTP, HOTP, Steam, Yandex, mOTP' },
      { label: '백업', value: '암호화 백업 지원' },
      { label: '추가', value: 'Wear OS 앱, 카테고리, 아이콘' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android'], openSource: true, license: 'GPL-3.0',
    pros: ['계정 없이 쓰고 코드를 카테고리로 정리할 수 있어요.', '스마트워치에서도 코드를 봐요.'],
    catch: ['Android 전용이에요.', 'F-Droid 공식 저장소가 아니라 IzzyOnDroid 저장소로 받아야 해요.', '공개된 외부 감사 보고서는 찾지 못했어요.'],
    setup: [
      { text: 'Google Play에서 받거나 F-Droid에 IzzyOnDroid 저장소를 추가해 설치' },
      { text: '기존 앱에서 내보낸 백업이나 QR로 계정 옮기기' }
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/stratumauth/app' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'freeotp-plus', name: 'FreeOTP+', url: 'https://github.com/helloworld1/FreeOTPPlus', group: 'otp',
    summary: '인터넷 권한이 아예 없는 오프라인 Android 2FA',
    description: 'Red Hat의 FreeOTP를 이어받아 만든 Android용 오픈소스 인증 코드 앱이에요. INTERNET 권한과 저장소 권한을 요구하지 않고 모든 화면에서 스크린샷을 막아요. 토큰 내보내기는 AES-256-GCM 암호화와 평문 중에 골라요.',
    pricing: 'open-source', tags: ['2FA', 'Android', '오픈소스', '오프라인', '프라이버시'],
    specs: [
      { label: '권한', value: '인터넷·저장소 권한 없음' },
      { label: '내보내기', value: 'AES-256-GCM 암호화 또는 평문, otpauth:// 지원' },
      { label: '잠금', value: '없음, 앱 실행 시 생체·PIN, 토큰 암호화 중 선택' },
      { label: '요구 사항', value: 'Android 7.0 이상' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android'], openSource: true, license: 'Apache-2.0',
    pros: ['네트워크 권한이 없어서 데이터가 밖으로 나갈 길이 없어요.', 'F-Droid, Google Play, GitHub에서 받아요.'],
    catch: ['Android 전용이고 기기 간 자동 동기화가 없어요.', '백업 파일은 직접 옮기고 관리해야 해요.'],
    setup: [
      { text: 'F-Droid나 Google Play에서 설치' },
      { text: '설정에서 잠금 방식을 정하고 QR 코드로 계정 추가' }
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/helloworld1/FreeOTPPlus' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'yubico-authenticator', name: 'Yubico Authenticator', url: 'https://github.com/Yubico/yubioath-flutter', group: 'otp',
    summary: 'YubiKey 안에 2FA 비밀키를 저장하는 앱',
    description: 'YubiKey를 쓰는 사람을 위한 인증 코드 앱이에요. TOTP 같은 OATH 비밀키를 폰이 아니라 YubiKey 안에 하드웨어로 저장해서, 폰을 잃어도 키가 유출되지 않아요. PIN, 지문, 패스키(WebAuthn/FIDO), PIV 설정도 이 앱에서 관리해요.',
    pricing: 'open-source', tags: ['2FA', 'YubiKey', '하드웨어', '오픈소스', '패스키'],
    specs: [
      { label: '필요 조건', value: 'YubiKey (USB 또는 NFC)' },
      { label: '저장 위치', value: 'YubiKey 안' },
      { label: '지원 OS', value: 'Windows, macOS, Linux, Android' },
      { label: '기능', value: 'OATH 코드, PIN, 패스키, PIV 관리' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'Apache-2.0',
    pros: ['비밀키가 YubiKey 밖으로 나오지 않아요.', '네트워크 연결 없이 쓰고 데스크톱에서도 코드를 봐요.'],
    catch: ['앱은 무료지만 YubiKey를 따로 사야 해요.', 'YubiKey가 없으면 코드를 볼 수 없어요.', '키에 저장할 수 있는 코드 개수에는 한계가 있어요.'],
    setup: [
      { text: 'Yubico 사이트나 GitHub에서 앱 받기' },
      { text: 'YubiKey를 연결하고 서비스의 QR 코드로 계정 추가' }
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/Yubico/yubioath-flutter' }],
    featured: false, checked: '2026-11'
  },
  {
    id: '2fas-auth', name: '2FAS Auth', url: 'https://2fas.com/', group: 'otp',
    summary: '계정 없이 쓰는 로컬 우선 2FA, iOS와 Android 무료',
    description: '로컬 우선 인증 코드 앱이에요. 계정 없이 익명으로 쓰고 서버 없이 기기에 데이터를 저장해요. iOS와 Android 네이티브 앱과 브라우저 확장이 있고, 암호 알고리즘은 백서로 공개해요.',
    pricing: 'free', tags: ['2FA', 'iOS', 'Android', '로컬', '브라우저 확장'],
    specs: [
      { label: '동기화 방식', value: '로컬 저장, 클라우드·수동 백업 선택' },
      { label: '암호화', value: '기기 내 암호화, 알고리즘은 암호 백서로 공개' },
      { label: '감사', value: '공개된 외부 감사 보고서는 찾을 수 없음' },
      { label: '무료 한도', value: '무료, 계정 불필요' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['iOS', 'Android', 'Web'], openSource: true,
    pros: ['계정 없이 바로 시작하고 화면이 쉬워요.', '소스와 암호 백서가 공개돼 있어요.'],
    catch: ['데스크톱 앱은 없고 브라우저 확장으로 연동해요.', '외부 감사 보고서가 공개돼 있지 않아요.'],
    setup: [
      { text: '앱을 설치하고 QR 코드나 키로 계정 추가' },
      { text: '설정에서 백업 켜 두기' }
    ],
    links: [{ label: '공식 사이트', url: 'https://2fas.com/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'proton-authenticator', name: 'Proton Authenticator', url: 'https://proton.me/authenticator', group: 'otp',
    summary: '2025년 출시, 로그인 없이 쓰는 오픈소스 2FA',
    description: '2025년 7월 31일에 나온 무료 오픈소스 인증 코드 앱이에요. iOS, Android, Windows, macOS, Linux에서 돌아가요. 로그인하지 않아도 오프라인으로 쓰고, 원하면 Proton 계정으로 종단간 암호화 동기화를 켜요. 광고와 추적기가 없고 정기 외부 감사 보고서를 공개하겠다고 밝혔어요.',
    pricing: 'free', tags: ['2FA', '동기화', '오픈소스', '종단간 암호화', '크로스플랫폼'],
    specs: [
      { label: '동기화 방식', value: '선택 사항, Proton 계정 동기화 또는 로컬' },
      { label: '암호화', value: '종단간 암호화' },
      { label: '감사', value: '정기 외부 감사 후 보고서 공개 예정이라고 공지' },
      { label: '무료 한도', value: '무료, 광고·추적기 없음' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['iOS', 'Android', 'Windows', 'macOS', 'Linux'], openSource: true,
    pros: ['데스크톱을 포함한 주요 플랫폼에서 쓰고 가져오기와 내보내기가 쉬워요.', '계정 없이도 써요.'],
    catch: ['나온 지 얼마 안 돼서 오래 검증된 앱보다 이력이 짧아요.', '동기화를 쓰면 Proton 계정에 기대요.'],
    setup: [
      { text: '앱을 설치하고 쓰던 앱의 코드 가져오기' },
      { text: '필요하면 Proton 계정으로 로그인해 동기화 켜기' }
    ],
    links: [{ label: '보안 모델', url: 'https://proton.me/blog/authenticator-security-model' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'bitwarden-authenticator', name: 'Bitwarden Authenticator', url: 'https://bitwarden.com/products/authenticator', group: 'otp',
    summary: 'Bitwarden 계정 없이 쓰는 무료 오픈소스 2FA',
    description: 'iOS와 Android에서 쓰는 무료 오픈소스 인증 코드 앱이에요. Bitwarden 계정 없이도 돼요. 출시 때는 동기화가 없었지만 지금은 Bitwarden 비밀번호 관리자와 선택적으로 동기화해요. 코드는 기본으로 기기에만 저장돼요.',
    pricing: 'free', tags: ['2FA', 'iOS', 'Android', '오픈소스', '로컬'],
    specs: [
      { label: '동기화 방식', value: '기본 로컬, Bitwarden 관리자와 선택적 동기화' },
      { label: '감사', value: '공개된 외부 감사 보고서는 찾을 수 없음 (코드는 GitHub 공개)' },
      { label: '무료 한도', value: '무료' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['iOS', 'Android'], openSource: true, license: 'GPL-3.0',
    pros: ['이미 Bitwarden을 쓴다면 같은 회사 앱이라 믿기 쉬워요.', '계정 없이 쓰고 광고가 없어요.'],
    catch: ['데스크톱 앱이 없고 백업과 동기화 기능이 Ente나 Aegis보다 적어요.', '이 앱만의 외부 감사 보고서는 공개돼 있지 않아요.'],
    setup: [
      { text: '앱을 설치하고 QR 코드로 계정 추가' }
    ],
    links: [{ label: '공식 안내', url: 'https://bitwarden.com/products/authenticator' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'google-authenticator', name: 'Google Authenticator', url: 'https://support.google.com/accounts/answer/1066447', group: 'otp',
    summary: 'Google 계정 동기화는 되지만 종단간 암호화는 아니에요',
    description: '가장 널리 쓰는 2FA 앱이에요. Android 6.0 이상, iOS 4.0 이상에서 Google 계정으로 코드를 기기끼리 동기화할 수 있어요. Google은 코드가 전송 중과 저장할 때 암호화된다고 안내하지만 종단간 암호화라고는 밝히지 않아요. 동기화 없이 오프라인으로만 쓸 수도 있어요.',
    pricing: 'free', tags: ['2FA', '동기화', 'Android', 'iOS', '구글'],
    specs: [
      { label: '동기화 방식', value: 'Google 계정 (선택)' },
      { label: '암호화', value: '전송·저장 시 암호화, 종단간 암호화는 아님' },
      { label: '감사', value: '별도 공개 감사 보고서 없음' },
      { label: '무료 한도', value: '무료' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['iOS', 'Android'], openSource: false,
    pros: ['설정이 가장 간단하고 거의 모든 서비스가 호환돼요.', '기기를 바꿀 때 Google 계정으로 코드가 따라와요.'],
    catch: ['동기화를 켜면 코드가 종단간 암호화 없이 Google 서버에 저장돼요. 민감하면 동기화를 꺼 두세요.', '오픈소스가 아니고 데스크톱 앱이 없어요.'],
    setup: [
      { text: '앱을 설치하고 QR 코드로 계정 추가' },
      { text: '동기화가 부담되면 계정 연결 없이 쓰거나 Ente, Aegis로 옮기기' }
    ],
    links: [{ label: '공식 안내', url: 'https://support.google.com/accounts/answer/1066447' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'authy', name: 'Authy', url: 'https://authy.com/', group: 'otp',
    summary: '백업 동기화는 되지만 데스크톱 앱은 2024년에 끝났어요',
    description: 'Twilio가 운영하는 2FA 앱으로 클라우드 백업과 기기 간 동기화를 줬어요. Windows, macOS, Linux 데스크톱 앱은 2024년 3월 19일에 종료돼서 모두 로그아웃됐고, 지금은 모바일 앱만 남았어요. 2026년 자료에서도 모바일 앱은 받을 수 있어요. 다만 Twilio의 공식 종료 공지는 찾지 못했어요.',
    pricing: 'free', tags: ['2FA', '동기화', '모바일', '내보내기 불가'],
    specs: [
      { label: '지원', value: 'iOS, Android (데스크톱은 2024-03 종료)' },
      { label: '백업', value: '클라우드 백업 (백업 비밀번호)' },
      { label: '내보내기', value: '기능 없음' },
      { label: '비용', value: '무료' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['iOS', 'Android'], openSource: false,
    pros: ['모바일에서 백업과 기기 간 동기화가 돼요.', '이미 쓰고 있다면 당장 바꾸지 않아도 코드는 계속 나와요.'],
    catch: ['공식 내보내기 기능이 없어서 다른 앱으로 옮기기 어려워요.', '전화번호로 가입해야 해요.', '데스크톱 앱이 끝나서 새로 시작하는 용도로는 Ente Auth나 Aegis가 나아요.'],
    links: [{ label: 'Authy 공식 사이트', url: 'https://authy.com/' }],
    featured: false, checked: '2026-11'
  }
]);
