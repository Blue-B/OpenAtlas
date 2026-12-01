OpenAtlas.add('browser', [
  /* ===== 브라우저 ===== */
  {
    id: 'brave', name: 'Brave', url: 'https://brave.com/', group: 'browser',
    summary: '광고와 추적기를 기본으로 막는 Chromium 브라우저',
    description: 'Chromium 기반이고, 설치하자마자 Shields가 광고, 추적기, 서드파티 쿠키, 핑거프린팅을 막아요. Chrome 웹 스토어 확장을 그대로 쓸 수 있고 자체 검색엔진(Brave Search)과 VPN, AI 기능도 번들로 들어 있어요. 광고 차단이 확장이 아니라 브라우저 코드에 들어 있어서 Manifest V3 영향을 덜 받아요.',
    pricing: 'open-source', tags: ['Chromium', '기본 차단', '광고 차단', '모바일'],
    specs: [
      { label: '엔진', value: 'Chromium (Blink)' },
      { label: '기본 차단', value: '광고, 추적기, 서드파티 쿠키, 핑거프린팅' },
      { label: '텔레메트리', value: '익명 사용 통계(P3A), 설정에서 끔' },
      { label: '플랫폼', value: 'Windows, macOS, Linux, Android, iOS' },
      { label: '관할', value: '미국 (Brave Software)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: true, license: 'MPL-2.0',
    pros: ['설정을 안 만져도 차단 수준이 높고 Chrome 확장이 잘 돌아가요.', '모바일에서도 같은 차단 기능을 써요.'],
    catch: ['Rewards, 암호화폐 지갑, Leo(AI), 뉴스가 기본 화면에 섞여 있어서 설정에서 직접 꺼야 해요.', 'Chromium 기반이라 Google의 엔진 방향에서 자유롭지 않아요.'],
    links: [{ label: 'Brave 프라이버시 업데이트', url: 'https://brave.com/privacy-updates/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'librewolf', name: 'LibreWolf', url: 'https://librewolf.net/', group: 'browser',
    summary: '텔레메트리를 없애고 강화 설정을 기본으로 둔 Firefox 포크',
    description: 'Firefox를 바탕으로 텔레메트리와 불필요한 부가 요소를 빼고, 프라이버시 설정을 세게 잡아 둔 커뮤니티 빌드예요. uBlock Origin이 기본으로 들어 있고 검색엔진도 DuckDuckGo, Searx 같은 프라이버시 쪽으로 맞춰져 있어요. 항상 최신 Firefox 안정판 소스로 빌드해서 보안 패치가 늦지 않아요.',
    pricing: 'open-source', tags: ['Gecko', 'Firefox 포크', '강화 설정', '텔레메트리 없음'],
    specs: [
      { label: '엔진', value: 'Gecko (Firefox 안정판 추종)' },
      { label: '기본 차단', value: 'uBlock Origin 번들, 추적 방지와 핑거프린팅 저항 강화' },
      { label: '텔레메트리', value: '없음' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '관할', value: '커뮤니티 프로젝트 (Mozilla와 무관)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'MPL-2.0',
    pros: ['설치만 해도 Firefox보다 훨씬 엄격한 기본값이 적용돼요.', 'Firefox 확장을 그대로 쓰고, Firefox 약관 논란과도 별개예요.'],
    catch: ['강한 기본값 때문에 일부 사이트가 깨지고, 사이트마다 예외 설정을 해야 할 수 있어요.', 'DRM이 꺼져 있어서 넷플릭스 같은 DRM 영상은 설정을 바꿔야 봐요.', 'Firefox Sync는 기본으로 막혀 있어서 따로 설정해야 해요.'],
    links: [{ label: '설치 안내', url: 'https://librewolf.net/installation/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'firefox', name: 'Firefox', url: 'https://www.firefox.com/', group: 'browser',
    summary: 'Gecko 엔진을 지키는 비영리 브라우저, 2025 약관 논란 있음',
    description: 'Mozilla가 만드는 오픈소스 브라우저로, Chromium 대신 자체 엔진 Gecko를 써요. 향상된 추적 방지(ETP)와 쿠키 분리(Total Cookie Protection)가 기본이고, uBlock Origin 전체 기능을 쓸 수 있는 몇 안 되는 주류 브라우저예요. 2025년 2월 이용약관을 처음 도입하면서 개인정보 FAQ의 "데이터를 팔지 않는다"는 문구가 빠져서 논란이 됐어요. Mozilla는 법적으로 "판매"의 정의가 넓어서 그랬다고 설명했어요. 2026년 2월 Firefox 148부터는 AI 기능을 한 번에 끄는 AI Controls가 설정에 들어왔어요.',
    pricing: 'open-source', tags: ['Gecko', '주류', 'uBlock Origin', '모바일'],
    specs: [
      { label: '엔진', value: 'Gecko' },
      { label: '기본 차단', value: '알려진 추적기, 서드파티 쿠키 분리, 핑거프린터 일부' },
      { label: '텔레메트리', value: '기본 수집, 설정에서 끔' },
      { label: '플랫폼', value: 'Windows, macOS, Linux, Android, iOS' },
      { label: '관할', value: '미국 (Mozilla Foundation, Corporation)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: true, license: 'MPL-2.0',
    pros: ['Chromium 독점에 맞서는 유일한 대형 독립 엔진이에요.', 'about:config와 기업 정책으로 세밀하게 잠글 수 있고 Android에서도 확장을 써요.'],
    catch: ['2025년 약관과 개인정보 방침 개정으로 신뢰가 흔들렸어요. 데이터 수집은 설정에서 직접 꺼야 해요.', '기본 설정은 Brave나 LibreWolf보다 차단이 약해서 확장이나 설정 강화가 필요해요.'],
    links: [{ label: 'Terms of Use', url: 'https://www.mozilla.org/en-US/about/legal/terms/firefox/' }, { label: '개인정보 처리방침', url: 'https://www.mozilla.org/en-US/privacy/firefox/' }],
    checked: '2026-11'
  },
  {
    id: 'mullvad-browser', name: 'Mullvad Browser', url: 'https://mullvad.net/en/browser', group: 'browser',
    summary: 'Tor Browser의 지문 방어를 Tor 없이 쓰는 브라우저',
    description: 'Tor Project가 Mullvad의 의뢰로 개발한 브라우저예요. Tor Browser의 핑거프린팅 저항 방식(모든 사용자가 똑같아 보이게 하는 방식)을 가져오되 Tor 네트워크는 쓰지 않아서, VPN과 같이 쓰도록 설계됐어요. 추적기 차단은 uBlock Origin만 쓰고 더 얹지 않는데, 차단을 더하면 오히려 나를 구별하는 단서가 되기 때문이에요.',
    pricing: 'open-source', tags: ['Gecko', '핑거프린팅 저항', 'Tor Project', 'VPN 병행'],
    specs: [
      { label: '엔진', value: 'Gecko (Firefox ESR)' },
      { label: '기본 차단', value: 'uBlock Origin, 핑거프린팅 저항' },
      { label: '쿠키', value: '프라이빗 모드가 기본, 세션 사이에 저장 안 함' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '관할', value: '스웨덴 (Mullvad VPN AB)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'MPL-2.0',
    pros: ['Mullvad VPN 계정이 없어도 누구나 쓸 수 있어요.', 'Tor보다 빠르고 일상 사이트 호환이 좋은 편이에요.'],
    catch: ['IP는 숨기지 않아서 VPN 없이 쓰면 IP가 그대로 보여요.', '프라이빗 모드가 기본이라 재시작하면 로그인이 풀려요.', '창 크기 고정 같은 지문 방어가 불편하고, 확장을 더 깔면 나만 구별될 수 있어요.'],
    links: [{ label: '프로젝트 소개', url: 'https://mullvad.net/en/browser' }],
    checked: '2026-11'
  },
  {
    id: 'tor-browser', name: 'Tor Browser', url: 'https://www.torproject.org/download/', group: 'browser',
    summary: '모든 연결을 Tor 릴레이로 보내는 익명 브라우저',
    description: 'Firefox ESR을 고쳐서 모든 연결을 Tor 네트워크로 보내고, 핑거프린팅 저항, 사이트별 회로 분리, NoScript를 더한 브라우저예요. 검열이 심한 지역에서 접속하거나 신원을 분리해야 할 때 써요. VPN과 달리 한 사업자를 믿을 필요가 없지만 대신 느려요. 2026년 11월 기준 안정판은 16.0.x이고 데스크톱과 Android 버전이 있어요.',
    pricing: 'open-source', tags: ['Tor', '익명성', 'Gecko', '검열 우회'],
    specs: [
      { label: '엔진', value: 'Gecko (Firefox ESR)' },
      { label: '기본 차단', value: 'Tor 회로 분리, NoScript, 핑거프린팅 저항' },
      { label: '텔레메트리', value: '없음' },
      { label: '플랫폼', value: 'Windows, macOS, Linux, Android' },
      { label: '관할', value: '미국 (The Tor Project, 비영리)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'MPL-2.0',
    pros: ['IP와 브라우저 지문 양쪽에서 가장 강한 익명성을 줘요.', '.onion 사이트에 들어갈 수 있고 브릿지로 검열도 우회해요.'],
    catch: ['릴레이를 3단 거쳐서 느리고 영상 스트리밍에는 안 맞아요.', '일부 사이트는 Tor 출구 IP를 막거나 CAPTCHA를 계속 보여 줘요.', '창을 최대화하거나 확장을 깔면 익명성이 약해져요.'],
    links: [{ label: '사용 가이드', url: 'https://support.torproject.org/tbb/' }],
    checked: '2026-11'
  },
  {
    id: 'waterfox', name: 'Waterfox', url: 'https://www.waterfox.com/', group: 'browser',
    summary: '텔레메트리 없이 광고 차단까지 넣은 Firefox 기반 브라우저',
    description: 'Firefox 코드를 바탕으로 만든 오픈소스 브라우저예요. 공식 사이트는 텔레메트리와 데이터 수집이 없고, 광고와 추적기를 막는 차단기와 Oblivious HTTP로 암호화한 DNS가 기본이라고 소개해요. 트리형 탭, 비공개 탭, 색상 테마 같은 꾸미기 옵션도 많아요. 영국 BrowserWorks Ltd가 운영해요.',
    pricing: 'open-source', tags: ['Gecko', 'Firefox 포크', '텔레메트리 없음', '광고 차단'],
    specs: [
      { label: '엔진', value: 'Gecko (Firefox 기반)' },
      { label: '기본 차단', value: '내장 광고, 추적기 차단 (데스크톱)' },
      { label: '텔레메트리', value: '없음 (공식)' },
      { label: 'DNS', value: 'Oblivious HTTP 암호화 DNS' },
      { label: '플랫폼', value: 'Windows, macOS, Linux, Android' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'MPL-2.0',
    pros: ['설치하자마자 광고 차단과 암호화 DNS가 켜져 있어요.', 'Firefox 확장과 북마크를 그대로 옮겨 올 수 있어요.'],
    catch: ['광고 차단은 데스크톱에만 있다고 안내돼 있어요.', '소규모 회사가 운영해서 보안 업데이트는 Firefox 업스트림을 따라가요.'],
    links: [{ label: '다운로드', url: 'https://www.waterfox.com/download/' }],
    checked: '2026-11'
  },
  {
    id: 'floorp', name: 'Floorp', url: 'https://floorp.app/en', group: 'browser',
    summary: '워크스페이스와 분할 화면이 있는 일본산 Firefox 포크',
    description: 'Firefox를 바탕으로 워크스페이스, 최대 4개까지 보는 분할 화면, 사이드바 웹 패널을 넣은 오픈소스 브라우저예요. 공식 개인정보 방침(2026년 10월 개정)은 데스크톱 기본 설정에서 Mozilla 텔레메트리를 끈다고 밝혀요. 일본의 개인 개발자가 운영하는 프로젝트예요.',
    pricing: 'open-source', tags: ['Gecko', 'Firefox 포크', '워크스페이스', '분할 화면'],
    specs: [
      { label: '엔진', value: 'Gecko (Firefox 기반)' },
      { label: '텔레메트리', value: '데스크톱 기본값은 꺼짐 (공식 방침)' },
      { label: '핵심 기능', value: '워크스페이스, 분할 화면 4개, 웹 패널' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '운영', value: '개인 사업자 (Floorp Projects)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'MPL-2.0',
    pros: ['워크스페이스마다 Firefox 컨테이너를 붙여 쿠키를 분리할 수 있어요.', '가입 없이 쓰고, 다른 브라우저 데이터를 가져오는 도구가 들어 있어요.'],
    catch: ['업데이트나 확장 마켓 요청처럼 기능에 필요한 통신은 텔레메트리를 꺼도 계속돼요.', '새 탭 아이콘을 구글 파비콘 서비스에서 가져와서 해당 도메인이 구글에 전달돼요.', '개인 한 명이 운영해서 장기 유지는 개발자 사정에 달려 있어요.'],
    links: [{ label: '개인정보 방침', url: 'https://floorp.app/en/privacy' }, { label: 'GitHub', url: 'https://github.com/Floorp-Projects/Floorp' }],
    checked: '2026-11'
  },
  {
    id: 'zen-browser', name: 'Zen Browser', url: 'https://zen-browser.app/', group: 'browser',
    summary: '세로 탭과 워크스페이스를 얹은 Firefox 포크',
    description: 'Firefox를 바탕으로 워크스페이스, 컴팩트 모드, 분할 보기, Glance를 넣은 오픈소스 브라우저예요. 프라이버시 도구라기보다는 Firefox의 확장 호환과 추적 방지를 유지하면서 쓰기 편한 화면을 얻는 선택지예요. 공식 사이트는 "사용자 경험을 소중히 여기지, 데이터가 아니다"라고 소개해요.',
    pricing: 'open-source', tags: ['Gecko', 'Firefox 포크', '세로 탭', '워크스페이스'],
    specs: [
      { label: '엔진', value: 'Gecko (Firefox 기반)' },
      { label: '기본 차단', value: 'Firefox의 추적 방지, 확장 호환' },
      { label: '핵심 기능', value: '워크스페이스, 컴팩트 모드, 분할 보기' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '배포 단계', value: '베타' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'MPL-2.0',
    pros: ['Firefox 확장과 about:config 설정을 그대로 써요.', '탭을 정리하는 기능이 좋아서 탭이 많은 사람에게 편해요.'],
    catch: ['아직 베타라서 업데이트가 잦고 바뀌는 게 많아요.', '프라이버시 설정은 Firefox 기본 수준이라 LibreWolf 같은 강화는 직접 해야 해요.'],
    links: [{ label: '릴리스 노트', url: 'https://github.com/zen-browser/desktop' }],
    checked: '2026-11'
  },
  {
    id: 'helium', name: 'Helium', url: 'https://helium.computer/', group: 'browser',
    summary: 'ungoogled-chromium 기반, uBlock Origin이 기본으로 들어 있어요',
    description: 'ungoogled-chromium을 바탕으로 만든 Chromium 브라우저예요. 공식 사이트는 광고, 추적기, 쿠키 배너, 서드파티 쿠키를 기본으로 막고, 동의 없는 백그라운드 요청이 없다고 소개해요. 암호화폐나 AI 같은 부가 기능은 없고, 모든 Chromium 확장과 세로 탭을 쓸 수 있어요. 아직 베타예요.',
    pricing: 'open-source', tags: ['Chromium', 'ungoogled', 'uBlock Origin', '미니멀'],
    specs: [
      { label: '엔진', value: 'Chromium (ungoogled-chromium 바탕)' },
      { label: '기본 차단', value: 'uBlock Origin 포크, 쿠키 배너, 서드파티 쿠키' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '단계', value: '베타 (공식 README)' },
      { label: '개발', value: 'imput (imputnet)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['uBlock Origin이 기본이라 Chromium에서도 강한 차단을 해요.', '부가 기능이 없어서 가볍고 설정이 단순해요.'],
    catch: ['베타라서 예상 못 한 문제가 생길 수 있다고 README가 밝혀요.', '신생 프로젝트라 장기 보안 업데이트 이력이 Brave나 Firefox만큼 쌓이지 않았어요.'],
    links: [{ label: 'GitHub', url: 'https://github.com/imputnet/helium' }],
    checked: '2026-11'
  },
  {
    id: 'ungoogled-chromium', name: 'ungoogled-chromium', url: 'https://github.com/ungoogled-software/ungoogled-chromium', group: 'browser',
    summary: '구글 서비스 의존만 걷어 낸 순정에 가까운 Chromium',
    description: 'Google Chromium에서 구글 웹 서비스로 가는 백그라운드 요청과 구글 전용 코드를 빼고, 미리 만들어진 바이너리 의존도 걷어 낸 프로젝트예요. 기본 Chromium 사용 경험을 최대한 그대로 두는 것이 목표라서 Brave나 Helium처럼 차단 기능을 얹지는 않아요. 프라이버시 옵션은 대부분 직접 켜야 해요.',
    pricing: 'open-source', tags: ['Chromium', 'ungoogled', '구글 제거', '빌드 배포'],
    specs: [
      { label: '엔진', value: 'Chromium (Blink)' },
      { label: '핵심', value: '구글 서비스 요청과 전용 코드 제거' },
      { label: '추가 보호', value: '대부분 수동으로 켜는 옵션' },
      { label: '배포', value: '배포판 저장소, Homebrew 등 서드파티 빌드' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'BSD-3-Clause',
    pros: ['Chromium과 거의 똑같이 쓰면서 구글 서비스 연결만 빠져요.', 'macOS는 brew install --cask ungoogled-chromium 한 줄로 깔려요.'],
    catch: ['공식 설치 파일이 없고 배포판 저장소나 서드파티 빌드를 써야 해요.', '자동 업데이트가 없는 환경이 많아서 직접 최신 버전을 챙겨야 해요.', '광고 차단이 기본이 아니라서 uBlock Origin 같은 확장을 따로 깔아야 해요.'],
    setup: [
      { text: 'macOS는 Homebrew로 설치', code: 'brew install --cask ungoogled-chromium' },
      { text: 'Linux는 배포판 저장소나 공식 README의 설치 안내 따라가기' }
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/ungoogled-software/ungoogled-chromium' }],
    checked: '2026-11'
  },
  {
    id: 'vivaldi', name: 'Vivaldi', url: 'https://vivaldi.com/', group: 'browser',
    summary: '광고, 추적기 차단기를 내장한 유럽산 Chromium 브라우저',
    description: 'Chromium 기반이고 광고와 추적기 차단기를 브라우저에 내장했어요. 공식 사이트는 확장을 따로 깔 필요가 없다는 점과, 사용자 데이터를 팔아 돈을 버는 구조가 아니라는 점을 내세워요. 탭 쌓기, 워크스페이스, 메일 같은 기능이 아주 많아서 기능이 많은 브라우저를 원하는 사람에게 맞아요.',
    pricing: 'free', tags: ['Chromium', '광고 차단 내장', '커스터마이징', '모바일'],
    specs: [
      { label: '엔진', value: 'Chromium (Blink)' },
      { label: '기본 차단', value: '내장 광고, 추적기 차단기' },
      { label: '플랫폼', value: 'Windows, macOS, Linux, Android, iOS' },
      { label: '부가', value: '워크스페이스, 메일, 캘린더, 피드 리더' },
      { label: '관할', value: '유럽 (Vivaldi Technologies)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: false,
    pros: ['확장 없이 내장 차단기를 쓰고, Chrome 확장도 그대로 깔 수 있어요.', '탭과 화면을 마음대로 꾸밀 수 있어요.'],
    catch: ['브라우저 UI 소스가 공개돼 있지 않아서 전체 오픈소스는 아니에요.', '기능이 많아서 설정이 복잡하고, 프라이버시 중심으로 쓰려면 직접 맞춰야 해요.'],
    links: [{ label: '광고, 추적기 차단기', url: 'https://vivaldi.com/features/ad-blocker/' }],
    checked: '2026-11'
  },
  {
    id: 'cromite', name: 'Cromite', url: 'https://github.com/uazo/cromite', group: 'browser',
    summary: 'Bromite를 이은 광고 차단 내장 Chromium, Android 중심',
    description: '개발이 멈춘 Bromite를 이어받은 Chromium 포크로, Android(10 이상), Windows, Linux 빌드를 줘요. 광고 차단이 브라우저에 내장돼 있고 구글 연동을 줄였어요. 확장 없이 차단되는 Android 브라우저를 찾는 사람에게 맞아요.',
    pricing: 'open-source', tags: ['Chromium', '광고 차단 내장', 'Android', 'Bromite'],
    specs: [
      { label: '엔진', value: 'Chromium (Blink)' },
      { label: '기본 차단', value: '내장 광고 차단, 핑거프린팅 완화' },
      { label: '플랫폼', value: 'Android 10 이상, Windows, Linux' },
      { label: '배포', value: 'GitHub 릴리스 (Play 스토어 없음)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'Windows', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['Android에서 확장 없이 광고를 막고 Chromium 호환성도 유지해요.', 'WebRTC와 WebGL을 기본으로 꺼서 지문 노출을 줄여요.'],
    catch: ['README가 지문 방어는 완전하지 않아서 언론인이나 검열 지역 사용자에게는 Tor Browser를 권해요.', '1인 개발에 가깝고 자동 업데이트가 약해요. 직접 릴리스를 받아야 하는 환경이 많아요.', 'WebGL, WebRTC가 꺼져 있어서 일부 사이트와 화상 통화가 안 돼요.'],
    links: [{ label: '릴리스', url: 'https://github.com/uazo/cromite/releases' }],
    checked: '2026-11'
  },
  {
    id: 'safari', name: 'Safari', url: 'https://www.apple.com/safari/', group: 'browser',
    summary: '애플 기기에 기본으로 깔린 추적 방지 브라우저',
    description: 'macOS와 iPhone, iPad에 기본으로 들어 있는 브라우저예요. 머신러닝으로 추적기를 가려내는 Intelligent Tracking Prevention(ITP)이 기본이고, Privacy Report에서 막은 추적기를 볼 수 있어요. 추가로 설치할 게 없어서 애플 기기를 쓰는 사람이 가장 쉽게 챙기는 방법이에요.',
    pricing: 'free', tags: ['WebKit', 'ITP', '애플', '기본 설치'],
    specs: [
      { label: '엔진', value: 'WebKit' },
      { label: '기본 차단', value: 'ITP, 서드파티 쿠키 차단 (공식)' },
      { label: '부가', value: 'Privacy Report, 비공개 브라우징 강화' },
      { label: '플랫폼', value: 'macOS, iOS, iPadOS' },
      { label: '관할', value: '미국 (Apple)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['macOS', 'iOS'], openSource: false,
    pros: ['설치할 게 없고 서드파티 쿠키 차단이 기본이에요.', '확장이 기본으로 방문 기록을 못 보게 막혀 있어요.'],
    catch: ['애플 기기에서만 쓸 수 있어요.', 'uBlock Origin 같은 확장은 쓸 수 없어서 광고 차단은 별도 앱이나 확장이 필요해요.', '브라우저는 클로즈드 소스(엔진 WebKit만 오픈소스)예요.'],
    links: [{ label: 'Safari 프라이버시', url: 'https://www.apple.com/safari/' }],
    checked: '2026-11'
  },
  {
    id: 'duckduckgo-browser', name: 'DuckDuckGo Browser', url: 'https://duckduckgo.com/browser', group: 'browser',
    summary: '추적 차단이 켜진 채 나오는 쉬운 프라이버시 브라우저',
    description: 'DuckDuckGo가 만든 브라우저로, 서드파티 추적기 차단, 쿠키 동의 팝업 자동 처리, 이메일 추적 방지, Fire Button(탭과 데이터 한 번에 삭제)이 기본이에요. 엔진은 OS가 주는 웹 렌더러(macOS는 WebKit, Windows는 WebView2, Android는 WebView)를 써요. 모바일이 주력이고 데스크톱은 Windows와 Mac만 있어요.',
    pricing: 'free', tags: ['추적 차단', '쿠키 팝업', 'Fire Button', '모바일'],
    specs: [
      { label: '엔진', value: 'OS 웹뷰 (WebKit, WebView2, Android WebView)' },
      { label: '기본 차단', value: '서드파티 추적기, 쿠키 팝업, 이메일 추적' },
      { label: '플랫폼', value: 'iOS, Android, Windows, macOS' },
      { label: '관할', value: '미국 (DuckDuckGo, Inc.)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['iOS', 'Android', 'Windows', 'macOS'], openSource: false,
    pros: ['설정 없이 쓸 수 있어서 가족이나 처음 쓰는 사람에게 권하기 쉬워요.', '모바일에서 광고와 추적기 차단이 기본이에요.'],
    catch: ['확장이 거의 없어서 uBlock Origin 같은 세밀한 필터는 못 써요.', 'Linux 버전이 없고, 엔진이 OS 구성요소라서 업데이트 시점이 OS에 묶여요.'],
    links: [{ label: '도움말', url: 'https://duckduckgo.com/duckduckgo-help-pages/' }],
    checked: '2026-11'
  },
  {
    id: 'ladybird', name: 'Ladybird', url: 'https://ladybird.org/', group: 'browser',
    summary: 'Chromium도 Gecko도 아닌 완전 독립 엔진, 아직 알파',
    description: '비영리(501(c)(3)) Ladybird가 처음부터 만든 독립 웹 엔진 브라우저예요. Chromium, Gecko, WebKit 어느 쪽 포크도 아니에요. 기본 검색 계약, 암호화폐 토큰 같은 수익 모델도 하지 않겠다고 밝혀요. 2026년 11월 23일 macOS와 Linux용 알파가 나왔어요.',
    pricing: 'open-source', tags: ['독립 엔진', '알파', '비영리', '실험적'],
    specs: [
      { label: '엔진', value: 'LibWeb (처음부터 개발)' },
      { label: '기본 차단', value: '광고, 추적 차단 없음' },
      { label: '플랫폼', value: 'macOS, Linux (Windows는 계획)' },
      { label: '단계', value: '알파 (2026-11)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['macOS', 'Linux'], openSource: true, license: 'BSD-2-Clause',
    pros: ['어떤 광고 회사도 엔진을 쥐고 있지 않은 독립 프로젝트예요.', '후원으로 운영되는 비영리 구조예요.'],
    catch: ['알파라서 일상용으로는 호환성이 부족하고 사이트가 자주 깨져요.', '프라이버시 기능이 아직 없어서 지금은 지켜보는 프로젝트에 가까워요.'],
    links: [{ label: 'GitHub', url: 'https://github.com/LadybirdBrowser/ladybird' }],
    checked: '2026-11'
  },

  /* ===== 검색엔진 ===== */
  {
    id: 'searxng', name: 'SearXNG', url: 'https://github.com/searxng/searxng', group: 'search',
    summary: '여러 검색엔진을 대신 조회해 주는 셀프호스팅 메타검색',
    description: 'Google, Bing, DuckDuckGo 등 여러 검색엔진 결과를 모아 보여 주는 오픈소스 메타검색엔진이에요. 사용자를 추적하거나 프로파일링하지 않아요. 서버가 대신 요청을 보내서 각 엔진에는 서버 IP만 보이고, 직접 Docker로 올리거나 공개 인스턴스를 쓸 수 있어요.',
    pricing: 'open-source', tags: ['메타검색', '셀프호스팅', 'Docker', '오픈소스'],
    specs: [
      { label: '인덱스', value: '없음 (여러 엔진 결과를 통합)' },
      { label: '수익', value: '없음, 광고 없음' },
      { label: '실행', value: '셀프호스팅 또는 공개 인스턴스' },
      { label: '플랫폼', value: 'Docker, Linux, Web' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['광고도 추적도 없고, 쓸 엔진과 순서를 직접 정해요.', '내 서버에서 돌리면 어떤 엔진도 내 IP를 몰라요.'],
    catch: ['공개 인스턴스는 운영자를 믿어야 하고 차단이나 CAPTCHA에 자주 걸려요.', '원 엔진이 막으면 결과가 비어서 서버 관리를 직접 해야 해요.'],
    setup: [
      { text: 'Docker로 컨테이너 실행', code: 'docker run -d --name searxng -p 8080:8080 searxng/searxng' },
      { text: 'http://localhost:8080 에 접속해서 브라우저 기본 검색엔진으로 등록' }
    ],
    links: [{ label: '공개 인스턴스 목록', url: 'https://searx.space/' }, { label: '문서', url: 'https://docs.searxng.org/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'brave-search', name: 'Brave Search', url: 'https://search.brave.com/', group: 'search',
    summary: '빅테크에 기대지 않는 자체 인덱스 검색엔진',
    description: 'Brave가 처음부터 만든 독립 인덱스로 결과를 보여 줘요. 사용자가 규칙을 만들어 순위를 바꾸는 Goggles와 AI 요약이 있어요. Brave 브라우저 없이 아무 브라우저에서나 쓸 수 있어요. 공식 도움말은 결과가 모자란 쿼리에 한해 브라우저가 익명으로 Google에 조회해서 섞어 보여 주는 "Google fallback" 옵션도 설명해요.',
    pricing: 'freemium', tags: ['자체 인덱스', 'Goggles', '광고 기반', 'AI 요약'],
    specs: [
      { label: '인덱스', value: '자체 인덱스 (선택 시 Google 폴백 혼합)' },
      { label: '수익', value: '광고, 광고 없는 유료 Premium' },
      { label: '추가 기능', value: 'Goggles, 반응형 AI 요약' },
      { label: '관할', value: '미국 (Brave Software)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['자체 인덱스라 Bing이나 Google 정책 변화에 덜 흔들려요.', 'Goggles로 원하는 사이트 위주로 순위를 바꿀 수 있어요.'],
    catch: ['폴백을 켜면 Google 결과가 섞이고, 한국어 결과 품질은 Google보다 약해요.', '광고가 붙고, 광고 없이 쓰려면 유료 Premium이 필요해요.'],
    links: [{ label: 'Brave Search 소개', url: 'https://brave.com/search/' }],
    checked: '2026-11'
  },
  {
    id: 'duckduckgo-search', name: 'DuckDuckGo', url: 'https://duckduckgo.com/', group: 'search',
    summary: '기록 없이 쓰는 가장 대중적인 프라이버시 검색',
    description: '검색어와 IP를 프로필로 저장하지 않는 걸로 가장 널리 알려진 검색엔진이에요. 공식 도움말에 따르면 링크와 이미지는 주로 Bing에서 가져오고, 자체 크롤러 DuckDuckBot과 Wikipedia 같은 여러 소스도 함께 써요. !bang으로 다른 사이트 검색으로 바로 넘어갈 수 있어요.',
    pricing: 'free', tags: ['Bing 기반', '!bang', '광고 기반', '대중적'],
    specs: [
      { label: '인덱스', value: '링크와 이미지는 주로 Bing, 자체 크롤러 병행' },
      { label: '수익', value: '검색 광고 (추적 없는 광고)' },
      { label: '기록', value: '검색어, IP 프로필 저장 안 함' },
      { label: '관할', value: '미국 (DuckDuckGo, Inc.)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['빠르고 익숙해서 기본 검색엔진으로 바꾸기 쉬워요.', '!bang 단축키가 정말 편해요.'],
    catch: ['링크 대부분이 Bing에서 와서 Microsoft 쪽 결과 품질과 검열에 영향을 받아요.', '미국 법인이라 미국 법적 요청 대상이에요.'],
    links: [{ label: '개인정보 보호 정책', url: 'https://duckduckgo.com/privacy' }],
    checked: '2026-11'
  },
  {
    id: 'startpage', name: 'Startpage', url: 'https://www.startpage.com/', group: 'search',
    summary: 'Google 결과를 익명으로 전달해 주는 검색',
    description: '네덜란드의 검색엔진으로, 내 검색을 대신 보내서 Google 결과를 IP를 숨긴 채 보여 줘요. 결과 품질은 Google 수준을 원하면서 추적은 줄이고 싶은 사람에게 맞아요. 결과 아래 "Anonymous View"를 누르면 VPN처럼 사이트를 프록시로 열어 줘요. 2019년 광고 기술 회사 System1 계열이 지분 다수를 사서 논란이 됐어요. 2026년 8월에는 Firefox가 독일, 프랑스, 오스트리아, 스위스, 네덜란드 사용자에게 기본 검색 선택지로 넣었어요.',
    pricing: 'free', tags: ['Google 결과', '익명 프록시', '네덜란드', '광고 기반'],
    specs: [
      { label: '인덱스', value: 'Google 결과를 프록시로 전달' },
      { label: '수익', value: '광고' },
      { label: '추가 기능', value: 'Anonymous View 프록시' },
      { label: '관할', value: '네덜란드 (System1 계열 지분 다수)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['IP를 노출하지 않고 Google에 가까운 결과를 받아요.', 'Google 결과라서 한국어 검색도 쓸 만해요.'],
    catch: ['광고 기술 회사 System1이 대주주라서 소유 구조를 불편해하는 사용자가 많아요.', 'Google 결과에 기대고 있어서 독립 인덱스는 아니에요.'],
    links: [{ label: '소개', url: 'https://www.startpage.com/en/about-us' }, { label: 'Firefox 도입 소식', url: 'https://blog.mozilla.org/en/firefox/startpage-on-firefox/' }],
    checked: '2026-11'
  },
  {
    id: 'ecosia', name: 'Ecosia', url: 'https://www.ecosia.org/', group: 'search',
    summary: '수익 전부를 기후 활동에 쓰는 독일 검색엔진',
    description: '독일 Ecosia가 운영하는 검색엔진으로, 이익 전부를 기후 활동에 쓴다고 해요. 공식 사이트에는 심은 나무 수와 월별 재무 보고서가 공개돼 있어요. 검색 결과는 파트너가 주는 결과를 쓰고, Qwant와 만든 유럽 인덱스(EUSP)가 프랑스와 독일부터 일부 쿼리에 적용되고 있어요.',
    pricing: 'free', tags: ['기후', '독일', '광고 기반', 'EUSP'],
    specs: [
      { label: '인덱스', value: '검색 파트너 결과와 EUSP 병행' },
      { label: '수익', value: '광고, 이익 100% 기후 활동' },
      { label: '투명성', value: '월별 재무 보고서 공개' },
      { label: '관할', value: '독일 (Ecosia)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'iOS', 'Android'], openSource: false,
    pros: ['검색할수록 기후 프로젝트에 돈이 가고, 재무 내용이 월마다 공개돼요.', 'AI는 작은 모델을 쓰고 대화를 AI 학습에 쓰지 않는다고 밝혀요.'],
    catch: ['쿠키 배너에 검색 파트너의 서드파티 쿠키가 나와서 "거부"를 눌러야 해요.', '파트너 결과에 기대고 있어서 독립 인덱스는 아니에요.'],
    links: [{ label: '공식 사이트', url: 'https://www.ecosia.org/' }],
    checked: '2026-11'
  },
  {
    id: 'mojeek', name: 'Mojeek', url: 'https://www.mojeek.com/', group: 'search',
    summary: '추적 없이 자체 크롤러로 만든 영국의 독립 인덱스',
    description: '영국 Mojeek가 직접 크롤링한 90억 쪽 이상의 인덱스를 써요. 15년 넘게 추적 없는 독립 검색을 해 왔다고 밝혀요. 인덱스가 작아서 롱테일 결과와 한국어는 약하지만, 큰 검색엔진의 순위 편향이 없다는 게 장점이에요.',
    pricing: 'free', tags: ['자체 인덱스', '영국', '추적 없음', 'API'],
    specs: [
      { label: '인덱스', value: '자체 크롤러, 90억 쪽 이상 (2025)' },
      { label: '수익', value: '광고와 검색 API 판매' },
      { label: '기록', value: '추적 없음 (공식)' },
      { label: '관할', value: '영국 (Mojeek Limited)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['Bing이나 Google에 기대지 않는 서구권 독립 인덱스예요.', '개인화가 없어서 같은 검색어엔 같은 결과가 나와요.'],
    catch: ['인덱스가 작아서 한국어와 최신 뉴스 결과가 부족해요.', '영어 외 지역 검색에서는 결과가 비기도 해요.'],
    links: [{ label: '소개', url: 'https://www.mojeek.com/about/' }],
    checked: '2026-11'
  },
  {
    id: 'qwant', name: 'Qwant', url: 'https://www.qwant.com/', group: 'search',
    summary: '프랑스 검색, EU 자체 인덱스(EUSP)를 조금씩 확대 중',
    description: '프랑스 기업의 검색엔진으로, 검색 기록을 저장하거나 데이터를 팔지 않는다고 밝혀요. 2025년 8월 Ecosia와 함께 만든 유럽 인덱스(EUSP)를 프랑스부터 도입하고 이후 독일로 넓혔어요. 다만 일부 쿼리만 이 인덱스로 처리하고 나머지는 Bing에 기대요. 계정을 만들면 AI 요약 기능을 쓸 수 있어요.',
    pricing: 'free', tags: ['EU', '프랑스', 'EUSP', '광고 기반'],
    specs: [
      { label: '인덱스', value: 'Bing과 EUSP 자체 인덱스 병행' },
      { label: '수익', value: '광고' },
      { label: '기록', value: '검색 기록 저장 안 함 (공식)' },
      { label: '관할', value: '프랑스 (Qwant SAS), GDPR 적용' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'iOS', 'Android'], openSource: false,
    pros: ['유럽 사업자라 GDPR 적용을 받아요.', '독자 인덱스로 가는 전환이 실제로 진행되고 있어요.'],
    catch: ['EUSP 비중이 아직 작아서 대부분은 Bing에 기대요.', '한국어 검색 품질은 낮은 편이에요.', 'AI 같은 부가 기능은 계정이 있어야 하고, 이 경우 파트너와 데이터를 공유할 수 있어요.'],
    links: [{ label: 'EUSP 소개', url: 'https://betterweb.qwant.com/en/2024/11/08/ecosia-and-qwant-join-forces-to-develop-european-search-index/' }],
    checked: '2026-11'
  },
  {
    id: 'marginalia-search', name: 'Marginalia Search', url: 'https://marginalia-search.com/', group: 'search',
    summary: '광고 없는 개인 웹 전용, 독립 소형 검색엔진',
    description: '상업 사이트보다 개인 블로그와 작은 웹을 우선해서 보여 주는 오픈소스 검색엔진이에요. 직접 만든 크롤러와 인덱스를 쓰고, AI는 쓰지 않는다고 소개해요. 일반 검색을 대신하기보다 읽을거리를 발견하는 용도에 맞아요.',
    pricing: 'free', tags: ['자체 인덱스', 'Small Web', '광고 없음', '오픈소스'],
    specs: [
      { label: '인덱스', value: '자체 크롤러 (비상업 콘텐츠 우선)' },
      { label: '로그', value: 'IP 접속 로그 최대 24시간' },
      { label: '추적', value: '제3자와 데이터 공유 없음 (공식)' },
      { label: '라이선스', value: 'AGPL' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: true, license: 'AGPL-3.0',
    pros: ['SEO 상업 사이트가 걸러져서 읽을 만한 개인 글이 잘 나와요.', '코드가 공개돼 있고 광고가 없어요.'],
    catch: ['쇼핑, 뉴스, 최신 정보 검색에는 안 맞고 한국어 결과는 거의 없어요.', '후원에 기대는 소규모 프로젝트라 지속 여부는 후원에 달려 있어요.'],
    links: [{ label: 'Git 저장소', url: 'https://git.marginalia.nu/' }],
    checked: '2026-11'
  },
  {
    id: 'kagi', name: 'Kagi', url: 'https://kagi.com/', group: 'search',
    summary: '광고 없는 유료 검색, 체험 100회 무료',
    description: '광고 대신 구독료로 운영하는 검색엔진이에요. 사이트별로 순위를 올리거나 내리거나 차단하는 설정이 세밀해요. 무료 체험은 검색 100회와 Kagi Assistant 100회예요. 이후에는 Starter 월 $5(300회), Professional 월 $10(무제한), Ultimate 월 $25예요. 완전 무료는 아니니 체험해 보고 쓸지 정하는 용도예요.',
    pricing: 'trial', tags: ['유료', '광고 없음', '체험 100회', '순위 조정'],
    specs: [
      { label: '체험', value: '검색 100회, Assistant 100회' },
      { label: '유료', value: 'Starter $5/월(300회), Professional $10/월(무제한)' },
      { label: '수익', value: '구독 (광고 없음)' },
      { label: '관할', value: '미국 (Kagi Inc.)' }
    ],
    requirements: { card: null, phone: false, account: true }, platforms: ['Web', 'iOS', 'Android'], openSource: false,
    pros: ['광고와 SEO 스팸이 적어서 결과가 깔끔하고, 사이트별 가중치를 조절할 수 있어요.', '광고 모델이 아니라서 사용자가 곧 고객이에요.'],
    catch: ['체험이 끝나면 유료이고 Starter는 월 300회로 제한돼요.', '가입이 필요해서 완전 익명 사용은 어려워요.', '체험 가입 때 카드가 필요한지는 공식 요금 페이지에 안 나와 있어요.'],
    links: [{ label: '요금제', url: 'https://kagi.com/pricing' }],
    checked: '2026-11'
  },

  /* ===== 확장 ===== */
  {
    id: 'ublock-origin', name: 'uBlock Origin / uBO Lite', url: 'https://ublockorigin.com/', group: 'extension',
    summary: 'Firefox는 완전판, Chrome은 MV3용 uBO Lite',
    description: '가장 널리 쓰는 오픈소스 콘텐츠 차단기예요. Chrome이 Manifest V2 확장을 완전히 막으면서 Chrome에서는 원본이 안 돌아가게 됐고, 같은 개발자가 MV3용으로 uBlock Origin Lite를 따로 냈어요. Firefox는 지금도 원본을 지원해서 CNAME 위장 추적기 탐지, HTML 필터링 같은 기능이 Firefox에서 가장 잘 돌아요.',
    pricing: 'open-source', tags: ['광고 차단', 'MV3', 'Firefox', '오픈소스'],
    specs: [
      { label: '지원 브라우저', value: '원본은 Firefox 등, Lite는 Chrome과 Edge' },
      { label: '차단 범위', value: '광고, 추적기, 악성 도메인 (필터 목록 기반)' },
      { label: '텔레메트리', value: '없음' },
      { label: 'Chrome MV3', value: 'Lite는 규칙 개수와 동적 필터링에 제한' },
      { label: '관할', value: '개인 개발자 (Raymond Hill)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'GPL-3.0',
    pros: ['메모리를 적게 쓰고 필터 목록과 규칙을 직접 편집할 수 있어요.', 'Firefox에서는 Chrome용보다 훨씬 강하게 막아요.'],
    catch: ['Chrome과 Edge에서는 uBO Lite만 쓸 수 있고 원본보다 필터링 능력이 낮아요.', '"uBlock" 이름을 베낀 가짜 확장이 있어서 개발자 Raymond Hill의 공식 링크로 설치해야 해요.'],
    links: [{ label: 'uBO Lite (Chrome)', url: 'https://chromewebstore.google.com/detail/ublock-origin-lite/ddkjiahejlhfcafbddmgiahcphecmpfh' }, { label: 'Firefox 애드온', url: 'https://addons.mozilla.org/firefox/addon/ublock-origin/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'firefox-multi-account-containers', name: 'Firefox Multi-Account Containers', url: 'https://github.com/mozilla/multi-account-containers', group: 'extension',
    summary: '사이트별로 쿠키와 로그인을 분리해 담는 Firefox 확장',
    description: 'Mozilla가 만든 확장으로, 탭을 색깔별 컨테이너로 나눠서 쿠키와 로그인을 서로 격리해요. 업무용, 쇼핑용, 소셜용을 한 브라우저에서 섞이지 않게 쓸 수 있어요. 한 사이트를 특정 컨테이너에서만 열리게 고정하면 추적이 사이트 사이를 따라다니기 어려워져요.',
    pricing: 'open-source', tags: ['컨테이너', '쿠키 분리', 'Firefox', 'Mozilla'],
    specs: [
      { label: '동작', value: '탭을 컨테이너별로 쿠키, 스토리지 분리' },
      { label: '차단 범위', value: '차단 아님, 사이트 간 쿠키 격리' },
      { label: '지원 브라우저', value: 'Firefox (Floorp 등 Firefox 계열)' },
      { label: '관할', value: '미국 (Mozilla)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'MPL-2.0',
    pros: ['계정을 여러 개 동시에 로그인해 놓고 쓸 수 있어요.', '사이트마다 컨테이너를 고정해서 서드파티 쿠키 추적을 끊어요.'],
    catch: ['Firefox 계열에서만 쓰고 Chrome에는 없어요.', 'IP 주소나 브라우저 지문은 숨기지 못해요.'],
    links: [{ label: 'GitHub', url: 'https://github.com/mozilla/multi-account-containers' }, { label: 'Mozilla 안내', url: 'https://support.mozilla.org/en-US/kb/containers' }],
    checked: '2026-11'
  },
  {
    id: 'privacy-badger', name: 'Privacy Badger', url: 'https://privacybadger.org/', group: 'extension',
    summary: 'EFF가 만든, 목록 없이 학습으로 추적기를 막는 확장',
    description: 'EFF가 만든 확장이에요. 필터 목록 대신 돌아다니는 동안 같은 서드파티가 여러 사이트에서 나를 따라오는지 관찰해서 추적기를 스스로 배우고 막아요. 광고 차단기가 아니라 추적 차단기라서 uBlock Origin과 함께 쓰는 보조 도구예요. Do Not Track과 Global Privacy Control 신호도 보내요.',
    pricing: 'open-source', tags: ['추적 차단', 'EFF', '학습형', 'GPC'],
    specs: [
      { label: '차단 방식', value: '행동 관찰로 자동 학습 (필터 목록 아님)' },
      { label: '차단 범위', value: '서드파티 추적기, GPC 신호' },
      { label: '텔레메트리', value: '없음' },
      { label: '지원 브라우저', value: 'Firefox, Chrome, Edge, Opera' },
      { label: '관할', value: '미국 (EFF, 비영리)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'GPL-3.0',
    pros: ['깔아 두기만 하면 되고, 비영리 단체가 관리해서 믿을 만해요.', '광고 차단과 계층이 달라서 uBO와 겹치지 않아요.'],
    catch: ['광고 자체는 못 막아요.', '학습 초기에는 사이트별로 일부 추적기가 남아요.'],
    links: [{ label: 'Firefox 애드온', url: 'https://addons.mozilla.org/firefox/addon/privacy-badger17/' }],
    checked: '2026-11'
  },
  {
    id: 'ghostery', name: 'Ghostery', url: 'https://www.ghostery.com/ghostery-browser-extension', group: 'extension',
    summary: '추적기 정보 패널이 있는 무료 광고, 추적 차단 확장',
    description: '광고, 팝업, 쿠키, 추적기를 막고 방문한 사이트에 어떤 추적기가 있는지 패널로 보여 주는 무료 확장이에요. Chrome, Firefox, Safari, Edge, Opera, Brave에서 쓸 수 있고 코드는 GitHub에 공개돼 있어요. 쿠키 팝업을 자동으로 정리하는 기능도 있어요.',
    pricing: 'free', tags: ['광고 차단', '추적기 패널', '쿠키 팝업', '오픈소스'],
    specs: [
      { label: '차단 범위', value: '광고, 팝업, 추적기, 쿠키 팝업' },
      { label: '지원 브라우저', value: 'Chrome, Firefox, Safari, Edge, Opera, Brave' },
      { label: '모바일', value: 'iOS Safari, Android는 Edge와 Firefox' },
      { label: '기능', value: '추적기 정보 패널, 검색 결과 미리보기' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: true, license: 'GPL-3.0',
    pros: ['어떤 추적기가 누구 것인지 한눈에 보여 줘서 이해하기 쉬워요.', 'Safari iOS에서도 쓸 수 있는 몇 안 되는 차단 확장이에요.'],
    catch: ['Android Chrome은 확장을 안 받아서 Edge나 Firefox에서만 써요.', 'iOS Safari 버전은 기능이 줄어든 버전이라고 공식 페이지가 밝혀요.'],
    links: [{ label: 'GitHub', url: 'https://github.com/ghostery/ghostery-extension' }],
    checked: '2026-11'
  },
  {
    id: 'consent-o-matic', name: 'Consent-O-Matic', url: 'https://consentomatic.au.dk/', group: 'extension',
    summary: '쿠키 동의 팝업에서 필수 외 항목을 자동 거부',
    description: '덴마크 오르후스 대학교가 만든 확장이에요. 쿠키 동의 팝업을 알아보고 필수 쿠키 외 항목을 거부하는 쪽으로 자동 응답해요. 분석, 마케팅, 개인화 중 어떤 걸 허용할지는 설정에서 정해요. 팝업을 숨기기만 하는 확장과 달리 실제로 동의 양식을 처리해요.',
    pricing: 'open-source', tags: ['쿠키 팝업', 'GDPR', '자동 응답', '대학 개발'],
    specs: [
      { label: '동작', value: 'CMP 팝업을 감지해 선택지를 자동 설정' },
      { label: '차단 범위', value: '동의 팝업 처리 (광고, 추적기는 차단 안 함)' },
      { label: '텔레메트리', value: '없음' },
      { label: '지원 브라우저', value: 'Firefox, Chrome, Edge, Safari' },
      { label: '관할', value: '덴마크 (오르후스 대학교)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: true, license: 'MIT',
    pros: ['거부 버튼을 매번 찾지 않아도 되고, 허용 범위를 직접 정해요.', '대학 연구 프로젝트라 광고나 수익 목적이 없어요.'],
    catch: ['지원하지 않는 동의 관리 플랫폼은 팝업이 그대로 떠요.', '추적기를 막지는 않아서 uBlock Origin과 함께 써야 해요.'],
    links: [{ label: 'GitHub', url: 'https://github.com/cavi-au/Consent-O-Matic' }],
    checked: '2026-11'
  },
  {
    id: 'clearurls', name: 'ClearURLs', url: 'https://docs.clearurls.xyz/', group: 'extension',
    summary: '링크의 utm 같은 추적 파라미터를 자동 제거',
    description: '링크 주소에 붙는 utm_source, fbclid 같은 추적 파라미터를 규칙에 따라 지우고, 광고 리디렉션도 일부 우회해요. 링크를 복사해서 공유할 때 주소가 깔끔해져요. 로컬 규칙으로 동작해서 따로 통신하지 않아요.',
    pricing: 'open-source', tags: ['URL 정리', '추적 파라미터', '링크 공유', '오픈소스'],
    specs: [
      { label: '동작', value: '주소의 추적 파라미터를 규칙으로 제거' },
      { label: '차단 범위', value: 'URL 파라미터, ETag 일부 (요청 차단은 아님)' },
      { label: '텔레메트리', value: '없음' },
      { label: '지원 브라우저', value: 'Firefox, Chrome, Edge' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'LGPL-3.0',
    pros: ['주소가 짧고 깨끗해져서 공유할 때 추적이 덜 따라가요.', '가볍고 규칙을 직접 볼 수 있어요.'],
    catch: ['파라미터를 지우다가 일부 사이트의 로그인이나 쿠폰 링크가 깨질 수 있어서 예외 등록이 필요해요.', '추적기 요청 자체는 못 막아요.'],
    links: [{ label: 'GitHub', url: 'https://github.com/ClearURLs/Addon' }],
    checked: '2026-11'
  },
  {
    id: 'adguard-extension', name: 'AdGuard 브라우저 확장', url: 'https://adguard.com/en/adguard-browser-extension/overview.html', group: 'extension',
    summary: 'uBO 대안, 무료 확장은 오픈소스 필터 엔진 기반',
    description: 'AdGuard가 만든 무료 광고, 추적 차단 확장이에요. 오픈소스 필터 엔진을 써요. Chrome에서는 MV3 버전으로 나오고, 규칙 수 제한을 받는 건 uBO Lite와 같아요. AdGuard의 DNS 필터와 데스크톱 앱은 유료나 별도 제품이고, 이 항목은 브라우저 확장만 다뤄요.',
    pricing: 'freemium', tags: ['광고 차단', 'MV3', '필터 목록', '유료 앱 별도'],
    specs: [
      { label: '차단 범위', value: '광고, 추적기, 피싱 도메인, 일부 쿠키 팝업' },
      { label: '텔레메트리', value: '필터 사용 통계 선택 전송 (설정에서 끔)' },
      { label: '지원 브라우저', value: 'Chrome, Firefox, Edge, Opera, Safari' },
      { label: '관할', value: '키프로스 (AdGuard Software Ltd)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: true, license: 'GPL-3.0',
    pros: ['Safari와 iOS처럼 uBO가 약한 환경에서도 쓸 수 있어요.', '필터 목록 설명과 화면이 친절해서 입문하기 쉬워요.'],
    catch: ['Chrome MV3 제한은 uBO Lite와 똑같이 적용되고, 일부 기능은 유료 버전이 필요해요.', '상업 회사 제품이라 수익은 유료 앱과 서비스 판매에서 나와요.'],
    links: [{ label: 'GitHub', url: 'https://github.com/AdguardTeam/AdguardBrowserExtension' }],
    checked: '2026-11'
  },
  {
    id: 'noscript', name: 'NoScript', url: 'https://noscript.net/', group: 'extension',
    summary: '믿는 사이트만 스크립트를 허용하는 강한 차단 확장',
    description: '기본으로 JavaScript, iframe, 플러그인을 막고 내가 허용한 도메인만 실행하게 하는 확장이에요. Tor Browser에도 번들돼 있고 XSS와 클릭재킹 방어도 해 줘요. 설정을 직접 해야 하는 대신 스크립트로 하는 추적과 공격을 크게 줄여요.',
    pricing: 'open-source', tags: ['스크립트 차단', '화이트리스트', 'Tor Browser', '보안'],
    specs: [
      { label: '동작', value: '기본 JS, iframe 차단 후 허용 목록 방식' },
      { label: '차단 범위', value: 'JavaScript, iframe, 플러그인, XSS, 클릭재킹' },
      { label: '텔레메트리', value: '없음' },
      { label: '지원 브라우저', value: 'Firefox, Chrome, Edge' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'GPL-3.0',
    pros: ['스크립트 단위로 막아서 추적과 공격 표면을 가장 크게 줄여요.', 'Tor Browser가 번들로 쓸 만큼 검증된 도구예요.'],
    catch: ['요즘 사이트는 대부분 허용 설정 없이는 깨져서 초보자에게는 번거로워요.', '도메인마다 판단해야 해서 쓰다 보면 피로해요.'],
    links: [{ label: 'Firefox 애드온', url: 'https://addons.mozilla.org/firefox/addon/noscript/' }],
    checked: '2026-11'
  },
  {
    id: 'localcdn', name: 'LocalCDN', url: 'https://www.localcdn.org/', group: 'extension',
    summary: 'CDN 라이브러리 요청을 로컬 사본으로 대체',
    description: 'jQuery, Bootstrap 같은 라이브러리를 Google이나 Cloudflare 같은 CDN에서 불러올 때, 확장에 들어 있는 로컬 사본으로 바꿔 줘요. CDN 운영자에게 내 방문 기록이 넘어가는 걸 줄여요. Decentraleyes의 후속 성격이고 주 대상은 Firefox예요.',
    pricing: 'open-source', tags: ['CDN', '로컬 사본', 'Firefox', 'Decentraleyes'],
    specs: [
      { label: '동작', value: 'CDN 요청을 번들 라이브러리로 대체' },
      { label: '차단 범위', value: '주요 CDN의 JS, CSS, 폰트 요청' },
      { label: '텔레메트리', value: '없음' },
      { label: '지원 브라우저', value: 'Firefox 중심 (Chromium 일부)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'MPL-2.0',
    pros: ['CDN에 방문 기록이 남는 걸 줄이고 사이트 속도도 조금 빨라져요.', '설치만 하면 알아서 동작해요.'],
    catch: ['번들된 라이브러리 버전만 대체해서 효과가 사이트마다 달라요.', '다른 차단 확장과 요청 처리 순서가 겹치면 충돌할 수 있어서 uBO와 쓸 때는 설정이 필요해요.'],
    links: [{ label: 'Codeberg', url: 'https://codeberg.org/nobody/LocalCDN' }],
    checked: '2026-11'
  }
]);
