OpenAtlas.add('transfer', [
  {
    id: 'swisstransfer', name: 'SwissTransfer', url: 'https://www.swisstransfer.com/', group: 'web',
    summary: '가입 없이 50GB까지, 광고도 없는 링크 전송',
    description: '스위스 Infomaniak이 운영하는 무료 파일 전송 서비스예요. 가입 없이 한 번에 50GB까지 올리고 링크나 이메일로 보낼 수 있어요. 큰 영상이나 사진 묶음을 보낼 때 가장 먼저 써 볼 만해요.',
    pricing: 'freemium', tags: ['가입 불필요', '대용량', '스위스', '광고 없음'],
    specs: [
      { label: '최대 크기', value: '50 GB (전송당)' },
      { label: '보관 기간', value: '1~30일 선택' },
      { label: '다운로드 횟수', value: '1·20·100·250회 선택' },
      { label: '종단간 암호화', value: '아니요' },
      { label: '가입 필요', value: '아니요' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['가입도 광고도 없이 50GB를 한 번에 보낼 수 있어요.', '파일이 스위스에 저장돼요.', '링크와 이메일 중 편한 쪽으로 보낼 수 있어요.'],
    catch: ['보관 기간 30일을 고르면 15일 뒤 삭제되고, 12일째에 메일로 연장을 제안해요.', '종단간 암호화가 아니라서 민감한 파일은 압축 암호를 걸어서 보내세요.', '"전체 다운로드" ZIP이 10GB를 넘으면 파일을 하나씩 받아야 해요.'],
    links: [{ label: '한도 설명 (공식 FAQ)', url: 'https://www.infomaniak.com/en/support/faq/2929/understanding-swisstransfer-data-limits' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'wormhole-app', name: 'Wormhole', url: 'https://wormhole.app/', group: 'web',
    summary: '브라우저에서 암호화하고 24시간 뒤 사라지는 전송',
    description: '파일을 브라우저에서 먼저 암호화한 뒤 올리는 전송 서비스예요. 서버도 내용을 읽을 수 없고, 링크는 24시간 뒤에 자동으로 사라져요. 가입 없이 최대 10GB까지 보낼 수 있어요.',
    pricing: 'free', tags: ['E2EE', '가입 불필요', '자동 삭제', '대용량'],
    specs: [
      { label: '최대 크기', value: '10 GB' },
      { label: '보관 기간', value: '24시간' },
      { label: '종단간 암호화', value: '예 (AES-GCM 128비트)' },
      { label: '가입 필요', value: '아니요' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['암호화가 기본이라 따로 설정할 게 없어요.', '가입 없이 10GB까지 보낼 수 있어요.', '링크가 24시간 뒤에 자동으로 사라져요.'],
    catch: ['공식 FAQ에 따르면 5GB를 넘는 파일은 서버에 저장하지 않고 P2P로 보내서, 받는 사람이 다 받을 때까지 창을 열어 둬야 해요.', '보관은 24시간뿐이라 늦게 받는 사람에게는 맞지 않아요.', '암호화 구현 일부만 오픈소스고 전체 코드는 공개돼 있지 않아요.'],
    links: [{ label: '보안 설계', url: 'https://wormhole.app/security' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'send-timvisee', name: 'Send (timvisee 포크)', url: 'https://github.com/timvisee/send', group: 'web',
    summary: 'Firefox Send를 이어 가는 오픈소스, 직접 띄워도 돼요',
    description: 'Mozilla가 접은 Firefox Send를 커뮤니티가 이어받은 프로젝트예요. 브라우저에서 암호화하고 횟수나 기간이 지나면 링크가 사라져요. 공개 인스턴스를 쓰거나 Docker로 직접 서버를 열 수 있어요.',
    pricing: 'open-source', tags: ['E2EE', '오픈소스', '셀프호스팅', '자동 삭제', 'Docker'],
    specs: [
      { label: '최대 크기', value: '인스턴스마다 다름 (send.vis.ee는 2.5 GiB)' },
      { label: '보관 기간', value: '인스턴스마다 다름 (send.vis.ee는 3일)' },
      { label: '다운로드 횟수', value: '인스턴스마다 다름 (send.vis.ee는 10회)' },
      { label: '종단간 암호화', value: '예' },
      { label: '가입 필요', value: '아니요' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'CLI'], openSource: true, license: 'MPL-2.0',
    pros: ['코드가 공개돼 있고 직접 서버를 열 수 있어요.', '링크 만료와 다운로드 횟수를 보내는 쪽이 정해요.'],
    catch: ['공개 인스턴스는 개인이 운영해서 언제 사라질지 몰라요. 목록의 가동률을 보고 골라요.', '인스턴스마다 한도와 운영자가 달라서 믿을 만한 곳인지 직접 판단해야 해요.', '원조 Firefox Send는 종료됐고 이 포크는 커뮤니티 프로젝트예요.'],
    setup: [
      { text: '공개 인스턴스 목록에서 한도와 가동률을 보고 하나 고르기', code: 'https://github.com/timvisee/send-instances' },
      { text: '직접 운영하려면 저장소의 Docker 문서를 따라 컨테이너 띄우기' }
    ],
    links: [{ label: '공개 인스턴스 목록', url: 'https://github.com/timvisee/send-instances' }, { label: 'send.vis.ee (관리자 인스턴스)', url: 'https://send.vis.ee/' }],
    checked: '2026-11'
  },
  {
    id: 'wetransfer', name: 'WeTransfer', url: 'https://wetransfer.com/', group: 'web',
    summary: '제일 익숙하지만 무료는 한 달 3GB, 10번까지',
    description: '가장 널리 알려진 파일 전송 서비스예요. 무료 플랜은 30일 동안 10번 또는 총 3GB까지 보낼 수 있고, 받는 사람은 가입하지 않아도 돼요. 상대가 이미 쓰는 서비스일 때 편하지만 무료 한도는 많이 줄었어요.',
    pricing: 'freemium', tags: ['링크 전송', '이메일 전송', '비상업용'],
    specs: [
      { label: '최대 크기', value: '30일 동안 3GB 또는 10회' },
      { label: '보관 기간', value: '3일' },
      { label: '종단간 암호화', value: '아니요 (전송 중 TLS, 저장 시 AES-256)' },
      { label: '가입 필요', value: '보내는 사람만 예' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'iOS', 'Android'], openSource: false,
    pros: ['받는 사람은 가입 없이 바로 내려받아요.', '저장 위치가 아일랜드이고 GDPR 준수를 내세워요.'],
    catch: ['무료 한도는 30일 동안 10번 또는 3GB 중 먼저 닿는 쪽이에요. 큰 파일 몇 개면 바로 차요.', '2025년 7월 약관에 머신러닝 문구가 들어가 논란이 됐어요. 회사는 AI로 파일을 처리하지 않는다며 문구를 뺐지만 사용 허락 범위는 직접 읽어 보세요.', '무료는 비상업용이고, 종단간 암호화가 아니에요.'],
    links: [{ label: '플랜 한도 (공식 도움말)', url: 'https://wetransfer.com/help-center/subscriptions/plan-limits' }],
    checked: '2026-11'
  },
  {
    id: 'smash', name: 'Smash', url: 'https://fromsmash.com/', group: 'web',
    summary: '가입 없이 2GB 넘게도 보내는데 큰 건 줄을 서요',
    description: '프랑스 서비스로 가입 없이 파일 링크를 만들 수 있어요. 무료는 7일 동안 받을 수 있고, 2GB를 넘으면 유료 전송 뒤로 대기열에 들어가요. 급하지 않은 큰 파일을 공짜로 보낼 때 맞아요.',
    pricing: 'freemium', tags: ['가입 불필요', '대용량', '프랑스'],
    specs: [
      { label: '최대 크기', value: '2GB 넘으면 대기열 (상한 명시 없음)' },
      { label: '보관 기간', value: '7일' },
      { label: '종단간 암호화', value: '아니요 (SSL/TLS, AES-256)' },
      { label: '가입 필요', value: '아니요' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'iOS', 'Android', 'macOS'], openSource: false,
    pros: ['가입 없이 쓰고 용량 상한도 공식 요금표에 없어요.', '7일 동안 받을 수 있어요.'],
    catch: ['요금표에 "2GB를 넘으면 Pro 전송 뒤 대기열에 선다"고 적혀 있어요. 시간이 많이 걸릴 수 있어요.', '종단간 암호화가 아니에요.', '무료 플랜은 보관 공간이 없고 추적 같은 기능도 없어요.'],
    links: [{ label: '요금표', url: 'https://fromsmash.com/pricing' }],
    checked: '2026-11'
  },
  {
    id: 'transfernow', name: 'TransferNow', url: 'https://www.transfernow.net/', group: 'web',
    summary: '가입 없이 5GB, 7일 보관에 비밀번호도 걸어요',
    description: '프랑스 서비스로 무료 플랜에서도 전송당 5GB까지 보내고 받을 수 있어요. 가입 없이 쓰고, 링크에 비밀번호도 무료로 걸 수 있어요. 받은 사람이 내려받으면 알림 메일도 와요.',
    pricing: 'freemium', tags: ['가입 불필요', '비밀번호', '프랑스'],
    specs: [
      { label: '최대 크기', value: '5 GB (전송당)' },
      { label: '보관 기간', value: '7일' },
      { label: '종단간 암호화', value: '아니요 (AES-256, TLS 1.3)' },
      { label: '가입 필요', value: '아니요' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'iOS', 'Android'], openSource: false,
    pros: ['링크 비밀번호를 무료로 걸 수 있어요.', '바이러스 검사가 들어가요.'],
    catch: ['5GB를 넘으면 유료 플랜이 필요해요.', '종단간 암호화가 아니라서 서버가 파일을 볼 수 있는 구조예요.', '모바일 앱과 확장 프로그램은 무료 계정이 필요해요.'],
    links: [{ label: '무료 플랜 안내', url: 'https://www.transfernow.net/en/discover/transfernow-free-forever' }],
    checked: '2026-11'
  },
  {
    id: 'filemail', name: 'Filemail', url: 'https://www.filemail.com/', group: 'web',
    summary: '가입 없이 5GB, 이메일로 보내거나 링크로 공유',
    description: '노르웨이에서 시작한 파일 전송 서비스예요. 무료는 5GB까지, 7일 동안 받을 수 있고 가입은 필요 없어요. 받는 사람 이메일을 넣으면 추적 가능한 다운로드 링크를 메일로 보내 줘요.',
    pricing: 'freemium', tags: ['가입 불필요', '이메일 전송', '폴더 전송'],
    specs: [
      { label: '최대 크기', value: '5 GB (전송당)' },
      { label: '보관 기간', value: '7일' },
      { label: '종단간 암호화', value: '아니요' },
      { label: '가입 필요', value: '아니요' },
      { label: '횟수', value: '24시간에 2번' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Windows', 'macOS', 'iOS', 'Android'], openSource: false,
    pros: ['폴더째로 올릴 수 있어요.', '받는 사람은 가입도 설치도 필요 없어요.'],
    catch: ['무료는 24시간에 2번까지만 보낼 수 있어요.', '쿠키로 광고를 맞춘다고 밝혀서 개인정보 설정을 봐야 해요.', '종단간 암호화는 없어요.'],
    links: [{ label: '무료 서비스 안내', url: 'https://support.filemail.com/en/articles/4103694-free-file-sharing-service' }],
    checked: '2026-11'
  },
  {
    id: 'pixeldrain', name: 'pixeldrain', url: 'https://pixeldrain.com/', group: 'web',
    summary: '광고도 추적기도 없이 파일당 10GB, 60일 보관',
    description: '독일 개발자가 운영하는 파일 공유 서비스예요. 무료로 파일당 10GB까지 올리고 60일 동안 링크를 쓸 수 있고, 사이트에 광고나 추적기가 없다고 밝혀요. 이미지나 영상은 링크에서 바로 미리 볼 수 있어요.',
    pricing: 'freemium', tags: ['광고 없음', '대용량', '미리보기', '가입 선택'],
    specs: [
      { label: '최대 크기', value: '10 GB (파일당)' },
      { label: '보관 기간', value: '60일' },
      { label: '다운로드', value: '하루 6GB (무료)' },
      { label: '종단간 암호화', value: '아니요' },
      { label: '가입 필요', value: '업로드는 계정 없이 가능' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['광고도 추적기도 없다고 밝혀요.', '링크 하나로 여러 파일을 묶어 공유해요.'],
    catch: ['무료는 하루 6GB, 30일에 4TB까지만 내려받아요. 인기 파일은 금방 한도에 닿아요.', '종단간 암호화가 없어서 민감한 파일에는 맞지 않아요.', '핫링크와 임베드는 유료예요.'],
    links: [{ label: '콘텐츠 정책', url: 'https://pixeldrain.com/abuse' }],
    checked: '2026-11'
  },
  {
    id: 'gofile', name: 'Gofile', url: 'https://gofile.io/', group: 'web',
    summary: '가입 없이 올리고 최대 속도, 10일 안 받으면 삭제',
    description: '프랑스 회사가 운영하는 파일 공유 서비스예요. 접속하면 게스트 계정이 자동으로 만들어져서 바로 올리고 링크를 줄 수 있어요. 속도 제한은 없다고 하지만 무료 파일은 10일 동안 아무도 받지 않으면 지워져요.',
    pricing: 'freemium', tags: ['가입 불필요', '임시 저장', '속도 제한 없음'],
    specs: [
      { label: '보관 기간', value: '10일 (내려받는 동안은 유지)' },
      { label: '최대 크기', value: '공식 FAQ에 상한 명시 없음' },
      { label: '종단간 암호화', value: '아니요 (서버 측 암호화만)' },
      { label: '가입 필요', value: '아니요 (게스트 자동 생성)' },
      { label: '서버 위치', value: '파리·피닉스' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['가입 없이 바로 올리고 폴더로 공유해요.', '대역폭을 제한하지 않는다고 해요.'],
    catch: ['무료 트래픽은 IP 기준으로 셀 수 있어서 학교나 VPN에서는 다른 사람 사용량이 섞일 수 있어요.', '종단간 암호화가 아니라고 FAQ에 적혀 있어요. 중요한 파일은 7-Zip으로 먼저 암호화하세요.', '폴더 만료일은 직접 설정해야 해요.'],
    links: [{ label: 'FAQ', url: 'https://gofile.io/faq' }],
    checked: '2026-11'
  },
  {
    id: 'localsend', name: 'LocalSend', url: 'https://localsend.org/', group: 'local',
    summary: '같은 와이파이의 기기끼리 인터넷 없이 파일 전송',
    description: '같은 네트워크에 있는 기기끼리 서버 없이 바로 파일을 주고받는 오픈소스 앱이에요. Windows, macOS, Linux, Android, iOS에서 다 돼서 AirDrop 대신 쓰기 좋아요. 전송은 HTTPS로 암호화돼요.',
    pricing: 'open-source', tags: ['오픈소스', '크로스 플랫폼', '인터넷 불필요', 'AirDrop 대안'],
    specs: [
      { label: '최대 크기', value: '제한 없음 (명시된 상한 없음)' },
      { label: '보관 기간', value: '해당 없음 (바로 전송)' },
      { label: '종단간 암호화', value: '예 (기기마다 인증서 생성)' },
      { label: '가입 필요', value: '아니요' },
      { label: '연결', value: '같은 네트워크 (포트 53317)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'CLI'], openSource: true, license: 'Apache-2.0',
    pros: ['모든 주요 OS에서 되고 광고나 추적기가 없어요.', '속도는 와이파이 속도 그대로 나와요.', '가입이 없고 인터넷도 필요 없어요.'],
    catch: ['같은 네트워크여야 해요. 공유기의 AP 격리나 VPN이 켜져 있으면 기기가 안 보여요.', '방화벽에서 53317 포트를 열어야 할 때가 있어요.', '자동 업데이트가 없어서 스토어나 패키지 관리자로 설치하는 편이 나아요.'],
    setup: [
      { text: '두 기기에 앱을 설치' },
      { text: '같은 와이파이에 연결하고 한쪽에서 기기 이름을 눌러 파일 선택' },
      { text: '받는 기기에서 수락' }
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/localsend/localsend' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'pairdrop', name: 'PairDrop', url: 'https://pairdrop.net/', group: 'local',
    summary: '설치 없이 브라우저만으로 하는 에어드롭식 전송',
    description: 'Snapdrop을 포크해서 기능을 늘린 브라우저 기반 전송 도구예요. 같은 네트워크에서는 접속만 하면 서로 보이고, 6자리 코드나 QR로 페어링하면 다른 네트워크에 있는 기기와도 파일을 주고받아요. 한국어 UI도 지원해요.',
    pricing: 'open-source', tags: ['오픈소스', 'WebRTC', '설치 불필요', '셀프호스팅'],
    specs: [
      { label: '최대 크기', value: '공식 문서에 상한 명시 없음' },
      { label: '보관 기간', value: '해당 없음 (바로 전송)' },
      { label: '종단간 암호화', value: '예 (WebRTC)' },
      { label: '가입 필요', value: '아니요' },
      { label: '연결', value: '같은 네트워크 또는 페어링·공개 방' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker'], openSource: true,
    pros: ['설치 없이 링크만 열면 돼요.', '페어링과 공개 방으로 인터넷 너머 기기와도 전송해요.', '텍스트도 보낼 수 있어요.'],
    catch: ['서로 다른 네트워크에서는 TURN 서버를 거칠 수 있어요.', '전송 중에는 두 창을 열어 둬야 해요.', '라이선스와 한도는 README에 명시돼 있지 않아요.'],
    links: [{ label: 'GitHub', url: 'https://github.com/schlagmichdoch/PairDrop' }],
    checked: '2026-11'
  },
  {
    id: 'quick-share', name: 'Quick Share (Android·Windows)', url: 'https://www.android.com/quick-share/', group: 'local',
    summary: '안드로이드와 윈도우 PC 사이 파일을 바로 전송',
    description: '구글의 근거리 공유 기능으로 안드로이드끼리, 그리고 안드로이드와 Windows PC 사이에서 파일을 주고받아요. Pixel 10부터는 아이폰의 AirDrop과도 이어졌고 지원 기기가 늘고 있어요. 삼성 갤럭시의 Quick Share와도 같이 쓰여요.',
    pricing: 'free', tags: ['안드로이드', 'Windows', 'AirDrop 연동', '근거리'],
    specs: [
      { label: '최대 크기', value: '명시된 상한 없음' },
      { label: '보관 기간', value: '해당 없음 (바로 전송)' },
      { label: '종단간 암호화', value: '공식 페이지에 명시 없음' },
      { label: '가입 필요', value: '아니요' },
      { label: 'PC 요구 사항', value: '64비트 Windows 10 이상, 와이파이·블루투스' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'Windows'], openSource: false,
    pros: ['안드로이드 폰과 PC 사이를 케이블 없이 옮겨요.', 'Pixel 10 이후 일부 기기는 아이폰과도 주고받을 수 있어요.'],
    catch: ['아이폰 쪽은 AirDrop을 "10분 동안 모든 사람"으로 바꿔야 하고 "연락처만"에서는 안 돼요.', 'Windows 앱은 AirDrop과 직접 연결되지 않아요.', '삼성 PC는 삼성이 제공하는 Quick Share를 써야 해요.'],
    links: [{ label: 'Windows용 안내', url: 'https://www.android.com/quick-share/with-windows-pc/' }, { label: 'AirDrop 연동 발표', url: 'https://blog.google/products-and-platforms/platforms/android/quick-share-airdrop/' }],
    checked: '2026-11'
  },
  {
    id: 'airdrop', name: 'AirDrop', url: 'https://support.apple.com/en-us/119857', group: 'local',
    summary: '애플 기기끼리 사진과 파일을 가까이서 바로 전송',
    description: 'iPhone, iPad, Mac 사이에서 쓰는 Apple의 근거리 전송 기능이에요. 와이파이와 블루투스를 켜고 가까이 두면 되고 별도 설치나 가입이 필요 없어요. 애플 기기끼리라면 가장 빠르고 쉬워요.',
    pricing: 'free', tags: ['Apple', '근거리', 'iPhone', 'Mac'],
    specs: [
      { label: '최대 크기', value: '명시된 상한 없음' },
      { label: '보관 기간', value: '해당 없음 (바로 전송)' },
      { label: '종단간 암호화', value: '공식 문서에 명시 없음' },
      { label: '가입 필요', value: 'Apple 계정 (연락처만 설정 시)' },
      { label: '연결', value: '와이파이·블루투스' }
    ],
    requirements: { card: false, phone: false, account: null }, platforms: ['iOS', 'macOS'], openSource: false,
    pros: ['애플 기기에 기본으로 들어 있어서 설치할 게 없어요.', '연락처에 없는 사람에게도 보낼 수 있어요.'],
    catch: ['애플 기기끼리만 돼요. 안드로이드와 Windows는 일부 기기에서만 Quick Share로 이어져요.', '상대가 "모든 사람" 설정이어야 하고, 10분 뒤 자동으로 "연락처만"으로 돌아가요.', '핫스팟이 켜져 있으면 안 돼요.'],
    links: [{ label: 'Apple 지원 문서', url: 'https://support.apple.com/en-us/119857' }],
    checked: '2026-11'
  },
  {
    id: 'kde-connect', name: 'KDE Connect', url: 'https://kdeconnect.kde.org/', group: 'local',
    summary: '폰과 PC 사이 파일, 알림, 클립보드를 한 번에 연결',
    description: '폰과 PC를 같은 네트워크로 이어서 파일 전송, 알림 보기, 클립보드 공유, 원격 입력까지 해 주는 오픈소스 앱이에요. 파일은 공유 메뉴로 바로 보내요. GNOME 사용자는 GSConnect 확장으로 쓸 수도 있어요.',
    pricing: 'open-source', tags: ['오픈소스', '폰-PC 연동', '알림', 'Linux'],
    specs: [
      { label: '최대 크기', value: '명시된 상한 없음' },
      { label: '보관 기간', value: '해당 없음 (바로 전송)' },
      { label: '종단간 암호화', value: '공식 페이지에 명시 없음' },
      { label: '가입 필요', value: '아니요' },
      { label: '연결', value: '같은 네트워크 (VPN 설정 가능)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'Linux', 'Windows', 'macOS', 'iOS'], openSource: true,
    pros: ['파일 말고도 알림, 클립보드, 폰 파일 탐색을 같이 줘요.', 'KDE 프로젝트가 만드는 오픈소스예요.'],
    catch: ['같은 네트워크가 필요하고, 막힌 와이파이에서는 OpenVPN 설정이 필요해요.', 'Windows, macOS, iOS 쪽은 Linux나 Android보다 기능이 적을 수 있어요.', '단순 파일 전송만 원하면 설정이 많아요.'],
    links: [{ label: '다운로드', url: 'https://kdeconnect.kde.org/download.html' }],
    checked: '2026-11'
  },
  {
    id: 'neardrop', name: 'NearDrop', url: 'https://github.com/grishka/NearDrop', group: 'local',
    summary: '맥에서 안드로이드로 Quick Share 파일을 주고받는 앱',
    description: 'Google의 Nearby Share(Quick Share)를 맥에서 쓰게 해 주는 비공식 오픈소스 앱이에요. 메뉴 막대에서 돌고 받은 파일은 다운로드 폴더에 저장돼요. 맥과 안드로이드 폰을 오갈 때 쓸 만해요.',
    pricing: 'open-source', tags: ['오픈소스', 'macOS', 'Quick Share', '비공식'],
    specs: [
      { label: '최대 크기', value: '명시된 상한 없음' },
      { label: '보관 기간', value: '해당 없음 (바로 전송)' },
      { label: '종단간 암호화', value: 'Quick Share 프로토콜 구현 (별도 명시 없음)' },
      { label: '가입 필요', value: '아니요' },
      { label: '연결', value: '같은 와이파이 (LAN만)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['macOS'], openSource: true, license: 'Unlicense',
    pros: ['맥의 공유 메뉴로 안드로이드에 바로 보내요.', 'Homebrew로 설치할 수 있어요.'],
    catch: ['부분 구현이라 일부 기능만 돼요. Bluetooth와 Wi-Fi Direct는 지원하지 않아요.', '실행하는 동안 같은 네트워크에서 내 맥이 보여요.', '공증받지 않은 앱이라 처음에 우클릭으로 열어야 해요.'],
    setup: [
      { text: 'Homebrew로 설치', code: 'brew install --cask neardrop' },
      { text: '처음 실행할 때는 우클릭으로 "열기"' },
      { text: '안드로이드를 보이게 하려면 NearDrop이 띄운 QR을 스캔' }
    ],
    links: [{ label: '릴리스', url: 'https://github.com/grishka/NearDrop/releases' }],
    checked: '2026-11'
  },
  {
    id: 'croc', name: 'croc', url: 'https://github.com/schollz/croc', group: 'p2p',
    summary: '코드 한 줄만 말하면 되는 터미널 파일 전송',
    description: '보내는 쪽에서 `croc send`를 하면 세 단어 코드가 나오고, 받는 쪽이 그 코드를 입력하면 전송돼요. 가능하면 직접 연결하고 안 되면 중계 서버를 거쳐요. 코드 기반 키 교환으로 종단간 암호화를 해요.',
    pricing: 'open-source', tags: ['CLI', '오픈소스', 'E2EE', '이어받기'],
    specs: [
      { label: '최대 크기', value: '제한 없음 (명시된 상한 없음)' },
      { label: '보관 기간', value: '해당 없음 (두 쪽이 동시에 켜 둬야 해요)' },
      { label: '종단간 암호화', value: '예 (PAKE)' },
      { label: '가입 필요', value: '아니요' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['CLI', 'Windows', 'macOS', 'Linux', 'Docker'], openSource: true, license: 'MIT',
    pros: ['중단된 전송을 이어받을 수 있어요.', '패키지 관리자 대부분에서 설치돼요.', '직접 중계 서버를 운영할 수도 있어요.'],
    catch: ['보내는 쪽과 받는 쪽이 동시에 켜져 있어야 해요.', '기본 공용 중계 서버를 거치면 속도가 느려질 수 있어요.', '터미널에 익숙하지 않으면 낯설어요.'],
    setup: [
      { text: '두 기기에 croc 설치', code: 'curl https://getcroc.com | bash' },
      { text: '보내는 쪽에서 파일 보내기', code: 'croc send 파일명' },
      { text: '받는 쪽에서 코드 입력', code: 'croc <코드>' }
    ],
    links: [{ label: '웹 클라이언트', url: 'https://getcroc.com/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'magic-wormhole', name: 'Magic Wormhole', url: 'https://github.com/magic-wormhole/magic-wormhole', group: 'p2p',
    summary: '짧은 코드로 이어 주는 CLI 전송, 원조 격',
    description: '보내는 쪽이 만든 짧고 읽기 쉬운 코드를 받는 쪽이 입력해서 파일, 폴더, 텍스트를 보내는 CLI 도구예요. 코드는 한 번만 쓸 수 있어요. 직접 연결이 안 되면 중계 서버를 거쳐요.',
    pricing: 'open-source', tags: ['CLI', '오픈소스', 'E2EE', '일회용 코드'],
    specs: [
      { label: '최대 크기', value: '크기 제한 없음 (임의 크기)' },
      { label: '보관 기간', value: '해당 없음 (두 쪽이 동시에 켜 둬야 해요)' },
      { label: '종단간 암호화', value: '예' },
      { label: '가입 필요', value: '아니요' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['CLI', 'Windows', 'macOS', 'Linux'], openSource: true, license: 'MIT',
    pros: ['코드는 한 번만 써서 유출돼도 위험이 적어요.', '파일과 폴더, 텍스트를 같은 명령으로 보내요.'],
    catch: ['Python 3.10 이상 환경이 필요해요.', '두 쪽이 동시에 켜져 있어야 해요.', '터미널에 익숙하지 않으면 croc과 비슷하게 낯설어요.'],
    setup: [
      { text: '설치', code: 'pipx install magic-wormhole' },
      { text: '보내는 쪽', code: 'wormhole send 파일명' },
      { text: '받는 쪽에서 코드 입력', code: 'wormhole receive <코드>' }
    ],
    links: [{ label: '설치 문서', url: 'https://magic-wormhole.readthedocs.io/' }],
    checked: '2026-11'
  },
  {
    id: 'onionshare', name: 'OnionShare', url: 'https://onionshare.org/', group: 'p2p',
    summary: 'Tor로 내 컴퓨터에서 바로 보내는 익명 전송',
    description: 'Tor 네트워크 위에서 내 컴퓨터를 임시 서버로 만들어 파일을 공유하는 오픈소스 앱이에요. 서버에 파일을 올리지 않아서 누가 어디서 보냈는지 드러나지 않게 보낼 수 있어요. 기자나 활동가가 많이 써요.',
    pricing: 'open-source', tags: ['Tor', '익명', '오픈소스', '메타데이터 최소'],
    specs: [
      { label: '최대 크기', value: '내 컴퓨터와 Tor 속도에 따라 달라요' },
      { label: '보관 기간', value: '해당 없음 (내 컴퓨터가 켜져 있는 동안)' },
      { label: '종단간 암호화', value: '예 (Tor 어니언 서비스)' },
      { label: '가입 필요', value: '아니요' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: true, license: 'GPL-3.0',
    pros: ['제3자 서버를 거치지 않고 IP도 드러나지 않아요.', '데스크톱과 모바일 앱이 있어요.', 'Tails 같은 보안 OS에 들어 있어요.'],
    catch: ['Tor를 쓰니 속도가 느려요. 큰 파일은 오래 걸려요.', '받는 사람이 보통 Tor Browser를 써야 하고, 보내는 쪽 컴퓨터가 끝까지 켜져 있어야 해요.', '공유 주소 자체가 비밀이라서 안전한 채널로 전달해야 해요.'],
    links: [{ label: '다운로드', url: 'https://onionshare.org/#download' }],
    checked: '2026-11'
  },
  {
    id: 'filepizza', name: 'FilePizza', url: 'https://file.pizza/', group: 'p2p',
    summary: '서버에 안 올리고 브라우저끼리 직접 전송',
    description: '파일이 업로드되지 않고 내 브라우저에서 받는 사람의 브라우저로 WebRTC로 바로 가요. 링크만 주면 여러 사람이 같은 링크로 받을 수 있고 비밀번호도 걸 수 있어요. 직접 서버를 띄워도 돼요.',
    pricing: 'open-source', tags: ['WebRTC', '오픈소스', '설치 불필요', '셀프호스팅'],
    specs: [
      { label: '최대 크기', value: '상한 없음 (브라우저 메모리에 영향)' },
      { label: '보관 기간', value: '해당 없음 (내 탭을 열어 둔 동안)' },
      { label: '종단간 암호화', value: '예 (WebRTC DTLS)' },
      { label: '가입 필요', value: '아니요' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'CLI'], openSource: true, license: 'BSD-3-Clause',
    pros: ['중간 서버에 파일이 남지 않아요.', '여러 명이 같은 링크로 받을 수 있어요.'],
    catch: ['보내는 사람이 모든 사람이 받을 때까지 탭을 닫으면 안 돼요.', '네트워크에 따라 TURN 서버가 필요해요.', '파일 크기 한도는 공식 문서에 명시돼 있지 않아요.'],
    links: [{ label: 'GitHub', url: 'https://github.com/kern/filepizza' }],
    checked: '2026-11'
  },
  {
    id: 'blip', name: 'Blip', url: 'https://www.blip.net/', group: 'p2p',
    summary: '크기 제한 없는 데스크톱 전송, 비영리는 무료',
    description: '크기 제한 없이 파일과 폴더를 보내는 데스크톱 앱이에요. 클라우드에 올리지 않고 가능하면 기기끼리 직접 연결해서 보내요. 개인과 학생, 비영리 용도는 Community 플랜으로 무료예요.',
    pricing: 'freemium', tags: ['대용량', '이어받기', '폴더 전송', '데스크톱 앱'],
    specs: [
      { label: '최대 크기', value: '제한 없음' },
      { label: '보관 기간', value: '해당 없음 (기기끼리 직접 전송)' },
      { label: '종단간 암호화', value: '예 (mTLS, TLS 1.3)' },
      { label: '가입 필요', value: '예 (이메일 인증)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], openSource: false,
    pros: ['폴더를 압축하지 않고 보낼 수 있어요.', '네트워크가 끊겨도 이어서 전송해요.'],
    catch: ['무료 Community 플랜은 비영리용이고 피크 시간 인터넷 전송이 느릴 수 있어요.', '앱 코드는 공개돼 있지 않아요.', '받는 사람도 이메일로 가입해야 해요.'],
    links: [{ label: '보안 설명', url: 'https://www.blip.net/security' }],
    checked: '2026-11'
  }
]);
