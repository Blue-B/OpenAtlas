OpenAtlas.add('browser', [
  /* ===== 브라우저 ===== */
  {
    id: 'brave', name: 'Brave', url: 'https://brave.com/', group: 'browser',
    summary: '광고·추적기를 기본 차단하는 Chromium 브라우저',
    description: 'Chromium 기반이며 Shields가 광고, 추적기, 서드파티 쿠키, 핑거프린팅을 설치 직후부터 차단합니다. Chrome 웹 스토어 확장을 그대로 쓸 수 있고, 자체 검색엔진(Brave Search)과 번들 VPN·AI 기능이 함께 들어 있습니다. 광고 차단은 확장이 아닌 네이티브 코드라 Manifest V3 영향을 덜 받습니다.',
    pricing: 'open-source', tags: ['Chromium', '기본 차단', '광고 차단', '모바일'],
    specs: [
      { label: '엔진', value: 'Chromium (Blink)' },
      { label: '기본 차단', value: '광고·추적기·서드파티 쿠키·핑거프린팅 (Shields)' },
      { label: '텔레메트리', value: '익명화한 사용 통계(P3A), 설정에서 끌 수 있음' },
      { label: '플랫폼', value: 'Windows·macOS·Linux·Android·iOS' },
      { label: '관할', value: '미국 (Brave Software)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: true, license: 'MPL-2.0',
    pros: ['설정 없이도 차단 수준이 높고 Chrome 확장 호환성이 좋습니다.', '모바일 버전에서도 같은 차단 기능을 씁니다.'],
    catch: ['Rewards, 암호화폐 지갑, AI(Leo), 뉴스 같은 부가 기능이 기본 UI에 섞여 있어 설정에서 직접 꺼야 합니다.', 'Chromium 기반이라 Google의 엔진 방향에서 자유롭지 않습니다.'],
    links: [{ label: 'Brave 프라이버시 업데이트', url: 'https://brave.com/privacy-updates/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'firefox', name: 'Firefox', url: 'https://www.firefox.com/', group: 'browser',
    summary: 'Gecko 엔진을 지키는 비영리 브라우저, 2025 약관 논란 있음',
    description: 'Mozilla가 만드는 오픈소스 브라우저로 Chromium이 아닌 독자 엔진 Gecko를 씁니다. 향상된 추적 방지(ETP), 쿠키 분리(Total Cookie Protection)가 기본이고 uBlock Origin 전체 기능을 쓸 수 있는 몇 안 되는 주류 브라우저입니다. 2025년 2월 처음 Terms of Use를 도입하면서 FAQ에서 "데이터를 판매하지 않는다"는 문구가 빠져 논란이 됐고, Mozilla는 법적 정의가 넓어서 그렇다며 문구를 고쳤습니다. 2026년 2월 Firefox 148에서는 AI 기능을 한 번에 끄는 AI Controls가 추가됐습니다.',
    pricing: 'open-source', tags: ['Gecko', '주류', 'uBlock Origin', '모바일'],
    specs: [
      { label: '엔진', value: 'Gecko' },
      { label: '기본 차단', value: '알려진 추적기·서드파티 쿠키 분리·핑거프린터 일부' },
      { label: '텔레메트리', value: '기본 수집, 설정에서 끌 수 있음' },
      { label: '플랫폼', value: 'Windows·macOS·Linux·Android·iOS' },
      { label: '관할', value: '미국 (Mozilla Foundation·Corporation)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: true, license: 'MPL-2.0',
    pros: ['Chromium 독점에 맞서는 유일한 대형 독립 엔진입니다.', 'about:config와 enterprise policy로 세밀하게 잠글 수 있고, Android에서도 확장을 씁니다.'],
    catch: ['2025년 약관·개인정보 처리방침 개정으로 신뢰가 흔들렸습니다. 데이터 수집은 설정에서 직접 꺼야 합니다.', '기본 설정은 Brave나 LibreWolf보다 차단이 약해서 추가 확장이나 설정 강화가 필요합니다.'],
    links: [{ label: 'Terms of Use', url: 'https://www.mozilla.org/en-US/about/legal/terms/firefox/' }, { label: '개인정보 처리방침', url: 'https://www.mozilla.org/en-US/privacy/firefox/' }],
    checked: '2026-11'
  },
  {
    id: 'librewolf', name: 'LibreWolf', url: 'https://librewolf.net/', group: 'browser',
    summary: '텔레메트리 제거와 강화 설정이 기본인 Firefox 포크',
    description: 'Firefox를 기반으로 텔레메트리, Pocket, 스폰서 콘텐츠 같은 요소를 빼고 프라이버시 설정을 강하게 잡아 둔 커뮤니티 빌드입니다. uBlock Origin이 기본 설치되고 검색엔진도 프라이버시 지향으로 바뀌어 있습니다. Firefox 업스트림을 빠르게 따라가므로 보안 패치가 늦지 않습니다.',
    pricing: 'open-source', tags: ['Gecko', 'Firefox 포크', '강화 설정', '텔레메트리 없음'],
    specs: [
      { label: '엔진', value: 'Gecko (Firefox 추종)' },
      { label: '기본 차단', value: 'uBlock Origin 번들 + ETP 강화 + 핑거프린팅 저항 옵션' },
      { label: '텔레메트리', value: '제거' },
      { label: '플랫폼', value: 'Windows·macOS·Linux' },
      { label: '관할', value: '커뮤니티 프로젝트 (법인 없음)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'MPL-2.0',
    pros: ['설치만 해도 Firefox보다 훨씬 엄격한 기본값을 얻습니다.', 'Firefox 확장을 그대로 쓰고 Firefox 약관 논란과는 별개의 빌드입니다.'],
    catch: ['강한 기본값 때문에 일부 사이트가 깨집니다. 쿠키·기록 자동 삭제와 핑거프린팅 방어 옵션을 사이트마다 풀어야 할 수 있습니다.', 'Firefox Sync와 같은 Mozilla 계정 서비스는 기본으로 막혀 있어 따로 설정해야 합니다.'],
    links: [{ label: '설치 안내', url: 'https://librewolf.net/installation/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'mullvad-browser', name: 'Mullvad Browser', url: 'https://mullvad.net/en/browser', group: 'browser',
    summary: 'Tor Browser 방어를 Tor 네트워크 없이 쓰는 브라우저',
    description: 'Tor Project와 Mullvad VPN이 공동 개발했습니다. Tor Browser의 핑거프린팅 저항 방식(모든 사용자가 같은 모습으로 보이게 만드는 방식)을 가져오되 Tor 네트워크는 쓰지 않아서, VPN이나 신뢰하는 프록시와 함께 쓰도록 설계됐습니다. 2026년 11월 Mullvad Browser 16.0은 Firefox ESR 153과 Tor Browser 16.0을 기반으로 하며 Linux ARM64를 지원합니다.',
    pricing: 'open-source', tags: ['Gecko', '핑거프린팅 저항', 'Tor Project', 'VPN 병행'],
    specs: [
      { label: '엔진', value: 'Gecko (Firefox ESR)' },
      { label: '기본 차단', value: '핑거프린팅 저항 + uBlock Origin 번들' },
      { label: '텔레메트리', value: '없음' },
      { label: '플랫폼', value: 'Windows·macOS·Linux' },
      { label: '관할', value: '스웨덴 (Mullvad VPN AB)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'MPL-2.0',
    pros: ['Mullvad VPN 계정 없이도 누구나 쓸 수 있습니다.', 'Tor보다 빠르고 일상 사이트 호환이 좋은 편입니다.'],
    catch: ['IP 숨기기는 하지 않으므로 VPN 없이 쓰면 IP가 그대로 노출됩니다.', '핑거프린팅 저항 때문에 창 크기 고정, 시간대 통일 등으로 불편이 있고 확장을 더 설치하면 그 사용자만 구별될 수 있습니다.'],
    links: [{ label: 'Tor Browser 다운로드', url: 'https://www.torproject.org/download/' }],
    checked: '2026-11'
  },
  {
    id: 'tor-browser', name: 'Tor Browser', url: 'https://www.torproject.org/download/', group: 'browser',
    summary: '트래픽을 Tor 3중 릴레이로 보내는 익명 브라우저',
    description: 'Firefox ESR을 개조해 모든 연결을 Tor 네트워크로 보내고, 핑거프린팅 저항과 사이트별 회로 분리, NoScript 번들을 더했습니다. 검열 지역 접속, 내부고발, 신원 분리가 필요한 상황에 쓰는 브라우저입니다. VPN 서비스와 달리 한 사업자를 믿을 필요가 없는 대신 속도가 느립니다. 2026년 7월 기준 Tor Browser 16 알파가 Firefox ESR 153 기반이고 Android 버전도 같은 방향으로 올라가고 있습니다.',
    pricing: 'open-source', tags: ['Tor', '익명성', 'Gecko', '검열 우회'],
    specs: [
      { label: '엔진', value: 'Gecko (Firefox ESR)' },
      { label: '기본 차단', value: 'Tor 회로 분리 + NoScript + 핑거프린팅 저항' },
      { label: '텔레메트리', value: '없음' },
      { label: '플랫폼', value: 'Windows·macOS·Linux·Android' },
      { label: '관할', value: '미국 (The Tor Project, 비영리)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'MPL-2.0',
    pros: ['IP와 브라우저 지문 모두에서 가장 강한 익명성을 줍니다.', '.onion 사이트에 접속할 수 있고 브릿지로 검열도 우회합니다.'],
    catch: ['릴레이 3단 때문에 느리고 영상 스트리밍에는 부적합합니다.', '일부 사이트는 Tor 출구 IP를 차단하거나 CAPTCHA를 계속 요구합니다.', '창을 최대화하거나 확장을 추가하면 익명성이 약해집니다.'],
    links: [{ label: '사용 가이드', url: 'https://support.torproject.org/tbb/' }],
    checked: '2026-11'
  },
  {
    id: 'zen-browser', name: 'Zen Browser', url: 'https://zen-browser.app/', group: 'browser',
    summary: '세로 탭과 워크스페이스를 얹은 Firefox 포크',
    description: 'Firefox를 기반으로 세로 탭, Spaces(작업 공간), 분할 보기, 사이트별 Boosts를 넣은 오픈소스 브라우저입니다. Arc에서 넘어오는 사용자가 많고 2026년 Arc 종료 발표 이후 마이그레이션 기능도 추가됐습니다. 프라이버시 도구라기보다는 Firefox의 확장 호환과 추적 방지를 유지하면서 쓰기 편한 UI를 얻는 선택지입니다.',
    pricing: 'open-source', tags: ['Gecko', 'Firefox 포크', '세로 탭', 'Arc 대안'],
    specs: [
      { label: '엔진', value: 'Gecko (Firefox 추종, 주간 배포)' },
      { label: '기본 차단', value: 'Firefox의 ETP와 확장 호환' },
      { label: '플랫폼', value: 'Windows·macOS·Linux' },
      { label: '배포 단계', value: '베타 (버전명에 b 표기)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'MPL-2.0',
    pros: ['Firefox 확장과 about:config 설정을 그대로 씁니다.', 'UI가 Arc와 비슷해 갈아타기 쉽습니다.'],
    catch: ['아직 베타 단계이고 Firefox보다 업데이트 흐름이 빨라 변경이 잦습니다.', '프라이버시 강화는 Firefox 기본 수준이어서 LibreWolf 같은 강화 설정은 직접 해야 합니다.'],
    links: [{ label: 'GitHub', url: 'https://github.com/zen-browser/desktop' }],
    checked: '2026-11'
  },
  {
    id: 'helium', name: 'Helium', url: 'https://helium.computer/', group: 'browser',
    summary: 'ungoogled-chromium 기반, uBlock Origin 기본 탑재',
    description: 'ungoogled-chromium을 바탕으로 크게 손본 Chromium 브라우저로, Google 서비스 연동을 제거하고 uBlock Origin을 기본으로 넣었습니다. UI는 최소한으로 줄였고 Brave와 달리 암호화폐나 AI 같은 부가 기능이 없습니다. 비교적 새 프로젝트라 장기 유지 기록은 짧습니다.',
    pricing: 'open-source', tags: ['Chromium', 'ungoogled', 'uBlock Origin', '미니멀'],
    specs: [
      { label: '엔진', value: 'Chromium (ungoogled-chromium 기반)' },
      { label: '기본 차단', value: 'uBlock Origin 기본 탑재, Google 서비스 제거' },
      { label: '플랫폼', value: 'Windows·macOS·Linux' },
      { label: '개발', value: 'imput 팀 (imputnet)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['MV2 방식 uBlock Origin이 Chromium에서 그대로 동작합니다.', '부가 기능 없이 가볍고 설정이 단순합니다.'],
    catch: ['개인 프로젝트에 가까워 감사나 장기 보안 업데이트 체계가 Brave·Firefox만큼 검증되지 않았습니다.', 'Chromium 보안 패치를 얼마나 빨리 따라오는지 직접 업데이트 로그를 봐야 합니다.'],
    links: [{ label: 'GitHub', url: 'https://github.com/imputnet/helium' }],
    checked: '2026-11'
  },
  {
    id: 'cromite', name: 'Cromite', url: 'https://github.com/uazo/cromite', group: 'browser',
    summary: 'Bromite 계승작, 광고 차단 내장 Chromium (Android 중심)',
    description: '개발이 중단된 Bromite의 후속으로 Android, Windows, Linux 빌드를 제공하는 Chromium 포크입니다. 광고 차단 엔진(Adblock Plus 계열)이 브라우저에 내장돼 CNAME 위장 추적기와 WebSocket 차단까지 하며, Brave와 ungoogled-chromium의 패치도 일부 가져옵니다. 확장 없이 차단이 되는 Android 브라우저를 찾는 사람에게 맞습니다.',
    pricing: 'open-source', tags: ['Chromium', '광고 차단 내장', 'Android', 'Bromite'],
    specs: [
      { label: '엔진', value: 'Chromium (Blink)' },
      { label: '기본 차단', value: '내장 광고 차단(chrome://adblock) + 핑거프린팅 완화' },
      { label: '플랫폼', value: 'Android·Windows·Linux' },
      { label: '배포', value: 'GitHub 릴리스 (Play 스토어 없음)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'Windows', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['Android에서 확장 없이 광고를 막고 Chromium 호환성도 유지합니다.', '개발자가 Bromite 시절부터 이어서 관리하고 있습니다.'],
    catch: ['사실상 1인 개발이고 자동 업데이트가 약합니다. 직접 릴리스를 받아야 하는 환경이 많습니다.', 'iOS와 macOS는 지원하지 않고, Android 최소 버전은 릴리스마다 달라집니다.'],
    links: [{ label: '릴리스', url: 'https://github.com/uazo/cromite/releases' }],
    checked: '2026-11'
  },
  {
    id: 'duckduckgo-browser', name: 'DuckDuckGo Browser', url: 'https://duckduckgo.com/browser', group: 'browser',
    summary: '추적 차단을 켜 둔 상태로 나오는 쉬운 프라이버시 브라우저',
    description: 'DuckDuckGo가 만든 브라우저로 서드파티 추적기 차단, 쿠키 동의 팝업 자동 처리, 이메일 추적 방지, Fire Button(탭과 데이터 한 번에 삭제)이 기본입니다. 엔진은 OS가 제공하는 웹 렌더러(macOS WebKit, Windows WebView2, Android WebView)를 씁니다. 모바일이 주력이고 데스크톱은 Windows와 macOS만 있습니다.',
    pricing: 'free', tags: ['추적 차단', '쿠키 팝업', 'Fire Button', '모바일'],
    specs: [
      { label: '엔진', value: 'OS 웹뷰 (WebKit·WebView2·Android WebView)' },
      { label: '기본 차단', value: '서드파티 추적기·쿠키 팝업·이메일 추적' },
      { label: '플랫폼', value: 'iOS·Android·Windows·macOS' },
      { label: '관할', value: '미국 (DuckDuckGo, Inc.)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['iOS', 'Android', 'Windows', 'macOS'], openSource: false,
    pros: ['설정 없이 쓸 수 있어 가족이나 처음 쓰는 사람에게 권하기 쉽습니다.', '모바일에서 광고·추적기 차단이 기본입니다.'],
    catch: ['확장이 거의 없어 uBlock Origin 같은 세밀한 필터를 쓸 수 없습니다.', 'Linux 데스크톱 버전이 없고, 엔진이 OS 구성요소라 업데이트 시점이 OS와 묶입니다.'],
    links: [{ label: '개인정보 보호 기능 설명', url: 'https://duckduckgo.com/duckduckgo-help-pages/' }],
    checked: '2026-11'
  },
  {
    id: 'ladybird', name: 'Ladybird', url: 'https://ladybird.org/', group: 'browser',
    summary: 'Chromium·Gecko 없는 완전 독립 엔진, 알파 단계',
    description: '비영리 Ladybird Browser Initiative가 처음부터 만든 독립 웹 엔진 기반 브라우저입니다. 구글·애플·모질라 코드를 가져오지 않는다는 점이 핵심입니다. 2026년 11월 23일 macOS와 Linux용 알파가 공개됐고, 개발자와 얼리어답터용 일상 사용 단계를 목표로 하며 베타는 2027년, 정식은 2028년 계획입니다.',
    pricing: 'open-source', tags: ['독립 엔진', '알파', '비영리', '실험적'],
    specs: [
      { label: '엔진', value: 'LibWeb (독자 개발)' },
      { label: '기본 차단', value: '아직 광고·추적 차단 기능 없음' },
      { label: '플랫폼', value: 'macOS·Linux (알파)' },
      { label: '단계', value: '알파 (2026-11), 베타 2027·정식 2028 계획' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['macOS', 'Linux'], openSource: true, license: 'BSD-2-Clause',
    pros: ['어떤 광고 회사도 엔진을 통제하지 않는 독립 프로젝트입니다.', '후원과 기부로만 운영되는 비영리 구조입니다.'],
    catch: ['알파라 일상 브라우저로는 호환성이 부족하고 사이트가 자주 깨집니다.', '프라이버시 기능이 아직 없어 현재는 지켜볼 프로젝트에 가깝습니다.'],
    links: [{ label: 'GitHub', url: 'https://github.com/LadybirdBrowser/ladybird' }],
    checked: '2026-11'
  },

  /* ===== 검색엔진 ===== */
  {
    id: 'brave-search', name: 'Brave Search', url: 'https://search.brave.com/', group: 'search',
    summary: '빅테크에 기대지 않는 자체 인덱스 검색엔진',
    description: 'Brave가 처음부터 만든 독립 인덱스로 결과를 보여 주고, IP나 검색 기록으로 사용자를 프로파일링하지 않는다고 밝힙니다. 사용자가 규칙을 만들어 순위를 바꾸는 Goggles와 AI 요약이 있습니다. Brave 브라우저 없이 아무 브라우저에서나 쓸 수 있습니다.',
    pricing: 'freemium', tags: ['자체 인덱스', 'Goggles', '광고 기반', 'AI 요약'],
    specs: [
      { label: '인덱스', value: '자체 인덱스 (옵션으로 Google 결과 폴백 혼합 가능)' },
      { label: '수익', value: '광고 + 광고 없는 유료 Premium' },
      { label: '기록', value: '프로파일링 안 함을 표방' },
      { label: '관할', value: '미국 (Brave Software)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['자체 인덱스라 Bing·Google 정책 변화에 덜 흔들립니다.', 'Goggles로 원하는 사이트 위주로 결과를 재정렬합니다.'],
    catch: ['폴백 혼합을 켜면 Google 결과가 일부 섞이고, 한국어 결과 품질은 Google보다 약합니다.', '광고가 붙고, 광고 없는 사용은 유료 Premium 플랜이 필요합니다.'],
    links: [{ label: 'Brave Search 소개', url: 'https://brave.com/search/' }],
    checked: '2026-11'
  },
  {
    id: 'duckduckgo-search', name: 'DuckDuckGo', url: 'https://duckduckgo.com/', group: 'search',
    summary: '기록 없이 쓰는 가장 대중적인 프라이버시 검색',
    description: '검색어와 IP를 프로필로 저장하지 않는 것으로 가장 널리 알려진 검색엔진입니다. 링크와 이미지는 주로 Bing에서 가져오고 자체 크롤러 DuckDuckBot과 여러 소스를 함께 씁니다. !bang으로 다른 사이트 검색으로 바로 이동할 수 있습니다.',
    pricing: 'free', tags: ['Bing 기반', '!bang', '광고 기반', '대중적'],
    specs: [
      { label: '인덱스', value: 'Bing 위주 + 자체 크롤러·기타 소스' },
      { label: '수익', value: '검색 광고 (사용자 추적 없는 광고)' },
      { label: '기록', value: '검색어·IP 프로필 저장 안 함' },
      { label: '관할', value: '미국 (DuckDuckGo, Inc.)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['빠르고 익숙해서 기본 검색엔진으로 바꾸기 쉽습니다.', '!bang 단축키가 매우 편합니다.'],
    catch: ['인덱스 대부분이 Bing이라 Microsoft 쪽 결과 품질과 검열에 영향을 받습니다.', '미국 법인이라 미국 법적 요청 대상입니다.'],
    links: [{ label: '개인정보 보호 정책', url: 'https://duckduckgo.com/privacy' }],
    checked: '2026-11'
  },
  {
    id: 'startpage', name: 'Startpage', url: 'https://www.startpage.com/', group: 'search',
    summary: 'Google 결과를 익명 프록시로 전달하는 검색',
    description: '네덜란드 헤이그의 검색엔진으로, 검색을 대신 보내 Google 결과를 받아 IP를 숨긴 채 보여 줍니다. 결과 품질을 Google 수준으로 원하면서 추적을 줄이려는 사람에게 맞습니다. 2019년 광고 기술 회사 System1이 지분 다수를 사서 논란이 됐고, Startpage는 프라이버시 결정권은 창업자들에게 있다고 설명합니다. 2026년 8월에는 Firefox 154가 독일·프랑스·오스트리아·스위스·네덜란드 사용자에게 선택지로 추가했습니다.',
    pricing: 'free', tags: ['Google 결과', '익명 프록시', '네덜란드', '광고 기반'],
    specs: [
      { label: '인덱스', value: '주로 Google 결과를 프록시로 전달' },
      { label: '수익', value: '광고' },
      { label: '추가 기능', value: '익명 보기(Anonymous View) 프록시' },
      { label: '관할', value: '네덜란드 (System1 계열 지분 다수)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['Google에 가까운 결과 품질을 IP 노출 없이 받습니다.', '한국어 검색 품질이 Brave나 Mojeek보다 낫습니다.'],
    catch: ['System1(광고 기술 회사)이 대주주라 소유 구조를 불편하게 보는 사용자가 많습니다.', 'Google 결과에 의존해 독립 인덱스는 아닙니다.'],
    links: [{ label: '개인정보 보호', url: 'https://www.startpage.com/en/search-privacy' }],
    checked: '2026-11'
  },
  {
    id: 'mojeek', name: 'Mojeek', url: 'https://www.mojeek.com/', group: 'search',
    summary: '추적 없이 자체 크롤러로 만든 영국의 독립 인덱스',
    description: '영국 브라이튼의 Mojeek가 직접 크롤링한 90억 쪽 이상의 인덱스를 씁니다. 15년 넘게 추적 없는 검색을 제공해 왔다고 밝힙니다. 규모가 작아 롱테일 결과와 한국어 품질은 약하지만 큰 검색엔진의 순위 편향이 없는 것이 장점입니다.',
    pricing: 'free', tags: ['자체 인덱스', '영국', '추적 없음', 'API'],
    specs: [
      { label: '인덱스', value: '자체 크롤러 (90억 쪽 이상)' },
      { label: '수익', value: '광고와 검색 API 판매' },
      { label: '기록', value: '추적 없음을 표방' },
      { label: '관할', value: '영국 (Mojeek Limited)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['Bing·Google에 의존하지 않는 서구권 독립 인덱스입니다.', '개인화 없이 같은 쿼리엔 같은 결과가 나옵니다.'],
    catch: ['인덱스가 작아 한국어와 최신 뉴스 결과가 부족합니다.', '영어 외 지역 검색에서는 결과가 비어 있기도 합니다.'],
    links: [{ label: '소개', url: 'https://www.mojeek.com/about/' }],
    checked: '2026-11'
  },
  {
    id: 'qwant', name: 'Qwant', url: 'https://www.qwant.com/', group: 'search',
    summary: '프랑스 검색, EU 자체 인덱스(EUSP)를 점차 확대',
    description: '프랑스 기업의 검색엔진으로 추적과 프로파일링을 하지 않는다고 밝힙니다. 2025년 8월 Ecosia와 공동으로 만든 European Search Perspective(EUSP)의 유럽 인덱스를 프랑스부터 도입했고 이후 독일로 확대했지만, 아직 일부 쿼리만 이 인덱스로 처리하고 나머지는 Bing 결과를 함께 씁니다.',
    pricing: 'free', tags: ['EU', '프랑스', 'EUSP', '광고 기반'],
    specs: [
      { label: '인덱스', value: 'Bing + EUSP 자체 인덱스 병행' },
      { label: '수익', value: '광고' },
      { label: '규제 환경', value: 'GDPR 적용' },
      { label: '관할', value: '프랑스 (Qwant SAS)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'iOS', 'Android'], openSource: false,
    pros: ['유럽 사업자로 GDPR 적용을 받습니다.', '독자 인덱스로 가는 전환이 실제로 진행 중입니다.'],
    catch: ['EUSP 인덱스 비중이 아직 작아 대부분은 Bing 의존입니다.', '한국어 검색 품질은 낮은 편입니다.'],
    links: [{ label: 'EUSP 소개', url: 'https://betterweb.qwant.com/en/2024/11/08/ecosia-and-qwant-join-forces-to-develop-european-search-index/' }],
    checked: '2026-11'
  },
  {
    id: 'searxng', name: 'SearXNG', url: 'https://github.com/searxng/searxng', group: 'search',
    summary: '여러 엔진을 대신 조회해 주는 셀프호스팅 메타검색',
    description: 'Google, Bing, DuckDuckGo 등 수십 개 엔진 결과를 모아서 보여 주는 오픈소스 메타검색엔진입니다. 서버가 대신 요청을 보내므로 각 엔진에는 서버 IP만 보이고 쿠키·사용자 정보는 넘기지 않습니다. 직접 Docker로 올리거나 공개 인스턴스를 쓸 수 있습니다.',
    pricing: 'open-source', tags: ['메타검색', '셀프호스팅', 'Docker', '오픈소스'],
    specs: [
      { label: '인덱스', value: '없음 (여러 엔진 결과를 프록시로 통합)' },
      { label: '수익', value: '없음 (광고 없음)' },
      { label: '실행', value: '셀프호스팅 또는 공개 인스턴스' },
      { label: '플랫폼', value: 'Docker·Linux·Web' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['광고와 추적이 없고 사용할 엔진과 순서를 직접 정합니다.', '내 서버에서 돌리면 어떤 엔진도 내 IP를 알지 못합니다.'],
    catch: ['공개 인스턴스는 운영자를 믿어야 하고 차단이나 CAPTCHA로 자주 막힙니다.', '원 엔진이 막으면 결과가 비므로 서버 관리를 직접 해야 합니다.'],
    setup: [
      { text: 'Docker로 컨테이너를 실행합니다.', code: 'docker run -d --name searxng -p 8080:8080 searxng/searxng' },
      { text: 'http://localhost:8080 에 접속하고 브라우저 기본 검색엔진으로 등록합니다.' }
    ],
    links: [{ label: '공개 인스턴스 목록', url: 'https://searx.space/' }, { label: '문서', url: 'https://docs.searxng.org/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'marginalia-search', name: 'Marginalia Search', url: 'https://marginalia-search.com/', group: 'search',
    summary: '광고 없는 개인 웹 전용, 독립 소형 검색엔진',
    description: '스웨덴의 개발자 한 명이 만든 검색엔진으로, 상업 사이트보다 개인 블로그와 작은 웹을 우선 보여 주도록 설계됐습니다. 직접 만든 인덱스를 쓰고 광고나 추적이 없습니다. 일반 검색을 대체하기보다 읽을거리를 발견하는 용도에 맞습니다.',
    pricing: 'free', tags: ['자체 인덱스', 'Small Web', '광고 없음', '오픈소스'],
    specs: [
      { label: '인덱스', value: '자체 크롤러 (작은 웹 중심)' },
      { label: '수익', value: '후원 (광고 없음)' },
      { label: '기록', value: '추적 없음' },
      { label: '관할', value: '스웨덴' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: true, license: 'AGPL-3.0',
    pros: ['SEO 상업 사이트가 걸러져 읽을 만한 개인 글이 잘 나옵니다.', '코드가 공개돼 있고 광고가 없습니다.'],
    catch: ['쇼핑·뉴스·최신 정보 검색에는 맞지 않고 한국어 결과는 거의 없습니다.', '1인 프로젝트라 서비스 지속은 후원에 달려 있습니다.'],
    links: [{ label: 'GitHub', url: 'https://github.com/MarginaliaSearch/MarginaliaSearch' }],
    checked: '2026-11'
  },
  {
    id: 'kagi', name: 'Kagi', url: 'https://kagi.com/', group: 'search',
    summary: '광고 없는 유료 검색, 무료 체험 100회',
    description: '광고 대신 구독료로 운영하는 검색엔진입니다. 여러 검색 소스와 자체 인덱스를 섞고, 사이트별 순위 올리기·내리기·차단을 세밀하게 설정합니다. 무료 체험은 검색 100회와 Kagi Assistant 100회이며 그 뒤로는 Starter $5/월(300회), Professional $10/월, Ultimate $25/월입니다. 무료 사용이 아니므로 체험 후 쓸지 판단하는 용도입니다.',
    pricing: 'trial', tags: ['유료', '광고 없음', '체험 100회', '순위 조정'],
    specs: [
      { label: '체험', value: '검색 100회 + Assistant 100회' },
      { label: '유료', value: 'Starter $5/월 (300회), Professional $10/월 (무제한)' },
      { label: '인덱스', value: '여러 소스 + 자체 인덱스 혼합' },
      { label: '관할', value: '미국 (Kagi Inc.)' }
    ],
    requirements: { card: null, phone: false, account: true }, platforms: ['Web', 'iOS', 'Android'], openSource: false,
    pros: ['광고와 SEO 스팸이 적어 결과가 깔끔하고 사이트별 가중치를 조절할 수 있습니다.', '광고 수익 모델이 아니라 사용자가 고객입니다.'],
    catch: ['체험이 끝나면 유료이고 Starter는 월 300회로 제한됩니다.', '가입 계정이 필요해서 완전 익명 사용은 어렵고, 가입 시 카드 요구 여부는 공식 요금 페이지에 적혀 있지 않습니다.'],
    links: [{ label: '요금제', url: 'https://kagi.com/pricing' }],
    checked: '2026-11'
  },

  /* ===== 확장 ===== */
  {
    id: 'ublock-origin', name: 'uBlock Origin / uBO Lite', url: 'https://ublockorigin.com/', group: 'extension',
    summary: 'Firefox에선 완전판, Chrome에선 MV3용 uBO Lite',
    description: '가장 널리 쓰이는 오픈소스 콘텐츠 차단기입니다. Chrome이 Manifest V2 확장을 완전히 막으면서 Chrome에서는 원본 uBlock Origin이 동작하지 않게 됐고, 같은 개발자가 MV3용으로 uBlock Origin Lite를 따로 냈습니다. Firefox는 지금도 원본을 지원하며 CNAME 위장 추적기 탐지, HTML 필터링 같은 기능은 Firefox에서 가장 잘 동작합니다.',
    pricing: 'open-source', tags: ['광고 차단', 'MV3', 'Firefox', '오픈소스'],
    specs: [
      { label: '지원 브라우저', value: '원본: Firefox 등 / Lite: Chrome·Edge' },
      { label: '차단 범위', value: '광고·추적기·악성 도메인 (필터 목록 기반)' },
      { label: '텔레메트리', value: '없음' },
      { label: 'Chrome MV3', value: 'Lite는 규칙 개수와 동적 필터링에 제한' },
      { label: '관할', value: '개인 개발자 (Raymond Hill)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'GPL-3.0',
    pros: ['메모리 사용량이 작고 필터 목록과 사용자 규칙을 직접 편집합니다.', 'Firefox에서는 Chrome용보다 훨씬 강한 차단을 합니다.'],
    catch: ['Chrome·Edge에서는 uBO Lite만 쓸 수 있고 원본보다 필터링 능력이 낮습니다.', '"uBlock" 이름을 베낀 가짜 확장이 있으므로 개발자 Raymond Hill의 공식 링크로 설치해야 합니다.'],
    links: [{ label: 'uBO Lite (Chrome)', url: 'https://chromewebstore.google.com/detail/ublock-origin-lite/ddkjiahejlhfcafbddmgiahcphecmpfh' }, { label: 'Firefox 애드온', url: 'https://addons.mozilla.org/firefox/addon/ublock-origin/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'privacy-badger', name: 'Privacy Badger', url: 'https://privacybadger.org/', group: 'extension',
    summary: 'EFF가 만든, 목록 없이 학습으로 추적기를 막는 확장',
    description: 'EFF가 만든 확장으로 필터 목록 대신 사이트를 돌아다니며 같은 서드파티가 여러 사이트에서 사용자를 따라오는지 관찰해 추적기를 자동 학습·차단합니다. 광고 차단기가 아니라 추적 차단기이므로 uBlock Origin과 함께 쓰는 보조 도구입니다. Do Not Track과 Global Privacy Control 신호도 보냅니다.',
    pricing: 'open-source', tags: ['추적 차단', 'EFF', '학습형', 'GPC'],
    specs: [
      { label: '차단 방식', value: '행동 관찰 기반 자동 학습 (필터 목록 아님)' },
      { label: '차단 범위', value: '서드파티 추적기·핑거프린팅 일부·GPC 신호' },
      { label: '텔레메트리', value: '없음' },
      { label: '지원 브라우저', value: 'Firefox·Chrome·Edge·Opera' },
      { label: '관할', value: '미국 (EFF, 비영리)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'GPL-3.0',
    pros: ['설정 없이 쓰면 되고 비영리 단체가 관리해 신뢰도가 높습니다.', '결제·광고 차단과 다른 계층이라 uBO와 겹치지 않습니다.'],
    catch: ['광고 자체는 못 막습니다.', '학습 초기에는 사이트별로 일부 추적기가 남습니다.'],
    links: [{ label: 'Firefox 애드온', url: 'https://addons.mozilla.org/firefox/addon/privacy-badger17/' }],
    checked: '2026-11'
  },
  {
    id: 'consent-o-matic', name: 'Consent-O-Matic', url: 'https://consentomatic.au.dk/', group: 'extension',
    summary: '쿠키 동의 팝업에서 필수 외 항목을 자동 거부',
    description: '오르후스 대학교가 만든 확장으로 쿠키 동의 팝업을 감지해 필수 쿠키 외 항목을 거부하는 쪽으로 자동 응답합니다. 사용자가 분석·마케팅·개인화 중 무엇을 허용할지 설정으로 정합니다. 팝업을 숨기기만 하는 확장과 달리 실제로 동의 양식을 처리합니다.',
    pricing: 'open-source', tags: ['쿠키 팝업', 'GDPR', '자동 응답', '대학 개발'],
    specs: [
      { label: '동작', value: 'CMP 팝업을 감지해 선택지를 자동으로 설정' },
      { label: '차단 범위', value: '동의 팝업 처리 (광고·추적기는 차단 안 함)' },
      { label: '텔레메트리', value: '없음' },
      { label: '지원 브라우저', value: 'Firefox·Chrome·Edge·Safari' },
      { label: '관할', value: '덴마크 (오르후스 대학교)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: true, license: 'MIT',
    pros: ['매번 거부 버튼을 찾지 않아도 되고 허용 범위를 사용자가 정합니다.', '대학 연구 프로젝트라 광고·수익 목적이 없습니다.'],
    catch: ['지원하지 않는 동의 관리 플랫폼은 그대로 팝업이 뜹니다.', '추적기 자체를 막는 것이 아니므로 uBlock Origin과 함께 써야 합니다.'],
    links: [{ label: 'GitHub', url: 'https://github.com/cavi-au/Consent-O-Matic' }],
    checked: '2026-11'
  },
  {
    id: 'clearurls', name: 'ClearURLs', url: 'https://docs.clearurls.xyz/', group: 'extension',
    summary: '링크의 utm 같은 추적 파라미터를 자동 제거',
    description: '링크 주소에 붙는 utm_source, fbclid 같은 추적 파라미터를 규칙에 따라 지우고 광고 리디렉션도 일부 우회합니다. 링크를 복사해 공유할 때 주소가 깔끔해집니다. 통신 없이 로컬 규칙으로 동작하며 규칙 목록은 직접 갱신합니다.',
    pricing: 'open-source', tags: ['URL 정리', '추적 파라미터', '링크 공유', '오픈소스'],
    specs: [
      { label: '동작', value: '주소의 추적 파라미터를 규칙으로 제거' },
      { label: '차단 범위', value: 'URL 파라미터·ETag 등 일부 (스크립트·요청 차단 아님)' },
      { label: '텔레메트리', value: '없음' },
      { label: '지원 브라우저', value: 'Firefox·Chrome·Edge' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'LGPL-3.0',
    pros: ['주소가 짧고 깨끗해져 공유할 때 추적이 덜 따라갑니다.', '가볍고 규칙을 직접 볼 수 있습니다.'],
    catch: ['파라미터 제거가 일부 사이트의 로그인이나 쿠폰 링크를 깨뜨릴 수 있어 예외 등록이 필요합니다.', '추적기 요청 자체는 막지 못합니다.'],
    links: [{ label: 'GitHub', url: 'https://github.com/ClearURLs/Addon' }],
    checked: '2026-11'
  },
  {
    id: 'adguard-extension', name: 'AdGuard 브라우저 확장', url: 'https://adguard.com/en/adguard-browser-extension/overview.html', group: 'extension',
    summary: 'uBO 대안, 무료 확장은 오픈소스 필터 엔진 기반',
    description: 'AdGuard가 만든 무료 광고·추적 차단 확장으로 오픈소스 필터 엔진을 씁니다. Chrome에서는 MV3 버전으로 제공되며 규칙 수 제한을 받는 구조는 uBO Lite와 같습니다. AdGuard의 DNS 필터와 데스크톱 앱은 유료·별도 제품이고 이 항목은 브라우저 확장만 다룹니다.',
    pricing: 'freemium', tags: ['광고 차단', 'MV3', '필터 목록', '유료 앱 별도'],
    specs: [
      { label: '차단 범위', value: '광고·추적기·피싱 도메인·일부 쿠키 팝업' },
      { label: '텔레메트리', value: '필터 사용 통계 선택 전송 (설정에서 끔)' },
      { label: '지원 브라우저', value: 'Chrome·Firefox·Edge·Opera·Safari' },
      { label: '관할', value: '키프로스 (AdGuard Software Ltd)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: true, license: 'GPL-3.0',
    pros: ['Safari와 iOS처럼 uBO가 약한 환경에서도 쓸 수 있습니다.', '필터 목록 설명과 UI가 친절해 입문하기 쉽습니다.'],
    catch: ['Chrome MV3 제한은 uBO Lite와 같게 적용되고 일부 기능은 유료 버전이 필요합니다.', '상업 회사 제품이라 수익 모델이 유료 앱·서비스 판매에 있습니다.'],
    links: [{ label: 'GitHub', url: 'https://github.com/AdguardTeam/AdguardBrowserExtension' }],
    checked: '2026-11'
  },
  {
    id: 'noscript', name: 'NoScript', url: 'https://noscript.net/', group: 'extension',
    summary: '신뢰한 사이트만 스크립트를 허용하는 강한 차단 확장',
    description: '기본적으로 JavaScript, iframe, 플러그인을 막고 사용자가 허용한 도메인만 실행하게 하는 확장입니다. Tor Browser에 번들돼 있고 XSS·클릭재킹 방어도 제공합니다. 설정을 직접 해야 하는 대신 스크립트 기반 추적과 공격을 크게 줄입니다.',
    pricing: 'open-source', tags: ['스크립트 차단', '화이트리스트', 'Tor Browser', '보안'],
    specs: [
      { label: '동작', value: '기본 JS·iframe 차단 후 허용 목록 방식' },
      { label: '차단 범위', value: 'JavaScript·iframe·플러그인·XSS·클릭재킹' },
      { label: '텔레메트리', value: '없음' },
      { label: '지원 브라우저', value: 'Firefox·Chrome·Edge' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'GPL-2.0',
    pros: ['스크립트 단위로 막아 추적과 공격 표면을 가장 크게 줄입니다.', 'Tor Browser가 번들로 쓸 만큼 검증된 도구입니다.'],
    catch: ['대부분의 현대 사이트는 허용 설정 없이는 깨져 초보자에게 번거롭습니다.', '매번 도메인을 판단해야 해서 사용 피로가 큽니다.'],
    links: [{ label: 'Firefox 애드온', url: 'https://addons.mozilla.org/firefox/addon/noscript/' }],
    checked: '2026-11'
  },
  {
    id: 'localcdn', name: 'LocalCDN', url: 'https://www.localcdn.org/', group: 'extension',
    summary: 'CDN 라이브러리 요청을 로컬 사본으로 대체',
    description: 'jQuery, Bootstrap 같은 라이브러리를 Google·Cloudflare 등 CDN에서 불러올 때 확장에 들어 있는 로컬 사본으로 바꿔 줍니다. CDN 운영자에게 방문 기록이 전달되는 것을 줄입니다. Decentraleyes의 후속 성격이며 주 대상은 Firefox입니다.',
    pricing: 'open-source', tags: ['CDN', '로컬 사본', 'Firefox', 'Decentraleyes'],
    specs: [
      { label: '동작', value: 'CDN 요청을 번들 라이브러리로 대체' },
      { label: '차단 범위', value: '주요 CDN의 JS·CSS·폰트 요청' },
      { label: '텔레메트리', value: '없음' },
      { label: '지원 브라우저', value: 'Firefox 중심 (Chromium 일부)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'MPL-2.0',
    pros: ['CDN에 방문 기록이 남는 것을 줄이면서 사이트 속도도 약간 빨라집니다.', '설정 없이 설치만 하면 동작합니다.'],
    catch: ['번들된 라이브러리 버전만 대체하므로 효과가 사이트마다 다릅니다.', '다른 차단 확장과 요청 처리 순서가 겹치면 충돌할 수 있어 uBO와 함께 쓸 때 설정이 필요합니다.'],
    links: [{ label: 'Codeberg', url: 'https://codeberg.org/nobody/LocalCDN' }],
    checked: '2026-11'
  }
]);
