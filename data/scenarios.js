/* 상황별로 찾기: 하고 싶은 일에서 출발하는 묶음. items 는 실제 항목을 가리켜요. */
OpenAtlas.scenarios = [
  { id: 'discord-bot-24h', title: '디스코드 봇 24시간 돌리기', blurb: '내 PC를 끄고도 봇이 계속 살아 있게 하고 싶을 때 봐요. 카드가 있으면 선택지가 훨씬 넓어져요.', icon: 'bot',
    items: [
      { category: 'vps', id: 'oracle-cloud-always-free', why: 'Arm 2코어 12GB를 평생 무료로 줘서 봇 여러 개도 거뜬해요. 카드와 전화번호 인증이 필요하고, 가입이 잘 안 풀리는 경우가 있어요.' },
      { category: 'vps', id: 'pella-free', why: '카드 없이 디스코드·텔레그램 봇만 올려 둘 수 있어요. 작은 봇 하나 돌리기엔 충분하지만 자원이 아주 작아요.' },
      { category: 'vps', id: 'hidencloud-free', why: '카드 없이 봇용 0.5GB를 따로 줘요. 가벼운 봇이면 가입하고 바로 올려 볼 수 있어요.' },
      { category: 'vps', id: 'google-cloud-e2-micro', why: '미국 리전에서 VM 1대가 상시 무료예요. 카드 등록은 필요하고, 한국 리전은 무료 대상이 아니에요.' },
      { category: 'vps', id: 'render-free-web-service', why: '카드 없이 쓰지만 무료 웹 서비스는 한동안 요청이 없으면 잠들어요. 웹훅 방식 봇에 어울려요.' }
    ] },
  { id: 'server-without-card', title: '카드 없이 서버 하나 갖기', blurb: '해외 결제 카드가 없거나 등록하기 꺼려질 때, 카드 없이 열리는 곳만 모았어요.', icon: 'server',
    items: [
      { category: 'vps', id: 'render-free-web-service', why: '카드 없이 512MB 웹 서비스를 올릴 수 있어요. 한동안 접속이 없으면 잠들었다가 다시 깨는 데 시간이 걸려요.' },
      { category: 'vps', id: 'azure-for-students', why: '학교 메일만 있으면 카드 없이 $100 크레딧을 받아요. 재학생이나 교직원만 대상이에요.' },
      { category: 'vps', id: 'railway-free-plan', why: '카드 없이 시작해 앱과 DB를 바로 올려 볼 수 있어요. 무료 사용량이 작아서 테스트용으로 보면 좋아요.' },
      { category: 'vps', id: 'back4app-containers', why: '카드 없이 Docker 컨테이너를 올릴 수 있어요. 이미지만 있으면 서버 설정을 거의 안 해도 돼요.' },
      { category: 'vps', id: 'github-codespaces', why: '서버라기보다 브라우저에서 쓰는 개발 박스예요. 매달 무료 시간이 정해져 있어서 상시 서비스에는 안 맞아요.' }
    ] },
  { id: 'free-blog-own-domain', title: '내 도메인으로 블로그 공짜로 열기', blurb: '돈 한 푼 안 들이고 나만의 주소로 사이트를 열고 싶을 때예요. 호스팅과 주소를 따로 골라요.', icon: 'globe',
    items: [
      { category: 'free-cloud', id: 'github-pages', why: '저장소 하나로 정적 블로그가 열려요. Jekyll이나 Hugo 같은 도구와 잘 맞고 설정이 제일 단순해요.' },
      { category: 'free-cloud', id: 'cloudflare-workers-pages', why: '정적 사이트 요청이 무제한 무료예요. 트래픽이 갑자기 늘어도 요금 걱정이 없어요.' },
      { category: 'domain', id: 'is-a-dev', why: '개발자라면 GitHub PR 한 번으로 yourname.is-a.dev 주소를 받아요. 개발자 포트폴리오나 블로그용이에요.' },
      { category: 'domain', id: 'digitalplat-freedomain', why: 'us.kg 같은 짧은 접미사 중에 골라 쓸 수 있어요. 개발자가 아니어도 되지만 평판이 낮은 접미사라 메일 발송엔 불리해요.' },
      { category: 'domain', id: 'cloudflare-dns', why: '무료 도메인이든 산 도메인이든 DNS는 여기에 올려 두면 무난해요. DNSSEC도 무료로 줘요.' }
    ] },
  { id: 'photo-backup-no-google', title: '구글 포토 없이 사진 백업', blurb: '구글 15GB가 꽉 찼거나 사진을 남에게 맡기기 싫을 때 봐요. 서버를 직접 돌릴 수 있는지에 따라 길이 갈려요.', icon: 'image',
    items: [
      { category: 'selfhost', id: 'immich', why: '구글 포토와 가장 비슷하게 쓸 수 있어요. 폰 자동 백업과 얼굴 검색이 되고, 서버와 저장공간은 직접 마련해야 해요.' },
      { category: 'selfhost', id: 'ente', why: '사진을 종단간 암호화해서 서버 운영자도 못 봐요. 직접 세우는 대신 Ente 호스팅을 써도 돼요.' },
      { category: 'free-cloud', id: 'naver-mybox', why: '국내 서비스라 한국어로 쓰기 편하고 30GB를 무료로 줘요. 암호화 백업이 목적이면 맞지 않아요.' },
      { category: 'free-cloud', id: 'mega', why: '서버 없이 20GB를 종단간 암호화로 맡길 수 있어요. 사진 앱처럼 정리해 주진 않아요.' },
      { category: 'selfhost', id: 'syncthing', why: '서버 없이 폰과 PC 폴더를 바로 동기화해요. 사진을 두 곳 이상에 복사해 두는 용도로 좋아요.' }
    ] },
  { id: 'home-media-server', title: '넷플릭스처럼 내 영상 서버', blurb: '갖고 있는 영화, 드라마, 음악을 폰과 TV에서 스트리밍으로 보고 싶을 때예요.', icon: 'film',
    items: [
      { category: 'selfhost', id: 'jellyfin', why: '구독도 계정 연동도 없이 전부 무료예요. 폰, TV, 브라우저 앱이 다 있어서 시작하기 좋아요.' },
      { category: 'selfhost', id: 'navidrome', why: '음악만 따로 듣고 싶다면 가볍게 돌아가요. 기존 음악 앱과도 연결돼요.' },
      { category: 'selfhost', id: 'audiobookshelf', why: '오디오북과 팟캐스트를 위한 서버예요. 이어 듣기 위치를 기기끼리 맞춰 줘요.' },
      { category: 'selfhost', id: 'komga', why: '만화와 전자책을 웹에서 읽어요. 외부 리더 앱과 연결하는 OPDS를 지원해요.' },
      { category: 'free-cloud', id: 'tailscale-personal', why: '포트를 열지 않고 밖에서도 집 서버에 접속하게 해 줘요. 개인은 무료로 쓸 수 있어요.' }
    ] },
  { id: 'llm-api-no-card', title: '카드 없이 LLM API 써 보기', blurb: '앱에 AI를 붙여 보고 싶은데 결제 수단이 없을 때예요. 모두 무료 한도 안에서 써요.', icon: 'key-round',
    items: [
      { category: 'free-ai', id: 'google-ai-studio-gemini-api', why: '카드 없이 Gemini API 키를 받아요. 처음 해 보는 사람에게 제일 무난한 시작점이에요.' },
      { category: 'free-ai', id: 'groq', why: '응답이 아주 빨라서 챗봇이나 실시간 앱에 잘 맞아요. 모델별로 분당, 일일 요청 한도가 있어요.' },
      { category: 'free-ai', id: 'openrouter-free', why: ':free 모델을 키 하나로 바꿔 가며 써요. 모델 목록이 자주 바뀌고 한도도 빡빡해요.' },
      { category: 'free-ai', id: 'github-models', why: 'GitHub 계정만 있으면 여러 회사 모델을 시험해 볼 수 있어요. 실서비스보다는 비교용이에요.' },
      { category: 'free-ai', id: 'cloudflare-workers-ai', why: '매일 무료 Neurons를 줘서 Workers와 같이 쓰기 좋아요. 한도는 매일 오전 9시(한국 시간)에 초기화돼요.' }
    ] },
  { id: 'chatgpt-on-my-pc', title: '내 PC에서 ChatGPT처럼 쓰기', blurb: '대화 내용이 밖으로 나가지 않게, 인터넷 없이도 돌아가는 AI를 쓰고 싶을 때예요.', icon: 'cpu',
    items: [
      { category: 'local-ai', id: 'lm-studio', why: '모델 검색부터 채팅까지 앱 하나로 끝나요. 명령어를 치기 싫은 입문자에게 제일 쉬워요.' },
      { category: 'local-ai', id: 'ollama', why: '명령어 한 줄로 모델을 받아 바로 돌려요. 다른 앱들이 대부분 Ollama에 연결되는 방식을 지원해요.' },
      { category: 'local-ai', id: 'jan', why: '앱 전체가 오픈소스인 ChatGPT 대체 앱이에요. 로컬 모델과 클라우드 API를 한 화면에서 써요.' },
      { category: 'local-ai', id: 'open-webui', why: 'Ollama 위에 ChatGPT 같은 웹 화면을 얹어요. 집 안 다른 기기에서도 접속할 수 있어요.' },
      { category: 'local-ai', id: 'gemma-4', why: '2B부터 31B까지 크기를 골라요. 램이 적은 PC는 작은 쪽을 받는 게 현실적이에요.' }
    ] },
  { id: 'korean-free-ai', title: '한국어 잘하는 무료 AI', blurb: '한국어 문장이 어색하지 않은 AI를 찾을 때 봐요. 국산 서비스부터 로컬 모델까지 있어요.', icon: 'languages',
    items: [
      { category: 'free-ai', id: 'wrtn', why: '가입만 하면 한국어 채팅과 글쓰기 도구를 바로 써요. 처음 AI를 쓰는 사람에게도 부담이 없어요.' },
      { category: 'free-ai', id: 'chatgpt-in-kakaotalk', why: '카카오톡 안에서 바로 물어봐요. 앱을 따로 깔 필요가 없지만 전화번호 인증이 필요해요.' },
      { category: 'free-ai', id: 'upstage-solar-playground', why: '로그인 없이 국산 Solar 모델을 써 봐요. 어떤 느낌인지 맛보기에 좋아요.' },
      { category: 'free-ai', id: 'k-exaone-api', why: '2026년 11월에 열린 LG의 한국어 강한 API예요. 개발자가 앱에 붙여 쓸 때 보기 좋아요.' },
      { category: 'local-ai', id: 'exaone-4-5', why: '내 PC에서 한국어 모델을 돌리고 싶을 때 맞아요. 비상업 라이선스라서 돈 버는 용도로는 못 써요.' }
    ] },
  { id: 'free-coding-helper', title: '코딩 도우미 공짜로', blurb: '에디터 안에서 자동완성과 에이전트를 쓰고 싶을 때예요. 무료 한도는 서비스마다 달라요.', icon: 'code',
    items: [
      { category: 'free-ai', id: 'github-copilot-free', why: 'VS Code와 JetBrains에서 월 2,000회 자동완성을 줘요. 카드도 필요 없어서 제일 먼저 켜 볼 만해요.' },
      { category: 'free-ai', id: 'gemini-cli', why: '터미널에서 에이전트처럼 일을 시켜요. 무료 API 키로 하루 250회까지 써요.' },
      { category: 'free-ai', id: 'jetbrains-ai-free', why: 'IntelliJ나 PyCharm을 쓴다면 코드 완성이 무제한이에요. 채팅 기능은 한도가 있어요.' },
      { category: 'local-ai', id: 'cline', why: 'VS Code 안의 에이전트인데 로컬 모델도 연결돼요. 키 값을 아끼고 싶을 때 좋아요.' },
      { category: 'free-ai', id: 'kiro', why: '기능을 스펙으로 쪼갠 뒤 코드를 짜는 AI IDE예요. 매달 무료 사용량이 정해져 있어요.' }
    ] },
  { id: 'messenger-no-phone', title: '전화번호 없이 쓰는 메신저', blurb: '번호를 알려 주기 싫거나 번호가 곧 계정인 게 불편할 때 봐요.', icon: 'message-square-lock',
    items: [
      { category: 'messenger', id: 'simplex-chat', why: '번호도 ID도 없어서 상대가 나를 찾을 방법 자체가 없어요. 대신 연락처를 초대 링크로 주고받아야 해요.' },
      { category: 'messenger', id: 'session', why: '번호 없이 계정을 만들어요. 개발이 계속될지는 지켜볼 필요가 있어요.' },
      { category: 'messenger', id: 'briar', why: '서버 없이 블루투스나 Wi-Fi로도 이어져요. 인터넷이 끊기는 상황에 맞아요.' },
      { category: 'messenger', id: 'element-matrix', why: '번호 없이 이메일로 가입하고, 원하면 내 서버도 세워요. 친구를 설득하려면 설명이 좀 필요해요.' },
      { category: 'messenger', id: 'signal', why: '이건 번호로 가입하지만 암호화 면에서는 표준이에요. 번호가 걱정이면 위쪽 앱을 먼저 봐요.' }
    ] },
  { id: 'hide-signup-email', title: '가입할 때 진짜 이메일 숨기기', blurb: '쇼핑몰, 뉴스레터, 앱 가입마다 메인 메일을 쓰면 스팸이 늘어요. 별칭이나 임시 메일로 막아요.', icon: 'mail-check',
    items: [
      { category: 'email-alias', id: 'simplelogin', why: '별칭 10개를 무료로 주고 답장도 별칭 주소로 보내요. 메인 주소가 끝까지 안 드러나요.' },
      { category: 'email-alias', id: 'addy-io', why: '표준 별칭이 무제한이라 가입마다 하나씩 만들어도 돼요. 한 번 만들면 계속 쓰기 좋아요.' },
      { category: 'email-alias', id: 'firefox-relay', why: '무료 마스크 50개에 추적 픽셀 제거까지 해 줘요. Firefox 계정으로 가입해요.' },
      { category: 'email-alias', id: 'duckduckgo-email-protection', why: '@duck.com 주소를 무제한으로 만들어요. 앱이나 확장에서 한 번 눌러 새 주소를 받아요.' },
      { category: 'email-alias', id: 'guerrilla-mail', why: '다시 안 볼 사이트에는 가입 없이 열리는 임시 메일이 편해요. 메일은 1시간만 보관돼요.' }
    ] },
  { id: 'public-wifi-safety', title: '공용 와이파이에서 안전하게', blurb: '카페나 공항 와이파이에서 결제나 로그인이 걱정될 때예요. 익명성이 아니라 중간 가로채기를 막는 쪽이에요.', icon: 'wifi',
    items: [
      { category: 'vpn', id: 'proton-vpn-free', why: '무료인데 데이터 제한도 광고도 없어요. 서버 나라는 고를 수 없고 속도는 유료보다 느려요.' },
      { category: 'vpn', id: 'cloudflare-warp', why: '앱 설치 한 번으로 켜져요. 공용 Wi-Fi 보호용이고 내 IP를 숨기려는 용도는 아니에요.' },
      { category: 'vpn', id: 'hide-me-free', why: '가입 없이 쓰고 데이터 제한이 없어요. 급할 때 바로 켜기 좋아요.' },
      { category: 'vpn', id: 'windscribe-free', why: '월 10GB까지 쓰고 기기 수 제한이 없어요. 한 달 쓸 양을 미리 가늠해 봐요.' },
      { category: 'domain', id: 'adguard-dns', why: '주소창 설정만으로 광고와 추적기 도메인을 막아요. 암호화 DNS라 와이파이 주인이 접속 기록을 보기 어려워요.' }
    ] },
  { id: 'password-first-steps', title: '비밀번호 관리 처음 시작하기', blurb: '같은 비밀번호를 여러 곳에 쓰고 있다면 지금이 바꿀 때예요. 무료로 시작하는 순서를 골랐어요.', icon: 'lock-keyhole',
    items: [
      { category: 'password', id: 'bitwarden', why: '비밀번호와 기기 수가 무제한이고 패스키까지 무료예요. 폰, PC, 브라우저 확장이 다 있어서 제일 무난해요.' },
      { category: 'password', id: 'proton-pass', why: '이메일 별칭 10개를 같이 줘요. 비밀번호 관리와 가입용 메일 숨기기를 한 번에 시작해요.' },
      { category: 'password', id: 'keepassxc', why: '파일 하나로 오프라인 보관해서 클라우드가 싫을 때 좋아요. 기기 간 동기화는 직접 챙겨요.' },
      { category: 'password', id: 'aegis-authenticator', why: '2차 인증 코드를 계정 없이 암호화 백업해요. Android 전용이에요.' },
      { category: 'password', id: 'ente-auth', why: '아이폰과 안드로이드 모두에서 2차 인증 코드를 암호화 백업해요. 폰을 바꿀 때 코드가 그대로 옮겨져요.' }
    ] },
  { id: 'phone-without-google', title: '구글 없는 스마트폰', blurb: '구글 서비스 없이 폰을 쓰고 싶을 때예요. 지원 기기와 은행·카카오톡 같은 앱 호환을 먼저 확인해야 해요.', icon: 'smartphone',
    items: [
      { category: 'privacy-os', id: 'e-os', why: '구글 없이도 앱 호환을 신경 써서 입문용으로 좋아요. 지원 기기가 많은 편이에요.' },
      { category: 'privacy-os', id: 'grapheneos', why: '보안이 가장 단단하지만 Pixel 전용이에요. 새 폰을 살 계획이 있다면 가장 먼저 볼 만해요.' },
      { category: 'privacy-os', id: 'calyxos', why: 'microG를 써서 구글 앱 일부를 흉내 내 줘요. 2026년 7월에 개발이 다시 시작됐어요.' },
      { category: 'privacy-os', id: 'lineageos', why: '프라이버시 OS는 아니지만 오래된 폰에 새 안드로이드를 올려 줘요. 기기별 지원 여부를 확인해요.' },
      { category: 'messenger', id: 'molly', why: 'Signal을 구글 없이 쓰고 싶을 때 맞아요. 서버는 Signal 걸 그대로 써요.' }
    ] },
  { id: 'hwp-free', title: '한글(HWP) 문서 공짜로 열고 고치기', blurb: '한컴오피스를 사지 않고 hwp 파일을 열어야 할 때예요. 서식이 조금 틀어질 수 있어요.', icon: 'file-text',
    items: [
      { category: 'notes', id: 'hancom-docs', why: '웹과 모바일에서 HWP를 무료로 편집해요. 한글 서식이 가장 안 깨지는 쪽이에요.' },
      { category: 'notes', id: 'onlyoffice-desktop', why: 'HWP와 HWPX를 열 수 있고 MS 오피스와 비슷한 화면이에요. 복잡한 서식은 확인해 봐요.' },
      { category: 'notes', id: 'libreoffice', why: '광고도 가입도 없고 HWP도 열어요. 편집 후 저장은 docx 같은 다른 형식으로 하는 게 안전해요.' },
      { category: 'notes', id: 'wps-office', why: '무료로 설치되고 익숙한 화면이에요. 광고가 붙고 일부 기능은 유료라서 마지막 선택지예요.' }
    ] },
  { id: 'photoshop-premiere-alternative', title: '포토샵·프리미어 대신', blurb: '구독료 없이 사진과 영상을 편집하고 싶을 때예요. 설치 없이 쓰는 웹 도구도 있어요.', icon: 'palette',
    items: [
      { category: 'creative', id: 'davinci-resolve', why: '영상 편집과 색보정이 무료 버전에서도 충분해요. PC 사양이 높아야 부드럽게 돌아요.' },
      { category: 'creative', id: 'kdenlive', why: '워터마크 없는 오픈소스 편집기예요. 컷 편집 위주라면 가볍게 쓰기 좋아요.' },
      { category: 'creative', id: 'affinity-free', why: '포토샵과 일러스트레이터 자리를 무료 앱 하나로 채워요. 계정 가입이 필요할 수 있어요.' },
      { category: 'creative', id: 'gimp', why: '대표적인 오픈소스 이미지 편집기예요. 화면이 낯설어도 자료가 많아요.' },
      { category: 'creative', id: 'photopea', why: '설치 없이 브라우저에서 PSD를 열어요. 급하게 파일 하나만 고칠 때 좋아요.' }
    ] },
  { id: 'send-big-files', title: '큰 파일 친구한테 보내기', blurb: '카톡 용량 제한이 넘는 영상이나 폴더를 보낼 때예요. 보관 기간과 개인정보 쪽도 같이 봤어요.', icon: 'send',
    items: [
      { category: 'transfer', id: 'swisstransfer', why: '가입 없이 50GB까지 보내고 광고도 없어요. 받는 사람은 링크만 열면 돼요.' },
      { category: 'transfer', id: 'pixeldrain', why: '광고도 추적기도 없이 파일당 10GB까지 올려요. 60일 동안 보관돼요.' },
      { category: 'transfer', id: 'localsend', why: '같은 와이파이에 있으면 인터넷 없이 바로 보내요. 업로드 대기가 없어서 가장 빨라요.' },
      { category: 'transfer', id: 'quick-share', why: '안드로이드와 윈도우 PC 사이에서 바로 전송해요. 폰에서 PC로 옮길 때 편해요.' },
      { category: 'transfer', id: 'wetransfer', why: '받는 사람이 이미 써 봤을 확률이 높아요. 무료는 한 달 3GB, 10번까지라 큰 파일엔 빠듯해요.' }
    ] },
  { id: 'less-tracking-browser', title: '광고·추적 덜 당하는 브라우저 세팅', blurb: '쓰던 브라우저를 크게 바꾸지 않고 광고와 추적을 줄이고 싶을 때예요. 확장 몇 개로도 꽤 달라져요.', icon: 'shield',
    items: [
      { category: 'browser', id: 'firefox', why: '비영리 브라우저에 확장 지원이 가장 넉넉해요. uBlock Origin 완전판이 여기서 돌아가요.' },
      { category: 'browser', id: 'ublock-origin', why: '광고 차단은 이것부터 깔아요. Chrome에서는 기능이 줄어든 Lite 버전만 쓸 수 있어요.' },
      { category: 'browser', id: 'brave', why: '광고와 추적기를 기본으로 막아서 설치만 해도 달라져요. 크롬 확장을 그대로 써요.' },
      { category: 'browser', id: 'clearurls', why: '링크에 붙은 utm 같은 추적 꼬리표를 자동으로 지워요. 링크를 공유할 때도 깔끔해져요.' },
      { category: 'browser', id: 'consent-o-matic', why: '쿠키 동의 창에서 필수 아닌 항목을 알아서 거부해 줘요. 클릭이 줄어드는 게 체감돼요.' }
    ] }
];
