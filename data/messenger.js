OpenAtlas.add('messenger', [
  {
    id: 'signal', name: 'Signal', url: 'https://signal.org/', group: 'central',
    summary: '기본이 종단간 암호화인 메신저의 표준',
    description: 'Signal Protocol(Double Ratchet)을 만든 곳이에요. 대화와 통화가 전부 기본으로 종단간 암호화돼요. 2025년 10월에 양자 내성 레이어(SPQR, Triple Ratchet)를 더했고, 사용자명을 쓰면 상대에게 전화번호를 숨길 수 있어요. 서버에는 가입 시각과 마지막 접속 시각 정도만 남아요.',
    pricing: 'free', tags: ['E2EE', '메타데이터 최소', '오픈소스', '그룹 통화', '비영리'],
    specs: [
      { label: '프로토콜', value: 'Signal Protocol + PQXDH, SPQR' },
      { label: '가입 정보', value: '전화번호 필수 (사용자명으로 숨김 가능)' },
      { label: '서버 구조', value: '중앙 서버 (Signal Messenger)' },
      { label: '운영 관할', value: '미국 (비영리 Signal Foundation)' },
      { label: '감사', value: '프로토콜 학술 검증 다수, 코드 공개' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'AGPL-3.0',
    pros: ['설정할 것 없이 처음부터 종단간 암호화예요', '전화번호 대신 사용자명으로 연락처를 공유할 수 있어요', '서버 코드와 앱 코드를 모두 공개해요'],
    catch: ['전화번호 없이는 계정을 만들 수 없어요', '중앙 서버라서 접속 IP를 어떻게 다루는지는 운영 주체를 믿어야 해요', '기기 이전과 백업이 번거롭고, 대용량 클라우드 백업은 일부 유료예요'],
    setup: [{ text: '앱 설치 후 전화번호로 인증' }, { text: '설정에서 사용자명을 만들고 전화번호 공개 범위를 "아무도 없음"으로 변경' }],
    links: [{ label: 'SPQR 발표', url: 'https://signal.org/blog/spqr/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'simplex-chat', name: 'SimpleX Chat', url: 'https://simplex.chat/', group: 'p2p',
    summary: '번호도 ID도 없는 메신저, 식별자 자체가 없어요',
    description: '전화번호, 사용자명, 랜덤 ID까지 어떤 식별자도 서버에 등록하지 않는 구조예요. 연락처마다 단방향 큐를 따로 쓰고, Double Ratchet에 양자 내성 키 교환을 더했어요. 릴레이 서버는 직접 운영하거나 기본 서버를 골라 쓸 수 있어요.',
    pricing: 'free', tags: ['E2EE', '번호 없이 가입', '메타데이터 최소', '오픈소스', '분산'],
    specs: [
      { label: '프로토콜', value: 'Double Ratchet + 양자 내성 키 교환' },
      { label: '가입 정보', value: '없음 (번호, 이메일, ID 불필요)' },
      { label: '서버 구조', value: '릴레이 서버, 자체 운영 가능' },
      { label: '운영 관할', value: '영국 (SimpleX Chat Ltd)' },
      { label: '감사', value: 'Trail of Bits 감사 (2022, 2024)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'AGPL-3.0',
    pros: ['프로필이 서버에 저장되지 않아서 누구와 연결됐는지 기록이 남지 않아요', 'Tor와 자체 릴레이 서버를 쓸 수 있어요', '대화 데이터는 기기에만 저장돼요'],
    catch: ['연락처는 링크나 QR로만 추가할 수 있어서 지인 찾기가 불편해요', '다중 기기 동기화가 제한적이고, 데스크톱은 모바일과 프로필이 따로예요', '기본 릴레이 서버는 접속 IP를 볼 수 있어서 Tor 사용을 권해요'],
    setup: [{ text: '앱 설치 후 표시 이름만 입력' }, { text: '초대 링크나 QR을 상대에게 보내 연결' }],
    links: [{ label: '감사 보고서 안내', url: 'https://simplex.chat/blog/20241014-simplex-network-v6-1-security-review-better-calls-user-experience.html' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'element-matrix', name: 'Element (Matrix)', url: 'https://element.io/', group: 'federated',
    summary: '자체 서버를 세울 수 있는 오픈 프로토콜 Matrix의 대표 앱',
    description: 'Matrix 프로토콜 기반 연합형 메신저예요. 방 단위로 종단간 암호화(Olm/Megolm)를 켤 수 있고, 개인 방은 기본으로 암호화돼요. Matrix 2.0(Element X, Sliding Sync, 네이티브 통화)으로 모바일 성능이 크게 좋아졌어요. 홈서버를 직접 세우면 데이터를 내가 쥘 수 있어요. 2026년 2월에 vodozemac 암호 라이브러리 취약점 주장이 나왔는데, Matrix 쪽은 일부(X25519 영 값 미거부)만 인정하고 기밀성이 통째로 무너진 건 아니라고 반박했어요.',
    pricing: 'open-source', tags: ['E2EE', '연합', '오픈소스', '자체 호스팅', '그룹 채팅'],
    specs: [
      { label: '프로토콜', value: 'Matrix, Olm/Megolm (Double Ratchet 계열)' },
      { label: '가입 정보', value: '홈서버마다 달라요 (전화번호 불필요)' },
      { label: '서버 구조', value: '연합형 홈서버, 자체 호스팅 가능' },
      { label: '운영 관할', value: '영국 (Element, Matrix.org Foundation)' },
      { label: '감사', value: 'Olm 2016 NCC Group, vodozemac 2022 Least Authority' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'AGPL-3.0 (상용 라이선스 별도)',
    pros: ['브리지로 다른 서비스와 이어 쓸 수 있고 서버도 직접 운영할 수 있어요', '대형 공개 커뮤니티나 협업에 잘 맞아요', '기기 인증(교차 서명)과 키 백업이 있어요'],
    catch: ['홈서버가 대화 상대, 방 구성, 접속 시각 같은 메타데이터를 볼 수 있어요', '키 백업과 기기 인증 설정이 복잡하고, 공개 방은 암호화되지 않아요', '공개 서버(matrix.org)는 부하가 크고 정책도 서버마다 달라요'],
    setup: [{ text: 'Element 앱 설치 후 홈서버(예: matrix.org)를 골라 계정 만들기' }, { text: '설정 > 보안에서 복구 키를 만들어 안전한 곳에 보관' }],
    links: [{ label: 'Matrix 2.0 소개', url: 'https://matrix.org/blog/2024/10/29/matrix-2.0-is-here/' }, { label: 'NCC Group Olm 감사 (2016)', url: 'https://www.nccgroup.com/research/public-report-matrix-olm-cryptographic-review/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'proton-mail', name: 'Proton Mail', url: 'https://proton.me/mail', group: 'mail',
    summary: '스위스 기반 암호화 메일, 무료 플랜 1 GB',
    description: 'Proton 계정끼리 보내는 메일은 자동으로 종단간 암호화돼요. 외부 수신자에게는 비밀번호로 보호한 메일을 보낼 수 있어요. 무료 플랜도 광고가 없고 PGP와 호환돼요. 프라이버시 메일 중에서는 앱 완성도가 높은 편이에요.',
    pricing: 'freemium', tags: ['E2EE', '이메일', '오픈소스', '광고 없음'],
    specs: [
      { label: '프로토콜', value: 'OpenPGP (Proton 계정 간 자동)' },
      { label: '가입 정보', value: '이메일, 캡차 등 (전화번호 필수 아님)' },
      { label: '서버 구조', value: '중앙 서버 (Proton AG)' },
      { label: '운영 관할', value: '스위스' },
      { label: '무료 용량', value: '1 GB, 주소 1개' },
      { label: '감사', value: '외부 보안 감사 정기 실시, 클라이언트 코드 공개' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'GPL-3.0 (클라이언트)',
    pros: ['웹, 모바일, 데스크톱 앱이 모두 안정적이고 광고가 없어요', 'Proton 사용자끼리는 설정 없이 종단간 암호화돼요', '스위스 개인정보 보호법이 적용돼요'],
    catch: ['제목과 수신자 같은 메타데이터는 암호화되지 않아요', 'Gmail 등 외부와는 비밀번호 보호 기능을 쓰지 않으면 일반 메일과 똑같아요', '무료 플랜은 1 GB와 주소 1개로 제한되고, 서버 코드는 공개하지 않아요'],
    links: [{ label: '요금제', url: 'https://proton.me/mail/pricing' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'whatsapp', name: 'WhatsApp', url: 'https://www.whatsapp.com/', group: 'central',
    summary: '내용은 암호화, 메타데이터는 Meta가 수집',
    description: 'Signal Protocol로 일대일과 그룹 메시지, 통화를 기본 종단간 암호화해요. 지인 대부분이 이미 쓰고 있다는 게 가장 큰 장점이에요. 2026년 6월 말에 사용자명으로 연락하는 기능이 발표돼 사용자명 예약이 시작됐고, 몇 달에 걸쳐 단계적으로 열리는 중이에요. 가입에는 여전히 전화번호가 필요해요.',
    pricing: 'free', tags: ['E2EE', '전화번호 필수', '메타데이터 수집', '그룹 통화'],
    specs: [
      { label: '프로토콜', value: 'Signal Protocol' },
      { label: '가입 정보', value: '전화번호 필수' },
      { label: '서버 구조', value: '중앙 서버 (Meta)' },
      { label: '운영 관할', value: '미국 (Meta Platforms)' },
      { label: '감사', value: '클라이언트 비공개, 독립 검증 제한적' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Web'],
    openSource: false,
    pros: ['지인 연락에는 가장 현실적인 선택이에요', '대화 내용은 기본으로 종단간 암호화돼요'],
    catch: ['누구와 언제 연락했는지, 연락처, 기기 정보 같은 메타데이터를 Meta가 수집해요', '앱이 비공개 소스라서 암호화 구현을 직접 검증하기 어려워요', '클라우드 백업은 암호화를 따로 켜야 하고, 신고된 메시지는 검토 대상이 될 수 있어요'],
    links: [{ label: '보안 백서', url: 'https://www.whatsapp.com/security' }],
    checked: '2026-11'
  },
  {
    id: 'wire', name: 'Wire', url: 'https://wire.com/', group: 'central',
    summary: 'MLS를 쓰는 스위스 기반 협업 메신저',
    description: '표준 MLS 프로토콜로 종단간 암호화를 하고, 정부와 기업 고객이 많아요. 개인은 전화번호 없이 이메일로 가입할 수 있어요. 공식 요금 페이지의 무료 플랜은 5명 이하 팀용이고, 개인은 별도 개인 계정으로 가입해요. 서비스의 중심은 기업용이에요.',
    pricing: 'freemium', tags: ['E2EE', 'MLS', '오픈소스', '이메일 가입', '그룹 통화'],
    specs: [
      { label: '프로토콜', value: 'MLS (기존 Proteus는 Double Ratchet 계열)' },
      { label: '가입 정보', value: '이메일 가능 (전화번호 선택)' },
      { label: '서버 구조', value: '중앙 서버, 기업은 자체 호스팅 가능' },
      { label: '운영 관할', value: '스위스 (Wire Swiss GmbH)' },
      { label: '감사', value: '2017년 암호 구현, 2018년 앱 감사 공개 (Kudelski, X41)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux', 'Web'],
    openSource: true, license: 'GPL-3.0 (클라이언트)',
    pros: ['전화번호 없이 이메일로 가입해요', '표준 프로토콜(MLS)을 쓰고 클라이언트 코드를 공개해요'],
    catch: ['기업용에 초점이 맞춰져 있고, 무료 플랜은 5명 이하 팀에 그룹 인원 상한이 500명이에요', '사용자가 적어서 지인을 설득하기 어려워요', '공개된 외부 감사가 오래됐어요'],
    checked: '2026-11'
  },
  {
    id: 'olvid', name: 'Olvid', url: 'https://www.olvid.io/', group: 'central',
    summary: '번호도 이메일도 없는 프랑스 ANSSI 인증 메신저',
    description: '전화번호나 이메일 대신 연락처를 직접 초대하고 인증하는 방식이라, 서버에 연락처 디렉터리가 없어요. 프랑스 사이버보안청(ANSSI)의 보안 인증(CSPN)을 받은 적이 있고, 프랑스 정부 부처 도입도 거론됐어요. 2026년에 암호 핵심부의 형식 분석 논문이 나와서 일부 최신 보안 모델에서의 한계가 지적됐으니 참고하세요.',
    pricing: 'freemium', tags: ['E2EE', '번호 없이 가입', '오픈소스', '인증됨'],
    specs: [
      { label: '프로토콜', value: '자체 설계 (SAS 인증, 서버 신뢰 불필요)' },
      { label: '가입 정보', value: '없음 (번호, 이메일 불필요)' },
      { label: '서버 구조', value: '중앙 서버, 연락처 디렉터리 없음' },
      { label: '운영 관할', value: '프랑스' },
      { label: '감사', value: 'ANSSI CSPN 인증 (2020, 2021), 2026 학술 분석에서 한계 지적' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'AGPL-3.0',
    pros: ['가입 정보가 없고 연락처를 직접 인증해서 중간자 공격에 강해요', '외부 기관 인증과 학술 분석이 있어요'],
    catch: ['연락처를 초대하고 인증하는 절차가 번거로워요', '발신 음성과 영상 통화, 다중 기기 동기화는 1개월 무료 체험 뒤 월 4.99유로 구독이 필요해요(공식 요금 페이지)', '자체 설계 프로토콜이라 다른 메신저와 호환되지 않아요'],
    checked: '2026-11'
  },
  {
    id: 'telegram-caution', name: 'Telegram (주의)', url: 'https://telegram.org/', group: 'central',
    summary: '일반 채팅은 E2EE가 아니에요, 비밀 대화만 해당',
    description: '암호화 메신저로 오해하기 쉽지만, 기본 채팅과 그룹은 클라이언트와 서버 사이만 암호화하고 서버가 내용을 갖고 있어요. 종단간 암호화는 모바일에서 직접 시작하는 일대일 비밀 대화(Secret Chat)에만 적용돼요. 비교용 주의 항목으로 넣었어요.',
    pricing: 'freemium', tags: ['클라우드 채팅', '전화번호 필수', '주의'],
    specs: [
      { label: '프로토콜', value: 'MTProto (일반 채팅은 서버 암호화)' },
      { label: '종단간 암호화', value: '일대일 비밀 대화만' },
      { label: '가입 정보', value: '전화번호 필수' },
      { label: '서버 구조', value: '중앙 서버 (클라우드 저장)' },
      { label: '운영 관할', value: '아랍에미리트(두바이) 기반' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux', 'Web'],
    openSource: true, license: 'GPL-2.0 (클라이언트)',
    pros: ['대용량 파일과 대형 채널, 그룹 기능이 강해요', '비밀 대화는 종단간 암호화되고 자동 삭제도 돼요'],
    catch: ['일반 채팅과 그룹은 서버가 평문으로 접근할 수 있는 구조예요', '비밀 대화는 그룹이 안 되고 기기 간 동기화도 안 돼요', '2024년부터 법적 요청이 오면 IP와 전화번호를 당국에 넘기는 정책으로 바뀌었어요'],
    checked: '2026-11'
  },
  {
    id: 'conversations-xmpp', name: 'Conversations (XMPP)', url: 'https://conversations.im/', group: 'federated',
    summary: 'OMEMO를 쓰는 Android용 대표 XMPP 앱',
    description: '오래된 개방형 표준 XMPP 기반이라 아무 서버에서나 계정을 만들 수 있어요. OMEMO(Double Ratchet 계열)로 일대일과 그룹을 종단간 암호화해요. 배터리를 적게 쓰고, 파일 전송과 통화도 돼요.',
    pricing: 'open-source', tags: ['E2EE', '연합', 'OMEMO', '오픈소스', '자체 호스팅'],
    specs: [
      { label: '프로토콜', value: 'XMPP + OMEMO' },
      { label: '가입 정보', value: '서버마다 달라요 (번호 불필요)' },
      { label: '서버 구조', value: '연합형, 서버 선택과 자체 운영 가능' },
      { label: '운영 관할', value: '고른 서버 운영자에 따라 달라요' },
      { label: '감사', value: 'OMEMO 프로토콜 일부 검토, 앱 코드 공개' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Android'],
    openSource: true, license: 'GPL-3.0',
    pros: ['서버를 고르고 직접 운영하는 자유도가 높아요', '번호 없이 아무 서버나 쓸 수 있어요', 'F-Droid에서 무료로 설치해요'],
    catch: ['서버가 연락처 목록과 접속 상태 같은 메타데이터를 볼 수 있어요', 'Google Play 버전은 유료이고 iOS 버전은 없어요', 'OMEMO가 켜졌는지 대화마다 확인해야 하고, 서버마다 기능 차이가 커요'],
    links: [{ label: 'F-Droid', url: 'https://f-droid.org/packages/eu.siacs.conversations/' }],
    checked: '2026-11'
  },
  {
    id: 'gajim', name: 'Gajim', url: 'https://gajim.org/', group: 'federated',
    summary: 'OMEMO를 지원하는 데스크톱 XMPP 클라이언트',
    description: 'Windows, macOS, Linux에서 XMPP 계정으로 쓰는 데스크톱 클라이언트예요. OMEMO 종단간 암호화를 지원하고 플러그인으로 기능을 늘릴 수 있어요. 모바일은 Conversations 같은 앱과 함께 쓰면 좋아요.',
    pricing: 'open-source', tags: ['E2EE', '연합', 'OMEMO', '오픈소스', '데스크톱'],
    specs: [
      { label: '프로토콜', value: 'XMPP + OMEMO' },
      { label: '가입 정보', value: '서버마다 달라요 (번호 불필요)' },
      { label: '서버 구조', value: '연합형, 서버 선택 가능' },
      { label: '운영 관할', value: '고른 서버 운영자에 따라 달라요' },
      { label: '감사', value: '코드 공개, 별도 공식 감사 없음' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux'],
    openSource: true, license: 'GPL-3.0',
    pros: ['플러그인과 설정이 풍부한 데스크톱 클라이언트예요', '전화번호 없이 서버를 골라 쓸 수 있어요'],
    catch: ['모바일 앱이 없어요', '화면이 전통적이라 처음 쓰는 사람에게는 설정이 어려울 수 있어요', 'macOS 패키지 지원이 제한적이던 시기가 있었어요'],
    checked: '2026-11'
  },
  {
    id: 'delta-chat', name: 'Delta Chat', url: 'https://delta.chat/', group: 'federated',
    summary: '이메일 위에서 도는 번호 없는 암호화 메신저',
    description: 'chatmail 릴레이를 거쳐 이메일 프로토콜로 메시지를 주고받는 메신저예요. Autocrypt로 종단간 암호화를 자동으로 설정해 줘요. 2026년 3월 공식 블로그 기준으로 제목과 수신자 같은 헤더까지 암호화 영역으로 옮겼고 Date 헤더를 최대 5일까지 무작위로 흐려요. 11월부터는 새 프로필이 커뮤니티 릴레이 3곳에 자동으로 연결돼요. 암호화 안 된 이메일 지원 종료는 예고만 됐고 시점은 정해지지 않았어요.',
    pricing: 'open-source', tags: ['E2EE', '연합', '번호 없이 가입', '오픈소스', '이메일 기반'],
    specs: [
      { label: '프로토콜', value: 'Autocrypt / OpenPGP (SecureJoin)' },
      { label: '가입 정보', value: '없음 (랜덤 주소 프로필 자동 생성)' },
      { label: '서버 구조', value: '연합형 chatmail 릴레이' },
      { label: '운영 관할', value: '릴레이 운영자에 따라 달라요 (개발은 독일 중심 커뮤니티)' },
      { label: '감사', value: '독립 감사 다수 (Include Security, Cure53 등), 2024년 학술 분석' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'MPL-2.0 / GPL-3.0',
    pros: ['번호도 이메일도 입력하지 않고 앱만 깔면 시작돼요', '여러 릴레이와 이메일 호환 구조라 특정 서버에 덜 묶여요', '독립 감사 이력이 있어요'],
    catch: ['릴레이가 발신과 수신 주소, 시각 같은 메타데이터를 볼 수 있어요', '통화는 2026년 3월 기준으로 "debug calls" 설정 뒤에 있고, 푸시 알림도 다른 메신저보다 제한적이에요', '상대도 Delta Chat이어야 종단간 암호화가 적용돼요'],
    links: [{ label: 'chatmail 소개', url: 'https://chatmail.at/' }],
    checked: '2026-11'
  },
  {
    id: 'session', name: 'Session', url: 'https://getsession.org/', group: 'p2p',
    summary: '번호 없는 어니언 라우팅 메신저, 개발 지속성은 주의',
    description: '무작위 Session ID로 가입하고, Oxen 기반 Session Node를 거치는 어니언 라우팅으로 IP를 숨겨요. 개발은 스위스의 Session Technology Foundation이 넘겨받았어요. 2026년 4월에 자금난으로 개발이 잠깐 멈췄다가 모금 뒤 규모를 줄여 재개했고, 11월에도 iOS, Android, 데스크톱 새 버전이 나왔어요.',
    pricing: 'free', tags: ['E2EE', '번호 없이 가입', '어니언 라우팅', '오픈소스'],
    specs: [
      { label: '프로토콜', value: 'Session Protocol (v2 개발 중)' },
      { label: '가입 정보', value: '없음 (랜덤 Session ID)' },
      { label: '서버 구조', value: 'Session Node 분산망 + 어니언 라우팅' },
      { label: '운영 관할', value: '스위스 (Session Technology Foundation)' },
      { label: '감사', value: '2021년 Quarkslab 감사' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'GPL-3.0',
    pros: ['가입 정보가 없고 상대에게 내 IP가 보이지 않아요', '쓰는 느낌이 일반 메신저와 비슷해요'],
    catch: ['프로토콜을 바꾸면서 전방 비밀성(PFS)이 약해졌고, 개선판 v2는 아직 개발 중이에요', '2026년 자금난으로 개발 규모가 줄어서 오래 갈지 불확실해요', '네트워크 구조상 메시지가 늦게 가고, 계정 복구는 복구 문구에만 의존해요'],
    links: [{ label: 'Session의 미래', url: 'https://getsession.org/the-future-of-session' }],
    checked: '2026-11'
  },
  {
    id: 'briar', name: 'Briar', url: 'https://briarproject.org/', group: 'p2p',
    summary: '서버 없이 Tor, Wi-Fi, 블루투스로 이어지는 검열에 강한 앱',
    description: '중앙 서버 없이 기기끼리 직접 연결하고, 인터넷이 없으면 블루투스나 Wi-Fi로도 메시지를 주고받아요. 인터넷이 있을 때는 Tor를 써요. 활동가나 기자처럼 위험한 환경을 염두에 두고 설계했어요.',
    pricing: 'open-source', tags: ['E2EE', 'P2P', 'Tor', '번호 없이 가입', '오픈소스'],
    specs: [
      { label: '프로토콜', value: 'Bramble (Tor 위 종단간 암호화)' },
      { label: '가입 정보', value: '없음 (기기 안 계정)' },
      { label: '서버 구조', value: 'P2P, 서버 없음' },
      { label: '운영 관할', value: '해당 없음 (서버 없음)' },
      { label: '감사', value: '2017년 Cure53 독립 감사' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'Linux'],
    openSource: true, license: 'GPL-3.0',
    pros: ['서버가 없어서 메타데이터가 서버에 쌓이지 않아요', '인터넷이 끊겨도 블루투스와 Wi-Fi로 돼요', '독립 감사를 받았어요'],
    catch: ['양쪽이 모두 온라인일 때만 전달돼서 즉시성이 떨어져요', 'iOS 앱이 없고 데스크톱은 제한적이에요', '연락처는 직접 만나 QR을 교환하거나 링크를 주고받아야 해요'],
    checked: '2026-11'
  },
  {
    id: 'jami', name: 'Jami', url: 'https://jami.net/', group: 'p2p',
    summary: '서버도 계정 등록도 없는 P2P 통화와 채팅',
    description: 'GNU 프로젝트 소속의 완전 분산형 통신 앱이에요. OpenDHT로 상대를 찾아 직접 연결해요. 음성과 영상 통화, 화면 공유, 그룹 채팅이 되고, 계정은 기기에서 만들어서 서버 등록이 필요 없어요.',
    pricing: 'open-source', tags: ['E2EE', 'P2P', '번호 없이 가입', '오픈소스', '통화'],
    specs: [
      { label: '프로토콜', value: 'TLS 1.3 기반 P2P (OpenDHT)' },
      { label: '가입 정보', value: '없음 (기기 안 계정, 사용자명 선택)' },
      { label: '서버 구조', value: 'P2P, 서버 없음' },
      { label: '운영 관할', value: '캐나다 (Savoir-faire Linux)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'GPL-3.0',
    pros: ['서버 없이 통화와 채팅을 하고 주요 OS를 모두 지원해요', '가입 절차가 없어요'],
    catch: ['연결할 때 상대에게 내 IP가 보일 수 있어요', '오프라인 상대에게 보낸 메시지는 다른 기기나 노드에 임시로 맡기는 방식이라 전달을 보장하지 못해요', '모바일에서는 배터리를 많이 써요'],
    checked: '2026-11'
  },
  {
    id: 'cwtch', name: 'Cwtch', url: 'https://cwtch.im/', group: 'p2p',
    summary: 'Tor 어니언 서비스로 메타데이터를 최대한 숨기는 메신저',
    description: '사용자마다 Tor v3 어니언 서비스로 직접 연결하고, 서버는 내용을 볼 수 없는 선택적 중계만 해요. 캐나다 비영리 Open Privacy가 만들고, 메타데이터 노출을 줄이는 게 목표예요. 그룹 기능은 아직 실험적이에요.',
    pricing: 'open-source', tags: ['E2EE', 'P2P', 'Tor', '번호 없이 가입', '오픈소스'],
    specs: [
      { label: '프로토콜', value: 'Tor 어니언 서비스 위 종단간 암호화' },
      { label: '가입 정보', value: '없음 (로컬 프로필)' },
      { label: '서버 구조', value: 'P2P + 선택적 중계 서버' },
      { label: '운영 관할', value: '캐나다 (Open Privacy Research Society)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'MIT (AUR 패키지 메타데이터 기준)',
    pros: ['IP와 메타데이터 보호를 가장 앞에 둔 설계예요', '그룹은 서버가 내용을 볼 수 없는 구조예요'],
    catch: ['iOS 앱이 없고 쓰는 사람도 아주 적어요', 'Tor 특성상 느리고, 오프라인 전달이 제한적이고, 그룹은 실험 단계예요', 'Android 앱은 Google Play에서 후원자 한정이라 일반 사용자는 공식 사이트에서 APK를 받아야 해요'],
    checked: '2026-11'
  },
  {
    id: 'keet', name: 'Keet', url: 'https://keet.io/', group: 'p2p',
    summary: '서버 없는 P2P 영상통화와 채팅, 앱 코드는 비공개',
    description: 'Holepunch의 P2P 기술(Hypercore/Pear) 위에서 돌아가고, 대화와 통화가 기기끼리 직접 연결로 이뤄져요. 가입 없이 쓰고 기기마다 신원을 따로 만들어요. 공식 사이트는 구독이나 프리미엄 기능 없이 100% 무료라고 해요.',
    pricing: 'free', tags: ['E2EE', 'P2P', '번호 없이 가입', '통화'],
    specs: [
      { label: '프로토콜', value: 'Holepunch P2P (Noise 기반 암호화)' },
      { label: '가입 정보', value: '없음' },
      { label: '서버 구조', value: 'P2P, 서버 없음' },
      { label: '운영 관할', value: '멕시코 (Holepunch S.A. de C.V., Tether 후원)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: false,
    pros: ['가입 없이 바로 쓰고 영상통화와 파일 공유가 빨라요', '중앙 서버에 대화가 저장되지 않아요'],
    catch: ['앱 코드가 비공개라서 암호화 구현을 직접 검증할 수 없어요', '상대가 오프라인이면 전달이 어렵고 기기를 옮기기도 불편해요', 'Pear Runtime 기반 기술은 오픈소스지만 Keet 앱은 따로고, 신원은 24단어 시드 문구로만 복구해요'],
    checked: '2026-11'
  },
  {
    id: 'tuta-mail', name: 'Tuta Mail', url: 'https://tuta.com/', group: 'mail',
    summary: '제목과 연락처까지 암호화하는 독일 오픈소스 메일',
    description: '메일 본문뿐 아니라 제목, 첨부, 연락처, 캘린더까지 암호화해요. 최근에는 양자 내성 암호 도입을 밀고 있어요. 무료 플랜은 1 GB예요.',
    pricing: 'freemium', tags: ['E2EE', '이메일', '오픈소스', '광고 없음', '캘린더'],
    specs: [
      { label: '프로토콜', value: 'AES + RSA/양자 내성 하이브리드 (PGP 비호환)' },
      { label: '가입 정보', value: '이메일, 전화번호 불필요' },
      { label: '서버 구조', value: '중앙 서버 (독일)' },
      { label: '운영 관할', value: '독일 (Tutao GmbH)' },
      { label: '무료 용량', value: '1 GB' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'GPL-3.0 (클라이언트)',
    pros: ['제목과 연락처까지 암호화해요', '무료 플랜에도 캘린더가 있고 광고가 없어요', '앱 코드를 공개해요'],
    catch: ['PGP와 호환되지 않아서 외부 상대와는 비밀번호 방식만 돼요', 'IMAP/SMTP가 없어서 일반 메일 앱을 쓸 수 없어요', '무료 계정은 6개월 넘게 로그인하지 않으면 데이터와 함께 삭제되고 복구도 안 돼요. 캘린더 1개, 라벨 3개, 추가 주소 불가 같은 제한도 있어요'],
    links: [{ label: '요금제', url: 'https://tuta.com/pricing' }],
    checked: '2026-11'
  },
  {
    id: 'mailfence', name: 'Mailfence', url: 'https://mailfence.com/', group: 'mail',
    summary: 'OpenPGP를 지원하는 벨기에 메일, 문서 도구도 포함',
    description: '웹메일에서 OpenPGP로 종단간 암호화와 서명을 쓸 수 있고, 기존 PGP 키를 가져와도 돼요. 메일, 캘린더, 연락처, 문서 공간이 한 곳에 있어요. 무료 플랜은 메일 500 MB와 문서 500 MB예요.',
    pricing: 'freemium', tags: ['E2EE', '이메일', 'OpenPGP', '광고 없음', '캘린더'],
    specs: [
      { label: '프로토콜', value: 'OpenPGP' },
      { label: '가입 정보', value: '복구용 보조 이메일 (공식 블로그: 전화번호 불필요)' },
      { label: '서버 구조', value: '중앙 서버 (벨기에)' },
      { label: '운영 관할', value: '벨기에' },
      { label: '무료 용량', value: '메일 500 MB + 문서 500 MB' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'],
    openSource: false,
    pros: ['표준 OpenPGP라서 다른 PGP 사용자와 호환돼요', '광고 없이 메일, 캘린더, 문서를 함께 써요'],
    catch: ['요금제 표에서 모바일 앱은 유료 플랜에만 표기돼 있고, 서비스 코드는 비공개예요', '종단간 암호화는 직접 키를 만들고 설정해야 적용돼요', '무료 플랜은 IMAP/SMTP/POP 접근이 없고 제한이 커요. 7개월 안 쓰면 계정이 정지되고 5개월 뒤 완전히 삭제돼요(도움말 기준)'],
    links: [{ label: '요금제', url: 'https://mailfence.com/en/' }],
    checked: '2026-11'
  },
  {
    id: 'molly', name: 'Molly', url: 'https://molly.im/', group: 'central',
    summary: 'Signal 서버를 쓰는 Android 강화판, 로컬 DB 암호화',
    description: 'Signal Android를 포크해서 앱 데이터베이스를 암호문으로 지키고, 안 쓸 때는 메모리를 지우는 기능을 더한 클라이언트예요. Signal 계정과 서버를 그대로 쓰니까 상대는 일반 Signal 사용자여도 돼요. 약 2주마다 Signal 변경분을 반영한다고 해요.',
    pricing: 'open-source', tags: ['E2EE', '오픈소스', 'Signal 호환', 'Android', '자동 잠금'],
    specs: [
      { label: '프로토콜', value: 'Signal Protocol (Signal 서버 사용)' },
      { label: '가입 정보', value: '문자나 통화를 받을 수 있는 번호 필수' },
      { label: '서버 구조', value: '중앙 서버 (Signal Messenger)' },
      { label: '운영 관할', value: '앱은 독립 개발자 포크, 서버는 미국 (Signal)' },
      { label: '감사', value: '자체 제3자 감사 없음, 재현 가능한 빌드 지원' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['Android'],
    openSource: true, license: 'AGPL-3.0',
    pros: ['잠금 암호로 로컬 DB를 암호화하고 자동 잠금과 RAM 지우기를 지원해요', 'Molly-FOSS는 구글 서비스 없이 UnifiedPush로 알림을 받고 F-Droid로 설치해요', '재현 가능한 빌드라서 배포 APK가 소스와 같은지 확인할 수 있어요'],
    catch: ['Android 전용이고 iOS 버전은 없어요', 'Signal과 같은 서버라서 번호 인증이 필요해요. 같은 번호를 Signal과 따로 등록하면 하나만 활성화돼서, 연결 기기로 등록해야 해요', 'UnifiedPush는 MollySocket 서버가 필요하고 연결 기기에서는 쓸 수 없어요'],
    links: [{ label: 'GitHub', url: 'https://github.com/mollyim/mollyim-android' }],
    checked: '2026-11'
  },
  {
    id: 'viber', name: 'Viber', url: 'https://www.viber.com/en/security/', group: 'central',
    summary: '개인 채팅과 통화는 기본 E2EE, 그룹 통화와 커뮤니티는 제외',
    description: '일대일 채팅, 그룹 채팅, 일대일 통화에 종단간 암호화가 자동으로 걸리고 키는 기기에만 있다고 해요. 반면 커뮤니티, 채널, 봇 대화, 그룹 통화, 유료 Viber Out 통화는 종단간 암호화가 아니에요. 동유럽과 중동에서 많이 써요.',
    pricing: 'freemium', tags: ['E2EE', '전화번호 필수', '비공개 소스', '그룹 채팅'],
    specs: [
      { label: '프로토콜', value: '자체 구현, Double Ratchet 기반 (공식 설명)' },
      { label: '가입 정보', value: '전화번호 필수' },
      { label: '서버 구조', value: '중앙 서버 (Rakuten Viber)' },
      { label: '운영 관할', value: '일본 Rakuten 계열 (유럽 법인은 룩셈부르크)' },
      { label: '감사', value: '클라이언트 비공개, 공개된 독립 감사 보고서 없음' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: false,
    pros: ['개인 채팅과 통화는 설정 없이 기본으로 종단간 암호화돼요', '일부 지역에서는 지인이 많이 써요'],
    catch: ['그룹 통화, 커뮤니티, 채널, 봇 대화는 종단간 암호화가 아니에요', '앱이 비공개 소스라서 암호화 구현을 직접 검증하기 어려워요', '광고와 유료 서비스(Viber Out 등)가 있고 전화번호가 필수예요'],
    links: [{ label: '종단간 암호화 도움말', url: 'https://help.viber.com/hc/en-us/articles/8909167863453-End-to-End-Encryption-in-Chats' }],
    checked: '2026-11'
  },
  {
    id: 'line-letter-sealing', name: 'LINE (Letter Sealing)', url: 'https://www.lycorp.co.jp/en/privacy-security/security/transparency/encryption-report/2025/', group: 'central',
    summary: '일본, 대만, 태국에서 인기, 2021년부터 E2EE를 끌 수 없어요',
    description: 'LINE의 종단간 암호화인 Letter Sealing은 주요 클라이언트에서 모든 지역에 기본 적용되고, 2021년부터 사용자가 끌 수 없어요. 일대일 텍스트, 위치, 미디어와 일대일 통화가 대상이에요. 그룹(최대 50명)은 모든 멤버가 지원해야 해요. 그룹 통화와 화상 회의는 전송 구간 암호화만 적용돼요.',
    pricing: 'free', tags: ['E2EE', '전화번호 필수', '비공개 소스', '아시아'],
    specs: [
      { label: '프로토콜', value: 'Letter Sealing (LINE 자체 E2EE)' },
      { label: '가입 정보', value: '전화번호 필수 (LINE ID 검색은 설정 가능)' },
      { label: '서버 구조', value: '중앙 서버 (LY Corporation)' },
      { label: '운영 관할', value: '일본 (LY Corporation)' },
      { label: '감사', value: '매년 자체 암호화 보고서 공개, 독립 감사는 따로 공개 안 함' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['Android', 'iOS', 'Windows', 'macOS'],
    openSource: false,
    pros: ['E2EE를 끌 수 없어서 설정 실수가 없어요', '이미지, 영상, 파일도 2024년 11월 롤아웃이 끝나 E2EE 대상이에요', '암호화 현황을 매년 보고서로 공개해요'],
    catch: ['그룹 통화, 화상 회의, 사용자 앨범은 전송 구간 암호화(TLS)만 적용돼요', 'URL 미리보기, 신고, 번역처럼 봇이 끼면 일부 내용이 서버로 갈 수 있고, 제3자 클라우드 백업은 E2EE가 아니에요', '앱이 비공개 소스이고 한국에서는 쓰는 사람이 적어요'],
    links: [{ label: 'LINE 암호화 보고서', url: 'https://www.lycorp.co.jp/en/privacy-security/security/transparency/encryption-report/2025/' }],
    checked: '2026-11'
  },
  {
    id: 'kakaotalk-caution', name: '카카오톡 (주의)', url: 'https://www.kakaocorp.com/page/detail/7651', group: 'central',
    summary: '일반 채팅은 E2EE가 아니고, 1:1 비밀채팅만 적용',
    description: '한국에서는 대부분이 쓰는 메신저인데, 일반 채팅은 종단간 암호화가 아니에요. 카카오는 2016년에 도입한 비밀채팅에서만 암호 풀이 키를 기기에만 저장해서 서버가 내용을 볼 수 없다고 설명해요. 비교용 주의 항목이에요.',
    pricing: 'free', tags: ['비밀채팅', '전화번호 필수', '주의', '한국'],
    specs: [
      { label: '프로토콜', value: '일반 채팅은 서버 암호화, 비밀채팅만 E2EE' },
      { label: '종단간 암호화', value: '1:1 비밀채팅에서 직접 시작할 때만' },
      { label: '가입 정보', value: '전화번호 필수' },
      { label: '서버 구조', value: '중앙 서버 (카카오)' },
      { label: '운영 관할', value: '대한민국 (카카오)' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['Android', 'iOS', 'Windows', 'macOS'],
    openSource: false,
    pros: ['지인 대부분이 쓰고 있어서 연락하기 가장 편해요', '비밀채팅은 키가 기기에만 저장되는 종단간 암호화예요'],
    catch: ['친구 목록에서 대화를 시작하면 일반 채팅이 열려서 서버에서 내용에 접근할 수 있어요', '비밀채팅은 채팅방 더보기나 채팅 개설 화면에서 직접 골라야 하고, 2016년 도입 당시 그룹 채팅은 빠져 있었어요', '앱이 비공개 소스이고, 국내 법적 절차에 따라 대화 제출 대상이 될 수 있어요'],
    links: [{ label: '비밀채팅 도입 공지', url: 'https://www.kakaocorp.com/page/detail/7651' }],
    checked: '2026-11'
  },
  {
    id: 'messenger-e2ee', name: 'Facebook Messenger (주의)', url: 'https://about.fb.com/news/2023/12/default-end-to-end-encryption-on-messenger/', group: 'central',
    summary: '2023년 12월부터 개인 채팅과 통화가 기본 E2EE, Meta 계정 필요',
    description: 'Meta는 2023년 12월부터 Messenger의 일대일 개인 대화와 통화에 종단간 암호화를 기본으로 적용하기 시작했고, 전체 적용에는 몇 달이 걸린다고 밝혔어요. Signal Protocol과 Meta의 Labyrinth 프로토콜을 바탕으로 한다고 설명해요. 대화 기록은 6자리 PIN이나 클라우드 키로 복구해요.',
    pricing: 'free', tags: ['E2EE', 'Meta 계정', '메타데이터 수집', '주의'],
    specs: [
      { label: '프로토콜', value: 'Signal Protocol + Labyrinth (Meta 설명)' },
      { label: '가입 정보', value: 'Meta(Facebook) 계정 필요' },
      { label: '서버 구조', value: '중앙 서버 (Meta)' },
      { label: '운영 관할', value: '미국 (Meta Platforms)' },
      { label: '감사', value: '클라이언트 비공개, 공개된 독립 감사 없음' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Android', 'iOS', 'Web'],
    openSource: false,
    pros: ['이미 쓰는 사람이 많아서 따로 설치 없이 암호화 대화를 해요', '대화 내용을 서버가 평문으로 못 보도록 설계됐어요'],
    catch: ['연락 상대와 시각 같은 메타데이터를 Meta가 수집하고, 광고나 계정 정보와 연결될 수 있어요', '공식 발표는 일대일 개인 대화와 통화 기준이라 모든 대화에 적용된다고 보기 어렵고, 복구 PIN이나 키를 잃으면 이전 대화를 되살릴 수 없어요', '앱 소스가 비공개라서 구현을 직접 검증하기 어려워요'],
    links: [{ label: 'Meta 엔지니어링 설명', url: 'https://engineering.fb.com/2023/12/06/security/building-end-to-end-security-for-messenger/' }],
    checked: '2026-11'
  },
  {
    id: 'fluffychat', name: 'FluffyChat', url: 'https://fluffychat.im/', group: 'federated',
    summary: '메신저처럼 단순한 모바일 친화 Matrix 클라이언트',
    description: 'Flutter로 만든 오픈소스 Matrix 클라이언트라서 모바일, 데스크톱, 웹에서 다 돌아가요. 화면이 메신저에 가깝게 단순하고, 어떤 Matrix 홈서버에도 로그인할 수 있어요.',
    pricing: 'open-source', tags: ['E2EE', '연합', 'Matrix', '오픈소스', '모바일'],
    specs: [
      { label: '프로토콜', value: 'Matrix, Olm/Megolm' },
      { label: '가입 정보', value: '홈서버마다 달라요 (전화번호 불필요)' },
      { label: '서버 구조', value: '연합형 홈서버, 자체 호스팅 가능' },
      { label: '운영 관할', value: '고른 홈서버 운영자에 따라 달라요' },
      { label: '감사', value: 'Matrix 암호 라이브러리 감사 (vodozemac 2022)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Android', 'iOS', 'Linux', 'macOS', 'Windows'],
    openSource: true, license: 'AGPL-3.0',
    pros: ['Element보다 화면이 단순해서 메신저 앱처럼 쓰기 쉬워요', '아무 Matrix 홈서버와 호환돼요'],
    catch: ['홈서버가 방 구성과 접속 시각 같은 메타데이터를 볼 수 있어요', '키 백업과 기기 인증을 직접 설정해야 해요', 'Element보다 기능 완성도와 통화 지원이 떨어질 수 있어요'],
    links: [{ label: 'GitHub', url: 'https://github.com/krille-chan/fluffychat' }],
    checked: '2026-11'
  },
  {
    id: 'cinny', name: 'Cinny', url: 'https://cinny.in/', group: 'federated',
    summary: '디스코드처럼 깔끔한 웹 중심 Matrix 클라이언트',
    description: '다이렉트 메시지와 채널을 나눈 화면의 오픈소스 Matrix 클라이언트예요. 웹 앱(app.cinny.in)으로 바로 쓰거나 직접 호스팅할 수 있고, 데스크톱 앱도 따로 있어요. 종단간 암호화를 지원해요.',
    pricing: 'open-source', tags: ['E2EE', '연합', 'Matrix', '오픈소스', '웹'],
    specs: [
      { label: '프로토콜', value: 'Matrix, Olm/Megolm' },
      { label: '가입 정보', value: '홈서버마다 달라요 (전화번호 불필요)' },
      { label: '서버 구조', value: '연합형 홈서버, 클라이언트 자체 호스팅 가능' },
      { label: '운영 관할', value: '고른 홈서버 운영자에 따라 달라요' },
      { label: '감사', value: 'Matrix 암호 라이브러리 감사 (vodozemac 2022)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'AGPL-3.0',
    pros: ['설치 없이 빠르고 간결한 웹 화면으로 쓸 수 있어요', '클라이언트 코드를 직접 호스팅해서 쓸 수 있어요'],
    catch: ['공식 모바일 앱이 없어서 모바일은 웹 앱(PWA)으로 써야 해요', '홈서버가 메타데이터를 볼 수 있고, 키 백업도 직접 설정해야 해요', '개발 정책(외부 기여 접수 등)이 바뀔 수 있으니 저장소 공지를 확인하세요'],
    links: [{ label: 'GitHub', url: 'https://github.com/cinnyapp/cinny' }],
    checked: '2026-11'
  },
  {
    id: 'snikket', name: 'Snikket', url: 'https://snikket.org/', group: 'federated',
    summary: '가족과 소모임이 쉽게 세우는 XMPP 자체 서버',
    description: 'XMPP 서버(Prosody 기반)를 Docker로 쉽게 세우고, 초대 링크로 가족이나 친구를 가입시키는 프로젝트예요. 전용 Android와 iOS 앱이 있고 다른 XMPP 서버와도 연합돼요. 서버는 RAM 1 GB 이상을 권하고, 10~15명이면 128 MB로도 된다고 안내해요.',
    pricing: 'open-source', tags: ['E2EE', '연합', 'XMPP', '자체 호스팅', '오픈소스'],
    specs: [
      { label: '프로토콜', value: 'XMPP + OMEMO' },
      { label: '가입 정보', value: '운영자의 초대 링크로만 가입 (번호 불필요)' },
      { label: '서버 구조', value: '연합형, 자체 호스팅 (Docker)' },
      { label: '운영 관할', value: '서버 운영자에 따라 달라요' },
      { label: '서버 요구', value: 'RAM 1 GB 이상 권장, 64비트 Linux, ARM' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Android', 'iOS', 'Docker'],
    openSource: true, license: '서버 Apache-2.0, Android 앱 GPL-3.0, 웹 포털 AGPL-3.0',
    pros: ['초대 링크 덕분에 비전문가도 쉽게 가입시켜요', '전화번호 없이 Android와 iOS 앱을 모두 지원해요'],
    catch: ['직접 가입은 안 되고 운영자의 초대가 있어야 해요. 서버를 운영하려면 도메인과 Linux 서버가 필요해요', '데스크톱과 웹 앱은 아직 없고 계획 단계예요', '서버 운영자가 메타데이터를 볼 수 있어서 운영자를 믿어야 해요'],
    links: [{ label: 'FAQ', url: 'https://snikket.org/faq/' }],
    checked: '2026-11'
  },
  {
    id: 'tox', name: 'Tox (qTox, Toxic)', url: 'https://tox.chat/', group: 'p2p',
    summary: 'DHT 기반 P2P 메신저, 라이브러리는 감사를 못 받았어요',
    description: '서버 없이 DHT로 상대를 찾는 P2P 프로토콜이고, qTox(GUI), Toxic(터미널), aTox와 TRIfA(Android) 같은 여러 클라이언트가 있어요. 핵심 라이브러리 toxcore는 libsodium 기반이지만 스스로 실험적이라고 밝히고 독립 감사도 받지 않았어요. 위험도가 높은 용도에는 맞지 않아요.',
    pricing: 'open-source', tags: ['E2EE', 'P2P', '번호 없이 가입', '오픈소스', '데스크톱'],
    specs: [
      { label: '프로토콜', value: 'Tox (libsodium, DHT P2P)' },
      { label: '가입 정보', value: '없음 (로컬 프로필)' },
      { label: '서버 구조', value: 'P2P, 서버 없음 (DHT 부트스트랩 노드)' },
      { label: '운영 관할', value: '해당 없음 (서버 없음)' },
      { label: '감사', value: '독립 감사 없음 (toxcore README 명시)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    openSource: true, license: 'GPL-3.0',
    pros: ['서버나 계정 없이 텍스트, 음성, 영상, 파일 전송이 돼요', '독립 클라이언트가 여럿이고 qTox는 데스크톱 3종을 지원해요'],
    catch: ['toxcore는 스스로 "실험적"이라고 하고 독립 감사를 받은 적이 없어요', 'qTox는 원본 저장소에서 유지 중단으로 표기돼 있고, TokTok 포크가 기능을 동결한 채 배포만 이어가요. iOS 클라이언트는 없어요', '오프라인 전달이 제한적이고 연결할 때 상대에게 IP가 보일 수 있어요'],
    links: [{ label: 'toxcore GitHub', url: 'https://github.com/TokTok/c-toxcore' }, { label: 'Tox 클라이언트 목록', url: 'https://wiki.tox.chat/clients' }],
    checked: '2026-11'
  },
  {
    id: 'riseup-mail', name: 'Riseup (초대제)', url: 'https://riseup.net/en/email', group: 'mail',
    summary: '활동가용 무료 메일, 저장된 메일은 비밀번호로 암호화',
    description: '활동가와 사회운동 단체를 위한 무료 메일이에요. 서버 디스크를 통째로 암호화하고, 저장된 메일마다 사용자 비밀번호로 한 번 더 암호화해요. IP를 기록하지 않고 보내는 메일에도 IP를 넣지 않는다고 해요. 다만 종단간 암호화는 Mailvelope나 OpenPGP를 직접 쓸 때만 돼요.',
    pricing: 'free', tags: ['이메일', '초대제', '활동가', '광고 없음', '비영리'],
    specs: [
      { label: '프로토콜', value: '저장 시 사용자별 암호화, E2EE는 OpenPGP 직접 설정' },
      { label: '가입 정보', value: '초대 코드 필요 (전화번호 불필요)' },
      { label: '서버 구조', value: '중앙 서버 (자체 운영, 클라우드 아님)' },
      { label: '운영 관할', value: '미국 (Riseup Networks)' },
      { label: '무료 용량', value: '메일 1 GB' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'],
    openSource: false,
    pros: ['IP 로그를 남기지 않고 개인정보 없이 가입해요', '저장된 메일은 비밀번호로만 풀려서 운영자도 못 읽는다고 해요'],
    catch: ['초대 코드가 있어야 가입할 수 있고, 발급 방법은 공식 페이지에 안내돼 있지 않아요', '기본값은 종단간 암호화가 아니고, 비밀번호와 복구 코드를 잃으면 아무도 복구할 수 없어요', '휴지통은 21일, 스팸은 7일 뒤에 지워지고 용량은 1 GB로 제한돼요'],
    links: [{ label: '메일 안내', url: 'https://riseup.net/en/email' }],
    checked: '2026-11'
  },
  {
    id: 'google-messages-rcs', name: 'Google Messages (RCS)', url: 'https://messages.google.com/', group: 'central',
    summary: 'Android 기본 문자 앱, RCS 채팅에 E2EE 지원',
    description: 'Google Messages끼리 RCS 채팅을 하면 일대일과 그룹 모두 종단간 암호화돼요. 2026년 5월 11일부터는 iOS 26.5를 쓰는 iPhone과의 RCS 채팅도 베타로 암호화되기 시작했어요. 단, 일반 SMS/MMS는 암호화되지 않아요.',
    pricing: 'free', tags: ['E2EE', 'RCS', '전화번호 필수', '기본 문자 앱'],
    specs: [
      { label: '암호화 범위', value: 'RCS 채팅만 (SMS/MMS 제외)' },
      { label: '교차 플랫폼', value: 'iPhone과 베타 (iOS 26.5, 지원 통신사)' },
      { label: '표준', value: 'RCS Universal Profile 3.0 (MLS 기반)' },
      { label: '가입 정보', value: '전화번호 (문자 앱이라 별도 가입 없음)' },
      { label: '운영 관할', value: '미국 (Google)' }
    ],
    requirements: { card: false, phone: true, account: false }, platforms: ['Android', 'Web'],
    openSource: false,
    pros: ['이미 깔려 있는 문자 앱이라 지인에게 설치를 부탁할 필요가 없어요', 'RCS 채팅은 자동으로 암호화되고 대화창에 자물쇠가 떠요', '대화마다 인증 코드로 암호화 여부를 확인할 수 있어요'],
    catch: ['양쪽이 모두 RCS 채팅을 켜 둬야 하고, 끊기면 암호화가 풀려요', 'iPhone과의 암호화는 베타이고 양쪽 통신사가 최신 RCS를 지원해야 해요', '앱이 비공개 소스이고, 메타데이터는 이 암호화 범위에 포함되지 않는다는 보도가 있어요'],
    links: [{ label: 'E2EE 도움말', url: 'https://support.google.com/messages/answer/10262381' }, { label: 'Google 발표 (2026-05)', url: 'https://blog.google/products-and-platforms/platforms/android/android-ios-end-to-end-encrypted-rcs-messaging/' }],
    checked: '2026-11'
  },
  {
    id: 'apple-imessage', name: 'Apple iMessage (PQ3)', url: 'https://security.apple.com/blog/imessage-pq3/', group: 'central',
    summary: '양자 내성 PQ3를 쓰는 Apple 기기끼리의 기본 E2EE',
    description: 'iMessage는 2011년부터 기본 종단간 암호화를 해 왔고, 2024년 2월에 양자 내성 프로토콜 PQ3를 발표했어요. 키를 주기적으로 갈아 끼우는 방식이고, 애플은 이를 자체 기준의 Level 3 보안이라고 설명해요. 다만 Apple 기기끼리만 해당되고, 앱이 비공개예요.',
    pricing: 'free', tags: ['E2EE', '양자 내성', 'Apple 전용', '기본 문자 앱'],
    specs: [
      { label: '프로토콜', value: 'PQ3 (Kyber 계열 + ECC, 주기적 재키)' },
      { label: '적용 범위', value: 'PQ3 지원 Apple 기기끼리' },
      { label: '가입 정보', value: 'Apple 계정 (전화번호 연동 가능)' },
      { label: '운영 관할', value: '미국 (Apple)' },
      { label: '감사', value: 'ETH 취리히 Tamarin 형식 검증 논문 (2024)' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['iOS', 'macOS'],
    openSource: false,
    pros: ['설정 없이 Apple 기기끼리는 기본으로 암호화돼요', '양자 컴퓨터 시대까지 고려한 설계예요', 'ETH 취리히가 형식 검증을 했어요'],
    catch: ['Android 사용자와는 iMessage가 아니라 RCS나 SMS로 연결돼요', '앱이 비공개 소스이고, 암호화 수준 비교는 애플이 정한 기준이라 Signal 쪽은 반박했어요', 'iCloud 백업에서 암호화 키가 어떻게 보관되는지는 사용자 설정에 달려 있어요'],
    links: [{ label: 'PQ3 발표', url: 'https://security.apple.com/blog/imessage-pq3/' }, { label: 'ETH 취리히 검증 논문', url: 'https://eprint.iacr.org/2024/1395.pdf' }],
    checked: '2026-11'
  },
  {
    id: 'discord-dave-caution', name: 'Discord (주의)', url: 'https://discord.com/blog/every-voice-and-video-call-on-discord-is-now-end-to-end-encrypted', group: 'central',
    summary: '음성과 영상 통화만 E2EE, 텍스트는 암호화 안 돼요',
    description: 'Discord는 DAVE 프로토콜로 모든 음성과 영상 통화를 종단간 암호화해요(스테이지 채널 제외). 2026년 3월 초에 전환을 마쳤고 프로토콜과 구현은 공개돼 있고, Trail of Bits 외부 감사도 받았대요. 하지만 텍스트 메시지와 DM은 종단간 암호화가 아니고, 계획도 없다고 밝혔어요. 비교용 주의 항목이에요.',
    pricing: 'freemium', tags: ['통화만 E2EE', '텍스트 비암호화', '주의', '그룹 통화'],
    specs: [
      { label: '통화', value: 'DAVE E2EE (스테이지 채널 제외)' },
      { label: '텍스트와 DM', value: '종단간 암호화 아님' },
      { label: '서버 구조', value: '중앙 서버 (Discord Inc.)' },
      { label: '운영 관할', value: '미국 (Discord Inc.)' },
      { label: '감사', value: 'DAVE는 Trail of Bits 감사 (Discord 설명)' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux', 'Web'],
    openSource: false,
    pros: ['통화는 설정 없이 자동으로 암호화돼요', 'DAVE 프로토콜과 구현이 공개돼 있어요', '무료 플랜으로도 서버와 음성 채널을 쓸 수 있어요'],
    catch: ['채팅과 DM은 서버가 내용을 볼 수 있는 구조예요', '스테이지 채널은 암호화되지 않아요', '앱이 비공개 소스이고, 텍스트 E2EE 계획은 없다고 공식적으로 밝혔어요'],
    links: [{ label: 'DAVE 공식 설명', url: 'https://discord.com/blog/meet-dave-e2ee-for-audio-video' }],
    checked: '2026-11'
  },
  {
    id: 'status-app', name: 'Status', url: 'https://status.app/', group: 'p2p',
    summary: '번호 없이 쓰는 P2P 메신저, 지갑과 한 앱에',
    description: 'Waku(현재 Logos Messaging) P2P 네트워크를 쓰는 메신저예요. 전화번호나 이메일 없이 키 쌍으로 가입하고, 메시지는 종단간 암호화돼요. 크립토 지갑과 한 앱에 들어 있어서 지갑이 필요 없는 사람에게는 부담일 수 있어요.',
    pricing: 'free', tags: ['E2EE', 'P2P', '번호 없이 가입', '오픈소스', '크립토 지갑'],
    specs: [
      { label: '프로토콜', value: 'Waku (Logos Messaging) P2P' },
      { label: '가입 정보', value: '없음 (키 쌍)' },
      { label: '서버 구조', value: 'P2P 네트워크, 중앙 서버 없음' },
      { label: '운영 관할', value: '스위스 (Status Research & Development GmbH)' },
      { label: '감사', value: '독립 감사 결과는 공식 페이지에서 확인하지 못했어요' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'MPL-2.0 (데스크톱 앱)',
    pros: ['전화번호, 이메일 없이 가입하고 메타데이터 보호를 내세워요', '광고도 유료 플랜도 없다고 밝혀요', '코드가 공개돼 있어요'],
    catch: ['"서버가 메타데이터를 못 본다"는 건 회사 자체 주장이고 독립 검증은 확인하지 못했어요', '메신저보다 지갑과 토큰 중심의 앱이라 쓰는 사람이 적어요', '토큰 거버넌스와 지갑 기능이 같이 있어서 메신저만 쓰려면 군더더기가 있어요'],
    links: [{ label: '메시지 설명', url: 'https://status.app/help/messaging/about-status-messages' }],
    checked: '2026-11'
  },
  {
    id: 'quiet-chat', name: 'Quiet', url: 'https://tryquiet.org/', group: 'p2p',
    summary: 'Tor 위에서 서버 없이 도는 Slack 같은 팀 채팅',
    description: '팀 기기끼리 Tor로 직접 메시지를 동기화하는 팀 채팅 앱이에요. 서버도, 이메일도, 전화번호도 필요 없고, 채널로 대화를 나누는 Slack이나 Discord 같은 구성이에요. 데스크톱(Mac, Windows, Linux)과 Android 앱이 있고, iOS는 TestFlight 단계예요.',
    pricing: 'open-source', tags: ['E2EE', 'P2P', 'Tor', '번호 없이 가입', '오픈소스', '팀 채팅'],
    specs: [
      { label: '프로토콜', value: 'Tor 위 P2P 동기화, 종단간 암호화' },
      { label: '가입 정보', value: '없음 (초대 링크로 합류)' },
      { label: '서버 구조', value: 'P2P, 서버 없음' },
      { label: '상태', value: '베타, 감사 안 받음 (공식 안내)' },
      { label: 'iOS', value: 'TestFlight, 알림 없음' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    openSource: true, license: 'GPL-3.0',
    pros: ['서버 운영이나 가입 없이 팀 채널을 만들 수 있어요', '파일 크기 제한 없이 주고받는다고 해요', 'Tor 브리지로 검열을 피할 수 있어요'],
    catch: ['공식 사이트가 "보안이 중요한 용도에는 쓰지 말라"고 경고하는 베타예요', '상대 기기가 켜져 있어야 동기화돼서 즉시성이 떨어져요', 'iOS 앱은 TestFlight 단계이고 알림이 안 와요'],
    links: [{ label: 'GitHub', url: 'https://github.com/TryQuiet/quiet' }],
    checked: '2026-11'
  },
  {
    id: 'element-x', name: 'Element X', url: 'https://element.io/download', group: 'federated',
    summary: 'Matrix 2.0 기반으로 새로 만든 Element 모바일 앱',
    description: 'Element가 모바일용으로 처음부터 다시 만든 Matrix 클라이언트예요. Sliding Sync를 쓰고 네이티브 통화를 지원해서 기존 Element 모바일 앱보다 훨씬 빨라요. 홈서버에서 계정을 만들면 다른 Matrix 앱과도 대화할 수 있어요.',
    pricing: 'open-source', tags: ['E2EE', '연합', 'Matrix', '오픈소스', '모바일'],
    specs: [
      { label: '프로토콜', value: 'Matrix 2.0, Olm/Megolm' },
      { label: '가입 정보', value: '홈서버마다 달라요 (전화번호 불필요)' },
      { label: '서버 구조', value: '연합형 홈서버' },
      { label: '플랫폼', value: 'Android, iOS' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Android', 'iOS'],
    openSource: true, license: 'AGPL-3.0',
    pros: ['Sliding Sync 덕분에 기존 Element 모바일보다 빨라요', '다른 Matrix 앱과 계정을 그대로 공유해요', '앱 코드가 공개돼 있어요'],
    catch: ['홈서버가 대화 상대와 접속 시각 같은 메타데이터를 볼 수 있어요', '데스크톱과 웹은 Element(Matrix)를 같이 써야 해요'],
    links: [{ label: 'Matrix 2.0 소개', url: 'https://matrix.org/blog/2024/10/29/matrix-2.0-is-here/' }],
    checked: '2026-11'
  }
]);
