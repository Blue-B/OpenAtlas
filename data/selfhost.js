OpenAtlas.add('selfhost', [
  {
    id: 'immich', name: 'Immich', url: 'https://immich.app/', group: 'files',
    summary: '구글 포토를 거의 그대로 옮겨 온 사진·영상 백업 서버',
    description: '휴대폰 앱이 사진을 자동으로 백업하고, 얼굴·장소 검색과 공유 앨범, 타임라인까지 구글 포토와 비슷하게 돌아가요. 2025년 10월에 첫 안정판 v2.0이 나왔고 지금도 개발이 활발해요. 설치는 Docker Compose로 해요.',
    pricing: 'open-source', tags: ['사진', '백업', 'Docker', 'AI 검색', '모바일 앱'],
    specs: [
      { label: '대체 대상', value: 'Google Photos' },
      { label: '최소 사양', value: 'RAM 6 GB, 2코어 (권장 8 GB, 4코어)' },
      { label: '설치 방식', value: 'Docker Compose' },
      { label: '라이선스', value: 'AGPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'iOS', 'Android', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['자동 백업, 얼굴·객체 검색까지 구글 포토의 핵심이 다 들어 있어요.', '공식 문서와 모바일 앱이 잘 정리돼 있어요.'],
    catch: ['공식 최소 RAM이 6 GB라 1 GB급 무료 VPS에서는 못 돌리고, 집 서버나 큰 VPS가 필요해요.', '메이저 버전이 빨리 올라가요(2026년 7월 v3.0). 업데이트 전에 릴리스 노트를 꼭 읽어야 해요.', '백업 서비스를 대신해 주지는 않아서 원본은 다른 디스크에도 따로 보관해야 해요.'],
    setup: [
      { text: '공식 Compose 파일과 환경 파일 받기', code: 'mkdir ./immich-app && cd ./immich-app\nwget -O docker-compose.yml https://github.com/immich-app/immich/releases/latest/download/docker-compose.yml\nwget -O .env https://github.com/immich-app/immich/releases/latest/download/example.env' },
      { text: '.env에서 업로드 경로와 DB 비밀번호를 고치고 실행', code: 'docker compose up -d' }
    ],
    links: [{ label: '설치 문서', url: 'https://docs.immich.app/install/docker-compose' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'nextcloud', name: 'Nextcloud', url: 'https://nextcloud.com/', group: 'files',
    summary: '드라이브, 캘린더, 연락처를 한 서버로 대체하는 올인원',
    description: '파일 동기화와 공유, 캘린더, 연락처를 한 서버에서 처리하는 가장 오래된 셀프호스팅 클라우드예요. 앱을 추가하면 문서 편집도 되고, 구글 드라이브와 워크스페이스의 상당 부분을 대신해요. 웹 설치, Docker, Snap 중 편한 방식으로 설치해요.',
    pricing: 'open-source', tags: ['클라우드', '파일 동기화', '캘린더', 'PHP', 'Docker'],
    specs: [
      { label: '대체 대상', value: 'Google Drive, Dropbox' },
      { label: '최소 사양', value: '프로세스당 RAM 128 MB (권장 512 MB)' },
      { label: '설치 방식', value: 'Docker, 웹 설치, Snap' },
      { label: '라이선스', value: 'AGPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Docker'], openSource: true, license: 'AGPL-3.0',
    pros: ['PC·모바일 클라이언트와 앱 생태계가 가장 성숙했어요.', '개인용부터 조직용까지 규모를 키워 갈 수 있어요.'],
    catch: ['PHP 기반이라 기본 상태는 느릴 수 있어서 Redis 캐시와 DB 튜닝이 필요해요.', '앱을 많이 깔수록 관리와 업그레이드가 번거로워져요.', '기업용 구독에만 열리는 기능이 따로 있어요.'],
    links: [{ label: '시스템 요구사항', url: 'https://docs.nextcloud.com/server/latest/admin_manual/installation/system_requirements.html' }],
    checked: '2026-11'
  },
  {
    id: 'seafile', name: 'Seafile Community Edition', url: 'https://www.seafile.com/', group: 'files',
    summary: '파일 동기화 속도에 집중한 가벼운 드라이브 대체',
    description: '파일이 많고 용량이 커도 동기화가 빠른 파일 서버예요. 라이브러리 단위로 암호화하고 버전 관리도 돼요. Docker 단일 노드로 배포하고, 무료 Community Edition은 클러스터를 지원하지 않아요.',
    pricing: 'open-source', tags: ['파일 동기화', '암호화', 'Docker', '드라이브'],
    specs: [
      { label: '대체 대상', value: 'Dropbox, Google Drive' },
      { label: '설치 방식', value: 'Docker (단일 노드), Kubernetes' },
      { label: '라이선스', value: 'AGPL-3.0 (서버), GPL-2.0 (데스크톱)' },
      { label: '클러스터', value: 'Pro 전용' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Docker'], openSource: true, license: 'AGPL-3.0',
    pros: ['큰 폴더도 동기화가 빠르고 클라이언트가 가벼워요.', '라이브러리마다 종단 암호화를 걸 수 있어요.'],
    catch: ['Community Edition에는 클러스터와 일부 고급 기능이 없어요. Pro 구독에서만 쓸 수 있어요.', '서버가 AGPL-3.0이라, 고친 서버를 외부에 서비스하면 소스를 공개해야 해요.'],
    links: [{ label: '관리자 매뉴얼', url: 'https://manual.seafile.com/latest/setup/overview/' }],
    checked: '2026-11'
  },
  {
    id: 'syncthing', name: 'Syncthing', url: 'https://syncthing.net/', group: 'files',
    summary: '서버 없이 기기끼리 바로 폴더를 맞추는 P2P 동기화',
    description: '중앙 서버도 계정도 없이, 기기끼리 암호화 연결로 폴더를 동기화해요. 설치가 간단하고 자원을 적게 써서 NAS나 라즈베리 파이에 잘 맞아요. 웹 UI는 로컬 포트로 열려요.',
    pricing: 'open-source', tags: ['P2P', '동기화', '무계정', 'Docker', '경량'],
    specs: [
      { label: '대체 대상', value: 'Dropbox, Resilio Sync' },
      { label: '설치 방식', value: '바이너리, Docker, 패키지' },
      { label: '라이선스', value: 'MPL-2.0' },
      { label: '구조', value: 'P2P (중앙 서버 없음)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Docker', 'Android'], openSource: true, license: 'MPL-2.0',
    pros: ['클라우드 계정이 필요 없고, 데이터가 내 기기 사이로만 오가요.', '자원을 적게 써요.'],
    catch: ['웹에서 파일을 보거나 링크로 공유할 수 없고 동기화만 해요.', '모든 기기가 꺼져 있으면 동기화가 멈춰서, 항상 켜 둘 기기가 하나는 있어야 해요.', '공식 Android 앱은 2024년에 종료돼서 커뮤니티 포크를 써야 해요.'],
    setup: [
      { text: 'Docker 실행 예시(공식 README-Docker 기준). 이후 웹 UI에서 기기 추가', code: 'docker run --network=host -e STGUIADDRESS= -v /wherever/st-sync:/var/syncthing syncthing/syncthing:latest' }
    ],
    links: [{ label: 'Docker 안내', url: 'https://github.com/syncthing/syncthing/blob/main/README-Docker.md' }],
    checked: '2026-11'
  },
  {
    id: 'photoprism', name: 'PhotoPrism', url: 'https://www.photoprism.app/', group: 'files',
    summary: 'AI 분류와 지도 보기가 있는 사진 관리 서버',
    description: '사진과 영상에 태그를 자동으로 붙이고 얼굴을 인식해서, 지도와 시간순으로 보여 주는 웹 앱이에요. 원본 폴더 구조를 그대로 두고 인덱싱만 해서, 이미 정리해 둔 사진에 얹어 쓰기 좋아요. 공식 문서는 Docker Compose를 권해요.',
    pricing: 'open-source', tags: ['사진', 'AI 분류', 'Docker', '지도'],
    specs: [
      { label: '대체 대상', value: 'Google Photos' },
      { label: '최소 사양', value: '2코어, RAM 3 GB 이상 (스왑 4 GB 권장)' },
      { label: '설치 방식', value: 'Docker Compose' },
      { label: '라이선스', value: 'AGPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['원본 폴더를 건드리지 않고 인덱싱해서 기존 라이브러리에 얹기 쉬워요.', '지도와 분류 화면이 잘 다듬어져 있어요.'],
    catch: ['공식 모바일 자동 업로드 앱이 없어서 폰 백업은 다른 도구가 필요해요. 이 부분은 Immich가 나아요.', '멤버 계정 같은 일부 기능은 유료 멤버십 전용이에요.'],
    links: [{ label: '시작하기', url: 'https://docs.photoprism.app/getting-started/' }],
    checked: '2026-11'
  },
  {
    id: 'ente', name: 'Ente (self-host)', url: 'https://ente.io/', group: 'files',
    summary: '종단 암호화 사진 서비스를 내 서버로 운영',
    description: '종단 암호화가 기본인 사진 백업 서비스예요. 서버와 앱이 모두 오픈소스라서 직접 운영할 수 있어요. 공식 앱을 내 서버에 연결해 쓰고, 서버(museum)는 Docker 이미지로 받아요.',
    pricing: 'open-source', tags: ['사진', '종단 암호화', '백업', 'Docker'],
    specs: [
      { label: '대체 대상', value: 'Google Photos, iCloud 사진' },
      { label: '설치 방식', value: 'Docker (quickstart 스크립트, Compose)' },
      { label: '라이선스', value: 'AGPL-3.0' },
      { label: '암호화', value: '종단 암호화(E2EE)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'iOS', 'Android', 'macOS', 'Windows', 'Linux', 'Docker'], openSource: true, license: 'AGPL-3.0',
    pros: ['E2EE 구조라 서버 관리자도 사진 내용을 볼 수 없어요.', '공식 앱은 그대로 쓰고 서버만 내 것으로 바꿀 수 있어요.'],
    catch: ['서버에서 AI 검색을 할 수 없는 구조라 검색은 기기 안에서 처리해요. Immich보다 기능이 적어요.', '암호화 키를 잃으면 복구할 방법이 없어요.'],
    links: [{ label: '셀프호스팅 문서', url: 'https://ente.io/help/self-hosting/' }],
    checked: '2026-11'
  },
  {
    id: 'paperless-ngx', name: 'Paperless-ngx', url: 'https://docs.paperless-ngx.com/', group: 'files',
    summary: '스캔한 서류를 OCR로 검색하고 자동 분류하는 보관소',
    description: '스캔한 PDF와 이미지를 OCR로 읽어 전문 검색하고, 태그와 규칙으로 자동 분류해요. 종이 서류를 디지털로 정리할 때 사실상 표준으로 쓰여요. 공식 설치 스크립트가 Docker Compose 구성을 만들어 줘요.',
    pricing: 'open-source', tags: ['문서', 'OCR', '아카이브', 'Docker'],
    specs: [
      { label: '대체 대상', value: 'Evernote 스캔 보관, Drive 문서 검색' },
      { label: '설치 방식', value: 'Docker Compose (설치 스크립트)' },
      { label: '라이선스', value: 'GPL-3.0' },
      { label: '핵심 기능', value: 'OCR, 자동 태깅' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['OCR과 자동 분류 덕분에 종이 서류 찾기가 훨씬 편해져요.', '커뮤니티가 크고 문서가 잘 돼 있어요.'],
    catch: ['OCR이 CPU를 꽤 써서 저사양 VPS에서는 처리가 느려요.', '개인 서류가 모이는 곳이라 백업과 접근 제어를 직접 챙겨야 해요.'],
    setup: [
      { text: '공식 README의 설치 스크립트를 실행하고 질문에 답하기', code: 'bash -c "$(curl -L https://raw.githubusercontent.com/paperless-ngx/paperless-ngx/main/install-paperless-ngx.sh)"' }
    ],
    links: [{ label: '설치 안내', url: 'https://docs.paperless-ngx.com/setup/' }],
    checked: '2026-11'
  },
  {
    id: 'filebrowser-quantum', name: 'FileBrowser Quantum', url: 'https://filebrowserquantum.com/', group: 'files',
    summary: '원조 File Browser가 멈춘 뒤 개발을 이어 가는 포크',
    description: '서버 폴더를 웹에서 열고 업로드와 공유를 할 수 있는 가벼운 파일 관리자예요. 원조 filebrowser/filebrowser는 2026년 9월에 아카이브될 예정이라고 공지돼 유지보수가 끝났어요. 이 포크는 OIDC·LDAP 로그인과 다중 소스 같은 기능을 더하며 이어 가고 있고, 설정 방식(config.yaml)이 달라서 예전 가이드를 그대로 따르면 안 돼요.',
    pricing: 'open-source', tags: ['파일 관리', 'Docker', 'OIDC', '경량'],
    specs: [
      { label: '대체 대상', value: 'Google Drive 웹, FTP 웹 관리' },
      { label: '설치 방식', value: 'Docker, 바이너리' },
      { label: '라이선스', value: 'Apache-2.0' },
      { label: '원조 상태', value: '2026-09 아카이브 예정 공지' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux', 'Windows', 'macOS'], openSource: true, license: 'Apache-2.0',
    pros: ['설치가 간단하고 가볍고, OIDC와 2FA 로그인을 지원해요.', '원조와 쓰는 방식이 비슷해서 옮기기 쉬워요.'],
    catch: ['원조의 공식 후계가 아니라 별도 커뮤니티 포크이고, 설정 파일 형식도 달라요.', '개인 메인테이너 중심이라 원조가 멈춘 것처럼 인력에 따라 지속성이 흔들릴 수 있어요.'],
    links: [{ label: '시작하기', url: 'https://filebrowserquantum.com/en/docs/getting-started/' }, { label: '원조 종료 공지 기사', url: 'https://linuxiac.com/popular-self-hosted-file-manager-file-browser-is-shutting-down/' }],
    checked: '2026-11'
  },

  {
    id: 'jellyfin', name: 'Jellyfin', url: 'https://jellyfin.org/', group: 'media',
    summary: '구독도 계정도 없이 전부 무료인 미디어 서버',
    description: '영화, 드라마, 음악, 사진을 스트리밍하는 미디어 서버예요. 유료 기능 없이 전부 무료이고, 웹과 모바일, TV 앱에 하드웨어 트랜스코딩도 돼요. Docker 이미지를 공식으로 내려 줘요.',
    pricing: 'open-source', tags: ['미디어 서버', '스트리밍', 'Docker', 'TV 앱'],
    specs: [
      { label: '대체 대상', value: 'Plex, 개인 넷플릭스' },
      { label: '설치 방식', value: 'Docker, 패키지, Windows/macOS 설치' },
      { label: '라이선스', value: 'GPL-2.0' },
      { label: '추적·유료', value: '없음' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'Android', 'iOS', 'Docker'], openSource: true, license: 'GPL-2.0',
    pros: ['유료 플랜이나 계정 연동 없이 모든 기능을 써요.', '플러그인과 TV·모바일 앱이 다양해요.'],
    catch: ['트랜스코딩은 CPU나 GPU를 많이 써서, 무료 VPS에서는 Direct Play 위주로 써야 해요.', '메타데이터와 일부 클라이언트 완성도는 Plex보다 아쉬울 수 있어요.'],
    links: [{ label: '설치 문서', url: 'https://jellyfin.org/docs/general/installation/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'navidrome', name: 'Navidrome', url: 'https://www.navidrome.org/', group: 'media',
    summary: '가볍게 돌리는 개인 음악 스트리밍, Subsonic 앱 호환',
    description: '내 음악 파일을 웹과 Subsonic 호환 앱으로 스트리밍하는 단일 바이너리 서버예요. 자원이 적게 들어서 소형 VPS나 NAS에 잘 맞아요. 곡이 많아도 인덱싱이 빨라요.',
    pricing: 'open-source', tags: ['음악', '스트리밍', 'Subsonic', 'Docker', '경량'],
    specs: [
      { label: '대체 대상', value: 'Spotify, Apple Music (내 음원)' },
      { label: '설치 방식', value: 'Docker, 바이너리' },
      { label: '라이선스', value: 'GPL-3.0' },
      { label: '호환', value: 'Subsonic/OpenSubsonic 앱' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Linux', 'macOS', 'Windows', 'Docker'], openSource: true, license: 'GPL-3.0',
    pros: ['아주 가볍고 설치가 쉬워요.', '서드파티 모바일 앱을 골라 쓸 수 있어요.'],
    catch: ['음원은 내가 가진 파일이어야 해요. 구독형 카탈로그는 없어요.', '공식 모바일 앱이 없어서 서드파티 앱 품질에 기대야 해요.'],
    links: [{ label: 'Docker 설치', url: 'https://www.navidrome.org/docs/installation/docker/' }],
    checked: '2026-11'
  },
  {
    id: 'audiobookshelf', name: 'Audiobookshelf', url: 'https://www.audiobookshelf.org/', group: 'media',
    summary: '오디오북과 팟캐스트 전용 서버, 공식 앱 있음',
    description: '오디오북, 전자책, 팟캐스트를 모아 두고 기기 간에 재생 위치를 동기화하는 서버예요. 공식 Android·iOS 앱이 있고 오프라인 다운로드도 돼요. 팟캐스트 구독과 자동 다운로드도 지원해요.',
    pricing: 'open-source', tags: ['오디오북', '팟캐스트', '전자책', 'Docker', '모바일 앱'],
    specs: [
      { label: '대체 대상', value: 'Audible, 팟캐스트 앱' },
      { label: '설치 방식', value: 'Docker, 바이너리' },
      { label: '라이선스', value: 'GPL-3.0' },
      { label: '앱', value: 'Android, iOS 공식' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Android', 'iOS', 'Docker', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['재생 위치와 책갈피가 기기 사이에 동기화돼요.', '공식 모바일 앱이 있어서 쓰기 편해요.'],
    catch: ['오디오북은 직접 구해서 올려야 해요. DRM이 걸린 파일은 변환 문제가 따라와요.'],
    links: [{ label: '공식 문서', url: 'https://www.audiobookshelf.org/docs' }],
    checked: '2026-11'
  },
  {
    id: 'kavita', name: 'Kavita', url: 'https://www.kavitareader.com/', group: 'media',
    summary: '만화와 전자책을 웹에서 읽는 가벼운 리더 서버',
    description: 'CBZ·CBR 만화, EPUB 전자책, PDF를 웹에서 바로 읽는 서버예요. 읽은 위치와 컬렉션을 관리해 줘요. Docker 이미지로 간단히 올려요.',
    pricing: 'open-source', tags: ['만화', '전자책', 'EPUB', 'Docker', '리더'],
    specs: [
      { label: '대체 대상', value: '리디, 카카오페이지식 개인 서재' },
      { label: '설치 방식', value: 'Docker, 바이너리' },
      { label: '라이선스', value: 'GPL-3.0' },
      { label: '형식', value: 'CBZ, CBR, EPUB, PDF' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux', 'Windows', 'macOS'], openSource: true, license: 'GPL-3.0',
    pros: ['웹 리더 완성도가 높고 사용자·권한 관리가 돼요.', '가볍게 돌아가요.'],
    catch: ['파일 이름과 폴더 구조를 규칙에 맞춰야 정리가 잘 돼요.', 'Komga와 기능이 겹쳐서 둘 중 하나만 고르면 돼요.'],
    links: [{ label: '위키', url: 'https://wiki.kavitareader.com/' }],
    checked: '2026-11'
  },
  {
    id: 'komga', name: 'Komga', url: 'https://komga.org/', group: 'media',
    summary: '만화·전자책 서버, OPDS와 서드파티 앱 지원이 넓음',
    description: '만화와 전자책 라이브러리를 웹과 OPDS 리더 앱으로 보여 주는 서버예요. 메타데이터 편집, 읽기 목록, 사용자 관리가 돼요. Java 기반이고 Docker 이미지가 있어요.',
    pricing: 'open-source', tags: ['만화', '전자책', 'OPDS', 'Docker'],
    specs: [
      { label: '대체 대상', value: 'Comixology, 만화 앱 구독' },
      { label: '설치 방식', value: 'Docker, JAR' },
      { label: '라이선스', value: 'MIT' },
      { label: '프로토콜', value: 'OPDS, Kobo 동기화' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux', 'Windows', 'macOS'], openSource: true, license: 'MIT',
    pros: ['MIT 라이선스이고 OPDS 등 서드파티 앱 지원이 넓어요.', '메타데이터 관리 기능이 알차요.'],
    catch: ['JVM 기반이라 Go나 .NET 기반 서버보다 메모리를 더 써요.'],
    links: [{ label: '문서', url: 'https://komga.org/' }],
    checked: '2026-11'
  },

  {
    id: 'vaultwarden', name: 'Vaultwarden', url: 'https://github.com/dani-garcia/vaultwarden', group: 'security',
    summary: 'Bitwarden 앱 그대로 쓰는 가벼운 자체 서버',
    description: 'Rust로 다시 만든 비공식 Bitwarden 호환 서버예요. 공식 Bitwarden 앱과 확장을 그대로 쓰고, 메모리를 적게 먹는 단일 컨테이너라 1 GB급 서버에도 올라가요. HTTPS 리버스 프록시 뒤에서 운영하는 게 전제예요.',
    pricing: 'open-source', tags: ['비밀번호', 'Bitwarden', 'Docker', 'Rust', '경량'],
    specs: [
      { label: '대체 대상', value: 'Bitwarden 클라우드, 1Password, LastPass' },
      { label: '설치 방식', value: 'Docker (단일 컨테이너)' },
      { label: '라이선스', value: 'AGPL-3.0' },
      { label: '클라이언트', value: '공식 Bitwarden 앱, 확장' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['유료인 조직 기능과 TOTP 등을 내 서버에서 쓰고, 자원도 거의 안 먹어요.', '공식 Bitwarden 클라이언트를 그대로 써요.'],
    catch: ['Bitwarden과 무관한 비공식 프로젝트예요. 2026년 8월 v1.37.2처럼 호환 때문에 제때 업데이트하지 않으면 클라이언트가 연결을 못 할 수 있어요.', '볼트가 내 서버에 있으니 HTTPS, 백업, 침입 대응을 전부 직접 책임져야 해요.'],
    setup: [
      { text: '공식 README 예시. DOMAIN과 경로를 바꾸고 앞단에 HTTPS 프록시 두기', code: 'docker run --detach --name vaultwarden \\\n  --env DOMAIN="https://vw.domain.tld" \\\n  --volume /vw-data/:/data/ \\\n  --restart unless-stopped \\\n  --publish 127.0.0.1:8000:80 \\\n  vaultwarden/server:latest' }
    ],
    links: [{ label: '위키', url: 'https://github.com/dani-garcia/vaultwarden/wiki' }],
    featured: true, checked: '2026-11'
  },

  {
    id: 'memos', name: 'Memos', url: 'https://usememos.com/', group: 'productivity',
    summary: '트위터처럼 타임라인에 쌓는 가벼운 개인 메모',
    description: '짧은 메모를 타임라인에 쌓아 가는 마크다운 메모 서비스예요. 데이터가 한 폴더에 모여 있어 백업이 쉽고, API와 웹 클리퍼도 있어요. Docker 명령 하나로 시작해요.',
    pricing: 'open-source', tags: ['메모', '마크다운', 'Docker', 'API', '경량'],
    specs: [
      { label: '대체 대상', value: 'Google Keep, 간단 메모 앱' },
      { label: '설치 방식', value: 'Docker, 바이너리' },
      { label: '라이선스', value: 'MIT' },
      { label: '데이터 위치', value: '한 폴더(~/.memos)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'MIT',
    pros: ['설치도 백업도 이 목록에서 가장 쉬운 편이에요.', 'MIT 라이선스예요.'],
    catch: ['폴더나 계층 구조가 약해서 긴 문서를 정리하기에는 맞지 않아요.', '0.31.0 이전 버전에서 올릴 때는 먼저 v0.31.0을 거쳐야 해요.'],
    setup: [
      { text: '공식 README의 실행 명령. 이후 localhost:5230에서 첫 계정 만들기', code: 'docker run -d \\\n  --name memos \\\n  -p 5230:5230 \\\n  -v ~/.memos:/var/opt/memos \\\n  neosmemo/memos:stable' }
    ],
    links: [{ label: '배포 가이드', url: 'https://usememos.com/docs/deploy' }],
    checked: '2026-11'
  },
  {
    id: 'mealie', name: 'Mealie', url: 'https://mealie.io/', group: 'productivity',
    summary: 'URL만 넣으면 레시피를 가져오는 요리·식단 관리',
    description: '웹 페이지 URL에서 레시피를 자동으로 가져와 저장하고, 식단표와 장보기 목록까지 만들어 줘요. 가족이 같이 쓰는 레시피 책장으로 쓰기 좋아요. 기본 DB는 SQLite이고 PostgreSQL도 돼요.',
    pricing: 'open-source', tags: ['레시피', '식단', 'Docker', '가족 공유'],
    specs: [
      { label: '대체 대상', value: '레시피 앱, 장보기 목록 앱' },
      { label: '설치 방식', value: 'Docker Compose' },
      { label: '라이선스', value: 'AGPL-3.0' },
      { label: 'DB', value: 'SQLite(기본), PostgreSQL' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['레시피 자동 가져오기가 편해요.', '가족 계정과 식단표를 지원해요.'],
    catch: ['32비트 ARM은 지원하지 않아요.', '레시피 사이트 구조에 따라 가져오기가 실패할 수 있어요.'],
    links: [{ label: '설치 안내', url: 'https://mealie.io/documentation/getting-started/installation/installation-checklist/' }],
    checked: '2026-11'
  },
  {
    id: 'actual-budget', name: 'Actual Budget', url: 'https://actualbudget.org/', group: 'productivity',
    summary: '기기에 저장하는 봉투 예산 가계부, 서버로 동기화',
    description: '봉투(envelope) 예산 방식의 개인 가계부예요. 데이터는 기기에 저장되고 서버와 동기화돼요. 종단 암호화 동기화 옵션이 있고 화면이 빨라요. 서버는 Docker 컨테이너 하나예요.',
    pricing: 'open-source', tags: ['가계부', '예산', 'Docker', '로컬 우선'],
    specs: [
      { label: '대체 대상', value: 'YNAB, 뱅크샐러드류 가계부' },
      { label: '설치 방식', value: 'Docker, npm' },
      { label: '라이선스', value: 'MIT' },
      { label: '기본 포트', value: '5006' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'MIT',
    pros: ['데이터가 기기에 있어서 서버가 꺼져도 쓸 수 있어요.', 'YNAB식 예산법이 그대로 구현돼 있어요.'],
    catch: ['은행 자동 연동은 GoCardless 같은 해외 서비스 위주라 국내 은행은 사실상 안 돼요. CSV 가져오기를 써야 해요.'],
    setup: [
      { text: '공식 문서의 실행 명령. 데이터 경로를 내 경로로 바꾸기', code: 'docker run --pull=always --restart=unless-stopped -d -p 5006:5006 -v YOUR/PATH/TO/DATA:/data --name my_actual_budget actualbudget/actual-server:latest' }
    ],
    links: [{ label: 'Docker 설치', url: 'https://actualbudget.org/docs/install/docker' }],
    checked: '2026-11'
  },
  {
    id: 'stirling-pdf', name: 'Stirling-PDF', url: 'https://www.stirlingpdf.com/', group: 'productivity',
    summary: '병합, 분할, 변환, OCR까지 PDF 도구를 내 서버에서',
    description: '웹 UI로 PDF 병합, 분할, 압축, OCR, 변환을 처리하는 도구 모음이에요. 파일이 외부로 나가지 않아서 민감한 문서에도 안심하고 써요. Docker 명령 하나로 실행해요.',
    pricing: 'open-source', tags: ['PDF', 'OCR', 'Docker', '문서 도구'],
    specs: [
      { label: '대체 대상', value: 'Adobe Acrobat, 온라인 PDF 사이트' },
      { label: '설치 방식', value: 'Docker, 데스크톱' },
      { label: '라이선스', value: 'MIT (일부 디렉터리는 별도 상용)' },
      { label: '기본 포트', value: '8080' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Windows', 'macOS', 'Linux'], openSource: true, license: 'MIT',
    pros: ['수십 가지 PDF 작업을 한곳에서 하고, 파일이 내 서버를 벗어나지 않아요.', '로그인 없이 바로 써요.'],
    catch: ['저장소 LICENSE에 따르면 proprietary 같은 일부 디렉터리는 MIT가 아니에요. 상업적으로 배포한다면 꼭 확인하세요.', 'SSO 같은 유료 엔터프라이즈 기능이 따로 있어요.'],
    setup: [
      { text: '공식 README의 실행 명령. 실행 후 localhost:8080 접속', code: 'docker run -p 8080:8080 docker.stirlingpdf.com/stirlingtools/stirling-pdf' }
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/Stirling-Tools/Stirling-PDF' }],
    checked: '2026-11'
  },
  {
    id: 'n8n', name: 'n8n', url: 'https://n8n.io/', group: 'productivity',
    summary: '노코드 자동화(Zapier 대체), fair-code 라이선스',
    description: '노드를 이어 붙여 워크플로를 만드는 자동화 도구로, 연동이 1,500개 넘게 있어요. 셀프호스팅은 무료지만 OSI 기준 오픈소스는 아니고 Sustainable Use License(fair-code)를 써요. 개인이나 내부 업무용으로는 문제없지만 재판매나 제품에 넣는 건 제한돼요.',
    pricing: 'free', tags: ['자동화', '워크플로', 'Docker', 'fair-code', 'AI'],
    specs: [
      { label: '대체 대상', value: 'Zapier, Make' },
      { label: '설치 방식', value: 'Docker, npm, 설치 스크립트' },
      { label: '라이선스', value: 'Sustainable Use License (fair-code)' },
      { label: '오픈소스 여부', value: '아님(소스 공개)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux', 'CLI'], openSource: false,
    pros: ['셀프호스팅은 실행 횟수 제한 없이 무료예요.', '코드 노드와 AI 연동이 강력해요.'],
    catch: ['OSI 오픈소스가 아니고, SaaS로 재판매하는 식의 상업적 사용은 라이선스로 막혀 있어요.', '.ee. 파일에 든 엔터프라이즈 기능(SSO 등)은 유료 라이선스가 필요해요.'],
    setup: [
      { text: '공식 README의 Docker 실행. 이후 localhost:5678 접속', code: 'docker volume create n8n_data\ndocker run -it --rm --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n' }
    ],
    links: [{ label: '라이선스', url: 'https://github.com/n8n-io/n8n/blob/master/LICENSE.md' }],
    checked: '2026-11'
  },
  {
    id: 'docmost', name: 'Docmost', url: 'https://docmost.com/', group: 'productivity',
    summary: '노션과 컨플루언스를 대체하는 협업 위키',
    description: '워크스페이스, 스페이스, 실시간 공동 편집, 다이어그램(Draw.io, Excalidraw, Mermaid)을 지원하는 위키예요. 팀 문서를 모아 두기 좋아요. Outline은 BSL 라이선스라 오픈소스가 아니어서, 대안으로 이쪽을 골랐어요.',
    pricing: 'open-source', tags: ['위키', '협업', '문서', 'Docker'],
    specs: [
      { label: '대체 대상', value: 'Notion, Confluence' },
      { label: '설치 방식', value: 'Docker Compose' },
      { label: '라이선스', value: 'AGPL-3.0 (엔터프라이즈 별도)' },
      { label: '편집', value: '실시간 공동 편집' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['Notion과 비슷한 편집 경험을 줘요.', '다이어그램 임베드가 기본으로 들어 있어요.'],
    catch: ['비교적 신생 프로젝트라 기능과 연동이 Notion, Confluence에 못 미쳐요.', 'SSO 같은 일부 기능은 유료 엔터프라이즈 라이선스에서만 써요.'],
    links: [{ label: '문서', url: 'https://docmost.com/docs' }],
    checked: '2026-11'
  },
  {
    id: 'firefly-iii', name: 'Firefly III', url: 'https://www.firefly-iii.org/', group: 'productivity',
    summary: '거래를 규칙으로 자동 분류하는 개인 재무 관리자',
    description: '수입, 지출, 계좌를 기록하고 규칙으로 자동 분류해서 리포트까지 만들어 주는 PHP 기반 재무 앱이에요. 복식부기식 구조에 API도 있어요. Actual보다 자유도와 리포트가 강한 대신 설정이 무거워요.',
    pricing: 'open-source', tags: ['가계부', '재무', 'Docker', 'API', 'PHP'],
    specs: [
      { label: '대체 대상', value: 'Mint, 뱅크샐러드류 가계부' },
      { label: '설치 방식', value: 'Docker Compose' },
      { label: '라이선스', value: 'AGPL-3.0' },
      { label: '언어', value: 'PHP (Laravel)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['규칙, 태그, 예산, 리포트가 풍부해요.', 'API가 있어서 자동화와 연동이 쉬워요.'],
    catch: ['초기 설정과 개념을 익히는 데 시간이 걸리고, 모바일 앱은 서드파티예요.', '은행 자동 연동은 별도 도구(Data Importer)와 해외 서비스에 기대요.'],
    links: [{ label: '설치 문서', url: 'https://docs.firefly-iii.org/' }],
    checked: '2026-11'
  },

  {
    id: 'coolify', name: 'Coolify', url: 'https://coolify.io/', group: 'infra',
    summary: '내 VPS를 Heroku, Vercel처럼 쓰게 해 주는 PaaS',
    description: 'Git 저장소를 연결해 배포하고, DB, 백업, SSL, 알림까지 웹 UI에서 관리하는 셀프호스팅 PaaS예요. SSH로 접속되는 서버 여러 대를 한 화면에서 다뤄요. 설치는 루트 스크립트 한 줄이에요.',
    pricing: 'open-source', tags: ['PaaS', 'Docker', '배포', 'VPS'],
    specs: [
      { label: '대체 대상', value: 'Heroku, Vercel, Netlify' },
      { label: '최소 사양', value: '2코어, RAM 2 GB, 디스크 10 GB' },
      { label: '설치 방식', value: '설치 스크립트 (Docker)' },
      { label: '라이선스', value: 'Apache-2.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['앱, DB, 정적 사이트를 한 화면에서 배포하고 SSL이 자동이에요.', '클라우드 버전과 달리 셀프호스팅도 기능 제한이 없어요.'],
    catch: ['권장 RAM이 2 GB라 1 GB급 무료 VPS에서는 빠듯해요. 자체 컨테이너도 돌아서 VPS를 거의 전용으로 써야 해요.', '루트 권한으로 스크립트를 받아 실행하는 방식이라, 믿을 수 있는 새 서버에서만 실행해야 해요.'],
    setup: [
      { text: '루트로 로그인해서 공식 설치 명령 실행', code: 'curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash' }
    ],
    links: [{ label: '설치 문서', url: 'https://coolify.io/docs/get-started/installation' }],
    checked: '2026-11'
  },
  {
    id: 'dokploy', name: 'Dokploy', url: 'https://dokploy.com/', group: 'infra',
    summary: 'Docker Swarm 기반 셀프호스팅 PaaS, Coolify 대안',
    description: 'Git 배포, 데이터베이스, 백업, 모니터링을 웹 UI로 다루는 PaaS예요. 2026년 1월에 엔터프라이즈 기능(SSO, 세분화된 권한, 감사 로그 등)을 proprietary 디렉터리로 분리하고 소스 공개 라이선스를 따로 도입했어요. 기존 핵심 코드는 그대로 Apache-2.0이에요.',
    pricing: 'open-source', tags: ['PaaS', 'Docker', 'Swarm', '배포'],
    specs: [
      { label: '대체 대상', value: 'Heroku, Vercel' },
      { label: '최소 사양', value: 'RAM 2 GB, 디스크 30 GB' },
      { label: '설치 방식', value: '설치 스크립트 (Docker)' },
      { label: '라이선스', value: 'Apache-2.0 (proprietary 제외)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['Swarm으로 서버를 여러 대로 늘리기 쉽고 UI가 직관적이에요.', '핵심 기능은 무료예요.'],
    catch: ['2026년에 라이선스 구조가 바뀌어서 엔터프라이즈 기능은 소스 공개(source-available)이고 상업적 재판매 권한이 없어요. 쓰기 전에 저장소의 proprietary 경로를 확인하세요.', '최소 RAM이 2 GB예요.'],
    setup: [
      { text: '공식 문서의 설치 명령. 새 서버에서 루트로 실행', code: 'curl -sSL https://dokploy.com/install.sh | sh' }
    ],
    links: [{ label: '설치 문서', url: 'https://docs.dokploy.com/docs/core/installation' }],
    checked: '2026-11'
  },
  {
    id: 'komodo', name: 'Komodo', url: 'https://komo.do/', group: 'infra',
    summary: '여러 서버의 컨테이너를 한 번에 관리, Portainer 대안',
    description: '여러 서버에 흩어진 Docker 컨테이너, 스택, 빌드, 배포를 한곳에서 관리하는 도구예요. 프로젝트는 서버 수나 API에 제한이 없다고 해요. Portainer CE가 2.x에서 기능 개발을 멈추면서 2026년 설문에서 사용자가 늘었어요.',
    pricing: 'open-source', tags: ['Docker', '컨테이너', '배포', '관리'],
    specs: [
      { label: '대체 대상', value: 'Portainer, Docker 관리 UI' },
      { label: '설치 방식', value: 'Docker Compose' },
      { label: '라이선스', value: 'GPL-3.0' },
      { label: '서버 수 제한', value: '없음' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['여러 호스트를 한 UI와 API로 관리하고 사용 제한이 없어요.', '자동 빌드와 배포 기능이 있어요.'],
    catch: ['Core와 Periphery로 나뉜 구조가 Portainer보다 어려워요.', '비교적 신생 프로젝트라 문서와 레퍼런스가 적어요.'],
    links: [{ label: '문서', url: 'https://komo.do/' }],
    checked: '2026-11'
  },
  {
    id: 'uptime-kuma', name: 'Uptime Kuma', url: 'https://uptimekuma.org/', group: 'infra',
    summary: '내 서비스가 죽으면 바로 알려 주는 가동 상태 모니터',
    description: 'HTTP, TCP, Ping, DNS 등을 주기적으로 확인하고, 다운되면 텔레그램이나 디스코드로 알려 줘요. 상태 페이지도 만들 수 있어요. Docker 명령 하나로 실행해요.',
    pricing: 'open-source', tags: ['모니터링', '알림', 'Docker', '상태 페이지', '경량'],
    specs: [
      { label: '대체 대상', value: 'UptimeRobot, Pingdom' },
      { label: '설치 방식', value: 'Docker, Compose, Node.js' },
      { label: '라이선스', value: 'MIT' },
      { label: '기본 포트', value: '3001' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux', 'Windows'], openSource: true, license: 'MIT',
    pros: ['모니터 수 제한이 없고 알림 채널이 90여 종이에요.', '설치도 화면도 아주 단순해요.'],
    catch: ['모니터링 서버가 죽으면 알림도 못 보내요. 감시 대상과 다른 VPS에 두는 게 좋아요.', 'NFS 같은 파일시스템에는 데이터를 저장할 수 없어요.'],
    setup: [
      { text: '공식 README의 Docker 명령. 이후 localhost:3001에서 관리자 계정 만들기', code: 'docker run -d --restart=always -p 3001:3001 -v uptime-kuma:/app/data --name uptime-kuma louislam/uptime-kuma:2' }
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/louislam/uptime-kuma' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'home-assistant', name: 'Home Assistant', url: 'https://www.home-assistant.io/', group: 'infra',
    summary: '클라우드 없이 집 안 기기를 묶는 로컬 우선 스마트홈',
    description: '수천 가지 기기와 서비스를 연동해 자동화와 대시보드를 만드는 스마트홈 플랫폼이에요. 라즈베리 파이나 소형 서버에서 로컬로 돌아요. 매달 정기 릴리스가 나오고, 2026.11이 11월 4일에 배포됐어요.',
    pricing: 'open-source', tags: ['스마트홈', '자동화', '로컬', 'IoT'],
    specs: [
      { label: '대체 대상', value: 'SmartThings, Google Home' },
      { label: '설치 방식', value: 'Home Assistant OS, Container, Core' },
      { label: '라이선스', value: 'Apache-2.0' },
      { label: '릴리스 주기', value: '월 1회 (2026.11)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Linux', 'Docker', 'iOS', 'Android'], openSource: true, license: 'Apache-2.0',
    pros: ['연동되는 기기 범위가 사실상 가장 넓고 로컬 제어가 돼요.', '커뮤니티와 모바일 앱이 활발해요.'],
    catch: ['집 안 기기와 같은 네트워크에 있어야 쓸모가 커서, 원격 VPS보다 집 서버에 맞아요.', '월간 업데이트마다 바뀌는 게 많아요(2026.11은 엔티티 이름 체계가 바뀜). 업데이트 전에 릴리스 노트를 읽어야 해요.'],
    links: [{ label: '설치 안내', url: 'https://www.home-assistant.io/installation/' }],
    checked: '2026-11'
  },
  {
    id: 'forgejo', name: 'Forgejo', url: 'https://forgejo.org/', group: 'infra',
    summary: '비영리가 운영하는 가벼운 셀프호스팅 Git 포지',
    description: 'Git 저장소, 이슈, PR, CI(Actions)를 갖춘 경량 포지로, Gitea의 커뮤니티 포크예요. 2026년 셀프호스트 사용자 설문에서 Gitea를 제치고 가장 많이 쓰는 셀프호스팅 Git 플랫폼이 됐어요. 비영리 조직이 운영하는 GPL 프로젝트예요.',
    pricing: 'open-source', tags: ['Git', 'CI', 'Docker', '경량', 'Gitea 포크'],
    specs: [
      { label: '대체 대상', value: 'GitHub, GitLab' },
      { label: '설치 방식', value: 'Docker, 바이너리, 패키지' },
      { label: '라이선스', value: 'GPL-3.0' },
      { label: '운영 주체', value: '비영리(Codeberg e.V.)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux', 'Windows', 'macOS'], openSource: true, license: 'GPL-3.0',
    pros: ['바이너리 하나로 가볍게 돌고 Actions 호환 CI를 줘요.', '기업이 아닌 비영리가 운영해서 라이선스가 바뀔 걱정이 적어요.'],
    catch: ['Gitea와 점점 달라지고 있어서 쓰는 도구와 호환되는지 확인해야 해요.', '코드와 공식 사이트가 Codeberg에 있어요. 2026년 11월에 도메인이 잠시 정지되면서 접속이 끊긴 적이 있어요.'],
    links: [{ label: '설치 문서', url: 'https://forgejo.org/docs/latest/admin/installation/' }],
    checked: '2026-11'
  },
  {
    id: 'gitea', name: 'Gitea', url: 'https://about.gitea.com/', group: 'infra',
    summary: 'Forgejo의 원조, 바이너리 하나로 돌리는 Git 서비스',
    description: 'Git 저장소, 이슈, PR, CI(Actions), 패키지 레지스트리를 갖춘 가벼운 셀프호스팅 Git 서비스예요. Go로 만들어서 바이너리 하나나 공식 Docker 이미지로 바로 돌려요. 2022년 말 회사(Gitea Ltd) 설립을 계기로 커뮤니티가 Forgejo로 갈라져 나갔어요.',
    pricing: 'open-source', tags: ['Git', 'CI', 'Docker', '경량', 'Go'],
    specs: [
      { label: '대체 대상', value: 'GitHub, GitLab' },
      { label: '설치 방식', value: 'Docker, 바이너리, 패키지' },
      { label: '라이선스', value: 'MIT' },
      { label: '언어', value: 'Go' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux', 'Windows', 'macOS'], openSource: true, license: 'MIT',
    pros: ['MIT 라이선스라 쓰는 조건이 가장 느슨해요.', '자료와 튜토리얼이 많고, 작은 서버에서도 가볍게 돌아가요.'],
    catch: ['회사가 주도하는 프로젝트라 거버넌스를 중시하면 비영리가 운영하는 Forgejo가 더 맞을 수 있어요.', 'Gitea Ltd가 유료 호스팅(Gitea Cloud)도 팔아요. 셀프호스팅은 이 서비스와 별개로 직접 설치해서 써요.'],
    links: [{ label: '설치 문서', url: 'https://docs.gitea.com/installation/install-with-docker' }, { label: 'LICENSE', url: 'https://github.com/go-gitea/gitea/blob/main/LICENSE' }],
    checked: '2026-11'
  },
  {
    id: 'plausible-ce', name: 'Plausible Community Edition', url: 'https://github.com/plausible/community-edition', group: 'infra',
    summary: '쿠키 없는 가벼운 웹 방문 통계, 구글 애널리틱스 대체',
    description: '웹사이트 방문 통계를 쿠키 없이 한 화면에 보여 주는 분석 도구예요. 셀프호스팅용 Community Edition을 Docker Compose로 올려요. 내 사이트 방문자 데이터를 구글에 넘기기 싫을 때 써요.',
    pricing: 'open-source', tags: ['웹 분석', '프라이버시', 'Docker', 'AGPL'],
    specs: [
      { label: '대체 대상', value: 'Google Analytics' },
      { label: '최소 사양', value: 'RAM 2 GB 권장 (ClickHouse 때문)' },
      { label: '설치 방식', value: 'Docker Compose' },
      { label: '라이선스', value: 'AGPL-3.0' },
      { label: 'CPU 조건', value: 'SSE 4.2 또는 NEON 지원' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['대시보드가 한 화면이라 보기 쉽고, 스크립트가 가벼워요.', '데이터가 내 서버에만 쌓여요.'],
    catch: ['ClickHouse를 같이 돌려서 RAM이 2 GB 정도는 있어야 해요. 1 GB급 무료 VPS에는 무거워요.', 'CPU가 SSE 4.2나 NEON 명령어를 지원해야 해요(ClickHouse 조건).'],
    setup: [
      { text: '공식 README대로 CE 저장소 받기. 이후 .env에 BASE_URL 등 설정', code: 'git clone -b v3.0.1 --single-branch https://github.com/plausible/community-edition plausible-ce' },
      { text: '컨테이너 실행 후 BASE_URL에 접속해서 첫 계정 만들기', code: 'docker compose up -d' }
    ],
    links: [{ label: '설치 안내', url: 'https://github.com/plausible/community-edition' }],
    checked: '2026-11'
  },
  {
    id: 'umami', name: 'Umami', url: 'https://umami.is/', group: 'infra',
    summary: '쿠키 없이 쓰는 가벼운 웹 통계, MIT 라이선스',
    description: '방문자 수, 페이지뷰, 유입 경로를 쿠키 없이 보여 주는 웹 분석 도구예요. 공식 Docker 이미지와 PostgreSQL이 함께 올라가는 Compose 파일을 줘요. 여러 사이트를 한 대시보드에서 볼 수 있어요.',
    pricing: 'open-source', tags: ['웹 분석', '프라이버시', 'Docker', 'MIT'],
    specs: [
      { label: '대체 대상', value: 'Google Analytics' },
      { label: '설치 방식', value: 'Docker Compose, Node.js' },
      { label: '라이선스', value: 'MIT' },
      { label: '기본 포트', value: '3000' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'MIT',
    pros: ['MIT 라이선스라 제약이 거의 없어요.', '여러 사이트를 한 대시보드에서 볼 수 있어요.'],
    catch: ['처음 로그인 계정이 admin / umami로 정해져 있어요. 올리자마자 비밀번호를 바꿔야 해요.', '사이트마다 추적 스크립트를 직접 심어야 해요.'],
    setup: [
      { text: '공식 README의 Docker 이미지 받기', code: 'docker pull docker.umami.is/umami-software/umami:latest' },
      { text: '저장소의 Compose 파일로 PostgreSQL과 함께 실행', code: 'docker compose up -d' }
    ],
    links: [{ label: '설치 문서', url: 'https://github.com/umami-software/umami' }],
    checked: '2026-11'
  },
  {
    id: 'changedetection-io', name: 'changedetection.io', url: 'https://changedetection.io/', group: 'infra',
    summary: '웹페이지가 바뀌면 알려 주는 변경 감지 서버',
    description: '지정한 웹페이지를 주기적으로 확인하고, 내용이 바뀌면 알림으로 알려 줘요. 재입고, 가격, 공지 변경을 기다릴 때 써요. 공식 Docker 명령 한 줄로 실행해요.',
    pricing: 'open-source', tags: ['모니터링', '알림', 'Docker', '웹 감시'],
    specs: [
      { label: '대체 대상', value: 'Visualping 같은 유료 감시' },
      { label: '설치 방식', value: 'Docker, Compose, pip' },
      { label: '라이선스', value: 'Apache-2.0' },
      { label: '기본 포트', value: '5000' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['변경된 부분을 비교 화면으로 바로 보여 줘요.', '실행 한 줄이면 시작돼요.'],
    catch: ['자바스크립트로 그리는 페이지는 헤드리스 브라우저를 따로 붙여야 해요.', '사이트에 따라 봇 차단으로 가져오기가 막힐 수 있어요.'],
    setup: [
      { text: '공식 README의 Docker 실행. 이후 127.0.0.1:5000 접속', code: 'docker run -d --restart always -p "127.0.0.1:5000:5000" -v datastore-volume:/datastore --name changedetection.io docker.io/dgtlmoon/changedetection.io' }
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/dgtlmoon/changedetection.io' }],
    checked: '2026-11'
  },
  {
    id: 'restic', name: 'restic', url: 'https://restic.net/', group: 'infra',
    summary: '암호화와 중복 제거가 기본인 빠른 백업 CLI',
    description: '백업을 암호화하고 중복을 제거해 스냅샷으로 저장하는 명령줄 도구예요. Linux, macOS, Windows에서 돌고, 로컬 디스크나 원격 저장소 어디에든 보낼 수 있어요. 서버가 따로 필요 없어서 크론에 걸어 두기 좋아요.',
    pricing: 'open-source', tags: ['백업', '암호화', 'CLI', '중복 제거'],
    specs: [
      { label: '대체 대상', value: '클라우드 백업 구독' },
      { label: '설치 방식', value: '바이너리, 패키지' },
      { label: '라이선스', value: 'BSD-2-Clause' },
      { label: '지원 OS', value: 'Linux, macOS, Windows' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'macOS', 'Windows', 'CLI'], openSource: true, license: 'BSD-2-Clause',
    pros: ['백업이 기본적으로 암호화되고 스냅샷마다 중복이 제거돼요.', '단일 바이너리라 설치가 쉬워요.'],
    catch: ['GUI가 없고 명령줄만 있어요. 일정도 크론 같은 도구로 따로 걸어야 해요.', '비밀번호를 잃으면 백업을 복구할 수 없어요.'],
    setup: [
      { text: '공식 README의 시작 예시. 저장소 만들기', code: 'restic init --repo /tmp/backup' },
      { text: '폴더를 백업하기', code: 'restic --repo /tmp/backup backup ~/work' }
    ],
    links: [{ label: '문서', url: 'https://restic.readthedocs.io/en/latest' }],
    checked: '2026-11'
  },
  {
    id: 'homepage', name: 'Homepage', url: 'https://gethomepage.dev/', group: 'infra',
    summary: '내 서비스들을 한 장에 모아 보는 시작 페이지',
    description: '셀프호스팅하는 서비스 링크와 상태를 YAML 설정으로 한 대시보드에 모아 보여 주는 시작 페이지예요. Docker 소켓을 읽기 전용으로 연결하면 컨테이너 상태도 표시해요. 서비스가 늘어나서 주소가 헷갈릴 때 써요.',
    pricing: 'open-source', tags: ['대시보드', 'Docker', 'YAML', '시작 페이지'],
    specs: [
      { label: '설치 방식', value: 'Docker, Compose, 소스 빌드' },
      { label: '라이선스', value: 'GPL-3.0' },
      { label: '기본 포트', value: '3000' },
      { label: '설정', value: 'YAML 파일' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['위젯과 서비스 연동이 많아서 상태를 한눈에 봐요.', '설정이 파일이라 백업과 버전 관리가 쉬워요.'],
    catch: ['웹에서 설정을 고치는 화면이 없고 YAML을 직접 써야 해요.', '필수 환경 변수 HOMEPAGE_ALLOWED_HOSTS를 안 넣으면 접속이 막혀요.'],
    setup: [
      { text: '공식 README의 docker run. 호스트 주소와 설정 폴더를 내 값으로 바꾸기', code: 'docker run --name homepage \\\n  -e HOMEPAGE_ALLOWED_HOSTS=gethomepage.dev \\\n  -e PUID=1000 \\\n  -e PGID=1000 \\\n  -p 3000:3000 \\\n  -v /path/to/config:/app/config \\\n  -v /var/run/docker.sock:/var/run/docker.sock:ro \\\n  --restart unless-stopped \\\n  ghcr.io/gethomepage/homepage:latest' }
    ],
    links: [{ label: '설치 문서', url: 'https://gethomepage.dev/installation/' }],
    checked: '2026-11'
  },

  {
    id: 'joplin-server', name: 'Joplin Server', url: 'https://joplinapp.org/', group: 'productivity',
    summary: 'Joplin 노트를 내 서버로 동기화, 개인용 라이선스',
    description: 'Joplin 노트 앱의 동기화 서버로, 노트와 첨부 파일을 내 서버에 모아요. 서버를 직접 올리면 클라우드 구독 없이 기기 사이 동기화와 노트 공유가 돼요. 개인이 비상업 목적으로 쓰는 경우를 전제로 한 별도 라이선스예요.',
    pricing: 'free', tags: ['노트', '동기화', 'Docker', '개인용 라이선스'],
    specs: [
      { label: '대체 대상', value: 'Evernote 동기화' },
      { label: '설치 방식', value: 'Docker' },
      { label: '서버 라이선스', value: 'Joplin Server Personal Use License' },
      { label: '앱 라이선스', value: 'AGPL-3.0-or-later' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: false,
    pros: ['데스크톱과 모바일 앱이 성숙하고 마크다운 노트를 쓸 수 있어요.', '서버 없이도 쓸 수 있고, 서버를 올리면 노트 공유가 돼요.'],
    catch: ['서버(packages/server)는 오픈소스가 아니에요. 개인 비상업 목적만 허용하고, 서버를 올려 다른 사람에게 요금을 받는 건 안 돼요.', '앱 코드는 AGPL-3.0-or-later이지만 서버 디렉터리에는 별도 LICENSE가 적용돼요.'],
    links: [{ label: '서버 라이선스', url: 'https://github.com/laurent22/joplin/blob/dev/packages/server/LICENSE.md' }],
    checked: '2026-11'
  },
  {
    id: 'karakeep', name: 'Karakeep', url: 'https://karakeep.app/', group: 'productivity',
    summary: '링크와 메모를 AI가 태그 달아 주는 북마크 보관함',
    description: '링크, 메모, 이미지, PDF를 저장하고 제목과 미리보기를 자동으로 가져오는 북마크 앱이에요(예전 이름은 Hoarder). 로컬 모델(ollama)로 자동 태그와 요약도 돌릴 수 있고, 페이지 전체를 보관해서 링크가 죽어도 남겨 둬요. 모바일 앱과 브라우저 확장이 있어요.',
    pricing: 'open-source', tags: ['북마크', 'AI 태그', 'Docker', '모바일 앱', '아카이브'],
    specs: [
      { label: '대체 대상', value: 'Pocket (종료), Raindrop' },
      { label: '설치 방식', value: 'Docker Compose' },
      { label: '라이선스', value: 'AGPL-3.0' },
      { label: '앱', value: 'iOS, Android, 브라우저 확장' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'iOS', 'Android', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['전체 텍스트 검색과 OCR, 페이지 보관, 영상 보관(yt-dlp)이 들어 있어요.', '로컬 LLM만으로 태그를 달 수 있어서 데이터가 밖으로 안 나가요.'],
    catch: ['AI 태그와 요약은 외부 LLM API를 붙이거나 ollama 같은 로컬 모델을 직접 돌려야 해요.', '페이지 보관과 검색 인덱스가 같이 돌아서 작은 VPS에는 무거울 수 있어요.'],
    links: [{ label: '설치 문서', url: 'https://docs.karakeep.com/Installation/docker' }],
    checked: '2026-11'
  },
  {
    id: 'linkwarden', name: 'Linkwarden', url: 'https://linkwarden.app/', group: 'productivity',
    summary: '링크를 페이지째 보존하는 협업 북마크 관리자',
    description: '저장한 링크의 스크린샷, PDF, HTML을 자동으로 남기고, 리더 뷰에서 하이라이트와 메모도 달 수 있는 북마크 관리자예요. 컬렉션을 다른 사람과 함께 쓰고 권한도 나눌 수 있어요. iOS·Android 앱과 브라우저 확장이 있어요.',
    pricing: 'open-source', tags: ['북마크', '아카이브', 'Docker', '협업', '모바일 앱'],
    specs: [
      { label: '대체 대상', value: 'Pocket, Raindrop' },
      { label: '설치 방식', value: 'Docker Compose' },
      { label: '라이선스', value: 'AGPL-3.0' },
      { label: '보존 형식', value: '스크린샷, PDF, HTML' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'iOS', 'Android', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['링크가 사라져도 스크린샷과 PDF로 남아요.', '컬렉션 공유와 멤버별 권한이 돼요.'],
    catch: ['페이지를 저장해 두는 만큼 디스크를 꽤 먹어요.', '공식 클라우드가 따로 있어서, 셀프호스팅은 직접 올리고 업데이트를 챙겨야 해요.'],
    links: [{ label: '설치 문서', url: 'https://docs.linkwarden.app/self-hosting/installation' }],
    checked: '2026-11'
  },
  {
    id: 'miniflux', name: 'Miniflux', url: 'https://miniflux.app/', group: 'productivity',
    summary: '추적을 걷어 내고 본문만 보여 주는 미니멀 RSS 리더',
    description: '군더더기 없는 RSS 리더예요. 추적 픽셀과 URL의 utm 파라미터를 지우고, 외부 스크립트를 막아서 개인정보를 덜 흘려요. 단일 바이너리나 Docker 이미지로 올리고 PostgreSQL을 DB로 써요.',
    pricing: 'open-source', tags: ['RSS', '프라이버시', 'Docker', 'Go', '경량'],
    specs: [
      { label: '대체 대상', value: 'Feedly, Inoreader' },
      { label: '설치 방식', value: 'Docker, 바이너리, 패키지' },
      { label: '라이선스', value: 'Apache-2.0' },
      { label: 'DB', value: 'PostgreSQL' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['추적 픽셀 제거, 미디어 프록시 등 프라이버시 기능이 기본이에요.', '아주 가볍고 화면이 빨라요.'],
    catch: ['PostgreSQL이 필수라서 SQLite로는 못 돌려요.', '일부러 기능을 줄인 앱이라, 복잡한 필터나 확장은 FreshRSS가 더 나아요.'],
    links: [{ label: '설치 문서', url: 'https://miniflux.app/docs/installation.html' }],
    checked: '2026-11'
  },
  {
    id: 'freshrss', name: 'FreshRSS', url: 'https://freshrss.org/', group: 'productivity',
    summary: '확장과 API가 풍부한 PHP 기반 RSS 리더',
    description: '여러 사용자가 쓸 수 있는 셀프호스팅 RSS 리더예요. 사용자 정의 태그, 확장, 모바일 클라이언트용 API, 명령줄 도구가 있어요. RSS를 안 주는 사이트도 XPath로 긁어 올 수 있어요.',
    pricing: 'open-source', tags: ['RSS', 'PHP', 'Docker', '확장', '다중 사용자'],
    specs: [
      { label: '대체 대상', value: 'Feedly, Inoreader' },
      { label: '설치 방식', value: 'Docker, 수동 설치' },
      { label: '라이선스', value: 'AGPL-3.0' },
      { label: '요구 사항', value: 'PHP 8.2+, SQLite/MySQL/Postgres' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux', 'Windows'], openSource: true, license: 'AGPL-3.0',
    pros: ['라즈베리 파이 1에서도 돌 만큼 가벼워요.', '확장과 API가 많아서 모바일 RSS 앱을 골라 쓸 수 있어요.'],
    catch: ['PHP와 웹서버를 직접 맞춰야 해서 Docker 없이 설치하면 손이 가요.', '고정 릴리스(latest) 브랜치는 업데이트가 드물고 수정이 백포트되지 않아요.'],
    links: [{ label: '설치 문서', url: 'https://freshrss.github.io/FreshRSS/en/admins/03_Installation.html' }],
    checked: '2026-11'
  },
  {
    id: 'pi-hole', name: 'Pi-hole', url: 'https://pi-hole.net/', group: 'security',
    summary: '집 네트워크 전체의 광고와 추적기를 DNS로 차단',
    description: 'DNS 단계에서 광고와 추적 도메인을 막아서 네트워크의 모든 기기에 한꺼번에 적용해요. 라즈베리 파이 같은 저사양 기기에서 돌아가고, 웹 대시보드로 통계를 봐요. v6부터 API와 구성이 새로 바뀌었어요.',
    pricing: 'open-source', tags: ['광고 차단', 'DNS', 'Docker', '프라이버시'],
    specs: [
      { label: '대체 대상', value: '기기별 광고 차단 앱' },
      { label: '최소 사양', value: 'RAM 512 MB, 디스크 2 GB (권장 4 GB)' },
      { label: '설치 방식', value: '설치 스크립트, Docker' },
      { label: '라이선스', value: 'EUPL-1.2' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Linux', 'Docker'], openSource: true, license: 'EUPL-1.2',
    pros: ['스마트 TV까지 집 안 모든 기기에 한 번에 적용돼요.', '자원을 거의 안 써요.'],
    catch: ['DNS 차단이라 유튜브 광고처럼 같은 도메인에서 오는 광고는 못 막아요.', '공용 인터넷에 DNS 서버로 열어 두면 증폭 공격에 쓰일 수 있어요. 내부망이나 VPN 안에서만 쓰세요.'],
    setup: [
      { text: '공식 README의 설치 명령. 스크립트를 먼저 읽고 싶으면 wget으로 받아서 검토하기', code: 'curl -sSL https://install.pi-hole.net | bash' }
    ],
    links: [{ label: '요구사항', url: 'https://docs.pi-hole.net/main/prerequisites/' }],
    checked: '2026-11'
  },
  {
    id: 'adguard-home', name: 'AdGuard Home', url: 'https://adguard.com/adguard-home.html', group: 'security',
    summary: '설치 한 번으로 쓰는 DNS 광고 차단, DoH·DoT 내장',
    description: '단일 바이너리로 DNS 광고·추적 차단, 가정용 보호 기능, DoH/DoT/DoQ 암호화 DNS 서버를 한 번에 줘요. Pi-hole보다 설정이 단순해서 웹 UI만으로 대부분 끝나요.',
    pricing: 'open-source', tags: ['광고 차단', 'DNS', 'DoH', 'Docker'],
    specs: [
      { label: '대체 대상', value: '기기별 광고 차단 앱, NextDNS' },
      { label: '설치 방식', value: '설치 스크립트, Docker, 바이너리' },
      { label: '라이선스', value: 'GPL-3.0' },
      { label: '암호화 DNS', value: 'DoH, DoT, DoQ' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Linux', 'Windows', 'macOS', 'Docker'], openSource: true, license: 'GPL-3.0',
    pros: ['암호화 DNS 서버를 바로 열 수 있고 바이너리 하나로 끝나요.', '기기별 규칙과 자녀 보호 기능이 있어요.'],
    catch: ['Pi-hole처럼 DNS 차단이라 같은 도메인의 광고는 못 막아요.', '인터넷에 공개 DNS로 열면 악용되니 접근 제한이 필요해요.'],
    setup: [
      { text: '공식 README의 설치 명령', code: 'curl -s -S -L https://raw.githubusercontent.com/AdguardTeam/AdGuardHome/master/scripts/install.sh | sh -s -- -v' }
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/AdguardTeam/AdGuardHome' }],
    checked: '2026-11'
  },
  {
    id: 'wg-easy', name: 'wg-easy', url: 'https://github.com/wg-easy/wg-easy', group: 'security',
    summary: 'WireGuard VPN을 웹 UI로 쉽게 만드는 관리 도구',
    description: 'WireGuard VPN 서버와 클라이언트(QR 코드 포함)를 웹 UI에서 관리해요. 내 VPS를 개인 VPN으로 만드는 가장 쉬운 방법 중 하나예요. Docker Compose로 설치하고 HTTPS 리버스 프록시를 권해요.',
    pricing: 'open-source', tags: ['VPN', 'WireGuard', 'Docker', '웹 UI'],
    specs: [
      { label: '대체 대상', value: '상용 VPN 구독' },
      { label: '설치 방식', value: 'Docker Compose (docker run도 가능)' },
      { label: '라이선스', value: 'AGPL-3.0' },
      { label: '프로토콜', value: 'WireGuard' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['클라이언트 추가와 QR 코드 발급이 아주 쉬워요.', '설정이 단순해서 처음 써도 괜찮아요.'],
    catch: ['웹 UI를 인터넷에 그대로 열면 위험해요. HTTPS 프록시나 접근 제한이 필요해요.', '메이저 버전(v15)에서 설정 방식이 바뀌어서 옛 가이드의 환경 변수가 안 맞을 수 있어요.'],
    links: [{ label: '시작하기', url: 'https://wg-easy.github.io/wg-easy/latest/getting-started/' }],
    checked: '2026-11'
  },
  {
    id: 'headscale', name: 'Headscale', url: 'https://headscale.net/', group: 'security',
    summary: 'Tailscale 컨트롤 서버를 직접 운영하는 개인 tailnet',
    description: 'Tailscale의 컨트롤 서버를 오픈소스로 다시 만든 것으로, 개인이나 작은 조직이 tailnet 하나를 직접 운영해요. 공식 Tailscale 클라이언트를 그대로 써요. 프로젝트는 컨테이너와 리버스 프록시 구성을 공식 지원하지 않는다고 밝혀요.',
    pricing: 'open-source', tags: ['메시 VPN', 'Tailscale', 'WireGuard', '자체 서버'],
    specs: [
      { label: '대체 대상', value: 'Tailscale 컨트롤 서버' },
      { label: '설치 방식', value: '바이너리, 패키지 (문서 참고)' },
      { label: '라이선스', value: 'BSD-3-Clause' },
      { label: '범위', value: '단일 tailnet' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'CLI'], openSource: true, license: 'BSD-3-Clause',
    pros: ['기기 수나 계정 제한 없이 개인용 메시 VPN을 만들어요.', '공식 Tailscale 클라이언트와 호환돼요.'],
    catch: ['tailnet 하나만 되고, 공식적으로 Docker와 리버스 프록시를 지원하지 않는다고 안내해요.', 'Tailscale의 웹 관리 콘솔 같은 편의 기능이 없고, 별도 UI는 커뮤니티 프로젝트예요.'],
    links: [{ label: '문서', url: 'https://headscale.net/stable/' }],
    checked: '2026-11'
  },
  {
    id: 'authelia', name: 'Authelia', url: 'https://www.authelia.com/', group: 'security',
    summary: '리버스 프록시 앞에 2FA와 SSO를 붙이는 인증 서버',
    description: '내 서비스 앞에 로그인과 2단계 인증, SSO를 붙여 주는 가벼운 인증 서버예요. OIDC 제공자 기능이 있고 설정이 YAML 파일이라 코드로 관리하기 쉬워요. 셀프호스팅 앱 여러 개를 로그인 하나로 묶을 때 써요.',
    pricing: 'open-source', tags: ['SSO', '2FA', 'OIDC', 'Docker', '인증'],
    specs: [
      { label: '대체 대상', value: 'Google, Auth0 로그인' },
      { label: '설치 방식', value: 'Docker, 바이너리' },
      { label: '라이선스', value: 'Apache-2.0' },
      { label: '프로토콜', value: 'OIDC, 포워드 인증' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Docker', 'Web'], openSource: true, license: 'Apache-2.0',
    pros: ['가볍고 설정이 선언적이라 리버스 프록시와 잘 붙어요.', '2FA(TOTP, WebAuthn)를 지원해요.'],
    catch: ['웹 UI로 사용자와 정책을 관리하는 기능이 약해서 설정 파일을 직접 고쳐야 해요.', '앱이 OIDC를 지원하는지에 따라 연동 방식이 달라져요.'],
    links: [{ label: '문서', url: 'https://www.authelia.com/overview/prologue/introduction/' }],
    checked: '2026-11'
  },
  {
    id: 'authentik', name: 'authentik', url: 'https://goauthentik.io/', group: 'security',
    summary: '웹 UI로 관리하는 풀 기능 SSO 제공자',
    description: 'SAML, OIDC, LDAP, SCIM을 지원하는 ID 제공자예요. 사용자와 인증 흐름을 웹 UI에서 설정해요. Authelia보다 기능이 많은 대신 자원을 더 써요. 공식 설치는 Docker Compose예요.',
    pricing: 'open-source', tags: ['SSO', 'OIDC', 'SAML', 'LDAP', 'Docker'],
    specs: [
      { label: '대체 대상', value: 'Okta, Auth0' },
      { label: '최소 사양', value: '2코어, RAM 2 GB' },
      { label: '설치 방식', value: 'Docker Compose, Kubernetes' },
      { label: '라이선스', value: 'MIT (enterprise 디렉터리 제외)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'MIT',
    pros: ['웹 UI에 SAML, LDAP까지 갖춘 풀 기능 IdP예요.', '인증 흐름을 시각적으로 편집해요.'],
    catch: ['RAM이 2 GB 이상 필요해서 작은 VPS에는 무거워요.', 'enterprise 디렉터리의 코드는 MIT가 아니라 별도 라이선스예요.'],
    setup: [
      { text: '공식 Compose 파일을 받아 시크릿을 설정한 뒤 실행', code: 'wget https://docs.goauthentik.io/compose.yml\ndocker compose pull\ndocker compose up -d' }
    ],
    links: [{ label: '설치 문서', url: 'https://docs.goauthentik.io/install-config/install/docker-compose/' }],
    checked: '2026-11'
  },
  {
    id: 'caddy', name: 'Caddy', url: 'https://caddyserver.com/', group: 'security',
    summary: '설정 몇 줄로 HTTPS까지 붙는 웹서버·리버스 프록시',
    description: 'Go로 만든 웹서버이자 리버스 프록시로, 도메인만 적으면 HTTPS 인증서 발급과 갱신을 알아서 처리해요. 셀프호스팅 앱 앞에 붙이는 프록시로 많이 써요. 설정 파일(Caddyfile)이 짧아서 읽기 쉬워요.',
    pricing: 'open-source', tags: ['리버스 프록시', 'HTTPS', 'Go', '웹서버'],
    specs: [
      { label: '대체 대상', value: 'Nginx + certbot 조합' },
      { label: '설치 방식', value: '바이너리, 패키지, Docker' },
      { label: '라이선스', value: 'Apache-2.0' },
      { label: '핵심 기능', value: '자동 HTTPS' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Windows', 'macOS', 'Docker', 'CLI'], openSource: true, license: 'Apache-2.0',
    pros: ['인증서를 따로 신경 쓰지 않아도 HTTPS가 붙어요.', '설정 파일이 짧고 단일 바이너리예요.'],
    catch: ['도메인이 이 서버를 가리켜야 인증서가 발급돼요. 80, 443 포트가 열려 있어야 해요.', 'GUI가 없어서 설정 파일을 직접 써야 해요. 클릭으로 하고 싶다면 Nginx Proxy Manager가 맞아요.'],
    links: [{ label: '문서', url: 'https://caddyserver.com/docs/' }],
    checked: '2026-11'
  },
  {
    id: 'nginx-proxy-manager', name: 'Nginx Proxy Manager', url: 'https://nginxproxymanager.com/', group: 'security',
    summary: '웹 UI로 클릭해서 만드는 리버스 프록시와 SSL',
    description: 'Nginx 설정을 몰라도 웹 UI에서 도메인과 포워딩을 만들고 Let\'s Encrypt 인증서까지 붙여 주는 프록시 관리 도구예요. 미리 빌드된 Docker 이미지로 배포해요. 집에서 서비스 여러 개를 하나의 도메인 아래로 묶을 때 써요.',
    pricing: 'open-source', tags: ['리버스 프록시', 'SSL', 'Docker', '웹 UI'],
    specs: [
      { label: '대체 대상', value: 'Nginx 수동 설정' },
      { label: '설치 방식', value: 'Docker Compose' },
      { label: '라이선스', value: 'MIT' },
      { label: '사용 포트', value: '80, 81(관리), 443' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'MIT',
    pros: ['클릭만으로 프록시와 SSL을 설정해요.', '접근 목록과 기본 인증, 사용자 권한, 감사 로그가 있어요.'],
    catch: ['관리 화면(81번 포트)을 인터넷에 그대로 열면 위험해요. 접근을 막아 두세요.', '2.14 버전부터 armv7을 지원하지 않아요. 2.13.7 이미지 태그를 써야 해요.'],
    links: [{ label: '설치 안내', url: 'https://nginxproxymanager.com/setup/' }],
    checked: '2026-11'
  }
]);
