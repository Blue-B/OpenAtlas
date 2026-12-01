OpenAtlas.add('creative', [
  {
    id: 'affinity-free', name: 'Affinity (Canva)', url: 'https://www.affinity.studio/', group: 'design',
    summary: '포토샵·일러스트레이터 대신, 이제는 무료 앱 하나',
    description: '벡터, 사진 편집, 페이지 레이아웃을 앱 하나에서 하는 전문가용 디자인 도구예요. 2025년 10월 Canva가 개인 사용자에게 무료로 풀었어요. PSD, AI, IDML 같은 파일을 레이어째 열 수 있어서 어도비에서 갈아타기 좋아요.',
    pricing: 'free', tags: ['포토샵 대안', '벡터', '레이아웃', '데스크톱'],
    specs: [
      { label: '대체 대상', value: 'Photoshop, Illustrator, InDesign' },
      { label: '플랫폼', value: 'Windows, macOS, iPad' },
      { label: '무료 범위', value: '개인 사용자 전체 기능' },
      { label: '필요 계정', value: 'Canva 계정 (무료 가능)' },
      { label: '파일', value: '.af, PSD·AI·IDML 열기' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'iOS'], openSource: false,
    pros: ['벡터, 픽셀, 레이아웃을 한 파일 안에서 오가며 작업해요.', '구독료 없이 전문가용 기능을 다 쓸 수 있어요.'],
    catch: ['Canva 계정으로 로그인해야 하고, 로그인하면 Affinity 추가 약관에 동의하는 거예요.', 'Generative Fill 같은 AI 도구는 Canva 유료 플랜에서만 열려요.', 'Linux 버전은 없어요.'],
    links: [{ label: 'Canva 계정으로 쓰는 방법', url: 'https://www.canva.com/help/free-affinity-access/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'gimp', name: 'GIMP', url: 'https://www.gimp.org/', group: 'image',
    summary: '포토샵 대신 쓰는 대표 오픈소스 이미지 편집기',
    description: '레이어, 마스크, 필터, 곡선 보정까지 되는 사진 편집기예요. 2026년 3월에 나온 3.2부터 벡터 레이어와 링크 레이어가 들어가서 쓰임새가 넓어졌어요. 포토샵 구독을 끊고 싶은 사람이 가장 먼저 살펴볼 만해요.',
    pricing: 'open-source', tags: ['포토샵 대안', '사진 편집', '레이어', '플러그인'],
    specs: [
      { label: '대체 대상', value: 'Photoshop' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '무료 범위', value: '전체 기능, 상업적 이용 가능' },
      { label: '최신', value: '3.2 (2026-03 출시)' },
      { label: '라이선스', value: 'GPL-3.0+' },
      { label: '한국어', value: 'UI 지원' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-3.0+',
    pros: ['가입도 광고도 없고 결과물을 상업적으로 써도 돼요.', '플러그인과 스크립트로 기능을 늘릴 수 있어요.'],
    catch: ['PSD는 열 수 있지만 조정 레이어 같은 일부 기능은 그대로 유지되지 않아요.', 'CMYK 작업은 기본으로 지원하지 않아서 인쇄용 작업에는 불편해요.'],
    featured: true, checked: '2026-11'
  },
  {
    id: 'davinci-resolve', name: 'DaVinci Resolve (무료 버전)', url: 'https://www.blackmagicdesign.com/products/davinciresolve', group: 'video',
    summary: '프리미어 대신 쓰는 편집·색보정·Fusion·오디오 올인원',
    description: '영상 편집, 색 보정, 이펙트(Fusion), 오디오(Fairlight)가 한 프로그램에 다 있어요. 무료 버전도 체험판이 아니라서 기간 제한이나 일반 워터마크가 없어요. 영화와 방송에서 쓰는 색보정 도구를 공짜로 쓰는 셈이에요.',
    pricing: 'freemium', tags: ['프리미어 대안', '색보정', '영상 편집', 'Fusion'],
    specs: [
      { label: '대체 대상', value: 'Premiere Pro' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '무료 범위', value: '내보내기 최대 UHD 4K, 60fps' },
      { label: 'Studio', value: '$295 (영구 라이선스)' },
      { label: 'GPU', value: '무료는 1개만 사용' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: false,
    pros: ['기간 제한 없이 편집, 색보정, 사운드까지 한 번에 해요.', '색보정 기능만큼은 유료 편집기보다 낫다는 평이 많아요.'],
    catch: ['무료 버전은 AI 노이즈 제거, Magic Mask 같은 Studio 기능이 빠져 있고, 쓰면 미리보기에 워터마크가 나와요.', '사양이 낮은 PC에서는 무거워요. GPU와 RAM이 넉넉해야 해요.', 'H.264·H.265 하드웨어 디코딩 등 일부 코덱 지원이 무료에서는 제한돼요.'],
    featured: true, checked: '2026-11'
  },
  {
    id: 'blender', name: 'Blender', url: 'https://www.blender.org/', group: '3d',
    summary: '모델링·애니메이션·렌더링까지 되는 무료 3D 스위트',
    description: '3D 모델링, 조각, 리깅, 애니메이션, 시뮬레이션, 렌더링, 영상 편집까지 다 들어 있는 프로그램이에요. 마야나 3ds Max가 하는 일의 대부분을 하고, 영화와 게임 제작에도 쓰여요. 결과물을 상업적으로 써도 돼요.',
    pricing: 'open-source', tags: ['3D 모델링', '애니메이션', '렌더링', '조각'],
    specs: [
      { label: '대체 대상', value: 'Maya, 3ds Max, Cinema 4D' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '무료 범위', value: '전체 기능, 상업적 이용 가능' },
      { label: '라이선스', value: 'GPL' },
      { label: '한국어', value: 'UI 지원' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL',
    pros: ['모델링부터 렌더링까지 하나로 끝나고 애드온도 많아요.', '튜토리얼과 커뮤니티 자료가 가장 풍부해요.'],
    catch: ['기능이 많아서 처음에는 화면이 압도적이에요.', '렌더링이 무거워서 GPU가 좋아야 편해요.'],
    featured: true, checked: '2026-11'
  },
  {
    id: 'penpot', name: 'Penpot', url: 'https://penpot.app/pricing', group: 'design',
    summary: '피그마 대신 쓰는 오픈소스 UI 디자인 도구',
    description: '브라우저에서 돌아가는 UI/UX 디자인 도구예요. 피그마처럼 컴포넌트, 오토 레이아웃, 프로토타입, 실시간 협업이 되고 CSS Grid·Flex 레이아웃도 그대로 써요. 직접 서버에 올려 쓸 수도 있어서 디자인 파일을 내 손에 두고 싶은 팀에 좋아요.',
    pricing: 'open-source', tags: ['피그마 대안', 'UI/UX', '자체 호스팅', '협업'],
    specs: [
      { label: '대체 대상', value: 'Figma' },
      { label: '플랫폼', value: '웹, 셀프 호스팅' },
      { label: '무료 범위', value: '팀원 8명, 저장 10 GB' },
      { label: '버전 기록', value: '7일 (무료 클라우드)' },
      { label: '라이선스', value: 'MPL-2.0' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Docker'], openSource: true, license: 'MPL-2.0',
    pros: ['무료 클라우드 플랜에도 기능 제한이 없다고 공식 가격표에 적혀 있어요.', '내 서버에 올려 쓰면 인원과 저장 공간 제한이 없어요.', '피그마 파일을 옮겨 오는 도구와 플러그인이 있어요.'],
    catch: ['무료 클라우드는 팀원 8명, 저장 10 GB, 버전 기록 7일까지예요.', '플러그인과 커뮤니티 자료는 피그마보다 훨씬 적어요.', '한국어 UI는 지원하지 않아요.'],
    links: [{ label: '셀프 호스팅 안내', url: 'https://penpot.app/pricing/self-host' }],
    checked: '2026-11'
  },
  {
    id: 'figma-starter', name: 'Figma Starter', url: 'https://www.figma.com/pricing/', group: 'design',
    summary: '개인 초안은 무제한, 공유 파일은 3개까지',
    description: '업계 표준에 가까운 UI 디자인 도구의 무료 플랜이에요. 혼자 쓰는 초안(Drafts)은 개수 제한이 없고, 팀과 같이 편집하는 파일에만 개수 제한이 걸려요. 포트폴리오나 개인 프로젝트를 만드는 데는 충분해요.',
    pricing: 'freemium', tags: ['UI/UX', '협업', '프로토타입', '웹'],
    specs: [
      { label: '대체 대상', value: 'Sketch, Adobe XD 후속' },
      { label: '플랫폼', value: '웹, Windows, macOS' },
      { label: '무료 범위', value: '초안 무제한, 공유 파일 3개' },
      { label: 'AI 크레딧', value: '하루 150, 월 500' },
      { label: '한국어', value: 'UI 지원' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS'], openSource: false,
    pros: ['초안은 개수 제한 없이 마음껏 만들 수 있어요.', '템플릿, UI 킷, 커뮤니티 플러그인이 가장 많아요.'],
    catch: ['팀 공유 파일은 3개까지라 프로젝트가 늘면 정리가 필요해요.', 'Dev Mode와 팀 라이브러리는 유료 플랜(Professional 월 $16부터)에서만 써요.', '파일이 Figma 서버에 있어서 오프라인 작업이 어려워요.'],
    checked: '2026-11'
  },
  {
    id: 'canva-free', name: 'Canva Free', url: 'https://www.canva.com/pricing/', group: 'design',
    summary: '템플릿 160만 개로 카드뉴스·발표자료 뚝딱',
    description: '드래그 앤 드롭으로 만드는 웹 디자인 도구예요. 포스터, 카드뉴스, 발표 자료, 썸네일 같은 걸 템플릿에서 시작해 빠르게 만들 수 있어요. 디자인 지식이 없는 사람이 파워포인트와 포토샵 대신 쓰기 좋아요.',
    pricing: 'freemium', tags: ['템플릿', '카드뉴스', '발표자료', '웹'],
    specs: [
      { label: '대체 대상', value: 'PowerPoint, 미리캔버스 류' },
      { label: '플랫폼', value: '웹, Windows, macOS, iOS, Android' },
      { label: '무료 범위', value: '템플릿 160만+, 저장 5 GB' },
      { label: '브랜드 킷', value: '1개 (색상 3개)' },
      { label: '한국어', value: 'UI 지원' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'iOS', 'Android'], openSource: false,
    pros: ['템플릿과 소재가 많아서 빈 화면에서 시작하지 않아도 돼요.', '무료 계정으로 Affinity 앱도 같이 쓸 수 있어요.'],
    catch: ['프리미엄 소재와 템플릿은 Pro(월 $18)에서만 쓸 수 있어요.', 'AI 기능은 무료 계정에서 한도가 작아요.', '인쇄용 CMYK 내보내기는 유료예요.'],
    checked: '2026-11'
  },
  {
    id: 'framer-free', name: 'Framer (무료 플랜)', url: 'https://www.framer.com/pricing', group: 'design',
    summary: '디자인한 그대로 웹사이트로 게시하는 도구',
    description: '피그마처럼 화면을 디자인하면 그대로 실제 웹사이트로 게시되는 도구예요. 무료 플랜은 framer.website 주소로 사이트를 올릴 수 있어서 포트폴리오나 랜딩 페이지를 시험해 보기 좋아요.',
    pricing: 'freemium', tags: ['웹사이트', '노코드', '포트폴리오', '랜딩 페이지'],
    specs: [
      { label: '대체 대상', value: 'Webflow, Wix 류' },
      { label: '플랫폼', value: '웹' },
      { label: '무료 범위', value: '1,000 페이지, CMS 컬렉션 10개' },
      { label: '게시 주소', value: 'framer.website 서브도메인' },
      { label: '파일 업로드', value: '5 MB' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['코드 없이 애니메이션이 들어간 사이트를 만들 수 있어요.', '카드 없이 가입하고 바로 게시까지 해 볼 수 있어요.'],
    catch: ['무료 사이트에는 Framer 배지가 붙고 개인 도메인을 연결할 수 없어요.', 'Framer가 무료 플랜을 비영리 용도에 맞는 플랜이라고 안내해요.'],
    checked: '2026-11'
  },
  {
    id: 'krita', name: 'Krita', url: 'https://krita.org/', group: 'image',
    summary: '일러스트·웹툰 그리기에 맞춘 무료 페인팅 앱',
    description: 'KDE 재단이 만드는 디지털 페인팅 프로그램이에요. 브러시 엔진, 손떨림 보정, 애니메이션 타임라인까지 있어서 클립 스튜디오 대신 쓰는 사람이 많아요. 사진 편집보다 그림 그리기에 맞춰져 있어요.',
    pricing: 'open-source', tags: ['일러스트', '웹툰', '브러시', '애니메이션'],
    specs: [
      { label: '대체 대상', value: 'Clip Studio Paint, Photoshop 그림용' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '무료 범위', value: '전체 기능, 상업적 이용 가능' },
      { label: '라이선스', value: 'GPL-3.0' },
      { label: '한국어', value: 'UI 지원' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['브러시 종류가 많고 필압, 기울기 같은 펜 태블릿 기능을 잘 받아요.', '가입 없이 설치하고 바로 그릴 수 있어요.'],
    catch: ['Windows 스토어와 Steam 버전은 유료로 팔지만 같은 프로그램이에요. 공식 사이트에서 받으면 무료예요.', '사진 보정 도구는 GIMP보다 약해요.'],
    checked: '2026-11'
  },
  {
    id: 'inkscape', name: 'Inkscape', url: 'https://inkscape.org/', group: 'image',
    summary: '일러스트레이터 대신 쓰는 오픈소스 벡터 편집기',
    description: '로고, 아이콘, 일러스트처럼 확대해도 깨지지 않는 벡터 그래픽을 만드는 프로그램이에요. SVG가 기본 파일 형식이라 웹 작업에 잘 맞아요. 레이저 커팅이나 자수 같은 제작 작업에도 많이 써요.',
    pricing: 'open-source', tags: ['일러스트레이터 대안', '벡터', 'SVG', '로고'],
    specs: [
      { label: '대체 대상', value: 'Adobe Illustrator' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '무료 범위', value: '전체 기능, 상업적 이용 가능' },
      { label: '기본 형식', value: 'SVG' },
      { label: '라이선스', value: 'GPL' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL',
    pros: ['SVG를 그대로 저장하고 열어서 웹과 궁합이 좋아요.', '확장 기능과 가져오기·내보내기 형식이 다양해요.'],
    catch: ['AI 파일은 열 수 있지만 복잡한 파일은 깨질 수 있어요.', 'CMYK 인쇄 작업은 기본 지원이 부족해요.'],
    checked: '2026-11'
  },
  {
    id: 'photopea', name: 'Photopea', url: 'https://www.photopea.com/', group: 'image',
    summary: '설치 없이 PSD를 여는 웹 포토샵',
    description: '브라우저에서 바로 열리는 포토샵 비슷한 편집기예요. PSD, XD, Sketch, RAW 같은 파일을 레이어째 열고 편집해요. 급하게 남의 PSD를 열어 봐야 하는 일에 아주 편해요.',
    pricing: 'freemium', tags: ['웹', 'PSD', '포토샵 대안', '설치 불필요'],
    specs: [
      { label: '대체 대상', value: 'Photoshop (간단 작업)' },
      { label: '플랫폼', value: '웹 브라우저' },
      { label: '무료 범위', value: '전체 기능, 광고 표시' },
      { label: '광고 제거', value: 'Premium 월 $5 안팎' },
      { label: '한국어', value: 'UI 지원' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web'], openSource: false,
    pros: ['가입이나 설치 없이 열어서 바로 작업해요.', '파일이 서버로 올라가지 않고 브라우저 안에서 처리돼요.'],
    catch: ['화면 옆에 광고가 계속 떠요.', '오프라인에서는 쓸 수 없고, 아주 큰 파일은 브라우저가 느려져요.', '프린트용 CMYK 작업은 한계가 있어요.'],
    checked: '2026-11'
  },
  {
    id: 'darktable', name: 'darktable', url: 'https://www.darktable.org/', group: 'image',
    summary: '라이트룸 대신 쓰는 오픈소스 RAW 현상 도구',
    description: 'RAW 사진을 현상하고 관리하는 프로그램이에요. 비파괴 편집, 마스크, 색 보정 모듈이 있어서 라이트룸이 하는 일을 대부분 해요. 카메라 RAW를 찍는 사람이 구독 없이 쓸 수 있는 대안이에요.',
    pricing: 'open-source', tags: ['RAW', '라이트룸 대안', '사진 현상', '비파괴 편집'],
    specs: [
      { label: '대체 대상', value: 'Adobe Lightroom' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '무료 범위', value: '전체 기능, 상업적 이용 가능' },
      { label: '라이선스', value: 'GPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['비파괴 편집이라 원본은 그대로 두고 설정만 저장해요.', '색 보정과 마스크 기능이 세밀해요.'],
    catch: ['모듈이 많아서 처음 배울 때 진입 장벽이 높아요.', '클라우드 동기화나 모바일 앱은 없어요.'],
    checked: '2026-11'
  },
  {
    id: 'paint-net', name: 'Paint.NET', url: 'https://www.getpaint.net/', group: 'image',
    summary: '그림판보다 한 단계 위, 가볍고 빠른 Windows 편집기',
    description: '윈도우 기본 그림판보다 훨씬 많은 걸 하면서도 가벼운 이미지 편집기예요. 레이어, 효과, 플러그인이 있고 실행이 빨라요. GIMP가 부담스러운 사람이 간단한 편집용으로 쓰기 좋아요.',
    pricing: 'free', tags: ['Windows', '가벼움', '간단 편집', '레이어'],
    specs: [
      { label: '대체 대상', value: '그림판 상위, 간단한 Photoshop' },
      { label: '플랫폼', value: 'Windows' },
      { label: '무료 범위', value: '공식 사이트 다운로드는 무료' },
      { label: '라이선스', value: '프리웨어 (오픈소스 아님)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows'], openSource: false,
    pros: ['실행이 빠르고 인터페이스가 단순해서 금방 익혀요.', '플러그인을 추가해서 기능을 늘릴 수 있어요.'],
    catch: ['Windows 전용이에요.', 'Microsoft Store 버전은 유료예요. 공식 사이트에서 받으면 무료예요.', '벡터 편집이나 RAW 현상은 못 해요.'],
    checked: '2026-11'
  },
  {
    id: 'medibang-paint', name: 'MediBang Paint', url: 'https://medibangpaint.com/', group: 'image',
    summary: '만화·웹툰용 무료 페인트 앱, 모바일과 PC 모두',
    description: '일본 MediBang이 만든 만화·일러스트 그리기 앱이에요. 컷 나누기, 말풍선, 스크린톤 같은 만화 도구가 기본이고, 태블릿과 PC에서 같은 파일을 이어서 그릴 수 있어요.',
    pricing: 'freemium', tags: ['웹툰', '만화', '일러스트', '모바일'],
    specs: [
      { label: '대체 대상', value: 'Clip Studio Paint (입문용)' },
      { label: '플랫폼', value: 'Windows, macOS, iOS, Android' },
      { label: '무료 범위', value: '기본 기능 무료' },
      { label: '유료', value: 'MediBang Premium (브러시 600+, 광고 제거)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'iOS', 'Android'], openSource: false,
    pros: ['만화 제작에 필요한 컷, 말풍선, 톤 도구가 기본이에요.', '스마트폰과 PC에서 파일을 이어서 작업해요.'],
    catch: ['브러시 600여 종과 일부 기능은 Premium에서만 써요.', 'Premium은 월 단위와 연 단위 구독이고 가격은 용량 단계에 따라 달라요.'],
    checked: '2026-11'
  },
  {
    id: 'upscayl', name: 'Upscayl', url: 'https://upscayl.org/', group: 'image',
    summary: '내 컴퓨터에서 돌리는 AI 이미지 확대 도구',
    description: '저해상도 사진을 AI로 키워 주는 데스크톱 앱이에요. 이미지가 내 컴퓨터 밖으로 나가지 않고, 모델을 골라서 2배, 4배로 확대해요. 오래된 사진이나 작은 소스 이미지를 키울 때 써요.',
    pricing: 'open-source', tags: ['AI 업스케일', '로컬', '사진 복원', '오프라인'],
    specs: [
      { label: '대체 대상', value: 'Topaz Gigapixel, 웹 업스케일러' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '무료 범위', value: '데스크톱 앱 전체 기능' },
      { label: '라이선스', value: 'AGPL-3.0' },
      { label: '요구 사양', value: 'Vulkan 지원 GPU' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['사진이 서버에 올라가지 않아서 개인 사진도 안심하고 써요.', '여러 장을 한 번에 처리할 수 있어요.'],
    catch: ['GPU가 약하면 한 장에 한참 걸려요.', '홈페이지에 새로 생긴 Upscayl Cloud는 별도 유료 서비스예요.'],
    checked: '2026-11'
  },
  {
    id: 'kdenlive', name: 'Kdenlive', url: 'https://kdenlive.org/', group: 'video',
    summary: '워터마크 없는 오픈소스 멀티트랙 영상 편집기',
    description: 'KDE가 만드는 영상 편집기예요. 멀티트랙 타임라인, 키프레임, 프록시 편집, 자막 도구가 있어요. 가입이나 워터마크 없이 쓸 수 있고, 리눅스에서 특히 많이 써요.',
    pricing: 'open-source', tags: ['영상 편집', '멀티트랙', '프록시', '자막'],
    specs: [
      { label: '대체 대상', value: 'Premiere Pro, Final Cut Pro' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '무료 범위', value: '전체 기능, 워터마크 없음' },
      { label: '라이선스', value: 'GPL-3.0+' },
      { label: '한국어', value: 'UI 지원' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-3.0+',
    pros: ['프록시 편집으로 4K 소스도 가벼운 PC에서 다뤄요.', '내보내기에 워터마크도 제한도 없어요.'],
    catch: ['Windows와 macOS 버전은 리눅스보다 안정성이 떨어진다는 사용자 후기가 많아요.', '색보정은 DaVinci Resolve만큼 깊지 않아요.'],
    checked: '2026-11'
  },
  {
    id: 'shotcut', name: 'Shotcut', url: 'https://shotcut.org/', group: 'video',
    summary: '설치 없이 쓰는 포터블 오픈소스 영상 편집기',
    description: '가볍고 구조가 단순한 영상 편집기예요. 다양한 포맷을 변환 없이 바로 편집하고, 필터와 전환 효과가 풍부해요. 압축만 풀면 쓸 수 있는 포터블 버전이 있어서 설치가 싫을 때 좋아요.',
    pricing: 'open-source', tags: ['영상 편집', '포터블', '필터', '가벼움'],
    specs: [
      { label: '대체 대상', value: 'Premiere Elements, 곰믹스 류' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '무료 범위', value: '전체 기능, 워터마크 없음' },
      { label: '라이선스', value: 'GPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['포맷 변환 없이 여러 종류의 영상을 같은 타임라인에 올려요.', '필터와 비디오 효과가 많아요.'],
    catch: ['인터페이스가 투박해서 처음에는 헤맬 수 있어요.', '트랙과 키프레임 조작은 Kdenlive보다 번거로워요.'],
    checked: '2026-11'
  },
  {
    id: 'openshot', name: 'OpenShot', url: 'https://www.openshot.org/', group: 'video',
    summary: '입문자용으로 가장 쉬운 오픈소스 편집기',
    description: '자르고 붙이고 자막을 넣는 기본 편집에 집중한 영상 편집기예요. 화면이 단순해서 영상 편집이 처음인 사람이 익히기 쉬워요. 간단한 홍보 영상이나 학교 과제용으로 적당해요.',
    pricing: 'open-source', tags: ['영상 편집', '입문', '자막', '간단'],
    specs: [
      { label: '대체 대상', value: 'Windows 영상 편집기, iMovie' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '무료 범위', value: '전체 기능, 워터마크 없음' },
      { label: '라이선스', value: 'GPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['화면이 단순해서 설명서 없이도 쓸 수 있어요.', '3D 제목 효과와 애니메이션 템플릿이 들어 있어요.'],
    catch: ['긴 프로젝트나 4K 소스에서는 버벅이거나 멈추는 경우가 있어요.', '색보정과 오디오 편집은 기본 수준이에요.'],
    checked: '2026-11'
  },
  {
    id: 'capcut', name: 'CapCut', url: 'https://www.capcut.com/', group: 'video',
    summary: '숏폼 편집이 쉽지만, 약관과 유료 템플릿은 알고 쓰기',
    description: '틱톡을 만든 ByteDance의 영상 편집 앱이에요. 자동 자막, 템플릿, 효과가 많아서 숏폼과 릴스 만들기에 편해요. 웹, 데스크톱, 모바일에서 다 돼요. 무료로 쓸 수 있는 범위가 어디까지인지 알고 쓰면 좋아요.',
    pricing: 'freemium', tags: ['숏폼', '자동 자막', '템플릿', 'ByteDance'],
    specs: [
      { label: '대체 대상', value: 'Premiere Rush, VLLO 류' },
      { label: '플랫폼', value: 'Windows, macOS, iOS, Android, 웹' },
      { label: '무료 범위', value: '기본 편집, 무료 템플릿' },
      { label: 'Pro', value: '월 $19.99' },
      { label: '한국어', value: 'UI 지원' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'iOS', 'Android'], openSource: false,
    pros: ['자동 자막과 템플릿으로 숏폼을 빠르게 만들어요.', '모바일과 PC에서 같은 프로젝트를 이어서 편집해요.'],
    catch: ['Pro 표시가 붙은 템플릿, 효과를 쓰면 내보낼 때 워터마크가 붙거나 내보내기가 막혀요.', '4K, 60fps 내보내기와 워터마크 제거는 유료로 분류돼요.', 'ByteDance 서비스라서 개인정보 처리방침과 콘텐츠 이용 약관을 꼭 읽어 보세요.'],
    checked: '2026-11'
  },
  {
    id: 'obs-studio', name: 'OBS Studio', url: 'https://obsproject.com/', group: 'video',
    summary: '화면 녹화와 라이브 방송의 사실상 표준',
    description: '화면, 웹캠, 게임, 마이크를 장면으로 구성해서 녹화하거나 스트리밍하는 프로그램이에요. 유튜브, 치지직, 트위치 같은 곳에 바로 송출해요. 장면 전환과 플러그인으로 방송 화면을 직접 만들 수 있어요.',
    pricing: 'open-source', tags: ['화면 녹화', '라이브 방송', '스트리밍', '플러그인'],
    specs: [
      { label: '대체 대상', value: 'Bandicam, XSplit' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '무료 범위', value: '전체 기능, 워터마크·시간 제한 없음' },
      { label: '라이선스', value: 'GPL-2.0' },
      { label: '한국어', value: 'UI 지원' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-2.0',
    pros: ['녹화 시간이나 워터마크 제한이 전혀 없어요.', '플러그인과 자료가 많아서 막히면 검색으로 해결돼요.'],
    catch: ['처음 설정이 복잡해서 인코더, 비트레이트를 직접 골라야 해요.', '녹화 파일을 편집하는 기능은 없어서 편집기가 따로 필요해요.'],
    checked: '2026-11'
  },
  {
    id: 'handbrake', name: 'HandBrake', url: 'https://handbrake.fr/', group: 'video',
    summary: '영상 용량 줄이고 포맷 바꾸는 무료 변환기',
    description: '영상을 다른 포맷이나 작은 용량으로 변환하는 프로그램이에요. 프리셋을 고르고 시작만 누르면 돼서 스마트폰이나 TV용으로 줄일 때 편해요. 여러 파일을 한꺼번에 변환하는 대기열도 있어요.',
    pricing: 'open-source', tags: ['영상 변환', '압축', '인코딩', 'H.265'],
    specs: [
      { label: '대체 대상', value: '유료 인코더, 곰인코더' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '무료 범위', value: '전체 기능, 워터마크 없음' },
      { label: '라이선스', value: 'GPL-2.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-2.0',
    pros: ['프리셋만 고르면 돼서 설정 지식이 없어도 써요.', 'H.265, AV1 같은 최신 코덱으로 용량을 크게 줄여요.'],
    catch: ['편집 기능은 없고 변환 전용이에요.', '복사 방지가 걸린 디스크는 별도 도구 없이는 읽지 못해요.'],
    checked: '2026-11'
  },
  {
    id: 'audacity', name: 'Audacity', url: 'https://www.audacityteam.org/', group: 'audio',
    summary: '녹음하고 자르고 노이즈 지우는 대표 무료 오디오 편집기',
    description: '녹음, 자르기, 이어 붙이기, 노이즈 제거, 이펙트까지 되는 오디오 편집기예요. 팟캐스트나 강의 녹음을 다듬을 때 많이 써요. 설치도 쉽고 한국어 화면도 있어요.',
    pricing: 'open-source', tags: ['녹음', '팟캐스트', '오디오 편집', '노이즈 제거'],
    specs: [
      { label: '대체 대상', value: 'Adobe Audition' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '무료 범위', value: '전체 기능, 상업적 이용 가능' },
      { label: '라이선스', value: 'GPL-3.0' },
      { label: '한국어', value: 'UI 지원' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['오래돼서 사용법 자료와 튜토리얼이 많아요.', '플러그인(VST3 등)으로 기능을 늘릴 수 있어요.'],
    catch: ['Muse Group이 인수한 뒤 개인정보 수집 논란이 있었어요. 지금은 오류 보고와 업데이트 확인을 옵션으로 켜고 끌 수 있어요.', '여러 트랙을 쌓는 음악 작업용 DAW는 아니에요.'],
    checked: '2026-11'
  },
  {
    id: 'musescore-studio', name: 'MuseScore Studio', url: 'https://musescore.org/', group: 'audio',
    summary: '악보 그리고 재생까지 되는 무료 악보 프로그램',
    description: '악보를 입력하고 인쇄하고, 바로 소리로 들어 볼 수 있는 프로그램이에요. MIDI 키보드로 입력하거나 MusicXML로 다른 프로그램과 주고받아요. 합창, 피아노, 밴드 악보까지 학교와 교회, 동호회에서 많이 써요.',
    pricing: 'open-source', tags: ['악보', '작곡', 'MusicXML', '합창'],
    specs: [
      { label: '대체 대상', value: 'Sibelius, Finale' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '무료 범위', value: '전체 기능, 제한 없음' },
      { label: '최신', value: '4.7.7' },
      { label: '라이선스', value: 'GPL-3.0' },
      { label: '한국어', value: 'UI 지원' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['제한 없이 무료고 공식 사이트에서 MuseHub 없이도 받을 수 있어요.', 'MusicXML, MIDI로 다른 악보 프로그램과 호환돼요.'],
    catch: ['다운로드 페이지가 MuseHub 설치를 먼저 권해요. MuseHub 없이 받는 링크는 따로 있어요.', '고급 음원인 MuseSounds는 일부 유료예요.'],
    checked: '2026-11'
  },
  {
    id: 'lmms', name: 'LMMS', url: 'https://lmms.io/', group: 'audio',
    summary: '비트와 신스로 곡을 만드는 무료 DAW',
    description: '패턴 에디터와 피아노롤, 내장 신시사이저로 곡을 만드는 음악 제작 프로그램이에요. 일렉트로닉 음악이나 비트 메이킹을 시작하는 사람이 FL Studio 대신 써 볼 만해요.',
    pricing: 'open-source', tags: ['DAW', '비트메이킹', '신시사이저', '작곡'],
    specs: [
      { label: '대체 대상', value: 'FL Studio (입문용)' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '무료 범위', value: '전체 기능, 상업적 이용 가능' },
      { label: '라이선스', value: 'GPL-2.0+' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-2.0+',
    pros: ['내장 악기와 샘플로 설치하고 바로 곡을 만들어요.', 'VST와 SoundFont를 불러와 쓸 수 있어요.'],
    catch: ['오디오를 여러 트랙에 녹음하는 작업은 약해서 노래 녹음용으로는 부족해요.', 'macOS와 Windows에서 플러그인이 불안정하다는 후기가 있어요.'],
    checked: '2026-11'
  },
  {
    id: 'ardour', name: 'Ardour', url: 'https://ardour.org/', group: 'audio',
    summary: '프로급 멀티트랙 녹음용 DAW, 바이너리는 $1부터',
    description: '여러 트랙을 녹음하고 믹싱하는 전문가용 오픈소스 DAW예요. 소스 코드는 공짜고, 설치 파일(바이너리)은 내고 싶은 금액을 내고 받는 방식이에요. 최소 $1이라서 값은 사실상 작은 후원이에요.',
    pricing: 'open-source', tags: ['DAW', '녹음', '믹싱', '후원 방식'],
    specs: [
      { label: '대체 대상', value: 'Pro Tools, Logic' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '설치 파일', value: '내고 싶은 금액 (최소 $1)' },
      { label: '소스 코드', value: '무료, 직접 빌드 가능' },
      { label: '라이선스', value: 'GPL-2.0+' }
    ],
    requirements: { card: null, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-2.0+',
    pros: ['녹음, MIDI, 믹싱, 마스터링까지 한 프로그램에서 해요.', 'Linux 배포판 저장소에서는 패키지로 무료 설치돼요.'],
    catch: ['공식 설치 파일은 최소 $1을 내야 받을 수 있고, 구독으로 낼 수도 있어요.', '공식 지원은 공식 설치 파일을 쓰는 사용자에게만 해 줘요.', '배우는 데 시간이 꽤 걸려요.'],
    checked: '2026-11'
  },
  {
    id: 'cakewalk-sonar', name: 'Cakewalk Sonar (무료)', url: 'https://www.cakewalk.com/sonar', group: 'audio',
    summary: 'Cakewalk by BandLab 후속, Windows 전용 무료 DAW',
    description: '옛 Cakewalk by BandLab은 서비스가 완전히 종료됐고, 후속 제품이 Sonar예요. BandLab 멤버십 가입 없이 무료 등급으로 쓸 수 있어요. 기존 .cwp 프로젝트도 열려요.',
    pricing: 'freemium', tags: ['DAW', 'Windows', 'VST3', '녹음'],
    specs: [
      { label: '대체 대상', value: 'Cubase, Pro Tools' },
      { label: '플랫폼', value: 'Windows' },
      { label: '무료 범위', value: '무료 등급 (멤버십 선택)' },
      { label: '기존 프로젝트', value: '.cwp 열기 지원' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows'], openSource: false,
    pros: ['멤버십 없이도 본격적인 DAW를 쓸 수 있어요.', '무료 등급에도 샘플러와 스펙트럼 분석기가 들어 있어요.'],
    catch: ['Cakewalk by BandLab은 2026년 1월 기준 종료돼서 다시 활성화할 수 없어요.', '플러그인 오버샘플링, Elastique Pro 같은 일부 기능은 BandLab 멤버십이 있어야 해요.', '무료 라이선스도 주기적으로 온라인이나 오프라인으로 다시 인증해야 해요.'],
    checked: '2026-11'
  },
  {
    id: 'bandlab', name: 'BandLab', url: 'https://www.bandlab.com/', group: 'audio',
    summary: '브라우저와 폰에서 녹음·협업하는 무료 음악 앱',
    description: '웹과 모바일에서 곡을 녹음하고 친구와 같이 편집하는 음악 앱이에요. 설치 없이 시작할 수 있어서 가벼운 데모나 아이디어 스케치에 좋아요. 다만 2026년 들어 무료 범위가 멤버십 쪽으로 옮겨 가는 중이에요.',
    pricing: 'freemium', tags: ['웹 DAW', '모바일', '협업', '작곡'],
    specs: [
      { label: '대체 대상', value: 'GarageBand (Windows·Android에서)' },
      { label: '플랫폼', value: '웹, iOS, Android' },
      { label: '무료 범위', value: '기본 스튜디오 무료' },
      { label: '멤버십', value: '월 $14.95 (연 첫해 $99)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'iOS', 'Android'], openSource: false,
    pros: ['설치 없이 브라우저와 폰에서 바로 녹음해요.', '다른 사람과 같은 프로젝트를 같이 편집해요.'],
    catch: ['BandLab은 2026년 10월 19일부터 일본에서 스튜디오를 쓰려면 멤버십이 필요하다고 발표했어요. 무료 범위가 줄어드는 흐름이에요.', '일부 이펙트와 AI 기능, 광고 제거는 멤버십에서만 열려요.'],
    checked: '2026-11'
  },
  {
    id: 'freecad', name: 'FreeCAD', url: 'https://www.freecad.org/', group: '3d',
    summary: '3D 프린터·기계 설계용 오픈소스 파라메트릭 CAD',
    description: '치수와 제약 조건으로 부품을 설계하는 파라메트릭 CAD예요. 치수를 바꾸면 모델이 같이 바뀌어서 3D 프린팅용 부품이나 기계 설계에 어울려요. 도면 추출, 건축, FEM 해석 같은 작업대도 들어 있어요.',
    pricing: 'open-source', tags: ['CAD', '파라메트릭', '3D 프린팅', '기계 설계'],
    specs: [
      { label: '대체 대상', value: 'Fusion 360, SolidWorks (입문)' },
      { label: '플랫폼', value: 'Windows, macOS, Linux' },
      { label: '무료 범위', value: '전체 기능, 상업적 이용 가능' },
      { label: '라이선스', value: 'LGPL-2.0+' },
      { label: '한국어', value: 'UI 지원' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'LGPL-2.0+',
    pros: ['가입이나 클라우드 없이 파일이 내 컴퓨터에 남아요.', 'STEP, STL, DXF 같은 형식을 읽고 내보내요.'],
    catch: ['화면과 작업 흐름이 상용 CAD보다 투박해서 배우는 데 시간이 걸려요.', '복잡한 모델에서는 모델 구조가 꼬이는 문제(위상 이름 문제)가 생길 수 있어요.'],
    checked: '2026-11'
  },
  {
    id: 'sketchup-free', name: 'SketchUp Free', url: 'https://www.sketchup.com/en/plans-and-pricing', group: '3d',
    summary: '웹에서 쉽게 모델링, 비상업 용도만',
    description: '브라우저에서 바로 쓰는 직관적인 3D 모델링 도구예요. 건축, 인테리어, 가구 같은 구조물을 빠르게 스케치하기 좋아요. 설치가 필요 없어요. Trimble이 정한 비상업 용도로만 써야 해요.',
    pricing: 'freemium', tags: ['웹', '인테리어', '건축', '비상업'],
    specs: [
      { label: '대체 대상', value: 'SketchUp Pro, AutoCAD 간단 작업' },
      { label: '플랫폼', value: '웹 브라우저' },
      { label: '무료 범위', value: '비상업 용도, 클라우드 10 GB' },
      { label: '유료', value: 'Go 연 $129, Pro 연 $399' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['설치 없이 브라우저에서 바로 시작해요.', '모델 라이브러리(3D Warehouse)를 가져다 쓸 수 있어요.'],
    catch: ['상업적 용도로는 쓸 수 없고, 공식 지원도 없어요.', '데스크톱 앱, LayOut(도면 문서), 확장 프로그램은 Pro에서만 써요.'],
    checked: '2026-11'
  },
  {
    id: 'tinkercad', name: 'Tinkercad', url: 'https://www.tinkercad.com/', group: '3d',
    summary: '블록 쌓듯 3D 설계, 3D 프린터 입문에 딱',
    description: '도형을 끌어다 붙이는 방식으로 3D 모델을 만드는 Autodesk의 웹 앱이에요. 3D 프린터로 뽑을 간단한 부품이나 키링 같은 걸 만들 때 가장 쉬워요. 전자회로와 블록 코딩도 같이 연습해요.',
    pricing: 'free', tags: ['3D 프린팅', '입문', '교육', '웹'],
    specs: [
      { label: '대체 대상', value: 'SketchUp, Fusion 360 (입문)' },
      { label: '플랫폼', value: '웹 브라우저' },
      { label: '무료 범위', value: '모든 기능 무료, 광고 없음' },
      { label: '필요 계정', value: 'Autodesk 계정' },
      { label: '내보내기', value: 'STL, OBJ 등' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['모든 사람에게 무료이고 광고도 없어요.', '도형 조합이라 3D 프린팅 입문자가 금방 배워요.'],
    catch: ['곡면이나 복잡한 유기적 모델은 만들기 어려워요.', '파일이 Autodesk 클라우드에 저장되고 웹에서만 열려요.'],
    checked: '2026-11'
  }
]);
