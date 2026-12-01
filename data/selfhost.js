OpenAtlas.add('selfhost', [
  {
    id: 'immich', name: 'Immich', url: 'https://immich.app/', group: 'files',
    summary: '구글 포토를 거의 그대로 대체하는 사진·영상 백업 서버',
    description: '휴대폰 앱이 자동 백업, 얼굴·장소·검색, 공유 앨범, 타임라인을 구글 포토와 비슷하게 제공합니다. 2025년 10월 첫 안정판 v2.0이 나왔고 이후에도 활발히 개발됩니다. 공식 설치 방식은 Docker Compose입니다.',
    pricing: 'open-source', tags: ['사진', '백업', 'Docker', 'AI 검색', '모바일 앱'],
    specs: [
      { label: '대체 대상', value: 'Google Photos' },
      { label: '최소 사양', value: 'RAM 6 GB · 2코어 (권장 8 GB · 4코어)' },
      { label: '설치 방식', value: 'Docker Compose' },
      { label: '라이선스', value: 'AGPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'iOS', 'Android', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['자동 백업과 얼굴·객체 검색까지 구글 포토의 핵심 기능이 갖춰져 있습니다.', '공식 문서와 모바일 앱이 잘 정리되어 있습니다.'],
    catch: ['공식 최소 RAM이 6 GB라 무료 VPS 대부분(1 GB급)에서는 돌리기 어렵고 집 서버나 큰 VPS가 필요합니다.', '메이저 버전이 빠르게 올라가므로(2026년 7월 v3.0) 업데이트 전에 릴리스 노트의 변경점을 읽어야 합니다.', '백업을 대체하는 서비스가 아니므로 원본은 별도 디스크에도 보관해야 합니다.'],
    setup: [
      { text: '공식 Compose 파일과 환경 파일을 내려받습니다.', code: 'mkdir ./immich-app && cd ./immich-app\nwget -O docker-compose.yml https://github.com/immich-app/immich/releases/latest/download/docker-compose.yml\nwget -O .env https://github.com/immich-app/immich/releases/latest/download/example.env' },
      { text: '.env에서 업로드 경로와 DB 비밀번호를 고친 뒤 실행합니다.', code: 'docker compose up -d' }
    ],
    links: [{ label: '설치 문서', url: 'https://docs.immich.app/install/docker-compose' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'nextcloud', name: 'Nextcloud', url: 'https://nextcloud.com/', group: 'files',
    summary: '드라이브·캘린더·연락처를 한 번에 대체하는 올인원 클라우드',
    description: '파일 동기화, 공유, 캘린더, 연락처, 문서 편집(앱 설치 시)을 한 서버에서 제공하는 가장 오래된 셀프호스팅 클라우드입니다. 앱 생태계가 넓어 구글 드라이브와 워크스페이스의 상당 부분을 대체합니다. 설치 방식은 웹 설치, Docker, Snap 등 다양합니다.',
    pricing: 'open-source', tags: ['클라우드', '파일 동기화', '캘린더', 'PHP', 'Docker'],
    specs: [
      { label: '대체 대상', value: 'Google Drive · Dropbox' },
      { label: '최소 사양', value: '프로세스당 RAM 128 MB (권장 512 MB)' },
      { label: '설치 방식', value: 'Docker · 웹 설치 · Snap' },
      { label: '라이선스', value: 'AGPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Docker'], openSource: true, license: 'AGPL-3.0',
    pros: ['클라이언트(PC·모바일)와 앱 생태계가 가장 성숙했습니다.', '개인부터 조직까지 확장할 수 있습니다.'],
    catch: ['PHP 기반이라 기본 상태는 느릴 수 있고 캐시(Redis)와 DB 튜닝이 필요합니다.', '앱을 많이 설치할수록 관리와 업그레이드 부담이 커집니다.', '기업용 구독 전용 기능이 따로 있습니다.'],
    links: [{ label: '시스템 요구사항', url: 'https://docs.nextcloud.com/server/latest/admin_manual/installation/system_requirements.html' }],
    checked: '2026-11'
  },
  {
    id: 'seafile', name: 'Seafile Community Edition', url: 'https://www.seafile.com/', group: 'files',
    summary: '가볍고 빠른 파일 동기화에 강한 드라이브 대체',
    description: '대용량·다수 파일 동기화 속도에 초점을 맞춘 파일 서버입니다. 라이브러리 단위 암호화와 버전 관리가 있고 Docker 단일 노드로 배포합니다. 무료 Community Edition은 클러스터링을 지원하지 않습니다.',
    pricing: 'open-source', tags: ['파일 동기화', '암호화', 'Docker', '드라이브'],
    specs: [
      { label: '대체 대상', value: 'Dropbox · Google Drive' },
      { label: '설치 방식', value: 'Docker (단일 노드) · Kubernetes' },
      { label: '라이선스', value: 'GPL-2.0 (서버), 일부 구성요소 Apache-2.0·GPL' },
      { label: '클러스터', value: 'Pro 전용' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Docker'], openSource: true, license: 'GPL-2.0',
    pros: ['큰 폴더 동기화가 빠른 편이고 클라이언트가 가볍습니다.', '라이브러리별 종단 암호화를 지원합니다.'],
    catch: ['Community Edition에는 클러스터와 일부 고급 기능이 없고 Pro 구독 전용입니다.', '구성요소마다 라이선스가 달라(서버 GPL-2.0, 일부 Apache·GPL) 상업 사용 전에 확인이 필요합니다.'],
    links: [{ label: '관리자 매뉴얼', url: 'https://manual.seafile.com/latest/setup/overview/' }],
    checked: '2026-11'
  },
  {
    id: 'syncthing', name: 'Syncthing', url: 'https://syncthing.net/', group: 'files',
    summary: '서버 없이 기기끼리 직접 파일을 동기화하는 P2P 도구',
    description: '중앙 서버나 계정 없이 기기끼리 암호화 연결로 폴더를 동기화합니다. 설치가 간단하고 자원 사용이 적어 NAS나 라즈베리 파이에 잘 맞습니다. 웹 UI는 로컬 포트로 제공됩니다.',
    pricing: 'open-source', tags: ['P2P', '동기화', '무계정', 'Docker', '경량'],
    specs: [
      { label: '대체 대상', value: 'Dropbox · Resilio Sync' },
      { label: '설치 방식', value: '바이너리 · Docker · 패키지' },
      { label: '라이선스', value: 'MPL-2.0' },
      { label: '구조', value: 'P2P (중앙 서버 없음)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Docker', 'Android'], openSource: true, license: 'MPL-2.0',
    pros: ['클라우드 계정이 필요 없고 데이터가 기기 사이에서만 오갑니다.', '자원 사용량이 적습니다.'],
    catch: ['웹에서 파일을 보거나 링크로 공유하는 기능이 없고 동기화 전용입니다.', '모든 기기가 꺼져 있으면 동기화가 멈추므로 상시 켜 둘 기기가 하나 필요합니다.', '공식 Android 앱은 2024년 종료되어 커뮤니티 포크를 써야 합니다.'],
    setup: [
      { text: 'Docker로 실행하는 예입니다(공식 README-Docker 기준). 이후 웹 UI에서 기기를 추가합니다.', code: 'docker run --network=host -e STGUIADDRESS= -v /wherever/st-sync:/var/syncthing syncthing/syncthing:latest' }
    ],
    links: [{ label: 'Docker 안내', url: 'https://github.com/syncthing/syncthing/blob/main/README-Docker.md' }],
    checked: '2026-11'
  },
  {
    id: 'photoprism', name: 'PhotoPrism', url: 'https://www.photoprism.app/', group: 'files',
    summary: 'AI 분류와 지도 보기를 갖춘 사진 관리 서버',
    description: '사진과 영상을 자동 태깅·얼굴 인식하고 지도·시간순으로 보여 주는 웹 앱입니다. 원본 폴더 구조를 그대로 두고 인덱싱하는 방식이라 기존 사진 정리에 맞습니다. 공식 문서는 Docker Compose를 권장합니다.',
    pricing: 'open-source', tags: ['사진', 'AI 분류', 'Docker', '지도'],
    specs: [
      { label: '대체 대상', value: 'Google Photos' },
      { label: '최소 사양', value: '2코어 · RAM 3 GB 이상 (스왑 4 GB 권장)' },
      { label: '설치 방식', value: 'Docker Compose' },
      { label: '라이선스', value: 'AGPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['원본 폴더를 건드리지 않고 인덱싱하므로 기존 라이브러리에 얹기 쉽습니다.', '지도와 분류 UI가 완성도 높습니다.'],
    catch: ['공식 모바일 자동 업로드 앱이 없어 폰 백업은 별도 도구가 필요하며, 그 면에서는 Immich가 낫습니다.', '일부 기능(멤버 계정 등)은 유료 멤버십 전용입니다.'],
    links: [{ label: '시작하기', url: 'https://docs.photoprism.app/getting-started/' }],
    checked: '2026-11'
  },
  {
    id: 'ente', name: 'Ente (self-host)', url: 'https://ente.io/', group: 'files',
    summary: '종단 암호화 사진 서비스를 직접 서버로 운영',
    description: '종단 암호화를 기본으로 하는 사진 백업 서비스이며 서버와 앱이 모두 오픈소스라 직접 운영할 수 있습니다. 공식 앱을 자체 서버에 연결해 쓰는 방식입니다. 서버(museum)는 Docker 이미지로 제공됩니다.',
    pricing: 'open-source', tags: ['사진', '종단 암호화', '백업', 'Docker'],
    specs: [
      { label: '대체 대상', value: 'Google Photos · iCloud 사진' },
      { label: '설치 방식', value: 'Docker (quickstart 스크립트·Compose)' },
      { label: '라이선스', value: 'AGPL-3.0' },
      { label: '암호화', value: '종단 암호화(E2EE)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'iOS', 'Android', 'macOS', 'Windows', 'Linux', 'Docker'], openSource: true, license: 'AGPL-3.0',
    pros: ['서버 관리자도 사진 내용을 볼 수 없는 E2EE 구조입니다.', '공식 앱을 그대로 쓰면서 서버만 내 것으로 바꿀 수 있습니다.'],
    catch: ['서버 측 AI 검색이 불가능한 구조라 검색은 기기 안에서 처리하며 Immich보다 기능이 적습니다.', '암호화 키를 잃으면 복구할 수 없습니다.'],
    links: [{ label: '셀프호스팅 문서', url: 'https://ente.io/help/self-hosting/' }],
    checked: '2026-11'
  },
  {
    id: 'paperless-ngx', name: 'Paperless-ngx', url: 'https://docs.paperless-ngx.com/', group: 'files',
    summary: '스캔 문서를 OCR로 검색·분류하는 문서 보관소',
    description: '스캔한 PDF와 이미지를 OCR해 전문 검색하고 태그와 규칙으로 자동 분류합니다. 종이 서류를 디지털로 정리하려는 용도에 맞는 사실상 표준입니다. 공식 설치 스크립트가 Docker Compose 구성을 만들어 줍니다.',
    pricing: 'open-source', tags: ['문서', 'OCR', '아카이브', 'Docker'],
    specs: [
      { label: '대체 대상', value: 'Evernote 스캔 보관 · Google Drive 문서 검색' },
      { label: '설치 방식', value: 'Docker Compose (설치 스크립트)' },
      { label: '라이선스', value: 'GPL-3.0' },
      { label: '핵심 기능', value: 'OCR · 자동 태깅' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['OCR과 자동 분류 덕분에 종이 서류 검색이 매우 편해집니다.', '커뮤니티가 크고 문서가 잘 되어 있습니다.'],
    catch: ['OCR이 CPU를 꽤 쓰므로 저사양 VPS에서는 처리가 느립니다.', '개인 서류가 모이므로 백업과 접근 제어를 직접 챙겨야 합니다.'],
    setup: [
      { text: '공식 README의 설치 스크립트를 실행하고 질문에 답합니다.', code: 'bash -c "$(curl -L https://raw.githubusercontent.com/paperless-ngx/paperless-ngx/main/install-paperless-ngx.sh)"' }
    ],
    links: [{ label: '설치 안내', url: 'https://docs.paperless-ngx.com/setup/' }],
    checked: '2026-11'
  },
  {
    id: 'filebrowser-quantum', name: 'FileBrowser Quantum', url: 'https://filebrowserquantum.com/', group: 'files',
    summary: '원조 File Browser 종료 후 이어지는 활발한 포크',
    description: '폴더를 웹에서 열고 업로드·공유하는 가벼운 파일 관리자입니다. 원조 filebrowser/filebrowser는 2026년 9월 아카이브될 예정이라 공지되어 유지보수가 끝났고, 이 포크가 OIDC·LDAP 로그인과 다중 소스 등을 추가해 개발을 이어 갑니다. 원조와는 설정 방식(config.yaml)이 달라 이전 가이드를 참고합니다.',
    pricing: 'open-source', tags: ['파일 관리', 'Docker', 'OIDC', '경량'],
    specs: [
      { label: '대체 대상', value: 'Google Drive 웹 · FTP 웹 관리' },
      { label: '설치 방식', value: 'Docker · 바이너리' },
      { label: '라이선스', value: 'Apache-2.0' },
      { label: '원조 상태', value: '2026-09 아카이브 예정 공지' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux', 'Windows', 'macOS'], openSource: true, license: 'Apache-2.0',
    pros: ['설치가 간단하고 가벼우며 OIDC·2FA 로그인을 지원합니다.', '원조에서 쓰던 방식과 비슷해 이전이 쉽습니다.'],
    catch: ['원조 프로젝트의 공식 후계가 아니라 별도 커뮤니티 포크이며 설정 파일 형식이 다릅니다.', '개인 메인테이너 중심이라 지속성은 원조 공지처럼 인력에 좌우될 수 있습니다.'],
    links: [{ label: '시작하기', url: 'https://filebrowserquantum.com/en/docs/getting-started/' }, { label: '원조 종료 공지 기사', url: 'https://linuxiac.com/popular-self-hosted-file-manager-file-browser-is-shutting-down/' }],
    checked: '2026-11'
  },

  {
    id: 'jellyfin', name: 'Jellyfin', url: 'https://jellyfin.org/', group: 'media',
    summary: '구독·계정 없이 쓰는 완전 무료 미디어 서버',
    description: '영화·드라마·음악·사진을 스트리밍하는 미디어 서버로, 유료 기능 없이 전부 무료입니다. 웹, 모바일, TV 앱을 지원하고 하드웨어 트랜스코딩도 됩니다. Docker 이미지를 공식 제공합니다.',
    pricing: 'open-source', tags: ['미디어 서버', '스트리밍', 'Docker', 'TV 앱'],
    specs: [
      { label: '대체 대상', value: 'Plex · Netflix식 개인 라이브러리' },
      { label: '설치 방식', value: 'Docker · 패키지 · Windows/macOS 설치' },
      { label: '라이선스', value: 'GPL-2.0' },
      { label: '추적·유료', value: '없음' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'Android', 'iOS', 'Docker'], openSource: true, license: 'GPL-2.0',
    pros: ['유료 플랜이나 계정 연동 없이 모든 기능을 쓸 수 있습니다.', '플러그인과 TV·모바일 앱이 다양합니다.'],
    catch: ['트랜스코딩은 CPU나 GPU 자원을 많이 쓰므로 무료 VPS에서는 직접 재생(Direct Play) 위주로 써야 합니다.', '메타데이터와 일부 클라이언트 완성도는 Plex보다 떨어질 수 있습니다.'],
    links: [{ label: '설치 문서', url: 'https://jellyfin.org/docs/general/installation/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'navidrome', name: 'Navidrome', url: 'https://www.navidrome.org/', group: 'media',
    summary: '가벼운 개인 음악 스트리밍 서버, Subsonic 앱 호환',
    description: '내 음악 파일을 웹과 Subsonic 호환 앱으로 스트리밍하는 단일 바이너리 서버입니다. 자원이 적게 들어 소형 VPS와 NAS에 잘 맞습니다. 대용량 라이브러리도 빠르게 인덱싱합니다.',
    pricing: 'open-source', tags: ['음악', '스트리밍', 'Subsonic', 'Docker', '경량'],
    specs: [
      { label: '대체 대상', value: 'Spotify · Apple Music (내 음원)' },
      { label: '설치 방식', value: 'Docker · 바이너리' },
      { label: '라이선스', value: 'GPL-3.0' },
      { label: '호환', value: 'Subsonic/OpenSubsonic 앱' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Linux', 'macOS', 'Windows', 'Docker'], openSource: true, license: 'GPL-3.0',
    pros: ['매우 가볍고 설치가 쉽습니다.', '다양한 서드파티 모바일 앱을 쓸 수 있습니다.'],
    catch: ['음원은 내가 직접 갖고 있어야 하며 구독형 카탈로그는 없습니다.', '공식 모바일 앱이 없어 서드파티 앱 품질에 의존합니다.'],
    links: [{ label: 'Docker 설치', url: 'https://www.navidrome.org/docs/installation/docker/' }],
    checked: '2026-11'
  },
  {
    id: 'audiobookshelf', name: 'Audiobookshelf', url: 'https://www.audiobookshelf.org/', group: 'media',
    summary: '오디오북과 팟캐스트를 위한 전용 서버와 앱',
    description: '오디오북·전자책·팟캐스트를 관리하고 진행도를 기기 간에 동기화하는 서버입니다. 공식 Android·iOS 앱이 있고 오프라인 다운로드를 지원합니다. 팟캐스트 구독과 자동 다운로드도 됩니다.',
    pricing: 'open-source', tags: ['오디오북', '팟캐스트', '전자책', 'Docker', '모바일 앱'],
    specs: [
      { label: '대체 대상', value: 'Audible · 팟캐스트 앱' },
      { label: '설치 방식', value: 'Docker · 바이너리' },
      { label: '라이선스', value: 'GPL-3.0' },
      { label: '앱', value: 'Android · iOS 공식' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Android', 'iOS', 'Docker', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['재생 위치와 책갈피가 기기 간에 동기화됩니다.', '공식 모바일 앱이 있어 접근성이 좋습니다.'],
    catch: ['오디오북은 직접 구해 올려야 하고 DRM이 걸린 파일은 변환 문제가 따릅니다.'],
    links: [{ label: '공식 문서', url: 'https://www.audiobookshelf.org/docs' }],
    checked: '2026-11'
  },
  {
    id: 'kavita', name: 'Kavita', url: 'https://www.kavitareader.com/', group: 'media',
    summary: '만화·웹소설·전자책을 보는 가벼운 웹 리더 서버',
    description: '만화(CBZ·CBR), 전자책(EPUB), PDF를 웹에서 바로 읽는 서버입니다. 독서 진행도와 컬렉션 관리를 지원합니다. Docker 이미지로 간단히 올립니다.',
    pricing: 'open-source', tags: ['만화', '전자책', 'EPUB', 'Docker', '리더'],
    specs: [
      { label: '대체 대상', value: '리디·카카오페이지식 개인 서재 / Comixology' },
      { label: '설치 방식', value: 'Docker · 바이너리' },
      { label: '라이선스', value: 'GPL-3.0' },
      { label: '형식', value: 'CBZ · CBR · EPUB · PDF' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux', 'Windows', 'macOS'], openSource: true, license: 'GPL-3.0',
    pros: ['웹 리더 완성도가 높고 사용자·권한 관리가 있습니다.', '가볍게 돌아갑니다.'],
    catch: ['파일 이름과 폴더 구조를 규칙에 맞춰야 정리가 잘 됩니다.', 'Komga와 기능이 겹치므로 둘 중 하나만 고르면 됩니다.'],
    links: [{ label: '위키', url: 'https://wiki.kavitareader.com/' }],
    checked: '2026-11'
  },
  {
    id: 'komga', name: 'Komga', url: 'https://komga.org/', group: 'media',
    summary: '만화·전자책 서버, OPDS와 서드파티 앱 지원이 넓음',
    description: '만화와 전자책 라이브러리를 웹과 OPDS 리더 앱으로 제공하는 서버입니다. 메타데이터 편집과 읽기 목록, 사용자 관리가 있습니다. Java 기반이며 Docker 이미지를 제공합니다.',
    pricing: 'open-source', tags: ['만화', '전자책', 'OPDS', 'Docker'],
    specs: [
      { label: '대체 대상', value: 'Comixology · 만화 앱 구독' },
      { label: '설치 방식', value: 'Docker · JAR' },
      { label: '라이선스', value: 'MIT' },
      { label: '프로토콜', value: 'OPDS · Kobo 동기화' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux', 'Windows', 'macOS'], openSource: true, license: 'MIT',
    pros: ['MIT 라이선스이며 OPDS·서드파티 앱 지원이 넓습니다.', '메타데이터 관리 기능이 충실합니다.'],
    catch: ['JVM 기반이라 메모리 사용이 Go·.NET 기반 서버보다 큰 편입니다.'],
    links: [{ label: '문서', url: 'https://komga.org/' }],
    checked: '2026-11'
  },

  {
    id: 'vaultwarden', name: 'Vaultwarden', url: 'https://github.com/dani-garcia/vaultwarden', group: 'security',
    summary: 'Bitwarden 클라이언트와 호환되는 초경량 비밀번호 서버',
    description: 'Rust로 다시 구현한 비공식 Bitwarden 호환 서버로, 공식 Bitwarden 앱·확장을 그대로 씁니다. 메모리를 적게 쓰고 단일 컨테이너로 돌아가 1 GB급 서버에도 맞습니다. HTTPS 리버스 프록시 뒤에서 운영하는 것이 전제입니다.',
    pricing: 'open-source', tags: ['비밀번호', 'Bitwarden', 'Docker', 'Rust', '경량'],
    specs: [
      { label: '대체 대상', value: 'Bitwarden 클라우드 · 1Password · LastPass' },
      { label: '설치 방식', value: 'Docker (단일 컨테이너)' },
      { label: '라이선스', value: 'AGPL-3.0' },
      { label: '클라이언트', value: '공식 Bitwarden 앱·확장' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['유료인 조직 기능과 TOTP 등을 자체 서버에서 쓸 수 있고 자원 소모가 매우 적습니다.', '공식 Bitwarden 클라이언트를 그대로 쓸 수 있습니다.'],
    catch: ['Bitwarden과 무관한 비공식 프로젝트이며, 서버 호환성 때문에 2026년 8월 v1.37.2처럼 업데이트를 제때 해야 클라이언트가 계속 연결됩니다.', '볼트가 내 서버에 있으므로 HTTPS, 백업, 침입 대응을 전부 직접 책임져야 합니다.'],
    setup: [
      { text: '공식 README의 예시입니다. DOMAIN과 경로를 바꾸고 앞단에 HTTPS 프록시를 둡니다.', code: 'docker run --detach --name vaultwarden \\\n  --env DOMAIN="https://vw.domain.tld" \\\n  --volume /vw-data/:/data/ \\\n  --restart unless-stopped \\\n  --publish 127.0.0.1:8000:80 \\\n  vaultwarden/server:latest' }
    ],
    links: [{ label: '위키', url: 'https://github.com/dani-garcia/vaultwarden/wiki' }],
    featured: true, checked: '2026-11'
  },

  {
    id: 'memos', name: 'Memos', url: 'https://usememos.com/', group: 'productivity',
    summary: '트위터식 타임라인으로 쓰는 가벼운 개인 메모',
    description: '짧은 메모를 타임라인에 쌓는 마크다운 메모 서비스입니다. 데이터가 한 폴더에 모여 백업이 쉽고 API와 웹 클리퍼가 있습니다. 한 줄 Docker 명령으로 시작할 수 있습니다.',
    pricing: 'open-source', tags: ['메모', '마크다운', 'Docker', 'API', '경량'],
    specs: [
      { label: '대체 대상', value: 'Google Keep · 간단 메모 앱' },
      { label: '설치 방식', value: 'Docker · 바이너리' },
      { label: '라이선스', value: 'MIT' },
      { label: '데이터 위치', value: '한 폴더(~/.memos)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'MIT',
    pros: ['설치와 백업이 가장 쉬운 축에 속합니다.', 'MIT 라이선스입니다.'],
    catch: ['폴더·계층 구조가 약해 긴 문서 정리에는 맞지 않습니다.', '0.31.0 이전 버전에서 올릴 때는 먼저 v0.31.0을 거쳐야 하는 업그레이드 조건이 있습니다.'],
    setup: [
      { text: '공식 README의 실행 명령입니다. 이후 localhost:5230에서 첫 계정을 만듭니다.', code: 'docker run -d \\\n  --name memos \\\n  -p 5230:5230 \\\n  -v ~/.memos:/var/opt/memos \\\n  neosmemo/memos:stable' }
    ],
    links: [{ label: '배포 가이드', url: 'https://usememos.com/docs/deploy' }],
    checked: '2026-11'
  },
  {
    id: 'mealie', name: 'Mealie', url: 'https://mealie.io/', group: 'productivity',
    summary: 'URL만 넣으면 레시피를 가져오는 요리·식단 관리',
    description: '웹 페이지 URL에서 레시피를 자동으로 가져와 저장하고, 식단표와 장보기 목록을 만듭니다. 가족이 함께 쓰는 레시피 서가로 쓰기 좋습니다. SQLite 기본이며 PostgreSQL도 지원합니다.',
    pricing: 'open-source', tags: ['레시피', '식단', 'Docker', '가족 공유'],
    specs: [
      { label: '대체 대상', value: '레시피 앱 · 장보기 목록 앱' },
      { label: '설치 방식', value: 'Docker Compose' },
      { label: '라이선스', value: 'AGPL-3.0' },
      { label: 'DB', value: 'SQLite(기본) · PostgreSQL' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['레시피 자동 가져오기가 편합니다.', '가족 계정과 식단표를 지원합니다.'],
    catch: ['32비트 ARM은 지원하지 않습니다.', '레시피 사이트 구조에 따라 가져오기가 실패할 수 있습니다.'],
    links: [{ label: '설치 안내', url: 'https://mealie.io/documentation/getting-started/installation/installation-checklist/' }],
    checked: '2026-11'
  },
  {
    id: 'actual-budget', name: 'Actual Budget', url: 'https://actualbudget.org/', group: 'productivity',
    summary: '로컬 우선 가계부, 봉투 예산 방식과 서버 동기화',
    description: '봉투(envelope) 예산 방식의 개인 가계부로, 데이터는 기기에 저장되고 서버로 동기화됩니다. 종단 암호화 동기화 옵션이 있고 빠른 UI가 장점입니다. 서버는 단일 Docker 컨테이너입니다.',
    pricing: 'open-source', tags: ['가계부', '예산', 'Docker', '로컬 우선'],
    specs: [
      { label: '대체 대상', value: 'YNAB · 뱅크샐러드류 가계부' },
      { label: '설치 방식', value: 'Docker · npm' },
      { label: '라이선스', value: 'MIT' },
      { label: '기본 포트', value: '5006' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'MIT',
    pros: ['데이터가 기기에 있어 서버가 꺼져도 쓸 수 있습니다.', 'YNAB식 예산법이 그대로 구현되어 있습니다.'],
    catch: ['은행 자동 연동은 외국 서비스(GoCardless 등) 위주라 국내 은행은 사실상 불가하며 CSV 가져오기를 써야 합니다.'],
    setup: [
      { text: '공식 문서의 실행 명령입니다. 데이터 경로를 바꿔서 실행합니다.', code: 'docker run --pull=always --restart=unless-stopped -d -p 5006:5006 -v YOUR/PATH/TO/DATA:/data --name my_actual_budget actualbudget/actual-server:latest' }
    ],
    links: [{ label: 'Docker 설치', url: 'https://actualbudget.org/docs/install/docker' }],
    checked: '2026-11'
  },
  {
    id: 'stirling-pdf', name: 'Stirling-PDF', url: 'https://www.stirlingpdf.com/', group: 'productivity',
    summary: '병합·분할·변환·OCR 등 PDF 도구를 내 서버에서',
    description: '웹 UI로 PDF 병합, 분할, 압축, OCR, 변환 같은 작업을 처리하는 도구 모음입니다. 파일이 외부로 나가지 않아 민감한 문서에 적합합니다. 한 줄 Docker 명령으로 실행합니다.',
    pricing: 'open-source', tags: ['PDF', 'OCR', 'Docker', '문서 도구'],
    specs: [
      { label: '대체 대상', value: 'Adobe Acrobat · 온라인 PDF 사이트' },
      { label: '설치 방식', value: 'Docker · 데스크톱' },
      { label: '라이선스', value: 'MIT (일부 디렉터리는 별도 상용 라이선스)' },
      { label: '기본 포트', value: '8080' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Windows', 'macOS', 'Linux'], openSource: true, license: 'MIT',
    pros: ['수십 가지 PDF 작업을 한 곳에서 처리하며 파일이 내 서버를 벗어나지 않습니다.', '로그인 없이 바로 쓸 수 있습니다.'],
    catch: ['저장소의 LICENSE에 따르면 proprietary 등 일부 디렉터리는 MIT가 아닌 별도 라이선스이므로 상용 배포 시 확인이 필요합니다.', '유료 엔터프라이즈 기능(SSO 등)이 별도로 있습니다.'],
    setup: [
      { text: '공식 README의 실행 명령입니다. 실행 후 localhost:8080에 접속합니다.', code: 'docker run -p 8080:8080 docker.stirlingpdf.com/stirlingtools/stirling-pdf' }
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/Stirling-Tools/Stirling-PDF' }],
    checked: '2026-11'
  },
  {
    id: 'n8n', name: 'n8n', url: 'https://n8n.io/', group: 'productivity',
    summary: '노코드 자동화(Zapier 대체), fair-code 라이선스',
    description: '노드를 이어 워크플로를 만드는 자동화 도구로 1,500개 이상의 연동을 제공합니다. 셀프호스팅은 무료이지만 OSI 기준의 오픈소스가 아니라 Sustainable Use License(fair-code)를 씁니다. 내부 업무용이나 개인 사용에는 문제가 없으나 재판매나 제품 포함에는 제약이 있습니다.',
    pricing: 'free', tags: ['자동화', '워크플로', 'Docker', 'fair-code', 'AI'],
    specs: [
      { label: '대체 대상', value: 'Zapier · Make' },
      { label: '설치 방식', value: 'Docker · npm · 설치 스크립트' },
      { label: '라이선스', value: 'Sustainable Use License (fair-code)' },
      { label: '오픈소스 여부', value: '아님(소스 공개)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux', 'CLI'], openSource: false,
    pros: ['셀프호스팅은 실행 횟수 제한 없이 무료입니다.', '코드 노드와 AI 연동이 강력합니다.'],
    catch: ['OSI 오픈소스가 아니며 라이선스상 SaaS로 재판매하는 등의 상업적 사용이 제한됩니다.', '.ee. 파일의 엔터프라이즈 기능(SSO 등)은 유료 라이선스가 필요합니다.'],
    setup: [
      { text: '공식 README의 Docker 실행입니다. 이후 localhost:5678에 접속합니다.', code: 'docker volume create n8n_data\ndocker run -it --rm --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n' }
    ],
    links: [{ label: '라이선스', url: 'https://github.com/n8n-io/n8n/blob/master/LICENSE.md' }],
    checked: '2026-11'
  },
  {
    id: 'docmost', name: 'Docmost', url: 'https://docmost.com/', group: 'productivity',
    summary: '노션·컨플루언스 대체용 협업 위키',
    description: '워크스페이스와 스페이스, 실시간 공동 편집, 다이어그램(Draw.io·Excalidraw·Mermaid)을 지원하는 위키입니다. 팀 문서화에 쓰기 좋습니다. Outline은 BSL 라이선스라 오픈소스가 아니어서 대안으로 이쪽을 골랐습니다.',
    pricing: 'open-source', tags: ['위키', '협업', '문서', 'Docker'],
    specs: [
      { label: '대체 대상', value: 'Notion · Confluence' },
      { label: '설치 방식', value: 'Docker Compose' },
      { label: '라이선스', value: 'AGPL-3.0 (엔터프라이즈 기능 별도)' },
      { label: '편집', value: '실시간 공동 편집' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['Notion과 비슷한 편집 경험을 제공합니다.', '다이어그램 임베드가 기본입니다.'],
    catch: ['비교적 신생 프로젝트라 기능과 연동이 Notion·Confluence에 미치지 못합니다.', 'SSO 등 일부 기능은 유료 엔터프라이즈 라이선스 전용입니다.'],
    links: [{ label: '문서', url: 'https://docmost.com/docs' }],
    checked: '2026-11'
  },
  {
    id: 'firefly-iii', name: 'Firefly III', url: 'https://www.firefly-iii.org/', group: 'productivity',
    summary: '거래 내역을 규칙으로 정리하는 개인 재무 관리자',
    description: '수입·지출·계좌를 기록하고 규칙으로 자동 분류하며 리포트를 만드는 PHP 기반 재무 관리 앱입니다. 복식부기식 구조와 API가 있습니다. Actual보다 자유도와 리포트가 강한 대신 설정이 무겁습니다.',
    pricing: 'open-source', tags: ['가계부', '재무', 'Docker', 'API', 'PHP'],
    specs: [
      { label: '대체 대상', value: 'Mint · 뱅크샐러드류 가계부' },
      { label: '설치 방식', value: 'Docker Compose' },
      { label: '라이선스', value: 'AGPL-3.0' },
      { label: '언어', value: 'PHP (Laravel)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['규칙, 태그, 예산, 리포트가 풍부합니다.', 'API가 있어 자동화와 연동이 쉽습니다.'],
    catch: ['초기 설정과 개념 학습이 필요하고 모바일 앱은 서드파티입니다.', '은행 자동 연동은 별도 도구(Data Importer)와 외국 서비스에 의존합니다.'],
    links: [{ label: '설치 문서', url: 'https://docs.firefly-iii.org/' }],
    checked: '2026-11'
  },

  {
    id: 'coolify', name: 'Coolify', url: 'https://coolify.io/', group: 'infra',
    summary: '내 VPS를 Heroku·Vercel처럼 쓰는 셀프호스팅 PaaS',
    description: 'Git 저장소를 연결해 배포하고 DB, 백업, SSL, 알림까지 웹 UI로 관리하는 PaaS입니다. SSH로 접근 가능한 여러 서버를 한 UI에서 다룹니다. 설치는 루트 스크립트 한 줄입니다.',
    pricing: 'open-source', tags: ['PaaS', 'Docker', '배포', 'VPS'],
    specs: [
      { label: '대체 대상', value: 'Heroku · Vercel · Netlify' },
      { label: '최소 사양', value: '2코어 · RAM 2 GB · 디스크 10 GB' },
      { label: '설치 방식', value: '설치 스크립트 (Docker)' },
      { label: '라이선스', value: 'Apache-2.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['앱·DB·정적 사이트를 한 UI에서 배포하고 SSL이 자동입니다.', '클라우드 버전 없이도 기능 제한이 없습니다.'],
    catch: ['권장 RAM이 2 GB라 1 GB급 무료 VPS에서는 빠듯하며, 자체 컨테이너 때문에 VPS를 거의 전용으로 써야 합니다.', '루트 권한 스크립트를 내려받아 실행하는 방식이므로 신뢰 가능한 새 서버에서만 실행합니다.'],
    setup: [
      { text: '루트로 로그인한 뒤 공식 설치 명령을 실행합니다.', code: 'curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash' }
    ],
    links: [{ label: '설치 문서', url: 'https://coolify.io/docs/get-started/installation' }],
    checked: '2026-11'
  },
  {
    id: 'dokploy', name: 'Dokploy', url: 'https://dokploy.com/', group: 'infra',
    summary: 'Docker Swarm 기반 셀프호스팅 PaaS, Coolify 대안',
    description: 'Git 배포, 데이터베이스, 백업, 모니터링을 웹 UI로 제공하는 PaaS입니다. 2026년 1월 엔터프라이즈 기능(SSO, 세분화 권한, 감사 로그 등)을 proprietary 디렉터리로 분리하고 별도 소스공개 라이선스를 도입했습니다. 기존 핵심 코드는 Apache-2.0 그대로입니다.',
    pricing: 'open-source', tags: ['PaaS', 'Docker', 'Swarm', '배포'],
    specs: [
      { label: '대체 대상', value: 'Heroku · Vercel' },
      { label: '최소 사양', value: 'RAM 2 GB · 디스크 30 GB' },
      { label: '설치 방식', value: '설치 스크립트 (Docker)' },
      { label: '라이선스', value: 'Apache-2.0 (proprietary 디렉터리 제외)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['Swarm으로 다중 서버 확장이 쉽고 UI가 직관적입니다.', '핵심 기능은 무료입니다.'],
    catch: ['2026년 라이선스 구조가 바뀌어 enterprise 기능은 소스공개(source-available)이며 상업적 재판매 권한이 없습니다. 사용 전 저장소의 proprietary 경로를 확인하세요.', '최소 RAM 2 GB가 필요합니다.'],
    setup: [
      { text: '공식 문서의 설치 명령입니다. 새 서버에서 루트로 실행합니다.', code: 'curl -sSL https://dokploy.com/install.sh | sh' }
    ],
    links: [{ label: '설치 문서', url: 'https://docs.dokploy.com/docs/core/installation' }],
    checked: '2026-11'
  },
  {
    id: 'komodo', name: 'Komodo', url: 'https://komo.do/', group: 'infra',
    summary: '여러 서버의 컨테이너를 관리하는 Portainer 대안',
    description: '여러 서버에 걸친 Docker 컨테이너, 스택, 빌드, 배포를 관리하는 도구입니다. 서버 수나 API에 제한이 없다고 프로젝트가 밝힙니다. Portainer CE가 2.x에서 더 이상 기능 개발이 없는 상태가 되면서 2026년 설문에서 사용자가 늘었습니다.',
    pricing: 'open-source', tags: ['Docker', '컨테이너', '배포', '관리'],
    specs: [
      { label: '대체 대상', value: 'Portainer · Docker 관리 UI' },
      { label: '설치 방식', value: 'Docker Compose' },
      { label: '라이선스', value: 'GPL-3.0' },
      { label: '서버 수 제한', value: '없음' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['여러 호스트를 한 UI와 API로 관리하며 사용 제한이 없습니다.', '자동 빌드와 배포 기능이 있습니다.'],
    catch: ['개념(Core와 Periphery 구성)이 Portainer보다 복잡합니다.', '비교적 신생 프로젝트라 문서와 레퍼런스가 적습니다.'],
    links: [{ label: '문서', url: 'https://komo.do/' }],
    checked: '2026-11'
  },
  {
    id: 'uptime-kuma', name: 'Uptime Kuma', url: 'https://uptimekuma.org/', group: 'infra',
    summary: '내 서비스 가동 상태를 감시하고 알려 주는 모니터',
    description: 'HTTP, TCP, Ping, DNS 등을 주기적으로 확인하고 다운되면 텔레그램·디스코드 등으로 알립니다. 상태 페이지도 만들 수 있습니다. 한 줄 Docker 명령으로 실행합니다.',
    pricing: 'open-source', tags: ['모니터링', '알림', 'Docker', '상태 페이지', '경량'],
    specs: [
      { label: '대체 대상', value: 'UptimeRobot · Pingdom' },
      { label: '설치 방식', value: 'Docker · Compose · Node.js' },
      { label: '라이선스', value: 'MIT' },
      { label: '기본 포트', value: '3001' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux', 'Windows'], openSource: true, license: 'MIT',
    pros: ['모니터 수 제한 없이 90여 종 알림 채널을 쓸 수 있습니다.', '설치와 UI가 매우 간단합니다.'],
    catch: ['모니터링 서버가 죽으면 알림도 못 보내므로 다른 곳(다른 VPS)에 두는 것이 좋습니다.', 'NFS 같은 파일시스템은 데이터 저장소로 지원하지 않습니다.'],
    setup: [
      { text: '공식 README의 Docker 명령입니다. 이후 localhost:3001에서 관리자 계정을 만듭니다.', code: 'docker run -d --restart=always -p 3001:3001 -v uptime-kuma:/app/data --name uptime-kuma louislam/uptime-kuma:2' }
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/louislam/uptime-kuma' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'home-assistant', name: 'Home Assistant', url: 'https://www.home-assistant.io/', group: 'infra',
    summary: '클라우드 없이 집 안 기기를 묶는 로컬 우선 홈 자동화',
    description: '수천 개 기기·서비스를 연동해 자동화와 대시보드를 제공하는 스마트홈 플랫폼입니다. 라즈베리 파이나 소형 서버에서 로컬로 동작합니다. 매월 정기 릴리스가 나오며 2026.11이 11월 4일에 배포되었습니다.',
    pricing: 'open-source', tags: ['스마트홈', '자동화', '로컬', 'IoT'],
    specs: [
      { label: '대체 대상', value: 'SmartThings · Google Home' },
      { label: '설치 방식', value: 'Home Assistant OS · Container · Core' },
      { label: '라이선스', value: 'Apache-2.0' },
      { label: '릴리스 주기', value: '월 1회 (2026.11)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Linux', 'Docker', 'iOS', 'Android'], openSource: true, license: 'Apache-2.0',
    pros: ['기기 연동 범위가 사실상 가장 넓고 로컬 제어가 가능합니다.', '커뮤니티와 모바일 앱이 활발합니다.'],
    catch: ['집 안 기기와 같은 네트워크에 있어야 의미가 커서 원격 VPS보다는 집 서버에 맞습니다.', '월간 업데이트에 변경점이 많아(2026.11은 엔티티 이름 체계 변경) 업데이트 전에 릴리스 노트를 읽어야 합니다.'],
    links: [{ label: '설치 안내', url: 'https://www.home-assistant.io/installation/' }],
    checked: '2026-11'
  },
  {
    id: 'forgejo', name: 'Forgejo', url: 'https://forgejo.org/', group: 'infra',
    summary: '비영리가 운영하는 가벼운 셀프호스팅 Git 포지',
    description: 'Git 저장소, 이슈, PR, CI(Actions)를 제공하는 경량 포지로 Gitea의 커뮤니티 포크입니다. 2026년 셀프호스트 사용자 설문에서 Gitea를 앞질러 가장 많이 쓰는 셀프호스팅 Git 플랫폼이 되었습니다. 비영리 조직이 운영하는 GPL 프로젝트입니다.',
    pricing: 'open-source', tags: ['Git', 'CI', 'Docker', '경량', 'Gitea 포크'],
    specs: [
      { label: '대체 대상', value: 'GitHub · GitLab' },
      { label: '설치 방식', value: 'Docker · 바이너리 · 패키지' },
      { label: '라이선스', value: 'GPL-3.0' },
      { label: '운영 주체', value: '비영리(Codeberg e.V.)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux', 'Windows', 'macOS'], openSource: true, license: 'GPL-3.0',
    pros: ['단일 바이너리로 가볍게 돌고 Actions 호환 CI를 제공합니다.', '기업이 아닌 비영리 거버넌스라 라이선스 변경 위험이 낮습니다.'],
    catch: ['Gitea와 점점 갈라지고 있어 도구 호환성을 확인해야 합니다.', '코드와 공식 사이트가 Codeberg에 있어 2026년 11월 도메인 일시 정지 같은 사고로 접속이 끊긴 적이 있습니다.'],
    links: [{ label: '설치 문서', url: 'https://forgejo.org/docs/latest/admin/installation/' }],
    checked: '2026-11'
  },

  {
    id: 'pi-hole', name: 'Pi-hole', url: 'https://pi-hole.net/', group: 'security',
    summary: '네트워크 전체 광고·추적기를 DNS로 차단',
    description: 'DNS 단계에서 광고와 추적 도메인을 차단해 네트워크의 모든 기기에 적용합니다. 라즈베리 파이 같은 저사양 기기에서 돌며 웹 대시보드로 통계를 봅니다. v6부터 API와 구성이 새로 바뀌었습니다.',
    pricing: 'open-source', tags: ['광고 차단', 'DNS', 'Docker', '프라이버시'],
    specs: [
      { label: '대체 대상', value: '기기별 광고 차단 앱' },
      { label: '최소 사양', value: 'RAM 512 MB · 디스크 2 GB (권장 4 GB)' },
      { label: '설치 방식', value: '설치 스크립트 · Docker' },
      { label: '라이선스', value: 'EUPL-1.2' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Linux', 'Docker'], openSource: true, license: 'EUPL-1.2',
    pros: ['집 안 모든 기기(스마트 TV 포함)에 한 번에 적용됩니다.', '자원이 매우 적게 듭니다.'],
    catch: ['DNS 차단이라 유튜브 광고처럼 같은 도메인에서 오는 광고는 막지 못합니다.', '공용 인터넷에 DNS 서버로 열어 두면 증폭 공격에 악용되므로 내부망이나 VPN 안에서만 씁니다.'],
    setup: [
      { text: '공식 README의 설치 명령입니다. 실행 전 스크립트를 읽어 보려면 wget으로 받아 검토합니다.', code: 'curl -sSL https://install.pi-hole.net | bash' }
    ],
    links: [{ label: '요구사항', url: 'https://docs.pi-hole.net/main/prerequisites/' }],
    checked: '2026-11'
  },
  {
    id: 'adguard-home', name: 'AdGuard Home', url: 'https://adguard.com/adguard-home.html', group: 'security',
    summary: '설치 한 번으로 쓰는 DNS 광고 차단, DoH·DoT 내장',
    description: '단일 바이너리로 DNS 광고·추적 차단, 가정용 보호 기능, DoH/DoT/DoQ 암호화 DNS 서버를 제공합니다. Pi-hole보다 설정이 단순하고 웹 UI에서 대부분 해결됩니다.',
    pricing: 'open-source', tags: ['광고 차단', 'DNS', 'DoH', 'Docker'],
    specs: [
      { label: '대체 대상', value: '기기별 광고 차단 앱 · NextDNS' },
      { label: '설치 방식', value: '설치 스크립트 · Docker · 바이너리' },
      { label: '라이선스', value: 'GPL-3.0' },
      { label: '암호화 DNS', value: 'DoH · DoT · DoQ' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Linux', 'Windows', 'macOS', 'Docker'], openSource: true, license: 'GPL-3.0',
    pros: ['암호화 DNS 서버를 바로 열 수 있고 단일 바이너리입니다.', '클라이언트별 규칙과 부모 보호 기능이 있습니다.'],
    catch: ['Pi-hole과 마찬가지로 DNS 차단이라 같은 도메인의 광고는 못 막습니다.', '인터넷에 공개 DNS로 열면 악용되므로 접근 제한이 필요합니다.'],
    setup: [
      { text: '공식 README의 설치 명령입니다.', code: 'curl -s -S -L https://raw.githubusercontent.com/AdguardTeam/AdGuardHome/master/scripts/install.sh | sh -s -- -v' }
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/AdguardTeam/AdGuardHome' }],
    checked: '2026-11'
  },
  {
    id: 'wg-easy', name: 'wg-easy', url: 'https://github.com/wg-easy/wg-easy', group: 'security',
    summary: 'WireGuard VPN을 웹 UI로 쉽게 만드는 관리 도구',
    description: 'WireGuard VPN 서버와 클라이언트(QR 포함) 관리를 웹 UI로 단순화합니다. 내 VPS를 개인 VPN으로 쓰는 가장 쉬운 방법 중 하나입니다. Docker Compose로 설치하며 HTTPS 리버스 프록시를 권장합니다.',
    pricing: 'open-source', tags: ['VPN', 'WireGuard', 'Docker', '웹 UI'],
    specs: [
      { label: '대체 대상', value: '상용 VPN 구독' },
      { label: '설치 방식', value: 'Docker Compose (docker run도 가능)' },
      { label: '라이선스', value: 'AGPL-3.0' },
      { label: '프로토콜', value: 'WireGuard' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['클라이언트 추가와 QR 코드 발급이 매우 쉽습니다.', '설정이 단순해 초보자에게 맞습니다.'],
    catch: ['웹 UI를 인터넷에 그대로 노출하면 위험하므로 HTTPS 프록시나 접근 제한이 필요합니다.', '메이저 버전(v15)에서 설정 방식이 바뀌어 옛 가이드의 환경 변수가 맞지 않을 수 있습니다.'],
    links: [{ label: '시작하기', url: 'https://wg-easy.github.io/wg-easy/latest/getting-started/' }],
    checked: '2026-11'
  },
  {
    id: 'headscale', name: 'Headscale', url: 'https://headscale.net/', group: 'security',
    summary: 'Tailscale 컨트롤 서버를 직접 운영, 개인 tailnet',
    description: 'Tailscale의 컨트롤 서버를 오픈소스로 다시 구현한 것으로, 개인이나 작은 조직의 단일 tailnet을 운영합니다. 공식 Tailscale 클라이언트를 그대로 씁니다. 프로젝트는 컨테이너와 리버스 프록시 구성을 공식 지원하지 않는다고 밝힙니다.',
    pricing: 'open-source', tags: ['메시 VPN', 'Tailscale', 'WireGuard', '자체 서버'],
    specs: [
      { label: '대체 대상', value: 'Tailscale 컨트롤 서버' },
      { label: '설치 방식', value: '바이너리 · 패키지 (문서 참고)' },
      { label: '라이선스', value: 'BSD-3-Clause' },
      { label: '범위', value: '단일 tailnet' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'CLI'], openSource: true, license: 'BSD-3-Clause',
    pros: ['기기 수나 계정에 제한 없는 개인용 메시 VPN을 만들 수 있습니다.', '공식 Tailscale 클라이언트와 호환됩니다.'],
    catch: ['단일 tailnet 한정이며 공식적으로 Docker와 리버스 프록시를 지원하지 않는다고 안내합니다.', 'Tailscale의 일부 편의 기능(웹 관리 콘솔 등)이 없고 별도 UI는 커뮤니티 프로젝트입니다.'],
    links: [{ label: '문서', url: 'https://headscale.net/stable/' }],
    checked: '2026-11'
  },
  {
    id: 'authelia', name: 'Authelia', url: 'https://www.authelia.com/', group: 'security',
    summary: '리버스 프록시 앞단에 2FA·SSO를 붙이는 인증 서버',
    description: '자체 서비스 앞에 로그인과 2단계 인증, SSO를 붙이는 경량 인증 서버입니다. OIDC 제공자 기능이 있고 설정이 YAML 파일이라 코드로 관리하기 쉽습니다. 여러 셀프호스팅 앱을 하나의 로그인으로 묶을 때 씁니다.',
    pricing: 'open-source', tags: ['SSO', '2FA', 'OIDC', 'Docker', '인증'],
    specs: [
      { label: '대체 대상', value: 'Google·Auth0 로그인' },
      { label: '설치 방식', value: 'Docker · 바이너리' },
      { label: '라이선스', value: 'Apache-2.0' },
      { label: '프로토콜', value: 'OIDC · 포워드 인증' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Docker', 'Web'], openSource: true, license: 'Apache-2.0',
    pros: ['가볍고 설정이 선언적이며 리버스 프록시와 잘 붙습니다.', '2FA(TOTP, WebAuthn)를 지원합니다.'],
    catch: ['웹 UI로 사용자·정책을 관리하는 기능이 약하고 설정 파일 편집이 기본입니다.', '앱별로 OIDC 지원 여부에 따라 연동 방식이 달라집니다.'],
    links: [{ label: '문서', url: 'https://www.authelia.com/overview/prologue/introduction/' }],
    checked: '2026-11'
  },
  {
    id: 'authentik', name: 'authentik', url: 'https://goauthentik.io/', group: 'security',
    summary: '웹 UI로 관리하는 풀 기능 ID 제공자(SSO)',
    description: 'SAML, OIDC, LDAP, SCIM을 지원하는 ID 제공자로 웹 UI에서 사용자와 흐름을 설정합니다. Authelia보다 기능이 많고 자원이 더 듭니다. 공식 설치는 Docker Compose입니다.',
    pricing: 'open-source', tags: ['SSO', 'OIDC', 'SAML', 'LDAP', 'Docker'],
    specs: [
      { label: '대체 대상', value: 'Okta · Auth0' },
      { label: '최소 사양', value: '2코어 · RAM 2 GB' },
      { label: '설치 방식', value: 'Docker Compose · Kubernetes' },
      { label: '라이선스', value: 'MIT (enterprise 디렉터리 제외)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker', 'Linux'], openSource: true, license: 'MIT',
    pros: ['웹 UI와 SAML·LDAP까지 갖춘 풀 기능 IdP입니다.', '플로우를 시각적으로 편집할 수 있습니다.'],
    catch: ['RAM 2 GB 이상이 필요해 작은 VPS에는 무겁습니다.', 'enterprise 디렉터리의 코드는 MIT가 아닌 별도 라이선스입니다.'],
    setup: [
      { text: '공식 문서의 Compose 파일을 받아 시크릿을 설정한 뒤 실행합니다.', code: 'wget https://docs.goauthentik.io/compose.yml\ndocker compose pull\ndocker compose up -d' }
    ],
    links: [{ label: '설치 문서', url: 'https://docs.goauthentik.io/install-config/install/docker-compose/' }],
    checked: '2026-11'
  }
]);
