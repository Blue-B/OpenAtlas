OpenAtlas.add('messenger', [
  {
    id: 'signal', name: 'Signal', url: 'https://signal.org/', group: 'central',
    summary: '종단간 암호화·메타데이터 최소 수집의 표준 메신저',
    description: 'Signal Protocol(Double Ratchet)의 원조이며 모든 대화·통화가 기본으로 종단간 암호화됩니다. 2025년 10월 양자 내성 레이어(SPQR, Triple Ratchet)를 추가했고, 사용자명을 쓰면 상대에게 전화번호를 숨길 수 있습니다. 서버에는 가입 시각과 마지막 접속 시각 정도만 남습니다.',
    pricing: 'free', tags: ['E2EE', '메타데이터 최소', '오픈소스', '그룹 통화', '비영리'],
    specs: [
      { label: '프로토콜', value: 'Signal Protocol + PQXDH·SPQR' },
      { label: '가입 정보', value: '전화번호 필수 (사용자명으로 숨김 가능)' },
      { label: '서버 구조', value: '중앙 서버 (Signal Messenger)' },
      { label: '운영 관할', value: '미국 (비영리 Signal Foundation)' },
      { label: '감사', value: '프로토콜 학술 검증 다수, 코드 공개' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'AGPL-3.0',
    pros: ['기본값이 종단간 암호화이고 설정할 것이 거의 없음', '전화번호 대신 사용자명으로 연락처 공유 가능', '서버 코드와 앱 코드를 모두 공개'],
    catch: ['가입에 전화번호가 필수이며 번호 없이는 계정을 만들 수 없음', '중앙 서버라 서버 운영 주체의 접속 IP 처리에 대한 신뢰가 필요함', '기기 이전·백업이 번거로운 편이고, 대용량 클라우드 백업은 일부 유료'],
    setup: [{ text: '앱 설치 후 전화번호로 인증' }, { text: '설정에서 사용자명을 만들고 전화번호 공개 범위를 "아무도 없음"으로 변경' }],
    links: [{ label: 'SPQR 발표', url: 'https://signal.org/blog/spqr/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'simplex-chat', name: 'SimpleX Chat', url: 'https://simplex.chat/', group: 'p2p',
    summary: '사용자 식별자가 아예 없는 메신저, 번호·ID 없이 사용',
    description: '전화번호, 사용자명, 랜덤 ID까지 어떤 식별자도 서버에 등록하지 않는 구조입니다. 연락처마다 별도 단방향 큐를 쓰고 Double Ratchet에 양자 내성 키 교환을 더했습니다. 릴레이 서버는 직접 운영하거나 기본 서버를 선택할 수 있습니다.',
    pricing: 'free', tags: ['E2EE', '번호 없이 가입', '메타데이터 최소', '오픈소스', '분산'],
    specs: [
      { label: '프로토콜', value: 'Double Ratchet + 양자 내성 키 교환' },
      { label: '가입 정보', value: '없음 (번호·이메일·ID 불필요)' },
      { label: '서버 구조', value: '릴레이 서버, 자체 서버 운영 가능' },
      { label: '운영 관할', value: '영국 (SimpleX Chat Ltd)' },
      { label: '감사', value: 'Trail of Bits 감사 (2022, 2024)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'AGPL-3.0',
    pros: ['프로필 자체가 서버에 저장되지 않아 연락처 그래프가 남지 않음', 'Tor와 자체 릴레이 서버 지원', '기기 간 데이터는 로컬에 저장됨'],
    catch: ['연락처 추가는 링크·QR 교환으로만 가능해 지인 찾기가 불편함', '다중 기기 동기화가 제한적이며 데스크톱은 모바일과 별개 프로필 방식', '기본 릴레이 서버를 쓰면 서버가 접속 IP를 볼 수 있어 Tor 사용을 권장'],
    setup: [{ text: '앱 설치 후 표시 이름만 입력' }, { text: '초대 링크 또는 QR을 상대에게 공유하여 연결' }],
    links: [{ label: '감사 보고서 안내', url: 'https://simplex.chat/blog/20241014-simplex-network-v6-1-security-review-better-calls-user-experience.html' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'element-matrix', name: 'Element (Matrix)', url: 'https://element.io/', group: 'federated',
    summary: '자체 서버·연합이 가능한 오픈 프로토콜 Matrix 대표 클라이언트',
    description: 'Matrix 프로토콜 기반의 연합형 메신저로, 방 단위로 종단간 암호화(Olm/Megolm)를 켤 수 있고 개인 방은 기본 암호화입니다. Matrix 2.0(Element X, Sliding Sync, 네이티브 통화)으로 모바일 성능이 크게 개선되었습니다. 홈서버를 직접 세워 데이터를 통제할 수 있습니다. 2026년 2월 vodozemac 암호 라이브러리에 취약점이 있다는 주장이 나왔고, Matrix 측은 일부(X25519 영 값 미거부)만 인정하며 기밀성 전면 상실은 아니라고 반박했습니다.',
    pricing: 'open-source', tags: ['E2EE', '연합', '오픈소스', '자체 호스팅', '그룹 채팅'],
    specs: [
      { label: '프로토콜', value: 'Matrix, Olm/Megolm (Double Ratchet 계열)' },
      { label: '가입 정보', value: '홈서버별 상이 (이메일 선택, 전화번호 불필요)' },
      { label: '서버 구조', value: '연합형 홈서버, 자체 호스팅 가능' },
      { label: '운영 관할', value: '영국 (Element, Matrix.org Foundation)' },
      { label: '감사', value: 'Olm 2016 NCC Group, vodozemac 2022 Least Authority' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'AGPL-3.0 / GPL-3.0 (듀얼, 상용 라이선스 별도)',
    pros: ['다른 서비스와 브리지로 연결 가능하고 서버를 직접 운영할 수 있음', '대형 공개 커뮤니티·협업 용도에 적합', '기기 인증(교차 서명)과 키 백업 제공'],
    catch: ['홈서버가 대화 상대·방 구성·접속 시각 같은 메타데이터를 볼 수 있음', '초기 설정(키 백업, 기기 인증)이 복잡하고 공개 방은 암호화되지 않음', '공개 서버(matrix.org)는 부하가 크고 정책이 서버마다 다름'],
    setup: [{ text: 'Element 앱 설치 후 홈서버(예: matrix.org) 선택하여 계정 생성' }, { text: '설정 > 보안에서 복구 키를 생성해 안전한 곳에 보관' }],
    links: [{ label: 'Matrix 2.0 소개', url: 'https://matrix.org/blog/2024/10/29/matrix-2.0-is-here/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'proton-mail', name: 'Proton Mail', url: 'https://proton.me/mail', group: 'mail',
    summary: '스위스 기반 종단간 암호화 메일, 무료 플랜 1 GB',
    description: 'Proton 계정 간 메일은 자동으로 종단간 암호화되고, 외부 수신자에게는 비밀번호 보호 메일을 보낼 수 있습니다. 무료 플랜은 광고가 없으며 PGP 호환입니다. 프라이버시 중심 서비스 중 인지도와 앱 완성도가 높은 편입니다.',
    pricing: 'freemium', tags: ['E2EE', '이메일', '오픈소스', '광고 없음'],
    specs: [
      { label: '프로토콜', value: 'OpenPGP (Proton 계정 간 자동)' },
      { label: '가입 정보', value: '이메일·캡차 등 (전화번호 필수 아님)' },
      { label: '서버 구조', value: '중앙 서버 (Proton AG)' },
      { label: '운영 관할', value: '스위스' },
      { label: '무료 용량', value: '메일·저장 공간 1 GB, 주소 1개 (공식 요금 페이지)' },
      { label: '감사', value: '외부 보안 감사 정기 실시, 클라이언트 코드 공개' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'GPL-3.0 (클라이언트)',
    pros: ['웹·모바일·데스크톱 앱이 모두 안정적이고 광고가 없음', 'Proton 사용자끼리는 설정 없이 종단간 암호화', '스위스 개인정보 보호법 적용'],
    catch: ['메일 제목·수신자 같은 메타데이터는 암호화되지 않음', '외부(Gmail 등)와 주고받는 메일은 비밀번호 보호 기능을 쓰지 않으면 일반 메일과 같음', '무료 플랜은 1 GB, 암호화 주소 1개로 제한되고 서버 코드는 비공개'],
    links: [{ label: '요금제', url: 'https://proton.me/mail/pricing' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'whatsapp', name: 'WhatsApp', url: 'https://www.whatsapp.com/', group: 'central',
    summary: '대화 내용은 종단간 암호화, 메타데이터는 Meta가 수집',
    description: 'Signal Protocol을 사용해 일대일·그룹 메시지와 통화가 기본으로 종단간 암호화됩니다. 대부분의 지인이 이미 쓰고 있다는 점이 가장 큰 장점입니다. 2026년 6월 말 사용자명으로 연락하는 기능이 발표되어 사용자명 예약이 시작되었고, 수개월에 걸쳐 단계적으로 확대되는 중입니다(가입에는 여전히 전화번호가 필요).',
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
    pros: ['사용자가 가장 많아 지인 연락에 현실적', '대화 내용 자체는 기본 종단간 암호화'],
    catch: ['누구와 언제 연락했는지 같은 메타데이터와 연락처, 기기 정보를 Meta가 수집함', '앱이 비공개 소스라 암호화 구현을 외부에서 직접 검증하기 어려움', '클라우드 백업은 별도로 암호화를 켜야 하고, 신고된 메시지는 검토 대상이 될 수 있음'],
    links: [{ label: '보안 백서', url: 'https://www.whatsapp.com/security' }],
    checked: '2026-11'
  },
  {
    id: 'wire', name: 'Wire', url: 'https://wire.com/', group: 'central',
    summary: 'MLS를 도입한 스위스 기반 암호화 협업 메신저',
    description: '표준 MLS 프로토콜을 적용한 종단간 암호화를 제공하며 정부·기업 고객 비중이 큽니다. 개인 사용자는 전화번호 없이 이메일로 가입할 수 있습니다. 공식 요금 페이지의 무료 플랜은 5명 이하 팀용이고 개인은 별도의 개인 계정으로 가입하며, 서비스의 중심은 기업용입니다.',
    pricing: 'freemium', tags: ['E2EE', 'MLS', '오픈소스', '이메일 가입', '그룹 통화'],
    specs: [
      { label: '프로토콜', value: 'MLS (기존 Proteus는 Double Ratchet 계열)' },
      { label: '가입 정보', value: '이메일 가능 (전화번호 선택)' },
      { label: '서버 구조', value: '중앙 서버, 기업은 자체 호스팅 가능' },
      { label: '운영 관할', value: '스위스 (Wire Swiss GmbH)' },
      { label: '감사', value: '2017년 암호 구현 감사, 2018년 앱 감사 공개 (Kudelski·X41)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux', 'Web'],
    openSource: true, license: 'GPL-3.0 (클라이언트)',
    pros: ['전화번호 없이 이메일로 가입 가능', '표준 프로토콜(MLS) 기반이고 클라이언트 코드 공개'],
    catch: ['개인용보다 기업용에 초점이 맞춰져 있고 무료 플랜은 5명 이하 팀, 그룹 인원 500명 상한임', '사용자 수가 적어 지인을 설득하기 어려움', '공개된 외부 감사가 오래된 편임'],
    checked: '2026-11'
  },
  {
    id: 'olvid', name: 'Olvid', url: 'https://www.olvid.io/', group: 'central',
    summary: '전화번호·이메일 없이 쓰는 프랑스 ANSSI 인증 메신저',
    description: '사용자 식별에 전화번호나 이메일을 쓰지 않고 연락처를 직접 초대·인증하는 방식이며, 서버가 연락처 디렉터리를 갖지 않습니다. 프랑스 사이버보안청(ANSSI)의 보안 인증(CSPN)을 받은 이력이 있고 프랑스 정부 부처에서도 도입이 거론되었습니다. 2026년에는 암호 핵심부의 형식 분석 논문이 나와 일부 최신 보안 모델에서의 한계가 지적되었으니 참고하세요.',
    pricing: 'freemium', tags: ['E2EE', '번호 없이 가입', '오픈소스', '인증됨'],
    specs: [
      { label: '프로토콜', value: '자체 설계 (SAS 인증, 서버 신뢰 불필요)' },
      { label: '가입 정보', value: '없음 (번호·이메일 불필요)' },
      { label: '서버 구조', value: '중앙 서버, 연락처 디렉터리 없음' },
      { label: '운영 관할', value: '프랑스' },
      { label: '감사', value: 'ANSSI CSPN 1차 인증(2020·2021), 2026 학술 형식 분석에서 한계 지적' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'AGPL-3.0',
    pros: ['가입 정보가 없고 연락처를 직접 인증해 중간자 공격에 강함', '외부 기관 인증과 학술 분석이 있음'],
    catch: ['연락처를 초대·인증하는 절차가 번거로움', '발신 음성·영상 통화와 다중 기기 동기화는 1개월 무료 체험 뒤 월 4.99유로 구독이 필요함(공식 요금 페이지)', '자체 설계 프로토콜이라 표준 프로토콜과 호환되지 않음'],
    checked: '2026-11'
  },
  {
    id: 'telegram-caution', name: 'Telegram (주의)', url: 'https://telegram.org/', group: 'central',
    summary: '일반 채팅은 종단간 암호화가 아님, 비밀 대화만 해당',
    description: '많은 사람이 암호화 메신저로 오해하지만 기본 채팅과 그룹은 클라이언트-서버 암호화이며 서버가 내용을 보유합니다. 종단간 암호화는 모바일에서 직접 시작하는 일대일 비밀 대화(Secret Chat)에만 적용됩니다. 비교 목적의 주의 항목으로 수록했습니다.',
    pricing: 'freemium', tags: ['클라우드 채팅', '전화번호 필수', '주의'],
    specs: [
      { label: '프로토콜', value: 'MTProto (일반 채팅은 서버 암호화)' },
      { label: '종단간 암호화', value: '일대일 비밀 대화만' },
      { label: '가입 정보', value: '전화번호 필수' },
      { label: '서버 구조', value: '중앙 서버 (클라우드 저장)' },
      { label: '운영 관할', value: '아랍에미리트(두바이) 기반' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux', 'Web'],
    openSource: true, license: 'GPL (클라이언트)',
    pros: ['대용량 파일과 대형 채널·그룹 기능이 강력함', '비밀 대화는 종단간 암호화되고 자동 삭제를 지원함'],
    catch: ['일반 채팅과 그룹은 종단간 암호화가 아니라서 서버에 평문 접근이 가능한 구조임', '비밀 대화는 그룹이 안 되고 기기 간 동기화가 안 됨', '2024년 이후 법적 요청 시 IP·전화번호를 당국에 제공하는 정책으로 바뀜'],
    checked: '2026-11'
  },
  {
    id: 'conversations-xmpp', name: 'Conversations (XMPP)', url: 'https://conversations.im/', group: 'federated',
    summary: 'OMEMO를 쓰는 Android용 대표 XMPP 클라이언트',
    description: '오래된 개방형 표준 XMPP 프로토콜 기반이라 어떤 서버에서도 계정을 만들 수 있습니다. OMEMO(Double Ratchet 계열)로 일대일과 그룹을 종단간 암호화할 수 있습니다. 배터리 효율이 좋고 파일 전송과 통화도 지원합니다.',
    pricing: 'open-source', tags: ['E2EE', '연합', 'OMEMO', '오픈소스', '자체 호스팅'],
    specs: [
      { label: '프로토콜', value: 'XMPP + OMEMO' },
      { label: '가입 정보', value: '서버별 상이 (번호 불필요)' },
      { label: '서버 구조', value: '연합형, 서버 선택·자체 운영 가능' },
      { label: '운영 관할', value: '선택한 서버 운영자에 따름' },
      { label: '감사', value: 'OMEMO 프로토콜 일부 검토, 앱 코드 공개' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Android'],
    openSource: true, license: 'GPL-3.0',
    pros: ['서버 선택과 자체 운영의 자유도가 높음', '번호 없이 아무 서버나 사용 가능', 'F-Droid에서 무료로 설치 가능'],
    catch: ['서버가 연락처 목록과 접속 상태 같은 메타데이터를 볼 수 있음', 'Google Play 버전은 유료이고 iOS 버전은 없음', 'OMEMO 사용 여부는 대화별로 확인해야 하고 서버마다 기능 차이가 큼'],
    links: [{ label: 'F-Droid', url: 'https://f-droid.org/packages/eu.siacs.conversations/' }],
    checked: '2026-11'
  },
  {
    id: 'gajim', name: 'Gajim', url: 'https://gajim.org/', group: 'federated',
    summary: 'OMEMO를 지원하는 데스크톱용 XMPP 클라이언트',
    description: 'Windows, macOS, Linux에서 XMPP 계정으로 쓰는 데스크톱 클라이언트입니다. OMEMO 종단간 암호화를 지원하며 플러그인으로 기능을 확장할 수 있습니다. 모바일은 Conversations 등과 함께 쓰면 좋습니다.',
    pricing: 'open-source', tags: ['E2EE', '연합', 'OMEMO', '오픈소스', '데스크톱'],
    specs: [
      { label: '프로토콜', value: 'XMPP + OMEMO' },
      { label: '가입 정보', value: '서버별 상이 (번호 불필요)' },
      { label: '서버 구조', value: '연합형, 서버 선택 가능' },
      { label: '운영 관할', value: '선택한 서버 운영자에 따름' },
      { label: '감사', value: '코드 공개, 별도 공식 감사 없음' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux'],
    openSource: true, license: 'GPL-3.0',
    pros: ['플러그인과 설정이 풍부한 데스크톱 클라이언트', '전화번호 없이 서버 선택 가능'],
    catch: ['모바일 앱이 없음', 'UI가 전통적이라 일반 사용자에게는 설정이 어려울 수 있음', 'macOS 패키지 지원이 제한적인 시기가 있었음'],
    checked: '2026-11'
  },
  {
    id: 'delta-chat', name: 'Delta Chat', url: 'https://delta.chat/', group: 'federated',
    summary: '이메일 인프라 위에서 도는 번호 없는 암호화 메신저',
    description: 'chatmail 릴레이를 이용해 이메일 프로토콜로 메시지를 주고받는 메신저입니다. Autocrypt로 종단간 암호화를 자동 설정하며 앱이 계정 생성을 돕습니다. 2026년 3월 공식 블로그 기준 제목·수신자 같은 헤더까지 암호화 영역으로 옮기고 Date 헤더를 최대 5일 무작위화했으며, 11월에는 새 프로필이 커뮤니티 릴레이 3곳에 자동 연결됩니다. 비암호화 이메일 지원 종료는 예고된 단계이며 출시 시점은 확정되지 않았습니다.',
    pricing: 'open-source', tags: ['E2EE', '연합', '번호 없이 가입', '오픈소스', '이메일 기반'],
    specs: [
      { label: '프로토콜', value: 'Autocrypt / OpenPGP (SecureJoin)' },
      { label: '가입 정보', value: '없음 (개인정보 없이 랜덤 주소 프로필 자동 생성)' },
      { label: '서버 구조', value: '연합형 chatmail 릴레이' },
      { label: '운영 관할', value: '릴레이 운영자에 따름 (개발: 독일 중심 커뮤니티)' },
      { label: '감사', value: '독립 보안 감사 다수 (Include Security, Cure53 등) 및 2024년 학술 분석' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'MPL-2.0 / GPL-3.0',
    pros: ['번호·이메일 입력 없이 앱만 설치하면 시작됨', '여러 릴레이와 이메일 호환 구조라 서버 의존도가 낮음', '독립 감사 이력이 있음'],
    catch: ['릴레이가 메타데이터(발신·수신 주소, 시각)를 볼 수 있음', '통화 기능은 2026년 3월 기준 "debug calls" 설정 뒤에 있는 단계이고 푸시 알림도 다른 메신저보다 제한적임', '상대도 Delta Chat이어야 종단간 암호화가 적용됨'],
    links: [{ label: 'chatmail 소개', url: 'https://chatmail.at/' }],
    checked: '2026-11'
  },
  {
    id: 'session', name: 'Session', url: 'https://getsession.org/', group: 'p2p',
    summary: '번호·이메일 없이 쓰는 어니언 라우팅 메신저, 개발 존속 주의',
    description: '무작위 Session ID로 가입하고 Oxen 기반 Session Node를 거치는 어니언 라우팅으로 IP를 숨깁니다. 개발은 스위스 Session Technology Foundation으로 넘어갔고, 2026년 4월 자금난으로 개발이 일시 중단되었다가 모금 후 규모를 줄여 재개되었습니다. 2026년 11월에도 iOS, Android, 데스크톱 새 버전이 나왔습니다.',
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
    pros: ['가입 정보가 없고 IP가 상대에게 노출되지 않음', '일반 메신저와 유사한 사용성'],
    catch: ['기존 프로토콜 변경으로 전방 비밀성(PFS)이 약하며 개선 v2는 아직 개발 중임', '2026년 자금난으로 개발 규모가 축소되어 장기 지속성이 불확실함', '네트워크 구조상 메시지 지연이 있고 계정 복구는 복구 문구에 의존함'],
    links: [{ label: 'Session의 미래', url: 'https://getsession.org/the-future-of-session' }],
    checked: '2026-11'
  },
  {
    id: 'briar', name: 'Briar', url: 'https://briarproject.org/', group: 'p2p',
    summary: 'Tor·Wi-Fi·블루투스로 서버 없이 연결, 검열에 강한 메신저',
    description: '중앙 서버 없이 기기끼리 직접 연결하며 인터넷 대신 블루투스나 Wi-Fi로도 메시지를 주고받을 수 있습니다. 인터넷 연결 시에는 Tor를 사용합니다. 활동가와 기자처럼 위험도가 높은 환경을 염두에 두고 설계되었습니다.',
    pricing: 'open-source', tags: ['E2EE', 'P2P', 'Tor', '번호 없이 가입', '오픈소스'],
    specs: [
      { label: '프로토콜', value: 'Bramble 프로토콜 (Tor 위 종단간 암호화)' },
      { label: '가입 정보', value: '없음 (기기 내 계정)' },
      { label: '서버 구조', value: 'P2P, 서버 없음' },
      { label: '운영 관할', value: '해당 없음 (서버 없음)' },
      { label: '감사', value: '2017년 Cure53 독립 감사' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'Linux'],
    openSource: true, license: 'GPL-3.0',
    pros: ['서버가 없어 메타데이터가 서버에 쌓이지 않음', '인터넷이 끊겨도 블루투스·Wi-Fi로 동작', '독립 감사를 받음'],
    catch: ['메시지는 양쪽이 온라인일 때만 전달되는 방식이라 즉시성이 낮음', 'iOS 앱이 없고 데스크톱은 제한적임', '연락처는 직접 만나서 QR 교환하거나 링크 교환이 필요함'],
    checked: '2026-11'
  },
  {
    id: 'jami', name: 'Jami', url: 'https://jami.net/', group: 'p2p',
    summary: '서버 없는 P2P 통화·채팅, 계정 등록 불필요',
    description: 'GNU 프로젝트 소속의 완전 분산형 통신 앱으로 OpenDHT로 상대를 찾아 직접 연결합니다. 음성·영상 통화와 화면 공유, 그룹 채팅을 지원합니다. 계정은 기기에 만들어지며 서버 등록이 필요 없습니다.',
    pricing: 'open-source', tags: ['E2EE', 'P2P', '번호 없이 가입', '오픈소스', '통화'],
    specs: [
      { label: '프로토콜', value: 'TLS 1.3 기반 P2P (OpenDHT)' },
      { label: '가입 정보', value: '없음 (기기 내 계정, 사용자명 선택)' },
      { label: '서버 구조', value: 'P2P, 서버 없음' },
      { label: '운영 관할', value: '캐나다 (Savoir-faire Linux)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'GPL-3.0',
    pros: ['서버 없이 통화와 채팅이 가능하고 모든 주요 OS를 지원함', '가입 절차가 없음'],
    catch: ['연결 시 상대에게 IP가 노출될 수 있음', '오프라인 상대에게 메시지를 보내는 신뢰성이 약하고 모바일 배터리 소모가 큼', '오프라인 상대에게 보낸 메시지는 다른 기기·노드에 임시 보관되는 방식이라 즉시 전달을 보장하지 않음'],
    checked: '2026-11'
  },
  {
    id: 'cwtch', name: 'Cwtch', url: 'https://cwtch.im/', group: 'p2p',
    summary: 'Tor 어니언 서비스 기반의 메타데이터 저항 메신저',
    description: '각 사용자가 Tor v3 어니언 서비스로 직접 연결되며 서버는 메시지 내용을 볼 수 없는 선택적 중계 역할만 합니다. 캐나다 비영리 Open Privacy가 만들며 메타데이터 노출 최소화를 목표로 합니다. 그룹 기능은 아직 실험적입니다.',
    pricing: 'open-source', tags: ['E2EE', 'P2P', 'Tor', '번호 없이 가입', '오픈소스'],
    specs: [
      { label: '프로토콜', value: 'Tor 어니언 서비스 위 종단간 암호화' },
      { label: '가입 정보', value: '없음 (로컬 프로필)' },
      { label: '서버 구조', value: 'P2P + 선택적 중계 서버' },
      { label: '운영 관할', value: '캐나다 (Open Privacy Research Society)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'MIT (AUR 패키지 메타데이터 기준)',
    pros: ['IP와 메타데이터 보호를 최우선으로 설계함', '그룹은 서버가 내용을 못 보는 구조'],
    catch: ['iOS 앱이 없고 사용자 수가 매우 적음', 'Tor 특성상 느리고 오프라인 전달이 제한적이며 그룹 기능은 실험적임', 'Android 앱은 Google Play에서 후원자(patrons) 한정이며, 일반 사용자는 공식 사이트에서 APK를 받아야 함'],
    checked: '2026-11'
  },
  {
    id: 'keet', name: 'Keet', url: 'https://keet.io/', group: 'p2p',
    summary: '서버 없는 P2P 영상통화·채팅 앱, 앱 코드는 비공개',
    description: 'Holepunch의 P2P 기술(Hypercore/Pear) 위에서 동작하며 대화와 통화가 기기 간 직접 연결로 이루어집니다. 가입 없이 사용하고 기기당 별도 신원을 만듭니다. 공식 사이트는 구독·프리미엄 기능 없이 100% 무료라고 밝힙니다.',
    pricing: 'free', tags: ['E2EE', 'P2P', '번호 없이 가입', '통화'],
    specs: [
      { label: '프로토콜', value: 'Holepunch P2P (Noise 기반 암호화)' },
      { label: '가입 정보', value: '없음' },
      { label: '서버 구조', value: 'P2P, 서버 없음' },
      { label: '운영 관할', value: '멕시코 (Holepunch S.A. de C.V., Tether 후원)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: false,
    pros: ['가입 없이 바로 쓰고 영상통화·파일 공유가 빠름', '중앙 서버에 대화가 저장되지 않음'],
    catch: ['앱 코드가 비공개라 암호화 구현을 직접 검증할 수 없음', '상대가 오프라인이면 전달이 어렵고 기기 간 이전이 불편함', 'Pear Runtime 기반 기술은 오픈소스지만 Keet 앱은 별도이며, 신원은 24단어 시드 문구로만 복구됨'],
    checked: '2026-11'
  },
  {
    id: 'tuta-mail', name: 'Tuta Mail', url: 'https://tuta.com/', group: 'mail',
    summary: '제목·연락처까지 암호화하는 독일 기반 오픈소스 메일',
    description: '메일 본문뿐 아니라 제목, 첨부, 연락처, 캘린더까지 암호화합니다. 최근에는 양자 내성 암호 도입을 추진해 왔습니다. 무료 플랜은 1 GB입니다.',
    pricing: 'freemium', tags: ['E2EE', '이메일', '오픈소스', '광고 없음', '캘린더'],
    specs: [
      { label: '프로토콜', value: 'AES + RSA/양자 내성 하이브리드 (PGP 비호환)' },
      { label: '가입 정보', value: '이메일·전화번호 불필요' },
      { label: '서버 구조', value: '중앙 서버 (독일)' },
      { label: '운영 관할', value: '독일 (Tutao GmbH)' },
      { label: '무료 용량', value: '1 GB' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'GPL-3.0 (클라이언트)',
    pros: ['제목과 연락처까지 암호화함', '무료에서도 캘린더가 포함되고 광고가 없음', '앱 코드가 공개되어 있음'],
    catch: ['PGP와 호환되지 않아 외부 상대와는 비밀번호 방식만 가능', 'IMAP/SMTP 연동이 없어 일반 메일 클라이언트를 못 씀', '무료 계정은 6개월 넘게 로그인하지 않으면 데이터와 함께 삭제되며 복구할 수 없고, 캘린더 1개·라벨 3개·추가 주소 불가 등 기능 제한이 있음'],
    links: [{ label: '요금제', url: 'https://tuta.com/pricing' }],
    checked: '2026-11'
  },
  {
    id: 'mailfence', name: 'Mailfence', url: 'https://mailfence.com/', group: 'mail',
    summary: 'OpenPGP를 지원하는 벨기에 기반 메일, 문서 도구 포함',
    description: '웹메일에서 OpenPGP로 종단간 암호화·서명을 지원하며 기존 PGP 키를 가져와 쓸 수 있습니다. 메일, 캘린더, 연락처와 문서 공간을 함께 제공합니다. 무료 플랜은 메일 500 MB와 문서 500 MB입니다.',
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
    pros: ['표준 OpenPGP라 다른 PGP 사용자와 호환됨', '광고 없이 메일·캘린더·문서를 제공함'],
    catch: ['요금제 표상 모바일 앱은 유료 플랜에만 표기되고 서비스 코드는 비공개임', '종단간 암호화는 직접 키를 만들고 설정해야 적용됨', '무료 플랜은 IMAP/SMTP/POP 접근이 없고 용량·기능 제한이 크며, 7개월 미사용 시 계정이 정지되고 5개월 뒤 완전히 삭제됨(도움말 기준)'],
    links: [{ label: '요금제', url: 'https://mailfence.com/en/' }],
    checked: '2026-11'
  },
  {
    id: 'molly', name: 'Molly', url: 'https://molly.im/', group: 'central',
    summary: 'Signal 서버를 쓰는 Android 강화판, 로컬 DB 암호화',
    description: 'Signal Android를 포크해 앱 데이터베이스를 암호문으로 보호하고 사용 중이 아닐 때 메모리를 지우는 기능을 더한 클라이언트입니다. Signal 계정·서버를 그대로 쓰므로 상대는 일반 Signal 사용자여도 됩니다. 약 2주마다 Signal 변경분을 반영한다고 밝힙니다.',
    pricing: 'open-source', tags: ['E2EE', '오픈소스', 'Signal 호환', 'Android', '자동 잠금'],
    specs: [
      { label: '프로토콜', value: 'Signal Protocol (Signal 서버 사용)' },
      { label: '가입 정보', value: '문자·통화 수신 가능한 전화번호 필수' },
      { label: '서버 구조', value: '중앙 서버 (Signal Messenger)' },
      { label: '운영 관할', value: '앱: 독립 개발자 포크, 서버: 미국 (Signal)' },
      { label: '감사', value: '자체 제3자 감사는 없음, 재현 가능한 빌드 지원' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['Android'],
    openSource: true, license: 'AGPL-3.0',
    pros: ['잠금 암호로 로컬 데이터베이스를 암호화하고 자동 잠금·RAM 지우기를 지원함', 'Molly-FOSS는 구글 서비스 없이 UnifiedPush로 알림을 받고 F-Droid에서 설치 가능', '재현 가능한 빌드로 배포 APK가 소스와 같은지 검증할 수 있음'],
    catch: ['Android 전용이고 iOS 버전은 없음', 'Signal과 같은 서버라 번호 인증 필요, 같은 번호를 Signal과 따로 등록하면 하나만 활성화됨(연결 기기로 등록해야 함)', 'UnifiedPush는 MollySocket 서버가 필요하고 연결 기기에서는 쓸 수 없음'],
    links: [{ label: 'GitHub', url: 'https://github.com/mollyim/mollyim-android' }],
    checked: '2026-11'
  },
  {
    id: 'viber', name: 'Viber', url: 'https://www.viber.com/en/security/', group: 'central',
    summary: '일대일 채팅·통화는 기본 E2EE, 그룹 통화·커뮤니티는 제외',
    description: '개인 채팅과 통화에 종단간 암호화가 자동 적용되며 키는 사용자 기기에만 저장된다고 밝힙니다. 반면 커뮤니티, 채널, 봇 대화, 그룹 통화, 유료 Viber Out 통화는 종단간 암호화 대상이 아닙니다. 동유럽·중동 등에서 널리 쓰입니다.',
    pricing: 'freemium', tags: ['E2EE', '전화번호 필수', '비공개 소스', '그룹 채팅'],
    specs: [
      { label: '프로토콜', value: '자체 Double Ratchet 계열 (공식 설명)' },
      { label: '가입 정보', value: '전화번호 필수' },
      { label: '서버 구조', value: '중앙 서버 (Rakuten Viber)' },
      { label: '운영 관할', value: '일본 Rakuten 계열 (유럽 법인 룩셈부르크)' },
      { label: '감사', value: '클라이언트 비공개, 공개된 독립 감사 보고서 없음' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['Android', 'iOS', 'Windows', 'macOS', 'Linux'],
    openSource: false,
    pros: ['개인 채팅·통화는 설정 없이 기본으로 종단간 암호화됨', '일부 지역에서는 지인 사용률이 높음'],
    catch: ['그룹 통화, 커뮤니티, 채널, 봇 대화는 종단간 암호화가 아님', '앱이 비공개 소스라 암호화 구현을 외부에서 검증하기 어려움', '광고와 유료 서비스(Viber Out 등)가 있고 전화번호가 필수임'],
    links: [{ label: '종단간 암호화 도움말', url: 'https://help.viber.com/hc/en-us/articles/8909167863453-End-to-End-Encryption-in-Chats' }],
    checked: '2026-11'
  },
  {
    id: 'line-letter-sealing', name: 'LINE (Letter Sealing)', url: 'https://www.lycorp.co.jp/en/privacy-security/security/transparency/encryption-report/2025/', group: 'central',
    summary: '일본·대만·태국 인기 앱, 2021년부터 E2EE를 끌 수 없음',
    description: 'LINE의 종단간 암호화인 Letter Sealing은 주요 클라이언트에서 모든 지역에 기본 적용되며 2021년부터 사용자가 끌 수 없습니다. 일대일 텍스트·위치·미디어와 일대일 통화가 대상이고, 그룹(최대 50명)은 모든 멤버가 지원해야 합니다. 그룹 통화와 화상 회의는 전송 구간 암호화만 적용됩니다.',
    pricing: 'free', tags: ['E2EE', '전화번호 필수', '비공개 소스', '아시아'],
    specs: [
      { label: '프로토콜', value: 'Letter Sealing (LINE 자체 E2EE)' },
      { label: '가입 정보', value: '전화번호 필수 (LINE ID 검색은 설정 가능)' },
      { label: '서버 구조', value: '중앙 서버 (LY Corporation)' },
      { label: '운영 관할', value: '일본 (LY Corporation)' },
      { label: '감사', value: '매년 자체 암호화 보고서 공개, 독립 감사는 별도 공개 없음' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['Android', 'iOS', 'Windows', 'macOS'],
    openSource: false,
    pros: ['E2EE가 기본이며 끌 수 없어 설정 실수가 없음', '이미지·영상·파일도 2024년 11월 완료된 롤아웃으로 E2EE 대상', '암호화 현황을 매년 보고서로 공개함'],
    catch: ['그룹 통화·화상 회의, 사용자 앨범은 전송 구간 암호화(TLS)만 적용됨', 'URL 미리보기, 신고, 번역 등 봇 참여 시 일부 내용이 서버로 갈 수 있고 제3자 클라우드 백업은 E2EE가 아님', '앱이 비공개 소스이고 한국에서는 사용자가 적음'],
    links: [{ label: 'LINE 암호화 보고서', url: 'https://www.lycorp.co.jp/en/privacy-security/security/transparency/encryption-report/2025/' }],
    checked: '2026-11'
  },
  {
    id: 'kakaotalk-caution', name: '카카오톡 (주의)', url: 'https://www.kakaocorp.com/page/detail/7651', group: 'central',
    summary: '일반 채팅은 E2EE 아님, 1:1 비밀채팅에서만 적용',
    description: '한국 사용자 대부분이 쓰는 메신저지만 일반 채팅은 종단간 암호화가 아닙니다. 카카오는 2016년 도입한 비밀채팅 모드에서만 암호 풀이 키를 기기에만 저장해 서버가 내용을 볼 수 없다고 설명합니다. 비교 목적의 주의 항목입니다.',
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
    pros: ['지인 대부분이 쓰고 있어 현실적인 연락 수단임', '비밀채팅은 키가 기기에만 저장되는 종단간 암호화임'],
    catch: ['친구 목록에서 대화를 시작하면 일반 채팅이 열려 서버에서 내용 접근이 가능한 구조임', '비밀채팅은 채팅방 더보기나 채팅 개설 화면에서 직접 선택해야 하며 2016년 도입 당시 그룹 채팅은 제외였음', '앱이 비공개 소스이고 국내 법적 절차에 따른 대화 제출 대상이 될 수 있음'],
    links: [{ label: '비밀채팅 도입 공지', url: 'https://www.kakaocorp.com/page/detail/7651' }],
    checked: '2026-11'
  },
  {
    id: 'messenger-e2ee', name: 'Facebook Messenger (주의)', url: 'https://about.fb.com/news/2023/12/default-end-to-end-encryption-on-messenger/', group: 'central',
    summary: '2023년 12월부터 개인 채팅·통화가 기본 E2EE, Meta 계정 필요',
    description: 'Meta는 2023년 12월부터 Messenger의 일대일 개인 대화와 통화에 종단간 암호화를 기본 적용하기 시작했고, 출시에는 수개월이 걸린다고 밝혔습니다. Signal Protocol과 Meta의 Labyrinth 프로토콜을 기반으로 한다고 설명합니다. 대화 기록은 6자리 PIN이나 클라우드 키로 복구합니다.',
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
    pros: ['이미 쓰는 사람이 많아 별도 설치 없이 암호화 대화가 가능함', '대화 내용은 서버가 평문으로 보지 못하도록 설계됨'],
    catch: ['연락 상대·시각 등 메타데이터는 Meta가 수집하며 광고·계정 정보와 연결될 수 있음', '공식 발표는 일대일 개인 대화·통화 기준이라 모든 대화 유형에 적용된다고 보기 어렵고 기록 복구 PIN·키를 잃으면 이전 대화를 되살릴 수 없음', '앱 소스가 비공개라 구현을 외부에서 직접 검증하기 어려움'],
    links: [{ label: 'Meta 엔지니어링 설명', url: 'https://engineering.fb.com/2023/12/06/security/building-end-to-end-security-for-messenger/' }],
    checked: '2026-11'
  },
  {
    id: 'fluffychat', name: 'FluffyChat', url: 'https://fluffy.chat/', group: 'federated',
    summary: '모바일 친화적인 Matrix 클라이언트, 가벼운 UI',
    description: 'Matrix 프로토콜을 쓰는 오픈소스 클라이언트로 Flutter로 만들어 모바일과 데스크톱, 웹에서 동작합니다. 메신저에 가까운 단순한 화면이 특징이며 어떤 Matrix 홈서버에도 로그인할 수 있습니다.',
    pricing: 'open-source', tags: ['E2EE', '연합', 'Matrix', '오픈소스', '모바일'],
    specs: [
      { label: '프로토콜', value: 'Matrix, Olm/Megolm' },
      { label: '가입 정보', value: '홈서버별 상이 (전화번호 불필요)' },
      { label: '서버 구조', value: '연합형 홈서버, 자체 호스팅 가능' },
      { label: '운영 관할', value: '선택한 홈서버 운영자에 따름' },
      { label: '감사', value: 'Matrix 암호 라이브러리 감사 (vodozemac 2022)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Android', 'iOS', 'Linux', 'macOS', 'Windows'],
    openSource: true, license: 'AGPL-3.0',
    pros: ['Element보다 화면이 단순해 메신저 앱처럼 쓰기 쉬움', '아무 Matrix 홈서버와 호환됨'],
    catch: ['홈서버가 방 구성·접속 시각 등 메타데이터를 볼 수 있음', 'Matrix 특성상 키 백업과 기기 인증을 직접 설정해야 함', 'Element에 비해 기능 완성도와 통화 지원이 제한적일 수 있음'],
    links: [{ label: 'GitHub', url: 'https://github.com/krille-chan/fluffychat' }],
    checked: '2026-11'
  },
  {
    id: 'cinny', name: 'Cinny', url: 'https://cinny.in/', group: 'federated',
    summary: '깔끔한 웹 중심 Matrix 클라이언트, 디스코드 같은 구성',
    description: '다이렉트 메시지와 채널을 분리한 화면의 오픈소스 Matrix 클라이언트입니다. 웹 앱(app.cinny.in)으로 바로 쓰거나 직접 호스팅할 수 있고, 별도 데스크톱 앱도 있습니다. 종단간 암호화를 지원합니다.',
    pricing: 'open-source', tags: ['E2EE', '연합', 'Matrix', '오픈소스', '웹'],
    specs: [
      { label: '프로토콜', value: 'Matrix, Olm/Megolm' },
      { label: '가입 정보', value: '홈서버별 상이 (전화번호 불필요)' },
      { label: '서버 구조', value: '연합형 홈서버, 클라이언트 자체 호스팅 가능' },
      { label: '운영 관할', value: '선택한 홈서버 운영자에 따름' },
      { label: '감사', value: 'Matrix 암호 라이브러리 감사 (vodozemac 2022)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'Linux'],
    openSource: true, license: 'AGPL-3.0',
    pros: ['간결하고 빠른 웹 UI로 설치 없이 사용 가능', '클라이언트 코드를 직접 호스팅해 쓸 수 있음'],
    catch: ['공식 모바일 앱이 없고 모바일은 웹 앱(PWA)으로 써야 함', '홈서버가 메타데이터를 볼 수 있고 키 백업을 직접 설정해야 함', '개발 정책(외부 기여 접수 등)이 바뀔 수 있으니 저장소 공지를 확인할 것'],
    links: [{ label: 'GitHub', url: 'https://github.com/cinnyapp/cinny' }],
    checked: '2026-11'
  },
  {
    id: 'snikket', name: 'Snikket', url: 'https://snikket.org/', group: 'federated',
    summary: '가족·소모임이 자체 서버를 쉽게 세우는 XMPP 메신저',
    description: 'XMPP 서버(Prosody 기반)를 Docker로 쉽게 세우고 초대 링크로 가족·친구를 가입시키는 프로젝트입니다. 전용 Android·iOS 앱이 있고 다른 XMPP 서버와도 연합됩니다. 서버는 권장 RAM 1 GB 이상이며 10~15명이면 128 MB도 가능하다고 안내합니다.',
    pricing: 'open-source', tags: ['E2EE', '연합', 'XMPP', '자체 호스팅', '오픈소스'],
    specs: [
      { label: '프로토콜', value: 'XMPP + OMEMO' },
      { label: '가입 정보', value: '서버 운영자의 초대 링크로만 가입 (번호 불필요)' },
      { label: '서버 구조', value: '연합형, 자체 호스팅 (Docker)' },
      { label: '운영 관할', value: '서버 운영자에 따름' },
      { label: '서버 요구', value: 'RAM 1 GB 이상 권장, 64비트 Linux·ARM' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Android', 'iOS', 'Docker'],
    openSource: true, license: 'Apache-2.0 (서버), GPL-3.0 (Android 앱)',
    pros: ['초대 링크로 비전문가도 쉽게 가입시킬 수 있음', '전화번호 없이 Android·iOS 앱을 모두 지원함'],
    catch: ['직접 가입할 수 없고 서버 운영자의 초대가 필요하며 서버를 운영하려면 도메인·Linux 서버가 필요함', '데스크톱·웹 앱은 아직 없음(계획 단계)', '서버 운영자가 메타데이터를 볼 수 있어 운영자를 신뢰해야 함'],
    links: [{ label: 'FAQ', url: 'https://snikket.org/faq/' }],
    checked: '2026-11'
  },
  {
    id: 'tox', name: 'Tox (qTox, Toxic)', url: 'https://tox.chat/', group: 'p2p',
    summary: 'DHT 기반 P2P 메신저, 라이브러리가 감사 전 단계',
    description: '서버 없이 DHT로 상대를 찾는 P2P 프로토콜이며 qTox(GUI), Toxic(터미널), aTox·TRIfA(Android) 등 여러 클라이언트가 있습니다. 핵심 라이브러리 toxcore는 libsodium 기반이지만 스스로 실험적이라 밝히고 독립 감사를 받지 않았습니다. 위험도가 높은 용도에는 맞지 않습니다.',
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
    pros: ['서버·계정 없이 텍스트, 음성, 영상, 파일 전송이 가능함', '여러 독립 클라이언트가 있고 qTox는 데스크톱 3종을 지원함'],
    catch: ['toxcore는 "실험적"이며 독립 감사를 받은 적이 없다고 스스로 밝힘', 'qTox는 원본 저장소에서 유지 중단 표기가 있고 TokTok 포크가 기능 동결 상태에서 배포를 이어가는 중이며 iOS 클라이언트는 없음', '오프라인 전달이 제한적이고 연결 시 상대 IP가 노출될 수 있음'],
    links: [{ label: 'toxcore GitHub', url: 'https://github.com/TokTok/c-toxcore' }, { label: 'Tox 클라이언트 목록', url: 'https://wiki.tox.chat/clients' }],
    checked: '2026-11'
  },
  {
    id: 'riseup-mail', name: 'Riseup (초대제)', url: 'https://riseup.net/en/email', group: 'mail',
    summary: '활동가용 무료 메일, 저장 메일은 비밀번호로 개별 암호화',
    description: '활동가와 사회운동 단체를 위한 무료 메일 서비스로 서버 디스크를 전체 암호화하고 저장된 각 메일을 사용자 비밀번호로 암호화합니다. IP를 기록하지 않으며 보내는 메일에 IP를 넣지 않는다고 밝힙니다. 다만 종단간 암호화는 Mailvelope나 직접 OpenPGP를 쓸 때만 적용됩니다.',
    pricing: 'free', tags: ['이메일', '초대제', '활동가', '광고 없음', '비영리'],
    specs: [
      { label: '프로토콜', value: '서버 저장 시 사용자별 암호화, E2EE는 OpenPGP 직접 설정' },
      { label: '가입 정보', value: '초대 코드 필요 (전화번호·개인정보 불필요)' },
      { label: '서버 구조', value: '중앙 서버 (자체 운영, 클라우드 아님)' },
      { label: '운영 관할', value: '미국 (Riseup Networks)' },
      { label: '무료 용량', value: '메일 1 GB' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'],
    openSource: false,
    pros: ['IP 로그를 남기지 않고 개인정보 없이 가입함', '저장된 메일은 비밀번호로만 풀리고 운영자도 읽을 수 없다고 밝힘'],
    catch: ['초대 코드가 있어야 가입할 수 있고 발급 방법은 공식 페이지에서 안내되지 않음', '기본값은 종단간 암호화가 아니며 비밀번호와 복구 코드를 잃으면 아무도 복구할 수 없음', '휴지통은 21일, 스팸은 7일 뒤 삭제되고 1 GB 용량 제한이 있음'],
    links: [{ label: '메일 안내', url: 'https://riseup.net/en/email' }],
    checked: '2026-11'
  }
]);
