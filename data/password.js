OpenAtlas.add('password', [
  {
    id: 'bitwarden', name: 'Bitwarden (Free)', url: 'https://bitwarden.com/pricing/', group: 'cloud',
    summary: '비밀번호·기기 무제한에 패스키까지 무료인 오픈소스 관리자',
    description: '무료 계정에서도 비밀번호 개수와 기기 수에 제한이 없고, 패스키 저장·사용, 메모·카드·신원 정보, Bitwarden Send, 암호화 내보내기를 쓸 수 있습니다. 다른 사용자 1명과 항목을 공유할 수 있으며, 브라우저 확장·모바일·데스크톱 앱이 모두 무료입니다. 클라이언트와 서버 코드가 공개되어 있고 매년 외부 보안 감사를 받습니다.',
    pricing: 'freemium', tags: ['동기화', '패스키', '오픈소스', '셀프호스팅', '크로스플랫폼'],
    specs: [
      { label: '동기화 방식', value: 'Bitwarden 클라우드 (EU 서버 선택 가능, 셀프호스팅 가능)' },
      { label: '암호화', value: 'AES-256, 종단간 암호화 (PBKDF2 또는 Argon2id로 키 생성)' },
      { label: '패스키', value: '무료에서 저장·사용 지원' },
      { label: '감사', value: 'Cure53 등 외부 업체가 매년 수행, 2025년 브라우저 확장·코어 앱 감사 보고서 공개' },
      { label: '무료 한도', value: '비밀번호·기기 무제한, 공유는 1명까지' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'iOS', 'Android', 'CLI'], openSource: true, license: 'GPL-3.0 (클라이언트)',
    pros: ['무료 한도가 사실상 없어 가족·팀 밖의 개인 사용에는 유료가 필요 없습니다.', '코드가 공개되어 있고 감사 보고서를 매년 공개합니다.'],
    catch: ['내장 인증 코드(TOTP) 생성, 보안 점검 리포트, 파일 첨부는 Premium(연 $19.80) 기능입니다.', '마스터 비밀번호를 잊으면 Bitwarden도 복구할 수 없습니다.'],
    setup: [
      { text: 'bitwarden.com에서 무료 계정을 만들고 마스터 비밀번호를 정합니다.' },
      { text: '브라우저 확장과 모바일 앱을 설치해 같은 계정으로 로그인합니다.' },
      { text: '기존 관리자에서 내보낸 파일을 웹 보관함의 가져오기 메뉴로 불러옵니다.' }
    ],
    links: [{ label: '보안 감사·인증 문서', url: 'https://bitwarden.com/help/is-bitwarden-audited/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'proton-pass', name: 'Proton Pass (Free)', url: 'https://proton.me/pass/pricing', group: 'cloud',
    summary: '무제한 로그인·기기에 이메일 별칭 10개를 주는 스위스 관리자',
    description: '무료 플랜에서 로그인·메모·카드를 무제한으로 저장하고, 기기 수 제한 없이 패스키까지 쓸 수 있습니다. 가입 없이 쓰는 Hide-my-email 별칭은 10개까지 무료입니다. 앱과 확장 프로그램 코드가 공개되어 있고 Cure53 감사 보고서가 공개되어 있습니다.',
    pricing: 'freemium', tags: ['동기화', '패스키', '이메일 별칭', '오픈소스', '스위스'],
    specs: [
      { label: '동기화 방식', value: 'Proton 계정 클라우드 (자동 동기화)' },
      { label: '암호화', value: '종단간 암호화, AES-256-GCM 기반' },
      { label: '패스키', value: '모든 기기에서 지원 (무료 포함)' },
      { label: '감사', value: 'Cure53이 2023년 모바일 앱·확장·API 감사, 전체 보고서 공개' },
      { label: '무료 한도', value: '로그인 무제한, 숨은 이메일 별칭 10개, 저장 공간 1 GB' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: true, license: 'GPL-3.0',
    pros: ['이메일 별칭 기능이 있어 가입 사이트마다 다른 주소를 쓸 수 있습니다.', '요금 페이지 기준 신용카드 없이 무료로 시작합니다.'],
    catch: ['내장 2FA 인증기, 보관함 공유, 파일 첨부, 별칭 무제한은 유료(Pass Plus) 기능입니다.', 'Proton 계정 로그인이 필요하고 오프라인 전용 사용은 목적이 아닙니다.'],
    setup: [
      { text: 'Proton 계정을 만들고 Proton Pass 앱이나 브라우저 확장을 설치합니다.' },
      { text: '기존 관리자의 CSV 등을 가져오기 메뉴로 불러옵니다.' }
    ],
    links: [{ label: 'Proton Pass 오픈소스 감사 글', url: 'https://proton.me/blog/pass-open-source-security-audit' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'vaultwarden', name: 'Vaultwarden', url: 'https://github.com/dani-garcia/vaultwarden', group: 'cloud',
    summary: 'Bitwarden 앱을 그대로 쓰는 가벼운 셀프호스팅 서버',
    description: 'Rust로 만든 Bitwarden 호환 서버로, 공식 Bitwarden 앱과 확장을 그대로 연결해 쓸 수 있습니다. 자원을 적게 쓰므로 소형 VPS나 NAS에서 Docker로 돌리기 좋습니다. Bitwarden 본사와 별개의 커뮤니티 프로젝트입니다.',
    pricing: 'open-source', tags: ['셀프호스팅', 'Docker', '오픈소스', '동기화', '패스키'],
    specs: [
      { label: '동기화 방식', value: '직접 운영하는 서버 (Docker 등)' },
      { label: '암호화', value: 'Bitwarden 클라이언트 측 종단간 암호화(AES-256)를 그대로 사용' },
      { label: '패스키', value: 'Bitwarden 클라이언트의 패스키 저장 사용' },
      { label: '감사', value: '자체 외부 감사 보고서는 없음 (코드 공개, 클라이언트는 Bitwarden 감사 대상)' },
      { label: '비용', value: '소프트웨어 무료, 서버 비용만 부담' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['데이터를 내 서버에만 두면서 Bitwarden의 모든 앱을 쓸 수 있습니다.', '유료 기능에 해당하는 TOTP, 첨부 파일 등을 서버 쪽에서 제한 없이 씁니다.'],
    catch: ['백업, 업데이트, HTTPS 인증서, 서버 보안을 직접 책임져야 합니다.', 'Bitwarden 공식 지원 대상이 아니며 서버 구현 자체는 외부 감사를 받지 않았습니다.'],
    setup: [
      { text: 'Docker로 컨테이너를 실행합니다.', code: 'docker run -d --name vaultwarden -v /vw-data/:/data/ -p 80:80 vaultwarden/server:latest' },
      { text: '앞단에 리버스 프록시로 HTTPS를 붙인 뒤 Bitwarden 앱에서 서버 URL을 내 주소로 바꿔 로그인합니다.' }
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/dani-garcia/vaultwarden' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'google-password-manager', name: 'Google 비밀번호 관리자', url: 'https://passwords.google.com/', group: 'cloud',
    summary: 'Chrome·Android에 내장된 무료 관리자, 패스키 동기화 지원',
    description: 'Google 계정에 로그인하면 Chrome과 Android에서 비밀번호와 패스키를 자동으로 저장하고 동기화합니다. 패스키는 종단간 암호화로 백업되며 새 기기에서는 PIN이나 화면 잠금으로 복원합니다. 별도 설치 없이 쓸 수 있는 가장 간편한 선택입니다.',
    pricing: 'free', tags: ['동기화', '패스키', '내장', 'Chrome', '구글'],
    specs: [
      { label: '동기화 방식', value: 'Google 계정 클라우드 (Chrome, Android, iOS용 Chrome)' },
      { label: '암호화', value: '비밀번호는 전송·저장 시 암호화, 온디바이스 암호화를 켜면 구글도 열 수 없음. 패스키는 종단간 암호화' },
      { label: '패스키', value: '동기화 지원 (GPM PIN 사용)' },
      { label: '감사', value: '별도 공개 감사 보고서 없음 (Google 자체 보안 검토)' },
      { label: '비용', value: '무료, 한도 없음' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: false,
    pros: ['설치와 설정이 거의 필요 없고 Android 자동 완성과 잘 맞습니다.', '패스키가 Android, Windows, macOS, Linux의 Chrome 사이에서 동기화됩니다.'],
    catch: ['Google 계정과 Chrome 생태계에 묶이며, 온디바이스 암호화를 직접 켜지 않으면 비밀번호는 구글이 복호화할 수 있는 방식입니다.', '내보내기와 가져오기는 CSV(평문)라서 다루는 데 주의해야 합니다.'],
    setup: [
      { text: 'Chrome에서 Google 계정으로 로그인하고 동기화를 켭니다.' },
      { text: '설정의 비밀번호 관리자에서 온디바이스 암호화를 켭니다.' }
    ],
    links: [{ label: '온디바이스 암호화 안내', url: 'https://support.google.com/accounts/answer/11350823' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'apple-passwords', name: 'Apple 암호 (Passwords 앱)', url: 'https://support.apple.com/en-us/120758', group: 'cloud',
    summary: 'iOS 18·macOS 내장 무료 관리자, 패스키·인증 코드까지 지원',
    description: 'iOS 18, iPadOS 18, macOS Sequoia 이후에 별도 앱으로 분리된 비밀번호 관리자로, 비밀번호, 패스키, 인증 코드, Wi-Fi 암호를 한곳에서 관리합니다. iCloud 키체인으로 Apple 기기 간에 동기화하며 가족과 공유 그룹을 만들 수 있습니다. Windows에서는 iCloud for Windows와 브라우저 확장으로 쓸 수 있습니다.',
    pricing: 'free', tags: ['동기화', '패스키', '내장', 'Apple', '인증 코드'],
    specs: [
      { label: '동기화 방식', value: 'iCloud 키체인 (Apple 기기, Windows는 iCloud 앱+확장)' },
      { label: '암호화', value: '종단간 암호화' },
      { label: '패스키', value: '저장·동기화 지원' },
      { label: '감사', value: '별도 공개 감사 보고서 없음' },
      { label: '비용', value: '무료 (iCloud 기본 용량 안에서 사용)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['iOS', 'macOS', 'Windows'], openSource: false,
    pros: ['Apple 기기에서 설정이 가장 쉽고 인증 코드(TOTP) 생성까지 무료로 포함됩니다.', '패스키와 비밀번호 공유 그룹을 지원합니다.'],
    catch: ['Android 앱이 없고 Windows 지원은 Chrome·Edge 확장 수준이며 Linux는 지원하지 않습니다.', 'Apple 계정과 생태계에 종속되며 다른 관리자로 옮기려면 내보내기 파일을 거쳐야 합니다.'],
    setup: [
      { text: '설정에서 iCloud 키체인(암호 및 키체인)을 켭니다.' },
      { text: '설정의 일반 > 자동 완성 및 암호에서 암호와 패스키 자동 완성을 켭니다.' }
    ],
    links: [{ label: '공식 안내', url: 'https://support.apple.com/en-us/120758' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'nordpass-free', name: 'NordPass (Free)', url: 'https://nordpass.com/', group: 'cloud',
    summary: 'XChaCha20 암호화, 무료는 동시에 한 기기만 로그인 가능',
    description: '무료 플랜은 비밀번호를 무제한 저장하고 패스키도 쓸 수 있지만 한 번에 한 기기에서만 로그인됩니다. 다른 기기에 로그인하면 기존 기기는 로그아웃됩니다. 한 대의 기기를 주로 쓰는 사람에게 맞습니다.',
    pricing: 'freemium', tags: ['동기화', '패스키', 'XChaCha20', '기기 제한'],
    specs: [
      { label: '동기화 방식', value: 'NordPass 클라우드 (무료는 활성 기기 1대)' },
      { label: '암호화', value: 'XChaCha20 기반 종단간 암호화' },
      { label: '패스키', value: '플랜과 무관하게 지원' },
      { label: '감사', value: 'Cure53이 감사했다고 공식 홍보 (2020년 감사 이력)' },
      { label: '무료 한도', value: '비밀번호 무제한, 동시 로그인 기기 1대' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: false,
    pros: ['저장 개수 제한이 없고 인터페이스가 단순합니다.', '현대적인 XChaCha20 암호화를 씁니다.'],
    catch: ['무료는 동시에 한 기기만 로그인되어 PC와 폰을 함께 쓰는 용도에는 맞지 않습니다.', '코드가 공개되어 있지 않고, 데이터 유출 모니터링 등은 유료입니다.'],
    setup: [
      { text: 'nordpass.com에서 무료 계정을 만들고 앱 또는 확장을 설치합니다.' }
    ],
    links: [{ label: 'NordPass 공식 사이트', url: 'https://nordpass.com/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'lastpass-free', name: 'LastPass (Free)', url: 'https://www.lastpass.com/pricing', group: 'cloud',
    summary: '무료는 컴퓨터 또는 모바일 중 한 종류만, 2022 유출 이력',
    description: '무료 플랜은 컴퓨터와 모바일 중 한 종류의 기기에서만 쓸 수 있으며 기본 관리 기능만 제공합니다. 2022년에 개발 환경 침해로 소스코드가 유출됐고, 이어 고객 보관함 백업이 클라우드 저장소에서 복사되었다고 회사가 공지했습니다. 보관함 내용은 암호화되어 있지만 사이트 주소 등은 평문이었습니다.',
    pricing: 'freemium', tags: ['동기화', '기기 제한', '유출 이력'],
    specs: [
      { label: '동기화 방식', value: 'LastPass 클라우드 (무료는 기기 종류 1개)' },
      { label: '암호화', value: '제로 지식 모델, 클라이언트 측 암호화' },
      { label: '감사', value: '정기 외부 감사를 받는다고 공개하나, 2022년 유출 사건이 있었음' },
      { label: '무료 한도', value: '기기 종류 1개, 기본 기능' },
      { label: '2022 사건', value: '8월 소스코드 유출, 12월 고객 보관함 백업 복사 공지' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'iOS', 'Android'], openSource: false,
    pros: ['사용자가 많아 대부분의 사이트와 가져오기 도구가 호환됩니다.', '컴퓨터 한 종류만 쓰는 경우 기본 기능이 단순하게 동작합니다.'],
    catch: ['2022년 사건으로 보관함 백업이 유출되어, 당시 마스터 비밀번호가 약했다면 무차별 대입 위험이 있었습니다.', '무료는 PC와 폰을 함께 쓸 수 없어 새로 시작한다면 Bitwarden 같은 대안이 더 낫습니다.'],
    setup: [
      { text: '무료 계정을 만들 때 쓸 기기 종류(컴퓨터 또는 모바일)를 신중히 고릅니다.' }
    ],
    links: [{ label: '2022년 사고 공지', url: 'https://blog.lastpass.com/2022/12/notice-of-recent-security-incident/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'passbolt-ce', name: 'Passbolt Community Edition', url: 'https://www.passbolt.com/pricing', group: 'cloud',
    summary: '사용자 수 제한 없는 팀용 셀프호스팅, OpenPGP 기반',
    description: 'Community Edition은 AGPL 라이선스로 사용자 수 제한 없이 셀프호스팅할 수 있는 팀용 비밀번호 관리자입니다. 개인, 공유 폴더, 그룹, 권한 관리, 브라우저 확장, CLI, API를 제공합니다. 팀의 계정 공유를 스프레드시트나 메신저에서 옮기고 싶을 때 맞습니다.',
    pricing: 'open-source', tags: ['팀', '셀프호스팅', '오픈소스', 'OpenPGP', 'API'],
    specs: [
      { label: '동기화 방식', value: '직접 운영하는 서버, 브라우저 확장·앱으로 접속' },
      { label: '암호화', value: 'OpenPGP 종단간 암호화' },
      { label: '무료 한도', value: '사용자 무제한 (Community Edition)' },
      { label: '유료 기능', value: 'SSO, LDAP, 계정 복구, 활동 로그는 Pro' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Linux', 'Docker', 'CLI'], openSource: true, license: 'AGPL-3.0',
    pros: ['팀·그룹 단위 공유와 권한 관리가 핵심 기능으로 무료에 포함됩니다.', '오픈 API와 CLI로 자동화할 수 있습니다.'],
    catch: ['서버를 직접 설치하고 백업·보안 업데이트를 책임져야 합니다.', 'SSO, 활동 로그 같은 관리 기능은 Pro(사용자당 월 $4.9, 최소 10명)에서만 제공됩니다.'],
    setup: [
      { text: '공식 문서의 Docker 또는 패키지 설치 가이드를 따라 서버를 올립니다.' },
      { text: '관리자 계정을 만들고 팀원을 초대합니다.' }
    ],
    links: [{ label: '공식 사이트', url: 'https://www.passbolt.com/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'psono-ce', name: 'Psono Community Edition', url: 'https://www.psono.com/', group: 'cloud',
    summary: '무료 셀프호스팅 팀용 관리자, 웹·모바일·확장 제공',
    description: 'Psono는 웹 보관함, 브라우저 확장, 모바일 앱을 갖춘 오픈소스 셀프호스팅 비밀번호 관리자입니다. Community Edition은 무료이며 YubiKey, TOTP, Duo 등의 다중 인증과 패스키를 지원합니다. 팀 공유가 필요하고 서버를 직접 운영할 수 있을 때 쓸 만합니다.',
    pricing: 'open-source', tags: ['팀', '셀프호스팅', '오픈소스', '패스키'],
    specs: [
      { label: '동기화 방식', value: '직접 운영하는 서버' },
      { label: '암호화', value: '클라이언트 측 종단간 암호화' },
      { label: '패스키', value: '지원' },
      { label: '무료 한도', value: 'Community Edition 무료' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Android', 'iOS', 'Docker', 'Linux'], openSource: true,
    pros: ['팀 공유와 여러 다중 인증 방식을 무료 에디션에서 쓸 수 있습니다.', '웹, 확장, 모바일 앱이 모두 있습니다.'],
    catch: ['서버 운영과 백업은 직접 해야 합니다.', 'Bitwarden에 비해 사용자와 문서 자료가 적습니다.'],
    setup: [
      { text: '공식 문서의 Docker 설치 가이드로 서버를 올리고 관리자 계정을 만듭니다.' }
    ],
    links: [{ label: '공식 사이트', url: 'https://www.psono.com/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'keepassxc', name: 'KeePassXC', url: 'https://keepassxc.org/', group: 'local',
    summary: '오프라인 파일 기반, 패스키·TOTP까지 되는 데스크톱 표준',
    description: 'KeePass 데이터베이스(.kdbx)를 쓰는 크로스플랫폼 오픈소스 관리자입니다. 서버 없이 파일 하나에 모든 것을 저장하며 브라우저 연동, TOTP, SSH 에이전트, 패스키 저장을 지원합니다. 2023년 외부 컨설턴트의 감사를 받았고 2025년에는 프랑스 ANSSI의 1단계 보안 인증(2.7.9, Windows 10)을 받았습니다.',
    pricing: 'open-source', tags: ['로컬', 'KeePass', '패스키', 'TOTP', '오프라인'],
    specs: [
      { label: '동기화 방식', value: '없음, 파일을 Syncthing·클라우드 폴더 등으로 직접 동기화' },
      { label: '암호화', value: 'AES-256, ChaCha20, Twofish, KDF는 Argon2' },
      { label: '패스키', value: '지원 (2.7.7부터)' },
      { label: '감사', value: '2023년 Zaur Molotnikov 감사(2.7.4), 2025년 ANSSI 1단계 인증(2.7.9)' },
      { label: '무료 한도', value: '완전 무료, 제한 없음' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-2.0 / GPL-3.0',
    pros: ['데이터가 내 파일에만 있어 계정 유출이나 서비스 종료 위험이 없습니다.', '키 파일, YubiKey 등 다양한 잠금 해제 방식을 지원합니다.'],
    catch: ['동기화는 직접 구성해야 하고 충돌 파일이 생길 수 있습니다.', '공식 모바일 앱이 없어 모바일에서는 KeePassDX, Strongbox 같은 호환 앱을 써야 합니다.'],
    setup: [
      { text: 'keepassxc.org에서 설치 파일을 받아 새 데이터베이스를 만듭니다.' },
      { text: '.kdbx 파일을 Syncthing이나 클라우드 폴더에 두고 모바일 앱에서 같은 파일을 엽니다.' }
    ],
    links: [{ label: '2023 감사 보고서 공지', url: 'https://launchpad.net/keepassxc/+announcement/54004' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'keepassdx', name: 'KeePassDX', url: 'https://github.com/Kunzisoft/KeePassDX', group: 'local',
    summary: 'Android용 오픈소스 KeePass 앱, 자동 완성 지원',
    description: 'Android용 KeePass(.kdbx) 호환 앱으로 자동 완성 서비스, 생체 인식 잠금 해제, 패스키 저장을 지원합니다. 광고와 추적이 없는 오픈소스이며 데이터베이스는 내 기기와 내가 고른 동기화 방식으로만 다룹니다. KeePassXC와 같은 파일을 함께 쓰는 구성에 많이 쓰입니다.',
    pricing: 'open-source', tags: ['로컬', 'KeePass', 'Android', '패스키', '오프라인'],
    specs: [
      { label: '동기화 방식', value: '없음, 파일을 클라우드·Syncthing 등으로 직접 동기화' },
      { label: '암호화', value: 'AES, ChaCha20, Twofish (KDBX 4의 Argon2 KDF 사용 가능)' },
      { label: '패스키', value: '지원' },
      { label: '감사', value: '공개된 외부 감사 보고서 없음' },
      { label: '무료 한도', value: '코어 기능 무료 (일부 부가 기능은 후원 시 개방)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android'], openSource: true, license: 'GPL-3.0',
    pros: ['KeePassXC 데이터베이스를 그대로 모바일에서 씁니다.', '계정이나 서버가 필요 없습니다.'],
    catch: ['Android 전용이며 iOS에서는 쓸 수 없습니다.', '동기화를 직접 구성해야 하고 개인 개발 프로젝트라 감사 보고서가 없습니다.'],
    setup: [
      { text: 'F-Droid 또는 Google Play에서 설치하고 .kdbx 파일을 열거나 새로 만듭니다.' },
      { text: '설정에서 자동 완성 서비스를 KeePassDX로 지정합니다.' }
    ],
    links: [{ label: '공식 사이트', url: 'https://www.keepassdx.com/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'strongbox', name: 'Strongbox', url: 'https://strongboxsafe.com/', group: 'local',
    summary: 'iOS·macOS용 KeePass 클라이언트, 90일 Pro 체험 제공',
    description: 'iPhone, iPad, Mac에서 KeePass 데이터베이스를 여는 오픈소스 앱으로 기본 기능은 무료입니다. Pro는 App Store에서 구독 또는 평생 라이선스로 판매되며 90일 무료 체험이 있습니다. 패스키 지원과 Face ID, Touch ID 잠금 해제를 App Store 설명에서 소개합니다.',
    pricing: 'freemium', tags: ['로컬', 'KeePass', 'iOS', 'macOS', '패스키'],
    specs: [
      { label: '동기화 방식', value: '없음, iCloud Drive·Dropbox 등 파일 동기화' },
      { label: '지원 형식', value: 'KeePass 1(KDB), KeePass 2(KDBX 3.1/4.0), Password Safe 3' },
      { label: '패스키', value: '지원 (App Store 소개)' },
      { label: '유료', value: 'Pro 월 $2.99, 연 $24.99, 평생 $99.99 (스토어 표기)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['iOS', 'macOS'], openSource: true, license: 'Apache-2.0',
    pros: ['Apple 기기에서 KeePass 데이터베이스를 쓸 수 있는 대표 앱입니다.', '90일 Pro 체험이 있어 사기 전에 써 볼 수 있습니다.'],
    catch: ['Touch ID, PIN 잠금 같은 편의 기능 일부가 Pro에 묶여 있습니다.', '공식 감사 보고서는 찾을 수 없습니다.'],
    setup: [
      { text: 'App Store에서 Strongbox를 설치하고 .kdbx 파일을 불러오거나 새로 만듭니다.' }
    ],
    links: [{ label: 'App Store', url: 'https://apps.apple.com/app/id897283731' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'keepassium', name: 'KeePassium', url: 'https://keepassium.com/', group: 'local',
    summary: 'iOS용 오픈소스 KeePass 앱, 무료는 데이터베이스 1개',
    description: 'iPhone과 iPad에서 KeePass 데이터베이스를 여는 GPL 오픈소스 앱입니다. 무료 플랜은 영원히 무료이며 데이터베이스 1개를 쓸 수 있고, Files 앱의 저장소와 개인 클라우드 연결도 지원합니다. Premium은 데이터베이스 여러 개, YubiKey, 기업용 저장소 연결을 추가합니다.',
    pricing: 'freemium', tags: ['로컬', 'KeePass', 'iOS', '오픈소스', '오프라인'],
    specs: [
      { label: '동기화 방식', value: '없음, Files 앱·개인 클라우드 연결' },
      { label: '무료 한도', value: '데이터베이스 1개' },
      { label: 'Premium', value: '연 €19.99 또는 평생 €69.99 (공식 가격 페이지)' },
      { label: '요구 사항', value: 'iOS 17 이상' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['iOS', 'macOS'], openSource: true, license: 'GPL-3.0',
    pros: ['데이터베이스 1개면 대부분의 개인에게 충분하고 광고가 없습니다.', 'Premium을 1년 낸 뒤 해지해도 그동안 받은 기능은 유지됩니다.'],
    catch: ['여러 데이터베이스와 YubiKey는 유료입니다.', 'Android에서는 쓸 수 없습니다.'],
    setup: [
      { text: 'App Store에서 설치하고 .kdbx 파일을 불러옵니다.' }
    ],
    links: [{ label: '무료 한도 안내', url: 'https://keepassium.com/articles/is-keepassium-free/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'pass-password-store', name: 'pass (password-store)', url: 'https://www.passwordstore.org/', group: 'local',
    summary: 'GPG 파일과 git으로 쓰는 유닉스식 CLI 비밀번호 관리자',
    description: '비밀번호 하나가 GPG로 암호화된 파일 하나로 저장되는, 짧은 셸 스크립트 기반의 관리자입니다. 복사·이동 같은 표준 명령으로 다루고 git으로 변경 이력과 기기 간 동기화를 처리할 수 있습니다. 커뮤니티가 만든 GUI와 모바일 클라이언트가 많습니다.',
    pricing: 'open-source', tags: ['CLI', 'GPG', 'git', '오프라인', '리눅스'],
    specs: [
      { label: '동기화 방식', value: '없음, git 저장소로 직접 동기화' },
      { label: '암호화', value: 'GPG (키 선택에 따라)' },
      { label: '패스키', value: '지원 안 함' },
      { label: '감사', value: '공식 외부 감사 없음' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'macOS', 'CLI'], openSource: true, license: 'GPL-2.0+',
    pros: ['파일 형식이 단순해 도구가 사라져도 gpg만 있으면 읽을 수 있습니다.', 'git과 셸 스크립트에 쉽게 엮입니다.'],
    catch: ['GPG 키 관리에 익숙해야 하고 파일 이름(사이트 이름)은 암호화되지 않습니다.', '브라우저·모바일 연동은 서드파티 도구에 의존합니다.'],
    setup: [
      { text: 'GPG 키를 만들고 저장소를 초기화합니다.', code: 'pass init <gpg-id>' },
      { text: '비밀번호를 추가하고 꺼내 씁니다.', code: 'pass insert example.com && pass -c example.com' }
    ],
    links: [{ label: '공식 사이트', url: 'https://www.passwordstore.org/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'ente-auth', name: 'Ente Auth', url: 'https://ente.io/auth/', group: 'otp',
    summary: '종단간 암호화 클라우드 백업을 무료로 주는 2FA 앱',
    description: 'iOS, Android, 데스크톱, 웹에서 쓸 수 있는 오픈소스 인증 코드 앱으로, 종단간 암호화로 기기 간 동기화합니다. 앱 코드는 공개되어 있고 Ente는 2023년 Cure53과 Symbolic Software의 암호 감사, 2025년 CERN 후원 Cure53 감사를 공개했습니다. 오프라인 사용도 가능합니다.',
    pricing: 'free', tags: ['2FA', '동기화', '오픈소스', '종단간 암호화', '백업'],
    specs: [
      { label: '동기화 방식', value: 'Ente 클라우드 (종단간 암호화), 오프라인 모드 가능' },
      { label: '암호화', value: '종단간 암호화' },
      { label: '감사', value: '2023 Cure53·Symbolic Software, 2025 Cure53 (Photos·Auth 포함)' },
      { label: '무료 한도', value: 'Ente가 Auth를 무료로 유지한다고 명시' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['iOS', 'Android', 'Windows', 'macOS', 'Linux', 'Web'], openSource: true, license: 'AGPL-3.0',
    pros: ['모든 플랫폼에 앱이 있어 Authy 같은 대체로 옮기기 좋습니다.', '감사 보고서가 공개되어 있습니다.'],
    catch: ['동기화를 쓰려면 Ente 계정이 필요합니다.', '계정 복구 키를 잃으면 서버에서도 복구할 수 없습니다.'],
    setup: [
      { text: '앱을 설치하고 계정을 만들거나 오프라인 모드로 시작합니다.' },
      { text: '기존 앱에서 내보낸 코드나 QR을 가져옵니다.' }
    ],
    links: [{ label: '2023 감사 글', url: 'https://ente.io/blog/cryptography-audit' }, { label: '2025 CERN 후원 감사', url: 'https://ente.com/blog/cern-audit' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'aegis-authenticator', name: 'Aegis Authenticator', url: 'https://getaegis.app/', group: 'otp',
    summary: '계정 없이 쓰는 Android 오픈소스 2FA, 암호화 백업',
    description: 'Android 전용 오픈소스 인증 코드 앱으로, 볼트를 AES-256-GCM으로 암호화하고 비밀번호는 scrypt로 처리합니다. 자동 백업을 원하는 위치에 저장하고 평문 또는 암호화 내보내기를 지원하며 생체 인식 잠금 해제를 쓸 수 있습니다.',
    pricing: 'open-source', tags: ['2FA', 'Android', '오픈소스', '오프라인', '백업'],
    specs: [
      { label: '동기화 방식', value: '없음, 자동 백업을 원하는 폴더에 저장' },
      { label: '암호화', value: 'AES-256-GCM, scrypt (생체 인식은 Android Keystore)' },
      { label: '감사', value: '공개된 외부 감사 보고서 없음' },
      { label: '무료 한도', value: '완전 무료, 광고 없음' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android'], openSource: true, license: 'GPL-3.0',
    pros: ['계정이 필요 없고 데이터가 기기 안에만 있습니다.', '다른 앱의 암호화 백업을 가져오는 지원이 넓습니다.'],
    catch: ['iOS와 데스크톱은 지원하지 않습니다.', '자동 동기화가 없어 백업 파일을 직접 관리해야 합니다.'],
    setup: [
      { text: 'F-Droid 또는 Google Play에서 설치합니다.' },
      { text: '볼트 비밀번호를 정하고 자동 백업 폴더를 지정합니다.' }
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/beemdevelopment/Aegis' }],
    featured: false, checked: '2026-11'
  },
  {
    id: '2fas-auth', name: '2FAS Auth', url: 'https://2fas.com/', group: 'otp',
    summary: '계정 없이 쓰는 로컬 우선 2FA, iOS·Android 무료',
    description: '로컬 우선 인증 코드 앱으로 계정 없이 익명으로 쓸 수 있고 서버 없이 기기에 데이터를 저장합니다. iOS와 Android 네이티브 앱과 브라우저 확장을 제공하며 암호 알고리즘은 암호 백서로 공개합니다.',
    pricing: 'free', tags: ['2FA', 'iOS', 'Android', '로컬', '브라우저 확장'],
    specs: [
      { label: '동기화 방식', value: '로컬 저장, 클라우드·수동 백업 선택' },
      { label: '암호화', value: '기기 내 암호화, 알고리즘은 암호 백서로 공개' },
      { label: '감사', value: '공개된 외부 감사 보고서는 찾을 수 없음' },
      { label: '무료 한도', value: '무료, 계정 불필요' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['iOS', 'Android', 'Web'], openSource: true,
    pros: ['계정 없이 바로 시작할 수 있고 인터페이스가 쉽습니다.', '소스와 암호 백서가 공개되어 있습니다.'],
    catch: ['데스크톱 앱은 없고 브라우저 확장으로 연동합니다.', '외부 감사 보고서가 공개되어 있지 않습니다.'],
    setup: [
      { text: '앱을 설치하고 QR 코드나 키로 계정을 추가합니다.' },
      { text: '설정에서 백업을 켜 둡니다.' }
    ],
    links: [{ label: '공식 사이트', url: 'https://2fas.com/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'proton-authenticator', name: 'Proton Authenticator', url: 'https://proton.me/authenticator', group: 'otp',
    summary: '2025년 출시, 로그인 없이 쓰는 오픈소스 2FA 앱',
    description: '2025년 7월 31일 출시된 무료 오픈소스 인증 코드 앱으로 iOS, Android, Windows, macOS, Linux를 지원합니다. 로그인하지 않아도 오프라인으로 쓸 수 있고, 원하면 Proton 계정으로 종단간 암호화 동기화를 켤 수 있습니다. 광고와 추적기는 없으며 정기 외부 감사 보고서를 공개하겠다고 밝혔습니다.',
    pricing: 'free', tags: ['2FA', '동기화', '오픈소스', '종단간 암호화', '크로스플랫폼'],
    specs: [
      { label: '동기화 방식', value: '선택 사항, Proton 계정 동기화 또는 로컬' },
      { label: '암호화', value: '종단간 암호화' },
      { label: '감사', value: '정기 외부 감사 후 보고서 공개 예정이라고 공지' },
      { label: '무료 한도', value: '무료, 광고·추적기 없음' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['iOS', 'Android', 'Windows', 'macOS', 'Linux'], openSource: true,
    pros: ['데스크톱 포함 모든 주요 플랫폼에서 쓰고 가져오기·내보내기가 쉽습니다.', '계정 없이도 쓸 수 있습니다.'],
    catch: ['출시가 최근이라 오래 검증된 앱보다 이력이 짧습니다.', '동기화를 쓰면 Proton 계정에 의존합니다.'],
    setup: [
      { text: '앱을 설치하고 기존 앱에서 코드를 가져옵니다.' },
      { text: '필요하면 Proton 계정으로 로그인해 동기화를 켭니다.' }
    ],
    links: [{ label: '보안 모델', url: 'https://proton.me/blog/authenticator-security-model' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'bitwarden-authenticator', name: 'Bitwarden Authenticator', url: 'https://bitwarden.com/products/authenticator', group: 'otp',
    summary: '계정 없이 쓰는 Bitwarden의 무료 오픈소스 2FA 앱',
    description: 'iOS와 Android에서 쓰는 무료 오픈소스 인증 코드 앱으로, Bitwarden 계정 없이도 동작합니다. 출시 때는 동기화가 없었지만 이후 Bitwarden 비밀번호 관리자와의 선택적 동기화가 추가되었습니다. 코드는 기본적으로 기기에 로컬로 저장됩니다.',
    pricing: 'free', tags: ['2FA', 'iOS', 'Android', '오픈소스', '로컬'],
    specs: [
      { label: '동기화 방식', value: '기본 로컬, Bitwarden 관리자와 선택적 동기화' },
      { label: '감사', value: '공개된 외부 감사 보고서는 찾을 수 없음 (코드는 GitHub 공개)' },
      { label: '무료 한도', value: '무료' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['iOS', 'Android'], openSource: true, license: 'GPL-3.0',
    pros: ['이미 Bitwarden을 쓴다면 같은 회사 앱이라 신뢰하기 쉽습니다.', '계정 없이 쓸 수 있고 광고가 없습니다.'],
    catch: ['데스크톱 앱이 없고 백업·동기화 기능이 Ente나 Aegis보다 적습니다.', '앱 단독으로 외부 감사 보고서가 공개되어 있지 않습니다.'],
    setup: [
      { text: '앱을 설치하고 QR 코드로 계정을 추가합니다.' }
    ],
    links: [{ label: '공식 안내', url: 'https://bitwarden.com/products/authenticator' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'google-authenticator', name: 'Google Authenticator', url: 'https://support.google.com/accounts/answer/1066447', group: 'otp',
    summary: 'Google 계정 동기화를 지원하지만 종단간 암호화는 아님',
    description: '가장 널리 쓰이는 2FA 앱으로 Android 6.0 이상, iOS 4.0 이상에서 Google 계정으로 코드를 기기 간 동기화할 수 있습니다. Google은 코드가 전송 중과 저장 시 암호화된다고 안내하지만 종단간 암호화라고는 밝히지 않습니다. 동기화 없이 오프라인으로만 쓸 수도 있습니다.',
    pricing: 'free', tags: ['2FA', '동기화', 'Android', 'iOS', '구글'],
    specs: [
      { label: '동기화 방식', value: 'Google 계정 (선택)' },
      { label: '암호화', value: '전송·저장 시 암호화, 종단간 암호화는 아님' },
      { label: '감사', value: '별도 공개 감사 보고서 없음' },
      { label: '무료 한도', value: '무료' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['iOS', 'Android'], openSource: false,
    pros: ['설정이 가장 간단하고 거의 모든 서비스가 호환됩니다.', '기기를 바꿀 때 Google 계정으로 코드가 따라옵니다.'],
    catch: ['동기화를 켜면 코드가 종단간 암호화 없이 Google 서버에 저장됩니다. 민감하면 동기화를 끄세요.', '오픈소스가 아니고 데스크톱 앱이 없습니다.'],
    setup: [
      { text: '앱을 설치하고 QR 코드로 계정을 추가합니다.' },
      { text: '동기화가 부담되면 계정 연결 없이 쓰거나 Ente·Aegis로 옮깁니다.' }
    ],
    links: [{ label: '공식 안내', url: 'https://support.google.com/accounts/answer/1066447' }],
    featured: false, checked: '2026-11'
  }
]);
