OpenAtlas.add('notes', [
  /* ───────── 노트·지식관리 ───────── */
  {
    id: 'obsidian', name: 'Obsidian', url: 'https://obsidian.md/pricing', group: 'notes',
    summary: '내 폴더의 마크다운 파일로 쌓는 노트, 회사에서 써도 무료',
    description: '노트를 내 컴퓨터의 일반 마크다운 파일로 저장하는 앱이에요. 기능 제한도 가입도 없고, 회사 업무에 써도 상업용 라이선스를 살 필요가 없어요. 기기 간 동기화만 유료 애드온(Sync)이라서, 무료로 쓰려면 iCloud나 Syncthing 같은 걸 직접 붙여야 해요.',
    pricing: 'free', tags: ['마크다운', '로컬 우선', '플러그인', '링크 노트'],
    specs: [
      { label: '저장 위치', value: '로컬 파일 (vault 폴더)' },
      { label: '동기화', value: '유료 Sync 월 $4 (연 결제)' },
      { label: '암호화', value: 'Sync만 E2EE (AES-256)' },
      { label: '플랫폼', value: 'Win·Mac·Linux·iOS·Android' },
      { label: '라이선스', value: '독점 (앱 무료)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: false,
    pros: ['가입 없이 설치만 하면 기능 제한 없이 써요.', '파일이 그냥 .md라서 다른 앱으로 옮기기 쉬워요.', '커뮤니티 플러그인과 테마가 아주 많아요.'],
    catch: ['앱 자체는 오픈소스가 아니에요.', '공식 Sync는 월 $4(연 결제)이고, 공개 Publish는 사이트당 월 $8이에요.', '회사 업무에 쓰는 건 무료지만, 상업용 라이선스(사용자당 연 $50)를 사 주길 권해요.'],
    setup: [
      { text: '앱을 받아 설치해요' },
      { text: '새 vault(폴더)를 만들고 노트를 써요' },
      { text: '동기화는 iCloud, Syncthing, Git 중 하나를 vault 폴더에 붙여요' }
    ],
    links: [{ label: '다운로드', url: 'https://obsidian.md/download' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'joplin', name: 'Joplin', url: 'https://joplinapp.org/', group: 'notes',
    summary: '내 클라우드에 암호화해서 동기화하는 오픈소스 노트',
    description: '마크다운 기반 오픈소스 노트 앱으로, 동기화 대상을 직접 고를 수 있어요. Dropbox, OneDrive, Nextcloud, WebDAV, S3나 직접 세운 Joplin Server에 무료로 동기화해요. 종단간 암호화를 켜 두면 저장소 주인도 내용을 못 봐요.',
    pricing: 'open-source', tags: ['마크다운', '오픈소스', 'E2EE', '자체 호스팅'],
    specs: [
      { label: '저장 위치', value: '로컬 + 내가 고른 저장소' },
      { label: '동기화', value: '무료 (내 저장소) / Joplin Cloud 월 €2.40~' },
      { label: '암호화', value: 'E2EE 선택 사용' },
      { label: '플랫폼', value: 'Win·Mac·Linux·iOS·Android' },
      { label: '라이선스', value: 'AGPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android', 'CLI'], openSource: true, license: 'AGPL-3.0',
    pros: ['Evernote 가져오기가 되고 웹 클리퍼도 있어요.', '무료로 쓸 수 있는 동기화 대상이 많아요.'],
    catch: ['E2EE는 설정에서 직접 켜야 해요. 켜기 전에 동기화한 데이터는 암호화되지 않아요.', '공식 호스팅(Joplin Cloud)은 무료 요금제가 없고, Basic이 연 결제 기준 월 €2.40(저장 2GB)이에요.', '디자인이 투박하고 노트 간 링크 기능이 Obsidian보다 약해요.'],
    links: [{ label: '동기화 요금제', url: 'https://joplinapp.org/plans/' }],
    checked: '2026-11'
  },
  {
    id: 'logseq', name: 'Logseq', url: 'https://logseq.com/', group: 'notes',
    summary: '블록 단위 아웃라이너, DB 버전은 아직 베타',
    description: '글을 블록(들여쓰기 목록)으로 쌓고 서로 연결하는 오픈소스 아웃라이너예요. 기존 마크다운 파일 방식(0.10.x)과 새 데이터베이스 방식(2.0)이 나란히 있어요. 2.0은 2026년 11월 현재 베타(2.0.2)예요.',
    pricing: 'open-source', tags: ['아웃라이너', '오픈소스', '로컬 우선', '그래프'],
    specs: [
      { label: '저장 위치', value: '로컬 (파일 또는 DB)' },
      { label: '동기화', value: '직접 구성 (iCloud 등)' },
      { label: '암호화', value: '기본 암호화 없음' },
      { label: '플랫폼', value: 'Win·Mac·Linux·Android' },
      { label: '라이선스', value: 'AGPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android'], openSource: true, license: 'AGPL-3.0',
    pros: ['매일 쓰는 저널과 블록 참조가 가볍고 빨라요.', '무료에 가입도 필요 없어요.'],
    catch: ['DB 버전(2.0.x)은 베타라 데이터가 날아갈 수 있어서 백업이 필수예요.', '공식 저장소는 DB 버전 모바일을 알파로 두고 있고, 앱스토어 앱은 0.10 계열이에요.', '현재 실사용은 파일 방식(0.10.x)이 더 안정적이에요.'],
    links: [{ label: '릴리스 노트', url: 'https://github.com/logseq/logseq/releases' }],
    checked: '2026-11'
  },
  {
    id: 'anytype', name: 'Anytype', url: 'https://anytype.io/pricing', group: 'notes',
    summary: '노션처럼 쓰는 로컬 우선 E2EE 워크스페이스',
    description: '페이지, 데이터베이스, 관계를 만들 수 있는 노션 비슷한 앱인데, 데이터가 기기에 먼저 저장되고 종단간 암호화로 동기화돼요. 무료 요금제는 원격 저장 100MB에 개인 공간은 무제한이에요. 같은 네트워크 안에서는 P2P로 동기화돼요.',
    pricing: 'freemium', tags: ['E2EE', '로컬 우선', '데이터베이스', 'P2P'],
    specs: [
      { label: '저장 위치', value: '로컬 + 암호화 백업 노드' },
      { label: '동기화', value: '무료 원격 100MB (Plus 월 $4: 1GB)' },
      { label: '암호화', value: 'E2EE' },
      { label: '플랫폼', value: 'Win·Mac·Linux·iOS·Android' },
      { label: '라이선스', value: 'Any Source Available (소스 공개)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: false,
    pros: ['이메일 없이 복구 구문(키)만으로 시작해요.', '무료에서도 개인 공간(채널)은 무제한이에요.'],
    catch: ['무료 원격 저장이 100MB라 이미지와 파일이 많으면 금방 차요.', '공유 채널은 무료에서 10개까지예요.', '라이선스가 OSI 오픈소스는 아니고 소스 공개형이에요.'],
    links: [{ label: '다운로드', url: 'https://anytype.io/download' }],
    checked: '2026-11'
  },
  {
    id: 'appflowy', name: 'AppFlowy', url: 'https://appflowy.com/pricing', group: 'notes',
    summary: '노션 대안, 직접 서버를 세워 무제한으로 쓰는 오픈소스',
    description: '문서, 데이터베이스, 칸반을 한 곳에서 쓰는 오픈소스 노션 대안이에요. 공식 클라우드 Personal 요금제는 무료이고, 직접 서버를 세우면 용량 제한 없이 쓸 수 있어요. 앱은 Flutter와 Rust로 만들어서 데스크톱과 모바일 모두 네이티브로 돌아가요.',
    pricing: 'freemium', tags: ['노션 대안', '오픈소스', '자체 호스팅', '데이터베이스'],
    specs: [
      { label: '저장 위치', value: '클라우드 또는 자체 서버' },
      { label: '동기화', value: '무료 Personal (저장 100MB)' },
      { label: '파일 업로드', value: '무료 7MB까지' },
      { label: '버전 기록', value: '무료 7일' },
      { label: '플랫폼', value: 'Win·Mac·Linux·iOS·Android' },
      { label: '라이선스', value: 'AGPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Docker'], openSource: true, license: 'AGPL-3.0',
    pros: ['자체 호스팅하면 용량과 인원 제한이 없어요.', '노션에서 가져오기가 돼요.'],
    catch: ['공식 클라우드 무료 요금제는 저장 100MB, 파일 7MB로 빡빡해요.', '무료 Personal은 워크스페이스에 소유자 1명만 있어요.', '아직 노션보다 기능이 적고 빠르게 바뀌는 중이에요.'],
    links: [{ label: '자체 호스팅 문서', url: 'https://docs.appflowy.io/docs/guides/appflowy/self-hosting-appflowy' }],
    checked: '2026-11'
  },
  {
    id: 'standard-notes', name: 'Standard Notes', url: 'https://standardnotes.com/plans', group: 'notes',
    summary: '무료는 순수 텍스트만, 대신 E2EE 동기화는 무제한',
    description: '2024년 Proton이 인수한 종단간 암호화 노트 앱이에요. 무료 요금제는 평문 텍스트 노트에 태그, 기기 무제한 동기화, 노트별 암호까지 줘요. 마크다운, 서식, 폴더, 스프레드시트 같은 건 유료예요.',
    pricing: 'freemium', tags: ['E2EE', '오픈소스', '텍스트 노트', 'Proton'],
    specs: [
      { label: '저장 위치', value: '로컬 + 클라우드' },
      { label: '동기화', value: '무료 (기기 수 무제한)' },
      { label: '암호화', value: 'E2EE' },
      { label: '플랫폼', value: 'Win·Mac·Linux·iOS·Android·Web' },
      { label: '라이선스', value: 'AGPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: true, license: 'AGPL-3.0',
    pros: ['무료로도 암호화 동기화가 기기 수 제한 없이 돼요.', '매일 암호화 백업을 이메일로 보내 줘요.'],
    catch: ['무료는 평문 텍스트 노트뿐이에요. 마크다운과 서식은 Productivity 요금제(연 $90)부터 써요.', '무료는 노트 수정 기록이 현재 세션까지만 남아요.', '신규 기능 추가는 거의 없고 유지 보수 위주예요.'],
    links: [{ label: '요금제', url: 'https://standardnotes.com/plans' }],
    checked: '2026-11'
  },
  {
    id: 'notesnook', name: 'Notesnook', url: 'https://notesnook.com/pricing', group: 'notes',
    summary: '노트 수 무제한 무료, 암호화 동기화에 서버도 공개',
    description: '클라이언트와 서버가 모두 GPLv3로 공개된 종단간 암호화 노트 앱이에요. 무료 요금제는 노트 수와 기기 수 제한이 없고, 한도는 파일 저장 월 50MB와 노트북 50개 정도예요. 서버를 직접 세울 수도 있어요.',
    pricing: 'freemium', tags: ['E2EE', '오픈소스', '자체 호스팅', '마크다운'],
    specs: [
      { label: '저장 위치', value: '로컬 + 클라우드' },
      { label: '동기화', value: '무료 (노트·기기 무제한)' },
      { label: '파일 저장', value: '월 50MB, 파일당 10MB' },
      { label: '암호화', value: 'E2EE' },
      { label: '플랫폼', value: 'Win·Mac·Linux·iOS·Android·Web' },
      { label: '라이선스', value: 'GPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: true, license: 'GPL-3.0',
    pros: ['무료인데도 노트 수와 기기 수를 제한하지 않아요.', '유료로 바꿨다가 해지해도 노트는 읽고 내보낼 수 있어요.'],
    catch: ['무료는 노트북 50개, 색상 7개, 파일 월 50MB 제한이 있어요.', '유료는 Essential 연 $19.99부터예요.', '이미지 원본 화질 저장은 유료예요.'],
    links: [{ label: '다운로드', url: 'https://notesnook.com/downloads' }],
    checked: '2026-11'
  },
  {
    id: 'trilium-next', name: 'TriliumNext Notes', url: 'https://github.com/TriliumNext/Trilium', group: 'notes',
    summary: '노트를 트리로 쌓고 스크립트까지 붙이는 자체 호스팅 지식 베이스',
    description: '노트를 트리 구조로 정리하는 계층형 지식 베이스예요. 원작자 zadam이 저장소를 넘겨서 TriliumNext 팀이 이어서 개발해요. 데스크톱 앱으로 쓰거나 서버를 세워 웹으로 쓸 수 있고, 노트 안에 JS를 넣어 자동화도 해요.',
    pricing: 'open-source', tags: ['계층형 노트', '오픈소스', '자체 호스팅', '스크립팅'],
    specs: [
      { label: '저장 위치', value: '로컬 DB 또는 자체 서버' },
      { label: '동기화', value: '자체 서버 연결 (무료)' },
      { label: '암호화', value: '노트별 암호화 (전송 구간은 HTTPS)' },
      { label: '플랫폼', value: 'Win·Mac·Linux·Docker·Web' },
      { label: '라이선스', value: 'AGPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Docker', 'Web'], openSource: true, license: 'AGPL-3.0',
    pros: ['같은 노트를 여러 폴더에 두는 복제(clone)가 돼요.', '관계 맵과 스크립트로 직접 기능을 만들 수 있어요.'],
    catch: ['공식 모바일 앱이 없어서 폰에서는 웹 화면으로 써야 해요.', '기능이 많은 대신 처음에 익히는 데 시간이 걸려요.', '서버 전체를 종단간 암호화해서 동기화하지는 않아요.'],
    links: [{ label: '문서', url: 'https://docs.triliumnotes.org/' }],
    checked: '2026-11'
  },
  {
    id: 'siyuan', name: 'SiYuan (시위안)', url: 'https://b3log.org/siyuan/en/pricing.html', group: 'notes',
    summary: '블록 참조와 양방향 링크를 갖춘 중국발 로컬 노트',
    description: '블록 단위 참조, 양방향 링크, 데이터베이스 뷰까지 있는 로컬 우선 오픈소스 노트예요. 기본 기능은 모두 무료예요. 공식 클라우드 동기화(8GB)나 S3, WebDAV 동기화만 유료예요.',
    pricing: 'open-source', tags: ['블록 참조', '오픈소스', '로컬 우선', '양방향 링크'],
    specs: [
      { label: '저장 위치', value: '로컬 (Docker 서버도 가능)' },
      { label: '동기화', value: 'S3·WebDAV는 PRO $64 (평생)' },
      { label: '공식 클라우드', value: '8GB 포함, $148 (평생)' },
      { label: '플랫폼', value: 'Win·Mac·Linux·iOS·Android·Docker' },
      { label: '라이선스', value: 'AGPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Docker'], openSource: true, license: 'AGPL-3.0',
    pros: ['무료만으로 로컬 블록 노트의 핵심 기능이 다 돼요.', 'Docker로 서버를 세우면 브라우저에서도 써요.'],
    catch: ['자동 동기화는 PRO(평생 $64)나 구독(평생 $148)이 있어야 해요.', '구독은 환불이 안 돼서 앱 안 체험 구독으로 먼저 써 보라고 안내해요.', '문서와 커뮤니티가 중국어 위주예요.'],
    links: [{ label: 'GitHub', url: 'https://github.com/siyuan-note/siyuan' }],
    checked: '2026-11'
  },
  {
    id: 'notion-free', name: 'Notion (Free)', url: 'https://www.notion.com/pricing', group: 'notes',
    summary: '혼자 쓰면 블록 무제한 무료, 팀으로 쓰면 1,000블록 제한',
    description: '문서, 데이터베이스, 위키를 한 곳에 모으는 올인원 워크스페이스예요. 혼자 쓰는 Free 워크스페이스는 블록 제한이 없어요. 멤버가 2명 이상이 되는 순간 블록 저장이 제한돼요.',
    pricing: 'freemium', tags: ['올인원', '데이터베이스', '협업', '한국어'],
    specs: [
      { label: '저장 위치', value: 'Notion 클라우드' },
      { label: '파일 업로드', value: '무료는 5MB까지' },
      { label: '버전 기록', value: '무료 7일' },
      { label: '암호화', value: '전송·저장 암호화 (E2EE 아님)' },
      { label: '플랫폼', value: 'Web·Win·Mac·iOS·Android' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'iOS', 'Android'], openSource: false,
    pros: ['한국어 화면이 있고 템플릿이 아주 많아요.', '링크 하나로 페이지를 공유하고 같이 편집해요.'],
    catch: ['Free 워크스페이스에 멤버가 2명 이상이면 블록이 1,000개로 제한돼요. 지워도 용량이 돌아오지 않아요.', '파일은 5MB까지, 페이지 기록은 7일, 외부 게스트는 10명까지예요.', '종단간 암호화가 아니라서 Notion이 내용을 볼 수 있어요.'],
    links: [{ label: '블록 사용량 설명', url: 'https://www.notion.com/help/understanding-block-usage' }],
    checked: '2026-11'
  },
  {
    id: 'google-keep', name: 'Google Keep', url: 'https://keep.google.com/', group: 'notes',
    summary: '구글 계정만 있으면 되는 가벼운 메모와 체크리스트',
    description: '색깔 메모, 체크리스트, 음성 메모를 빠르게 남기는 구글 메모 앱이에요. 구글 계정이 있으면 바로 쓰고, 안드로이드와 웹에서 자동으로 동기화돼요. 긴 문서나 노트 정리용보다는 포스트잇처럼 쓰기 좋아요.',
    pricing: 'free', tags: ['메모', '체크리스트', '구글', '한국어'],
    specs: [
      { label: '저장 위치', value: 'Google 클라우드' },
      { label: '동기화', value: '무료 (15GB 계정 용량 공유)' },
      { label: '암호화', value: '전송·저장 암호화 (E2EE 아님)' },
      { label: '플랫폼', value: 'Web·Android·iOS' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Android', 'iOS'], openSource: false,
    pros: ['설치 없이 웹에서 열고, 구글 캘린더와 연동돼요.', '사진 속 글자를 추출해서 텍스트로 바꿔 줘요.'],
    catch: ['종단간 암호화가 아니라서 구글이 내용을 볼 수 있어요.', '마크다운과 폴더가 없어서 메모가 많아지면 정리하기 어려워요.', '공식 데스크톱 앱이 없어서 웹으로 써요.'],
    checked: '2026-11'
  },
  {
    id: 'apple-notes', name: 'Apple Notes (메모)', url: 'https://www.icloud.com/notes', group: 'notes',
    summary: '애플 기기에 기본으로 깔린 무료 메모, iCloud로 동기화',
    description: 'iPhone, iPad, Mac에 기본으로 들어 있는 메모 앱이에요. iCloud 계정으로 기기 간 동기화가 되고 폴더, 태그, 스마트 폴더, 문서 스캔을 지원해요. Windows나 안드로이드에서는 웹(iCloud.com)으로만 볼 수 있어요.',
    pricing: 'free', tags: ['애플', 'iCloud', '메모', '문서 스캔'],
    specs: [
      { label: '저장 위치', value: 'iCloud 또는 기기' },
      { label: '동기화', value: '무료 (iCloud 5GB 공유)' },
      { label: '암호화', value: '잠금 노트는 E2EE, 전체는 고급 데이터 보호' },
      { label: '플랫폼', value: 'iOS·macOS·Web' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['iOS', 'macOS', 'Web'], openSource: false,
    pros: ['애플 기기만 있으면 설치 없이 바로 써요.', '손글씨와 문서 스캔, 공유 폴더가 기본으로 돼요.'],
    catch: ['안드로이드와 Windows에는 앱이 없고 웹 버전은 기능이 적어요.', 'iCloud 무료 용량이 5GB라 사진과 같이 쓰면 금방 차요.', '잠금 노트가 아니면 기본 상태에서는 애플이 키를 가지고 있어요.'],
    checked: '2026-11'
  },
  {
    id: 'bear', name: 'Bear', url: 'https://bear.app/', group: 'notes',
    summary: '예쁜 마크다운 노트, 기기 간 동기화는 Pro 구독',
    description: '애플 기기 전용 마크다운 노트 앱이에요. #태그로 정리하고, 화면이 깔끔해요. 한 기기에서는 무료로 쓰고, 여러 애플 기기 사이 동기화는 Bear Pro(월 $2.99, 연 $29.99)가 필요해요.',
    pricing: 'freemium', tags: ['마크다운', '애플', '태그', '구독'],
    specs: [
      { label: '저장 위치', value: '기기 로컬 (Pro는 iCloud)' },
      { label: '동기화', value: 'Pro 필요 (월 $2.99, 연 $29.99)' },
      { label: '암호화', value: '노트별 암호는 Pro' },
      { label: '플랫폼', value: 'iOS·macOS' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['iOS', 'macOS'], openSource: false,
    pros: ['글쓰기에 집중되는 깔끔한 화면이에요.', '내 iCloud 계정으로 동기화돼서 별도 서버가 없어요.'],
    catch: ['동기화는 Pro가 있어야 해요. 무료로는 한 기기에서만 써요.', '안드로이드와 Windows는 지원하지 않아요.', 'Pro는 7일 체험 뒤 결제돼요.'],
    checked: '2026-11'
  },

  /* ───────── 오피스 ───────── */
  {
    id: 'libreoffice', name: 'LibreOffice', url: 'https://www.libreoffice.org/', group: 'office',
    summary: '광고도 가입도 없는 오픈소스 오피스, HWP 열기도 돼요',
    description: 'Writer, Calc, Impress를 갖춘 오픈소스 오피스 모음이에요. DOCX, XLSX, PPTX를 열고 저장해요. 한컴 HWP 파일도 불러올 수 있어서 한글이 없는 PC에서 내용을 확인할 때 쓸 만해요.',
    pricing: 'open-source', tags: ['오피스', '오픈소스', 'HWP 열기', '오프라인'],
    specs: [
      { label: '저장 위치', value: '로컬 파일' },
      { label: '동기화', value: '없음 (직접 클라우드 폴더 사용)' },
      { label: '암호화', value: 'ODF 문서 암호화, 파일별 비밀번호' },
      { label: 'HWP/DOCX', value: 'DOCX 읽기·쓰기, HWP는 불러오기만' },
      { label: '플랫폼', value: 'Win·Mac·Linux' },
      { label: '라이선스', value: 'MPL-2.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'MPL-2.0',
    pros: ['한국어 화면이 완성돼 있고 가입이나 광고가 없어요.', '파일 하나로 DOCX, PDF, ODF를 바꿔 저장해요.'],
    catch: ['HWP는 불러오기 위주라서 서식이 깨질 수 있고 HWP로 저장은 안 돼요.', '복잡한 DOCX는 Word와 레이아웃이 조금 다를 수 있어요.', '공동 편집은 기본으로 없어요.'],
    links: [{ label: '다운로드', url: 'https://www.libreoffice.org/download/download-libreoffice/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'onlyoffice-desktop', name: 'ONLYOFFICE Desktop Editors', url: 'https://www.onlyoffice.com/desktop', group: 'office',
    summary: 'MS 오피스와 닮은 화면, HWP·HWPX도 열어요',
    description: '리본 메뉴가 MS 오피스와 닮은 무료 데스크톱 오피스예요. DOCX, XLSX, PPTX 호환성이 좋고 HWP, HWPX 파일을 열어서 DOCX나 PDF로 저장할 수 있다고 공식 블로그가 밝혀요. 오프라인으로 쓰거나 ONLYOFFICE 서버, Nextcloud에 연결해서 공동 편집해요.',
    pricing: 'open-source', tags: ['오피스', '오픈소스', 'HWP 열기', 'MS 호환'],
    specs: [
      { label: '저장 위치', value: '로컬 (서버 연결은 선택)' },
      { label: '동기화', value: '무료 (직접 서버 연결 시)' },
      { label: '암호화', value: '문서 비밀번호 보호' },
      { label: 'HWP/DOCX', value: 'DOCX 읽기·쓰기, HWP·HWPX 열기' },
      { label: '플랫폼', value: 'Win·Mac·Linux' },
      { label: '라이선스', value: 'AGPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['MS 오피스에 익숙하면 적응이 거의 필요 없어요.', 'Nextcloud 같은 서버와 연결하면 같이 편집돼요.'],
    catch: ['한컴 서식이 복잡한 문서는 열었을 때 모양이 달라질 수 있어요.', '데스크톱 앱 자체에는 클라우드 저장소가 없어요.', '한국어 번역 품질은 LibreOffice보다 다듬어지지 않았어요.'],
    links: [{ label: 'HWP 여는 법', url: 'https://www.onlyoffice.com/blog/2025/02/how-to-open-hwp-and-hwpx-files' }],
    checked: '2026-11'
  },
  {
    id: 'collabora-code', name: 'Collabora Online (CODE)', url: 'https://www.collaboraonline.com/code/', group: 'office',
    summary: '내 서버에서 돌리는 LibreOffice 기반 웹 오피스',
    description: 'LibreOffice 엔진으로 만든 웹 오피스 서버의 무료 개발자판이에요. Nextcloud나 자체 서비스에 붙여서 브라우저에서 문서를 같이 편집해요. Docker로 올릴 수 있어서 홈서버나 소규모 팀에 맞아요.',
    pricing: 'open-source', tags: ['웹 오피스', '자체 호스팅', 'Docker', 'Nextcloud'],
    specs: [
      { label: '저장 위치', value: '연결한 저장소 (Nextcloud 등)' },
      { label: '동기화', value: '실시간 공동 편집' },
      { label: '암호화', value: '서버 설정에 따름 (E2EE 아님)' },
      { label: 'HWP/DOCX', value: 'DOCX 호환, HWP는 불러오기 수준' },
      { label: '플랫폼', value: 'Docker·Web' },
      { label: '라이선스', value: 'MPL-2.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'MPL-2.0',
    pros: ['Google Docs 같은 공동 편집을 내 서버에서 해요.', '데이터가 내 저장소를 떠나지 않아요.'],
    catch: ['CODE는 개발과 테스트용 배포판이라 상용 운영에는 Collabora의 유료 제품을 권해요.', '혼자 쓰는 용도로는 설정 부담이 커요. 서버 세팅이 필요해요.', '새 기능이 먼저 들어와서 간혹 버그가 있어요.'],
    links: [{ label: 'CODE와 정식판 차이', url: 'https://collaboraonline.com/case-studies/differences-between-code-and-collabora-online' }],
    checked: '2026-11'
  },
  {
    id: 'wps-office', name: 'WPS Office', url: 'https://www.wps.com/', group: 'office',
    summary: '무료로 설치, 광고가 붙고 일부 기능은 유료',
    description: 'Word, Excel, PowerPoint 비슷한 화면으로 DOCX, XLSX, PPTX를 열고 편집하는 무료 오피스예요. 윈도우, 맥, 리눅스, 모바일 모두 있고 PDF 도구도 들어 있어요. 무료 버전에는 광고가 나와요.',
    pricing: 'freemium', tags: ['오피스', '광고', 'MS 호환', '모바일'],
    specs: [
      { label: '저장 위치', value: '로컬 + WPS 클라우드' },
      { label: '동기화', value: 'WPS 계정으로 동기화' },
      { label: '암호화', value: '문서 비밀번호 보호' },
      { label: 'HWP/DOCX', value: 'DOCX 호환' },
      { label: '플랫폼', value: 'Win·Mac·Linux·iOS·Android' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: false,
    pros: ['MS 오피스와 비슷해서 적응이 쉽고 설치가 가벼워요.', '무료에서도 DOCX, XLSX, PPTX 편집이 돼요.'],
    catch: ['무료 버전에는 광고가 표시돼요.', 'PDF 편집, AI 같은 일부 기능은 유료예요.', '앱이 오픈소스가 아니고 개발사가 중국 회사예요.'],
    checked: '2026-11'
  },
  {
    id: 'office-web-free', name: 'Microsoft 365 웹 (무료)', url: 'https://www.microsoft365.com/', group: 'office',
    summary: 'MS 계정만 있으면 Word·Excel·PPT를 브라우저에서',
    description: '무료 Microsoft 계정으로 브라우저에서 Word, Excel, PowerPoint를 쓰는 웹 오피스예요. 모바일 앱에서도 무료로 쓸 수 있어요. 문서는 OneDrive에 저장되고 링크로 같이 편집해요.',
    pricing: 'freemium', tags: ['웹 오피스', 'MS', 'OneDrive', '공동 편집'],
    specs: [
      { label: '저장 위치', value: 'OneDrive 클라우드' },
      { label: '동기화', value: '무료 (OneDrive 용량 공유)' },
      { label: '암호화', value: '전송·저장 암호화 (E2EE 아님)' },
      { label: 'HWP/DOCX', value: 'DOCX 원본 호환, HWP 미지원' },
      { label: '플랫폼', value: 'Web·iOS·Android' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'iOS', 'Android'], openSource: false,
    pros: ['DOCX 서식이 가장 정확하게 보여요.', '설치 없이 브라우저만 있으면 돼요.'],
    catch: ['웹 버전이라 데스크톱 Office보다 기능이 적어요.', '무료 기능은 바뀔 수 있다고 Microsoft가 안내해요.', '앱 안 Copilot 등 AI 기능은 유료 구독에서 써요.'],
    checked: '2026-11'
  },
  {
    id: 'google-docs', name: 'Google 문서·스프레드시트', url: 'https://docs.google.com/', group: 'office',
    summary: '링크로 같이 쓰는 웹 오피스, 15GB를 구글 서비스가 나눠 써요',
    description: 'Gmail 계정만 있으면 쓰는 웹 문서, 스프레드시트, 프레젠테이션이에요. 여러 명이 동시에 편집하고 변경 기록이 자동으로 남아요. DOCX와 XLSX를 올려서 편집하거나 내려받을 수 있어요.',
    pricing: 'free', tags: ['웹 오피스', '공동 편집', '구글', '한국어'],
    specs: [
      { label: '저장 위치', value: 'Google Drive 클라우드' },
      { label: '동기화', value: '무료 (15GB를 Gmail·Drive와 공유)' },
      { label: '암호화', value: '전송·저장 암호화 (E2EE 아님)' },
      { label: 'HWP/DOCX', value: 'DOCX 가져오기·내보내기, HWP 미지원' },
      { label: '플랫폼', value: 'Web·iOS·Android' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'iOS', 'Android'], openSource: false,
    pros: ['동시 편집과 댓글, 변경 기록이 자연스러워요.', '한국에서 제일 흔히 쓰는 공유 방식이라 상대가 따로 설치하지 않아요.'],
    catch: ['문서가 구글 서버에 올라가고 종단간 암호화는 아니에요.', '복잡한 DOCX는 서식이 달라질 수 있어요.', '무료 15GB를 Gmail, 사진과 같이 써요.'],
    checked: '2026-11'
  },
  {
    id: 'hancom-docs', name: '한컴독스', url: 'https://www.hancomdocs.com/ko/plans', group: 'office',
    summary: 'HWP를 웹과 모바일에서 무료로 편집, PC 앱은 읽기만',
    description: '한컴오피스를 웹과 모바일에서 쓰는 서비스예요. 무료 요금제(₩0)는 저장 공간 2GB에 웹, 안드로이드, iOS 편집이 되고 PC용 한컴오피스는 뷰어로만 열려요. PC에 설치한 한글로 편집하려면 개인용(연 결제 기준 월 ₩4,084)이 필요해요.',
    pricing: 'freemium', tags: ['HWP', '한컴', '웹 오피스', '한국어'],
    specs: [
      { label: '저장 위치', value: '한컴독스 클라우드 2GB' },
      { label: '동기화', value: '무료 (웹·모바일)' },
      { label: '암호화', value: '공개하지 않아요' },
      { label: 'HWP/DOCX', value: 'HWP 편집 (웹·모바일), DOCX 호환' },
      { label: '플랫폼', value: 'Web·iOS·Android·Win·Mac(뷰어)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'iOS', 'Android', 'Windows', 'macOS'], openSource: false,
    pros: ['HWP 원본을 설치 없이 웹과 모바일에서 편집해요.', '링크 공유와 댓글, 다른 사람과 같이 편집이 무료에서도 돼요.'],
    catch: ['무료에서 Windows와 Mac의 한컴오피스는 읽기만 돼요.', '무료에는 체험용 폰트 10종만 있고 광고 제거도 유료예요.', '무료는 AI 기능과 PC 연결 기기가 없어요.'],
    featured: true, checked: '2026-11'
  },

  /* ───────── 협업·화이트보드 ───────── */
  {
    id: 'cryptpad', name: 'CryptPad', url: 'https://cryptpad.org/', group: 'collab',
    summary: '서버도 못 읽는 E2EE 문서, 시트, 화이트보드 공동 편집',
    description: '문서, 스프레드시트, 슬라이드, 화이트보드, 칸반을 종단간 암호화로 같이 편집하는 오픈소스 서비스예요. 공개 인스턴스에서 무료 계정을 만들거나 직접 서버를 세워서 써요. 링크를 아는 사람만 열 수 있고, 가입 없이 임시로 쓰는 것도 돼요.',
    pricing: 'open-source', tags: ['E2EE', '공동 편집', '오픈소스', '자체 호스팅'],
    specs: [
      { label: '저장 위치', value: '인스턴스 서버 (암호화 상태)' },
      { label: '동기화', value: '무료 (인스턴스 정책에 따름)' },
      { label: '암호화', value: 'E2EE (서버는 내용 못 봄)' },
      { label: 'HWP/DOCX', value: 'DOCX 가져오기·내보내기 일부' },
      { label: '플랫폼', value: 'Web·Docker' },
      { label: '라이선스', value: 'AGPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker'], openSource: true, license: 'AGPL-3.0',
    pros: ['가입 없이 링크만 만들어 협업할 수 있어요.', '서비스 운영자에게도 문서 내용이 안 보여요.'],
    catch: ['저장 용량은 인스턴스마다 달라요. 공식 cryptpad.fr 유료는 월 €5부터예요.', '비밀번호나 키를 잃으면 복구할 수 없어요.', 'MS 오피스만큼 서식 기능이 풍부하지 않아요.'],
    links: [{ label: '공개 인스턴스 목록', url: 'https://cryptpad.org/pricing' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'excalidraw', name: 'Excalidraw', url: 'https://excalidraw.com/', group: 'collab',
    summary: '손그림 느낌 화이트보드, 가입 없이 바로 열어요',
    description: '가입 없이 브라우저에서 바로 쓰는 손그림 스타일 화이트보드예요. 도형과 화살표, 글을 빠르게 그리고 링크로 실시간 공동 작업을 해요. 협업 링크는 종단간 암호화예요.',
    pricing: 'open-source', tags: ['화이트보드', '다이어그램', '오픈소스', '실시간 협업'],
    specs: [
      { label: '저장 위치', value: '브라우저 로컬 / 파일' },
      { label: '동기화', value: '협업 링크로 실시간 (E2EE)' },
      { label: '암호화', value: '공유 링크 E2EE' },
      { label: '플랫폼', value: 'Web (PWA)' },
      { label: '라이선스', value: 'MIT' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker'], openSource: true, license: 'MIT',
    pros: ['가입도 설치도 없이 열자마자 그려요.', 'PNG, SVG로 내보내거나 .excalidraw 파일로 저장해요.'],
    catch: ['브라우저에 임시 저장돼서 파일로 따로 저장해 두는 게 안전해요.', '영구 클라우드 저장과 팀 기능은 유료 Excalidraw+에서 해요.', '정밀한 도식보다 스케치용이에요.'],
    links: [{ label: 'GitHub', url: 'https://github.com/excalidraw/excalidraw' }],
    checked: '2026-11'
  },
  {
    id: 'tldraw', name: 'tldraw', url: 'https://tldraw.dev/pricing', group: 'collab',
    summary: '무한 캔버스 화이트보드, SDK는 상업 라이선스 필요',
    description: '무한 캔버스에 도형과 손글씨를 그리는 화이트보드예요. 웹 앱(tldraw.com)은 바로 쓰고, 개발자용 SDK는 자기 앱에 캔버스를 넣을 때 써요. 개인이 쓰는 데는 부담이 없지만 SDK를 상용으로 쓰려면 라이선스를 사야 해요.',
    pricing: 'freemium', tags: ['화이트보드', '무한 캔버스', 'SDK', '실시간 협업'],
    specs: [
      { label: '저장 위치', value: '로컬 / tldraw 클라우드' },
      { label: '동기화', value: '웹 앱 실시간 공유' },
      { label: 'SDK 체험', value: '100일 무료 체험 키' },
      { label: '플랫폼', value: 'Web' },
      { label: '라이선스', value: 'tldraw 라이선스 (OSS 아님)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['캔버스가 부드럽고 손글씨와 도형 입력이 빨라요.', '개인 프로젝트에는 무료 hobby 라이선스를 신청해요.'],
    catch: ['SDK는 상업 사용 시 유료이고 가격은 문의해야 해요.', '무료 hobby 라이선스는 비상업용이고 워터마크가 붙어요.', '2025년부터 SDK 라이선스가 바뀌어서 예전 글은 안 맞을 수 있어요.'],
    links: [{ label: '웹 앱', url: 'https://www.tldraw.com/' }],
    checked: '2026-11'
  },
  {
    id: 'drawio', name: 'draw.io (diagrams.net)', url: 'https://www.drawio.com/', group: 'collab',
    summary: '플로우차트와 구성도를 무료로, 파일은 내 곳에 저장',
    description: '플로우차트, UML, 네트워크 구성도를 그리는 무료 다이어그램 도구예요. 브라우저에서 열거나 데스크톱 앱을 설치해서 써요. 파일은 내 기기, Google Drive, OneDrive, GitHub 등 원하는 곳에 저장하고 서버에 올리지 않아요.',
    pricing: 'open-source', tags: ['다이어그램', '오픈소스', '오프라인', '플로우차트'],
    specs: [
      { label: '저장 위치', value: '로컬 / Drive / OneDrive / GitHub' },
      { label: '동기화', value: '연결한 클라우드 기준' },
      { label: '암호화', value: '서버에 저장하지 않음' },
      { label: '플랫폼', value: 'Web·Win·Mac·Linux' },
      { label: '라이선스', value: 'Apache-2.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'Docker'], openSource: true, license: 'Apache-2.0',
    pros: ['가입과 광고가 없고 템플릿과 도형 라이브러리가 풍부해요.', 'PNG, SVG, PDF와 Visio 형식으로 내보내요.'],
    catch: ['화면이 구식이라 손그림 느낌의 빠른 스케치에는 불편해요.', '실시간 공동 편집은 Drive나 OneDrive 같은 연동 저장소에 의존해요.', '화이트보드보다 정리된 도식용이에요.'],
    links: [{ label: '데스크톱 앱', url: 'https://github.com/jgraph/drawio-desktop/releases' }],
    checked: '2026-11'
  },
  {
    id: 'etherpad', name: 'Etherpad', url: 'https://etherpad.org/', group: 'collab',
    summary: '가입 없이 링크로 같이 쓰는 텍스트 패드',
    description: '여러 사람이 한 줄씩 동시에 쓰는 오픈소스 실시간 텍스트 편집기예요. 계정 없이 주소만 공유하면 되고, 작성자별로 색이 달라요. 공개 인스턴스에서 바로 쓰거나 Docker로 직접 세워요.',
    pricing: 'open-source', tags: ['실시간 편집', '오픈소스', '자체 호스팅', '가입 불필요'],
    specs: [
      { label: '저장 위치', value: '인스턴스 서버' },
      { label: '동기화', value: '실시간 공동 편집' },
      { label: '암호화', value: 'HTTPS만 (E2EE 아님)' },
      { label: '플랫폼', value: 'Web·Docker' },
      { label: '라이선스', value: 'Apache-2.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['설치와 가입이 필요 없어서 회의 메모를 빠르게 공유해요.', '변경 이력을 타임라인으로 되돌려 봐요.'],
    catch: ['서식이 단순한 텍스트 위주예요.', '공개 인스턴스는 운영자가 서버를 볼 수 있고 주소만 알면 누구나 열어요.', '파일 이름이 곧 주소라 민감한 내용은 올리지 않는 게 좋아요.'],
    links: [{ label: 'GitHub', url: 'https://github.com/ether/etherpad-lite' }],
    checked: '2026-11'
  },
  {
    id: 'miro-free', name: 'Miro (Free)', url: 'https://miro.com/pricing/', group: 'collab',
    summary: '무료는 편집 가능한 보드 3개까지',
    description: '무한 캔버스에 포스트잇, 마인드맵, 다이어그램을 붙이는 온라인 화이트보드예요. 무료 요금제는 보드를 얼마든지 만들 수 있지만 편집할 수 있는 건 최근 3개뿐이에요. 템플릿이 7,000개 이상이라 워크숍이나 브레인스토밍에 많이 써요.',
    pricing: 'freemium', tags: ['화이트보드', '브레인스토밍', '템플릿', '협업'],
    specs: [
      { label: '저장 위치', value: 'Miro 클라우드' },
      { label: '무료 보드', value: '편집 가능 3개' },
      { label: '암호화', value: '전송·저장 암호화 (E2EE 아님)' },
      { label: '플랫폼', value: 'Web·Win·Mac·iOS·Android' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'iOS', 'Android'], openSource: false,
    pros: ['템플릿이 많고 팀원 초대가 쉬워요.', '문서, 표, 칸반 같은 형식도 캔버스에서 써요.'],
    catch: ['보드를 4개째 만들면 가장 오래된 보드가 읽기 전용이 돼요.', '무료에서는 일부 협업과 고급 기능이 막혀 있어요.', '데이터가 Miro 서버에 있어서 민감한 내용에는 맞지 않아요.'],
    checked: '2026-11'
  }
]);
