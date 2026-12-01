OpenAtlas.add('email-alias', [
  {
    id: 'simplelogin', name: 'SimpleLogin', url: 'https://simplelogin.io/', group: 'alias',
    summary: '무료 별칭 10개, 답장도 되는 오픈소스 서비스',
    description: '가입 사이트마다 따로 쓰는 별칭 주소를 만들어서 진짜 메일함으로 전달해 주는 서비스예요. 무료 플랜에서도 별칭으로 답장을 보낼 수 있어서, 주소를 숨긴 채 대화까지 이어 갈 수 있어요. 2022년부터 Proton이 운영하고, 코드는 AGPL로 공개돼 있어요.',
    pricing: 'freemium', tags: ['별칭', '답장', '오픈소스', 'Proton', '브라우저 확장'],
    specs: [
      { label: '무료 별칭', value: '10개' },
      { label: '답장', value: '무료 플랜도 가능' },
      { label: '내 도메인', value: '유료만 (Premium)' },
      { label: '운영', value: 'Proton (스위스)' },
      { label: '유료 가격', value: '연 $36 또는 월 $4' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'iOS', 'Android', 'Docker'], openSource: true, license: 'AGPL-3.0',
    pros: ['무료에서도 별칭으로 답장할 수 있어요.', '크롬, 파이어폭스, 사파리 확장과 iOS, Android 앱이 있어요.', '직접 서버를 세워 쓸 수도 있어요.'],
    catch: ['무료는 별칭 10개, 받는 메일함 1개까지예요.', '내 도메인, 캐치올, 새 메일을 먼저 보내는 기능은 Premium이에요.', '메일이 SimpleLogin 서버를 거치니 서비스 운영자는 믿어야 해요.'],
    setup: [
      { text: '가입하고 받을 메일함 인증하기' },
      { text: '브라우저 확장을 설치하고 가입 화면에서 별칭 만들기' },
      { text: '별칭이 새는 느낌이 들면 별칭만 비활성화하기' }
    ],
    links: [{ label: '요금제', url: 'https://simplelogin.io/pricing/' }, { label: '소스 코드', url: 'https://github.com/simple-login/app' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'addy-io', name: 'addy.io', url: 'https://addy.io/', group: 'alias',
    summary: '무제한 표준 별칭을 공짜로 쓰는 오픈소스 서비스',
    description: '옛 이름이 AnonAddy인 별칭 전달 서비스예요. 내 사용자 이름 뒤에 아무 말이나 붙이면 별칭이 즉석에서 생겨서, 가입할 때마다 새 주소를 만들 필요가 없어요. 코드는 AGPL로 공개돼 있고 직접 설치해서 쓸 수도 있어요.',
    pricing: 'freemium', tags: ['별칭', '오픈소스', '캐치올', 'PGP'],
    specs: [
      { label: '무료 별칭', value: '표준 무제한, 공유 도메인 10개' },
      { label: '답장', value: '유료 (Lite $1/월~)' },
      { label: '내 도메인', value: '유료 (Lite 1개, Pro 20개)' },
      { label: '월 용량', value: '무료 10MB' },
      { label: '서버', value: '네덜란드, 폴란드' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'iOS', 'Android', 'Docker'], openSource: true, license: 'AGPL-3.0',
    pros: ['사용자 이름만 정하면 별칭을 즉석에서 무제한으로 만들 수 있어요.', '받는 메일을 PGP로 암호화해서 전달할 수 있어요.', '카드 없이 가입돼요.'],
    catch: ['무료는 답장과 새 메일 보내기가 안 돼요.', '무료는 월 10MB까지만 전달돼서 첨부 파일이 큰 메일은 막혀요.', '무료는 받는 메일함이 1개예요.'],
    setup: [
      { text: '가입하고 사용자 이름 정하기' },
      { text: '아무 문구@사용자이름.anonaddy.me로 가입하기, 첫 메일이 오면 별칭이 만들어져요' }
    ],
    links: [{ label: '요금제', url: 'https://addy.io/pricing/' }, { label: '보안 안내', url: 'https://addy.io/security/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'firefox-relay', name: 'Firefox Relay', url: 'https://relay.firefox.com/', group: 'alias',
    summary: '무료 마스크 50개, 트래커도 제거해 주는 Mozilla 서비스',
    description: 'Mozilla가 운영하는 이메일 마스크 서비스예요. 무료 플랜은 마스크 50개를 주고, 메일 속 이메일 트래커도 지워서 전달해요. 파이어폭스 말고 다른 브라우저에서도 확장으로 쓸 수 있어요.',
    pricing: 'freemium', tags: ['별칭', 'Mozilla', '트래커 제거', '브라우저 확장'],
    specs: [
      { label: '무료 별칭', value: '마스크 50개' },
      { label: '답장', value: '유료 (Premium)' },
      { label: '내 도메인', value: '자기 도메인은 불가, Premium은 전용 서브도메인' },
      { label: '운영', value: 'Mozilla (미국)' },
      { label: 'Premium', value: '연 $11.88 (월 $0.99 환산)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Android'], openSource: true, license: 'MPL-2.0',
    pros: ['무료로 마스크 50개를 쓸 수 있어요.', '전달되는 메일에서 이메일 트래커를 지워 줘요.', 'Mozilla 계정만 있으면 바로 시작돼요.'],
    catch: ['답장은 Premium에서만 돼요.', '마스크 50개를 다 쓰면 새로 만들 수 없어요.', '무제한 마스크와 답장은 Premium이 필요해요.'],
    setup: [
      { text: 'Mozilla 계정으로 가입하기' },
      { text: '브라우저 확장을 설치하고 가입 화면에서 마스크 만들기' }
    ],
    links: [{ label: '요금제', url: 'https://relay.firefox.com/premium/' }, { label: '소스 코드', url: 'https://github.com/mozilla/fx-private-relay' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'duckduckgo-email-protection', name: 'DuckDuckGo Email Protection', url: 'https://duckduckgo.com/email/', group: 'alias',
    summary: '@duck.com 주소를 무제한으로 만드는 공짜 전달 서비스',
    description: '@duck.com 개인 주소 하나와, 가입할 때마다 즉석에서 만드는 비공개 주소를 무제한으로 줘요. 전달되는 메일에서는 숨은 트래커를 지워요. 별칭 서비스 중 설정이 가장 단순한 편이에요.',
    pricing: 'free', tags: ['별칭', '트래커 제거', '무제한', '브라우저 확장'],
    specs: [
      { label: '무료 별칭', value: '무제한' },
      { label: '답장', value: '가능 (duck.com 주소로 보냄)' },
      { label: '내 도메인', value: '불가' },
      { label: '운영', value: 'DuckDuckGo (미국)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'iOS', 'Android', 'macOS', 'Windows'], openSource: false,
    pros: ['비공개 주소를 한도 없이 만들 수 있어요.', '주소별로 끄고 켤 수 있어요.', '앱이나 확장에서 한 번 눌러 주소를 만들어요.'],
    catch: ['DuckDuckGo 브라우저나 확장이 있어야 쓰기 편해요.', '답장해도 전달 주소가 노출되지 않는다는 보장은 하지 않는대요.', '내 도메인은 못 써요.'],
    setup: [
      { text: 'DuckDuckGo 브라우저나 확장을 설치하기' },
      { text: '설정에서 Email Protection을 켜고 개인 @duck.com 주소 받기' },
      { text: '가입 화면의 입력칸에서 비공개 주소 만들기' }
    ],
    links: [{ label: '도움말', url: 'https://duckduckgo.com/duckduckgo-help-pages/email-protection' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'apple-hide-my-email', name: 'Apple 이메일 가리기', url: 'https://support.apple.com/ko-kr/guide/icloud/mm9d0b8e7d05/icloud', group: 'alias',
    summary: 'iCloud+ 구독자는 무제한, Apple로 로그인은 무료',
    description: 'Apple 기기에서 가입할 때 진짜 주소 대신 무작위 주소를 쓰게 해 주는 기능이에요. 별칭을 따로 만드는 "이메일 가리기"는 iCloud+ 구독자 전용이고, 한국에서는 50GB 요금제가 월 1,100원부터예요. 구독이 없어도 "Apple로 로그인"으로 가입할 때 이메일 가리기를 고르면 무료로 가려진 주소를 받아요.',
    pricing: 'freemium', tags: ['별칭', 'Apple', 'iOS', 'iCloud+'],
    specs: [
      { label: '무료 별칭', value: '"Apple로 로그인" 때만' },
      { label: '구독 시', value: 'iCloud+ 전 요금제 (50GB 월 1,100원~)' },
      { label: '답장', value: '가능 (가려진 주소로)' },
      { label: '내 도메인', value: '불가' },
      { label: '운영', value: 'Apple (미국)' }
    ],
    requirements: { card: null, phone: false, account: true }, platforms: ['iOS', 'macOS', 'Web'], openSource: false,
    pros: ['Safari, 메일 앱, 설정에서 바로 만들어요.', '"Apple로 로그인"이 있는 앱에서는 구독 없이 가려진 주소를 받아요.', '받을 메일함을 나중에 바꿀 수 있어요.'],
    catch: ['별칭을 직접 만드는 기능은 iCloud+ 구독이 있어야 해요.', '"Apple로 로그인"을 지원하는 앱이나 사이트에서만 무료 방식을 쓸 수 있어요.', '안드로이드에서는 쓸 수 없어요.'],
    setup: [
      { text: '설정, 내 이름, iCloud에서 이메일 가리기 열기' },
      { text: '가입 사이트마다 새 주소를 만들고 받을 메일함 고르기' }
    ],
    links: [{ label: 'iCloud+ 요금(한국)', url: 'https://www.apple.com/kr/icloud/' }, { label: 'Apple로 로그인 관리', url: 'https://support.apple.com/en-us/102571' }],
    checked: '2026-11'
  },
  {
    id: 'proton-pass-aliases', name: 'Proton Pass 별칭', url: 'https://proton.me/pass/pricing', group: 'alias',
    summary: '비밀번호 관리자 안에서 별칭 10개까지 무료',
    description: 'Proton Pass에 들어 있는 hide-my-email 별칭 기능이에요. 비밀번호를 저장하는 화면에서 바로 별칭을 만들 수 있어요. 별칭은 SimpleLogin 기술로 돌아가서, 같은 Proton 계정으로 둘을 함께 관리할 수 있어요.',
    pricing: 'freemium', tags: ['별칭', 'Proton', '비밀번호 관리자', '오픈소스'],
    specs: [
      { label: '무료 별칭', value: '10개' },
      { label: '답장', value: '가능' },
      { label: '내 도메인', value: '유료 (Pass Plus)' },
      { label: '운영', value: 'Proton (스위스)' },
      { label: '유료 가격', value: 'Pass Plus 월 $1.99 (할인가)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: true, license: 'GPL-3.0',
    pros: ['비밀번호 저장과 별칭 생성이 한 앱에서 끝나요.', '무료 Proton 계정에서도 쓸 수 있어요.'],
    catch: ['무료는 별칭 10개까지고, 무제한은 Pass Plus 같은 유료 플랜이에요.', '유료에서 무료로 내려가면 10개를 넘는 별칭은 쓸 수 없게 됐다는 사용자 후기가 있어요.'],
    setup: [
      { text: 'Proton 계정 만들고 Proton Pass 설치하기' },
      { text: '로그인 정보를 저장할 때 이메일 칸에서 별칭 만들기' }
    ],
    links: [{ label: '비밀번호 카테고리의 Proton Pass', url: 'https://proton.me/pass' }],
    checked: '2026-11'
  },
  {
    id: 'bitwarden-forwarded-alias', name: 'Bitwarden 별칭 생성기', url: 'https://bitwarden.com/help/generator/', group: 'alias',
    summary: '가입 화면에서 별칭 서비스를 바로 호출하는 연동',
    description: 'Bitwarden의 사용자 이름 생성기에 있는 "전달 이메일 별칭" 기능이에요. 비밀번호를 저장하는 그 자리에서 SimpleLogin, addy.io, Firefox Relay 같은 서비스에 별칭을 만들어 달라고 요청해요. 별칭 서비스 자체가 아니라 연결 도구라서, 해당 서비스 계정과 API 토큰이 따로 필요해요.',
    pricing: 'free', tags: ['별칭', '연동', '비밀번호 관리자', '오픈소스'],
    specs: [
      { label: '연동 서비스', value: 'SimpleLogin, addy.io, Firefox Relay, DuckDuckGo, Fastmail, Forward Email' },
      { label: '필요한 것', value: '서비스 계정과 API 토큰' },
      { label: '모바일', value: 'DuckDuckGo, Fastmail 제외' },
      { label: '운영', value: 'Bitwarden (미국)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'iOS', 'Android', 'CLI'], openSource: true, license: 'GPL-3.0 (클라이언트)',
    pros: ['가입 화면을 벗어나지 않고 별칭을 만들어 저장해요.', '별칭이 로그인 정보에 같이 저장돼서 나중에 찾기 쉬워요.'],
    catch: ['모바일 앱은 DuckDuckGo와 Fastmail 연동을 지원하지 않아요.', '연결한 서비스의 무료 한도가 그대로 적용돼요.'],
    setup: [
      { text: '별칭 서비스에서 API 토큰 만들기' },
      { text: '생성기에서 전달 이메일 별칭을 고르고 서비스와 토큰 입력하기' }
    ],
    links: [{ label: '비밀번호 카테고리의 Bitwarden', url: 'https://bitwarden.com/' }],
    checked: '2026-11'
  },
  {
    id: '33mail', name: '33Mail', url: 'https://33mail.com/', group: 'alias',
    summary: '내 이름.33mail.com으로 별칭 무제한, 월 10MB',
    description: '내가 정한 이름 뒤에 아무 말이나 붙인 별칭을 즉석에서 쓰게 해 주는 전달 서비스예요. 무료 플랜도 별칭 개수는 제한이 없어요. 대신 한 달에 전달되는 용량이 작아서, 인증 메일 위주로 쓸 때 맞아요.',
    pricing: 'freemium', tags: ['별칭', '캐치올', '무제한'],
    specs: [
      { label: '무료 별칭', value: '무제한' },
      { label: '월 용량', value: '무료 10MB' },
      { label: '답장', value: '유료 (Premium 하루 20건)' },
      { label: '내 도메인', value: '유료 (Premium 1개)' },
      { label: '유료 가격', value: '$1/월부터' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['별칭을 따로 만들 필요 없이 아무 말이나 붙이면 돼요.', '별칭 개수 제한이 없어요.'],
    catch: ['무료는 월 10MB가 넘으면 전달이 멈춰요.', '무료는 답장이 안 돼요.', '무료 플랜에는 광고가 붙어요.'],
    setup: [
      { text: '가입하고 사용자 이름 정하기' },
      { text: '아무말@사용자이름.33mail.com으로 가입하기' }
    ],
    links: [{ label: '요금제', url: 'https://33mail.com/pricing' }],
    checked: '2026-11'
  },
  {
    id: 'guerrilla-mail', name: 'Guerrilla Mail', url: 'https://www.guerrillamail.com/', group: 'temp',
    summary: '가입 없이 열리는 임시 메일함, 메일은 1시간 보관',
    description: '사이트를 열면 임시 주소가 바로 생기고, 인증 메일을 받아서 확인한 뒤 버리는 용도로 쓰는 오래된 서비스예요. 도메인이 sharklasers.com, grr.la 등 여러 개라서 일부 사이트가 막을 때 바꿔 볼 수 있어요. 2006년부터 운영돼 왔어요.',
    pricing: 'free', tags: ['임시메일', '가입 불필요', '1시간'],
    specs: [
      { label: '보관', value: '받은 메일 1시간' },
      { label: '계정', value: '불필요' },
      { label: '발송', value: '보내기 메뉴 있음' },
      { label: '공개 여부', value: '주소를 알면 누구나 열람' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['가입 없이 사이트를 열면 바로 쓸 수 있어요.', '도메인이 여러 개라 막힌 사이트를 우회해 볼 수 있어요.', '주소를 스크램블해서 추측을 어렵게 만들 수 있어요.'],
    catch: ['받은 주소를 알면 누구나 같은 메일함을 열 수 있어요.', '메일은 1시간 뒤 사라져요.', '널리 알려진 도메인이라 가입을 막는 사이트가 많아요.'],
    setup: [
      { text: '사이트를 열고 나온 주소 복사하기' },
      { text: '가입 화면에 붙여 넣고 인증 메일을 메일함에서 열기' }
    ],
    links: [{ label: '소개와 FAQ', url: 'https://www.guerrillamail.com/about' }],
    featured: true, checked: '2026-11'
  },
  {
    id: '10-minute-mail', name: '10 Minute Mail', url: 'https://10minutemail.com/', group: 'temp',
    summary: '10분짜리 메일함, 한국어 화면도 있어요',
    description: '들어가면 10분짜리 메일함이 생기는 가장 단순한 임시메일이에요. 화면에서 시간을 10분씩 늘릴 수 있어요. 한국어를 포함해 40개가 넘는 언어를 골라 쓸 수 있어요.',
    pricing: 'free', tags: ['임시메일', '가입 불필요', '한국어'],
    specs: [
      { label: '유지 시간', value: '10분 (연장 가능)' },
      { label: '계정', value: '불필요' },
      { label: '화면 언어', value: '한국어 포함' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['버튼 누를 것 없이 열자마자 주소가 나와요.', '한국어 화면으로 쓸 수 있어요.'],
    catch: ['10분이 지나면 메일함이 사라져요.', '이름이 알려진 서비스라 가입을 막는 곳이 많아요.', '페이지에 광고와 제휴 링크가 붙어 있어요.'],
    setup: [
      { text: '사이트를 열고 주소 복사하기' },
      { text: '가입 화면에 붙여 넣고 10분 안에 인증하기' }
    ],
    checked: '2026-11'
  },
  {
    id: 'mailinator-public', name: 'Mailinator 공개 메일함', url: 'https://www.mailinator.com/', group: 'temp',
    summary: '아무 이름@mailinator.com, 가입 없이 열람',
    description: '@mailinator.com 앞에 아무 이름이나 붙이면 그 주소의 메일함이 만들어지는 공개 메일함이에요. 원래 개발자가 가입 절차를 테스트하려고 만든 서비스라서, 메일이 오는 속도가 빨라요. 공개 메일함은 가입이 필요 없고, 누구나 읽고 지울 수 있어요.',
    pricing: 'free', tags: ['임시메일', '공개 메일함', '개발용'],
    specs: [
      { label: '계정', value: '불필요' },
      { label: '보관', value: '몇 시간 뒤 자동 삭제' },
      { label: '첨부 파일', value: '불가' },
      { label: '공개 여부', value: '누구나 읽고 삭제 가능' },
      { label: '주소 길이', value: '최대 50자' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['설정 없이 아무 주소나 바로 쓸 수 있어요.', '공식 문서가 있는 오래된 서비스예요.'],
    catch: ['공식 문서가 "프라이버시가 전혀 없다"고 적어 둘 만큼 완전히 공개예요.', '법적 또는 남용 방지 사유로 필터링되거나 차단될 수 있어요.', '개인용이 아니라 QA와 개발자 쪽으로 홍보가 바뀌었어요.'],
    setup: [
      { text: '홈페이지 검색창에 원하는 이름을 입력하기' },
      { text: '이름@mailinator.com으로 가입하고 같은 이름으로 메일함 열기' }
    ],
    links: [{ label: '공개 메일함 문서', url: 'https://www.mailinator.com/documentation/docs/core/publicmailbox/' }],
    checked: '2026-11'
  },
  {
    id: 'maildrop', name: 'Maildrop', url: 'https://maildrop.cc/', group: 'temp',
    summary: '메일함당 10통 제한, 스팸 필터가 붙은 임시메일',
    description: '아무 이름@maildrop.cc로 받는 공개형 임시 메일함이에요. 비밀번호도 가입도 없어요. 스팸 필터가 앞단에서 대부분을 걸러서 메일함이 비교적 깨끗해요.',
    pricing: 'free', tags: ['임시메일', '가입 불필요', '스팸 필터'],
    specs: [
      { label: '메일함 용량', value: '최대 10통' },
      { label: '자동 삭제', value: '24시간 메일이 없으면 비움' },
      { label: '첨부 파일', value: '모두 삭제됨' },
      { label: '운영', value: 'Heluna (미국 캘리포니아)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['스팸이 적어서 인증 메일 찾기 쉬워요.', '공식 개발자 문서가 있어요.'],
    catch: ['공식 설명이 "보안과 프라이버시가 거의 없게 설계됐다"고 해요.', '첨부 파일은 전부 삭제돼요.', '이 주소로 가입을 받지 않는 사이트가 있어요.'],
    setup: [
      { text: '홈페이지에서 이름을 정하고 그 주소로 가입하기' },
      { text: '같은 이름으로 메일함 열기' }
    ],
    links: [{ label: '작동 방식', url: 'https://maildrop.cc/how-it-works/' }],
    checked: '2026-11'
  },
  {
    id: 'yopmail', name: 'YOPmail', url: 'https://yopmail.com/', group: 'temp',
    summary: '메일 8일 보관, 메일함 이름은 그대로 유지',
    description: '20년 넘게 운영된 임시메일로, 주소 이름만 정하면 메일함이 열려요. 다른 임시메일과 달리 메일을 8일 동안 보관하고, 메일함 이름은 만료되지 않아요. 같은 이름을 다시 열면 같은 메일함이 나와요.',
    pricing: 'free', tags: ['임시메일', '가입 불필요', '8일 보관'],
    specs: [
      { label: '보관', value: '8일' },
      { label: '메일함 이름', value: '만료 없음' },
      { label: '답장', value: '받은 메일에 한해 가능' },
      { label: '공개 여부', value: '이름을 알면 누구나 열람' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['메일이 8일 남아서 급할 때 다시 열어 볼 수 있어요.', '대체 도메인과 별칭 기능이 있어요.'],
    catch: ['이름을 아는 사람은 누구나 열고 지울 수 있어요.', '새 메일은 다른 YOPmail 주소로만 보낼 수 있어요.', '캡차나 대기 화면이 뜰 수 있어요.'],
    setup: [
      { text: '추측하기 어려운 긴 이름을 정하기' },
      { text: '이름@yopmail.com으로 가입하고 같은 이름으로 메일함 열기' }
    ],
    links: [{ label: 'FAQ', url: 'https://yopmail.com/en/faq' }],
    checked: '2026-11'
  },
  {
    id: 'mail-tm', name: 'Mail.tm', url: 'https://mail.tm/', group: 'temp',
    summary: '비밀번호가 붙는 임시메일, API도 열려 있어요',
    description: '사이트를 열면 주소와 비밀번호가 함께 만들어지는 임시메일이에요. 주소를 아는 사람이 아니라 비밀번호를 아는 사람만 메일함에 들어갈 수 있어요. 공개 API가 있어서 개발자가 테스트에 쓰기도 해요.',
    pricing: 'free', tags: ['임시메일', '비밀번호', 'API'],
    specs: [
      { label: '메일함 보호', value: '자동 생성 비밀번호' },
      { label: '용량', value: '40MB' },
      { label: '보관', value: '직접 지울 때까지' },
      { label: 'API', value: '공개' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['비밀번호가 있어서 다른 사람이 메일함을 못 열어요.', '메일함이 바로 사라지지 않고 남아요.'],
    catch: ['사이트가 광고 차단 해제를 부탁해요.', '비밀번호를 잃으면 메일함을 다시 열 수 없어요.', '이 주소를 막은 사이트에서는 쓸 수 없어요.'],
    setup: [
      { text: '사이트를 열면 생기는 주소와 비밀번호 저장하기' },
      { text: '가입 화면에 주소를 넣고 받은 메일을 사이트에서 열기' }
    ],
    links: [{ label: 'FAQ', url: 'https://mail.tm/en/faq/' }],
    checked: '2026-11'
  },
  {
    id: 'addy-io-self-host', name: 'addy.io 직접 설치', url: 'https://addy.io/self-hosting/', group: 'selfhost',
    summary: '별칭 서비스를 내 서버에 그대로 세우기',
    description: 'addy.io를 내 서버에 설치해서 내 도메인으로 별칭 서비스를 돌리는 방법이에요. 공식 가이드가 Ubuntu, Postfix, Nginx, PHP, MariaDB, Redis를 하나씩 설치하는 순서를 안내해요. 도커 이미지도 따로 있어요.',
    pricing: 'open-source', tags: ['직접 운영', '별칭', '오픈소스', 'Postfix'],
    specs: [
      { label: '내 도메인', value: '필수' },
      { label: '필요한 것', value: 'MX 레코드, 25번 포트, 메일 서버' },
      { label: '답장', value: '가능 (직접 운영 시)' },
      { label: '무료 별칭', value: '제한 없음 (직접 설정)' },
      { label: '라이선스', value: 'AGPL-3.0' }
    ],
    requirements: { card: null, phone: false, account: false }, platforms: ['Linux', 'Docker'], openSource: true, license: 'AGPL-3.0',
    pros: ['메일 전달 내용이 내 서버에만 남아요.', '별칭 수나 도메인 수를 직접 정해요.'],
    catch: ['공식 가이드가 서버 보안 설정을 직접 할 줄 안다고 가정해요.', '25번 포트가 막힌 VPS나 집 회선에서는 메일을 받을 수 없어요.', '보내는 메일은 평판 관리와 SPF, DKIM 설정이 필요해요.'],
    setup: [
      { text: 'MX와 SPF, DKIM, DMARC 레코드를 DNS에 넣기' },
      { text: '공식 가이드나 도커 이미지로 설치하고 계정 만들기' }
    ],
    links: [{ label: '설치 가이드(GitHub)', url: 'https://github.com/anonaddy/anonaddy/blob/master/SELF-HOSTING.md' }],
    checked: '2026-11'
  },
  {
    id: 'simplelogin-self-host', name: 'SimpleLogin 직접 설치', url: 'https://github.com/simple-login/app', group: 'selfhost',
    summary: '도커로 세우는 SimpleLogin, 별칭 무제한',
    description: 'SimpleLogin 소스를 내려받아 내 서버에서 돌리는 방법이에요. 공식 저장소에 도커 기반 설치 안내가 있어요. 내 도메인과 메일 서버가 있어야 하고, 설정할 게 많아요.',
    pricing: 'open-source', tags: ['직접 운영', '별칭', '오픈소스', '도커'],
    specs: [
      { label: '내 도메인', value: '필수' },
      { label: '필요한 것', value: 'DNS, Postfix, 도커' },
      { label: '답장', value: '가능 (직접 운영 시)' },
      { label: '라이선스', value: 'AGPL-3.0' }
    ],
    requirements: { card: null, phone: false, account: false }, platforms: ['Linux', 'Docker'], openSource: true, license: 'AGPL-3.0',
    pros: ['내 도메인으로 별칭과 답장 기능을 모두 쓸 수 있어요.', '유료 기능 제한 없이 내 서버에서 돌아가요.'],
    catch: ['SimpleLogin 개발자도 설정이 복잡하다고 인정해요.', '메일이 안 오거나 스팸으로 분류되는 문제를 직접 풀어야 해요.', '25번 포트가 열린 서버가 있어야 해요.'],
    setup: [
      { text: '저장소 README의 self-hosting 단계 읽기' },
      { text: '도메인 DNS와 Postfix를 맞추고 도커로 앱 실행하기' }
    ],
    links: [{ label: '저장소', url: 'https://github.com/simple-login/app' }],
    checked: '2026-11'
  },
  {
    id: 'cloudflare-email-routing', name: 'Cloudflare Email Routing', url: 'https://developers.cloudflare.com/email-service/routing/', group: 'selfhost',
    summary: '내 도메인 메일을 무료로 전달, 캐치올도 지원',
    description: '내 도메인으로 오는 메일을 내 평소 메일함으로 전달해 주는 Cloudflare 기능이에요. 무료 플랜으로 쓸 수 있고, 존재하지 않는 주소로 온 메일을 한곳에서 받는 캐치올도 설정할 수 있어요. 서비스마다 다른 주소를 쓰는 별칭 용도로 좋아요.',
    pricing: 'free', tags: ['내 도메인', '캐치올', '전달', 'Cloudflare'],
    specs: [
      { label: '비용', value: '무료' },
      { label: '답장', value: '전달만, 보내기는 별도 기능' },
      { label: '내 도메인', value: '필수 (Cloudflare DNS)' },
      { label: '운영', value: 'Cloudflare (미국)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['추가 비용 없이 내 도메인 주소를 만들어요.', '캐치올로 아무 주소나 받을 수 있어요.', '받는 메일함이 인증된 주소로 제한돼서 안전해요.'],
    catch: ['도메인이 Cloudflare DNS에서 관리돼야 해요.', '무료 플랜은 인증된 주소 외 다른 사람에게는 보낼 수 없어요.', '별칭 하나씩 끄고 켜는 관리 화면은 단순한 편이에요.'],
    setup: [
      { text: 'Cloudflare에 도메인을 등록하고 Email Routing 켜기' },
      { text: '받을 메일함을 인증하고 주소 규칙이나 캐치올 추가하기' }
    ],
    links: [{ label: '발송 한도', url: 'https://developers.cloudflare.com/email-service/platform/limits/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'improvmx', name: 'ImprovMX', url: 'https://improvmx.com/', group: 'selfhost',
    summary: '도메인 1개에 별칭 25개, 무료 전달 서비스',
    description: '내 도메인으로 온 메일을 다른 메일함으로 전달해 주는 서비스예요. 가입하고 MX 레코드만 넣으면 돼요. 무료 플랜은 도메인 1개, 별칭 25개, 하루 500통까지 전달해요.',
    pricing: 'freemium', tags: ['내 도메인', '전달', '캐치올'],
    specs: [
      { label: '무료 한도', value: '도메인 1개, 별칭 25개' },
      { label: '전달량', value: '하루 500통' },
      { label: '로그 보관', value: '7일' },
      { label: '발송', value: '유료만 (SMTP)' },
      { label: '유료 가격', value: 'Premium 월 $9' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['MX 레코드 두 개만 넣으면 시작돼요.', '무료 플랜을 계속 유지하겠다고 공식 페이지에 적혀 있어요.'],
    catch: ['무료는 도메인 1개까지예요.', '무료는 규칙(라우팅)이 0개고 SMTP 발송이 없어요.', '코드가 공개돼 있지 않아요.'],
    setup: [
      { text: '가입하고 도메인 추가하기' },
      { text: 'DNS에 MX 레코드를 넣고 별칭과 받을 메일함 지정하기' }
    ],
    links: [{ label: '요금제', url: 'https://www.improvmx.com/pricing' }],
    checked: '2026-11'
  },
  {
    id: 'forward-email', name: 'Forward Email', url: 'https://forwardemail.net/', group: 'selfhost',
    summary: '도메인 무제한 무료 전달, 직접 설치도 가능',
    description: '내 도메인으로 온 메일을 전달해 주는 서비스예요. 무료 플랜은 도메인 개수에 제한이 없고 전달만 해요. 소스가 공개돼 있고 도커로 직접 설치하는 방법도 문서에 있어요.',
    pricing: 'freemium', tags: ['내 도메인', '전달', '캐치올', '직접 설치'],
    specs: [
      { label: '무료 한도', value: '도메인 무제한, 전달만' },
      { label: '첨부 용량', value: '50MB' },
      { label: '발송', value: '유료 (월 $3~)' },
      { label: '라이선스', value: 'BUSL 1.1 + MPL 2.0' },
      { label: '직접 설치', value: '도커 지원' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Docker'], openSource: false, license: 'BUSL 1.1 + MPL 2.0',
    pros: ['무료 플랜이 캐치올과 정규식 필터까지 지원해요.', 'Gmail 같은 서비스에서 "다른 주소로 보내기"를 연결할 수 있어요.', '소스를 읽고 직접 설치할 수 있어요.'],
    catch: ['무료는 전달만 되고 내 도메인으로 직접 메일을 보낼 수 없어요.', '라이선스가 BUSL이라 OSI가 말하는 오픈소스는 아니에요.', '직접 설치는 MongoDB, Redis 등 구성 요소가 많아요.'],
    setup: [
      { text: '가입하고 도메인 추가하기' },
      { text: 'DNS에 MX와 TXT 레코드를 넣고 전달 주소 지정하기' }
    ],
    links: [{ label: '직접 설치 안내', url: 'https://forwardemail.net/en/self-hosted' }, { label: '라이선스', url: 'https://github.com/forwardemail/forwardemail.net/blob/master/LICENSE.md' }],
    checked: '2026-11'
  }
]);
