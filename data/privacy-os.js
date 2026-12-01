OpenAtlas.add('privacy-os', [
  /* ---------- 모바일 ---------- */
  {
    id: 'grapheneos', name: 'GrapheneOS', url: 'https://grapheneos.org/', group: 'mobile',
    summary: '보안이 가장 단단한 모바일 OS, Pixel 전용',
    description: 'AOSP를 보안 위주로 강화한 모바일 OS예요. 앱마다 격리하는 샌드박스와 메모리 보호를 강하게 걸었고, 구글 서비스는 일반 앱처럼 가둬서 필요할 때만 설치해요. 보안과 프라이버시를 최우선으로 두고 싶은 Pixel 사용자에게 맞아요.',
    pricing: 'open-source', tags: ['Pixel 전용', 'AOSP', '샌드박스 Play', '하드닝'],
    specs: [
      { label: '지원 기기', value: 'Pixel 6a~10a, Fold, Tablet 포함' },
      { label: '기반', value: 'AOSP (Android)' },
      { label: '업데이트', value: '월간 보안 패치, 수시 릴리스' },
      { label: '구글 서비스', value: '샌드박스 Play (선택 설치)' },
      { label: '라이선스', value: 'MIT 중심 (AOSP는 Apache-2.0)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android'], openSource: true, license: 'MIT',
    pros: ['브라우저에서 USB로 연결해 설치하는 웹 인스톨러가 있어요.', 'Play 서비스를 샌드박스 앱으로 돌려서 구글에 시스템 권한을 주지 않아요.', '프로필, 연락처 범위 지정, 센서 권한 같은 프라이버시 기능이 기본으로 있어요.'],
    catch: ['공식 지원 기기는 Pixel뿐이에요. 2026년 3월 Motorola와 협업을 발표했지만 아직 Pixel만 지원해요.', 'Pixel 6와 6 Pro는 legacy 연장 지원 단계라서 새로 산다면 Pixel 8 이상이 좋아요.', 'Play Integrity를 요구하는 일부 금융, 결제 앱은 동작하지 않을 수 있어요.'],
    setup: [
      { text: 'Pixel을 사서 설정에서 OEM 잠금 해제 켜기' },
      { text: '웹 인스톨러(grapheneos.org/install/web)에서 USB로 연결해 설치' },
      { text: '필요하면 앱 스토어에서 Google Play 서비스를 설치' }
    ],
    links: [{ label: '설치 가이드', url: 'https://grapheneos.org/install/' }, { label: '릴리스 노트', url: 'https://grapheneos.org/releases' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'calyxos', name: 'CalyxOS', url: 'https://calyxos.org/', group: 'mobile',
    summary: '1년 쉬고 2026년 7월에 돌아온 microG 기반 OS',
    description: 'Calyx Institute가 만드는 프라이버시 중심 Android OS예요. 구글 서비스 자리에 microG를 넣어서 대부분의 앱이 그대로 돌아가고, Pixel뿐 아니라 Fairphone에도 설치할 수 있어요. 2025년 8월에 업데이트가 멈췄다가 2026년 7월 재개됐고, 지금은 Android 17 기반 8.x 릴리스가 나와요.',
    pricing: 'open-source', tags: ['microG', 'Pixel', 'Fairphone', 'AOSP'],
    specs: [
      { label: '지원 기기', value: 'Pixel 4a 5G~10a, Fairphone 4·5·6' },
      { label: '기반', value: 'AOSP (Android 17)' },
      { label: '업데이트', value: '월간 보안 패치 재개 (2026-11 기준 8.0.5.20)' },
      { label: '구글 서비스', value: 'microG' },
      { label: '라이선스', value: 'Apache-2.0 (AOSP 기반)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android'], openSource: true, license: 'Apache-2.0',
    pros: ['웹 인스톨러로 설치하고, 시스템 앱은 CalyxOS App Updater로 따로 업데이트해요.', 'microG 덕분에 구글 앱 없이도 푸시 알림이 돼요.'],
    catch: ['2025년 8월부터 약 1년간 릴리스가 멈춘 적이 있어서 장기 지속성은 지켜봐야 해요.', '오래된 기기는 연장 지원 뒤 종료돼요. 공식 EOL 안내를 꼭 확인하세요.', '보안 강화 수준은 GrapheneOS보다 낮아요. Verizon 판매 Pixel은 설치할 수 없어요.'],
    setup: [
      { text: '지원 기기를 고르고 OEM 잠금 해제' },
      { text: '웹 인스톨러(calyxos.org/install)에서 설치' }
    ],
    links: [{ label: '뉴스와 릴리스', url: 'https://calyxos.org/news/' }, { label: '설치', url: 'https://calyxos.org/install/' }],
    checked: '2026-11'
  },
  {
    id: 'e-os', name: '/e/OS (Murena)', url: 'https://e.foundation/e-os/', group: 'mobile',
    summary: '구글 없이 앱 호환까지 챙긴 입문용 deGoogled OS',
    description: '프랑스 e Foundation이 만들고 Murena가 기기를 파는 deGoogled Android예요. LineageOS를 바탕으로 구글 서비스를 microG로 바꾸고, 검색, 위치, 시간 서버까지 구글을 쓰지 않게 했어요. 기기에 익숙하지 않아도 Device Selector에서 폰을 고르면 설치 가이드가 바로 나와요.',
    pricing: 'open-source', tags: ['microG', 'LineageOS', '입문', 'Murena'],
    specs: [
      { label: '지원 기기', value: '다양한 폰 (Device Selector 참고)' },
      { label: '기반', value: 'LineageOS (AOSP)' },
      { label: '업데이트', value: '기기별 정기 릴리스' },
      { label: '구글 서비스', value: 'microG, BeaconDB 위치' },
      { label: '라이선스', value: 'Apache-2.0 외 혼합' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android'], openSource: true, license: 'Apache-2.0',
    pros: ['App Lounge에서 앱별 추적기와 권한 점수를 보여줘요.', 'Murena 계정은 권장일 뿐 필수가 아니에요.', '지원 기기가 많아 가진 폰을 그대로 쓸 수 있는 경우가 많아요.'],
    catch: ['하드닝은 거의 없어서 보안은 GrapheneOS와 차이가 커요.', '기기마다 업데이트 속도와 보안 패치 수준이 달라요.', '일부 한국 금융 앱은 구글 인증 때문에 막힐 수 있어요.'],
    setup: [
      { text: '문서의 Device Selector에서 폰 모델 찾기' },
      { text: '가이드에 따라 부트로더 잠금 해제 후 설치' }
    ],
    links: [{ label: '기기 목록과 설치', url: 'https://doc.e.foundation/devices' }],
    checked: '2026-11'
  },
  {
    id: 'iodeos', name: 'iodéOS', url: 'https://iode.tech/iodeos/', group: 'mobile',
    summary: '시스템 수준 광고 차단이 들어간 프랑스산 LineageOS',
    description: 'iodé가 LineageOS와 microG를 바탕으로 만든 구글 프리 Android예요. 앱 추적기를 DNS 수준에서 막는 기능이 기본으로 들어 있고, Thunderbird 모바일, HeliBoard 키보드 같은 오픈소스 앱이 기본 탑재돼요. 2026년 3월에 7.3이 안정 릴리스로 나왔어요.',
    pricing: 'open-source', tags: ['microG', 'LineageOS', '광고 차단'],
    specs: [
      { label: '지원 기기', value: 'Fairphone, Pixel 등 일부 기기' },
      { label: '기반', value: 'LineageOS (AOSP)' },
      { label: '업데이트', value: '기기별 정기 릴리스, 7.3 안정판' },
      { label: '구글 서비스', value: 'microG' },
      { label: '라이선스', value: 'Apache-2.0 외 혼합' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android'], openSource: true, license: 'Apache-2.0',
    pros: ['추적기 차단이 시스템 안에 있어서 앱을 따로 안 깔아도 돼요.', '업데이트 앱으로 OTA 갱신이 돼요.'],
    catch: ['지원 기기 목록이 /e/OS나 LineageOS보다 훨씬 좁아요.', 'Pixel 전용 하드닝은 없어요.'],
    setup: [
      { text: '공식 사이트에서 내 기기가 지원되는지 확인' },
      { text: '설치 가이드에 따라 부트로더를 풀고 플래시' }
    ],
    links: [{ label: '공식 사이트', url: 'https://iode.tech/iodeos/' }],
    checked: '2026-11'
  },
  {
    id: 'lineageos', name: 'LineageOS', url: 'https://lineageos.org/', group: 'mobile',
    summary: '프라이버시 OS는 아니지만 오래된 폰을 살리는 기본기',
    description: '구글 앱이 없는 순정에 가까운 Android 커스텀 롬이에요. 프라이버시 전용 OS는 아니지만, 제조사 지원이 끊긴 폰에 최신 Android를 올려 주고 /e/OS나 iodéOS 같은 많은 파생판의 바탕이 돼요. 구글 앱은 직접 GApps를 얹거나 microG를 따로 넣어야 해요.',
    pricing: 'open-source', tags: ['AOSP', '구형 기기', '커스텀 롬', '구글 앱 선택'],
    specs: [
      { label: '지원 기기', value: '수백 개 (삼성, 샤오미, OnePlus 등)' },
      { label: '기반', value: 'AOSP, 현재 Android 16 (LineageOS 23)' },
      { label: '업데이트', value: '6개월 주기 메이저, 정기 보안 패치' },
      { label: '구글 서비스', value: '없음 (GApps나 microG 직접 추가)' },
      { label: '라이선스', value: 'Apache-2.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android'], openSource: true, license: 'Apache-2.0',
    pros: ['지원 기기가 가장 많고 한국에서 많이 쓰는 폰도 꽤 있어요.', '서비스 계정이 필요 없고 설치 문서가 기기별로 잘 정리돼 있어요.'],
    catch: ['프라이버시 기본값이 강하지 않아요. 부트로더 잠금을 풀고 쓰는 경우가 많아요.', '기기별 유지 보수자 사정에 따라 업데이트가 끊길 수 있어요.', '공식 빌드는 verified boot가 약해서 보안은 순정보다 낮을 수 있어요.'],
    setup: [
      { text: 'wiki.lineageos.org에서 내 기기 검색' },
      { text: '기기 문서에 맞게 잠금 해제와 설치' }
    ],
    links: [{ label: '기기 목록', url: 'https://wiki.lineageos.org/devices/' }],
    checked: '2026-11'
  },
  {
    id: 'postmarketos', name: 'postmarketOS', url: 'https://postmarketos.org/', group: 'mobile',
    summary: 'Android 없이 Alpine Linux를 폰에 올리는 실험',
    description: 'Alpine Linux를 바탕으로 한 모바일용 Linux 배포판이에요. Android가 아니라 메인라인 Linux 커널을 목표로 해서, 구글 서비스가 아예 없어요. 일상용보다는 취미와 자유 소프트웨어 실험에 가까워요.',
    pricing: 'open-source', tags: ['Alpine', '메인라인 커널', 'Linux 폰', '실험적'],
    specs: [
      { label: '지원 기기', value: '수십 기기, 기기별 지원 등급 상이' },
      { label: '기반', value: 'Alpine Linux' },
      { label: '업데이트', value: '약 6개월마다 stable 릴리스' },
      { label: '구글 서비스', value: '없음' },
      { label: '라이선스', value: 'GPL-3.0 외 혼합' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android'], openSource: true, license: 'GPL-3.0',
    pros: ['구글과 Android 의존성이 없어서 가장 철저하게 벗어날 수 있어요.', 'Plasma Mobile, Phosh, Sxmo 등 데스크톱 환경을 골라 쓸 수 있어요.'],
    catch: ['기기마다 통화, 카메라, GPS 같은 기능 지원 정도가 달라요.', '안드로이드 앱은 Waydroid 같은 별도 방법이 필요해요.', '한국 통신사와 VoLTE, 통화 품질이 되는지는 기기마다 달라서 보조 폰으로 쓰는 편이 안전해요.'],
    setup: [
      { text: 'wiki.postmarketos.org에서 내 기기 지원 등급 확인' },
      { text: 'pmbootstrap으로 이미지 만들어 플래시', code: 'pmbootstrap init' }
    ],
    links: [{ label: '기기 목록', url: 'https://wiki.postmarketos.org/wiki/Devices' }],
    checked: '2026-11'
  },
  {
    id: 'ubuntu-touch', name: 'Ubuntu Touch (UBports)', url: 'https://ubuntu-touch.io/', group: 'mobile',
    summary: '비영리 UBports가 이어 가는 Linux 폰 OS',
    description: 'Canonical이 손을 뗀 뒤 UBports 재단이 이어 가는 모바일 Linux예요. 2025년 9월에 Ubuntu 24.04 기반 1.0이 나왔고 12월에 1.1이 이어졌어요. 설치 도구가 있어서 지원 기기에는 비교적 쉽게 올릴 수 있어요.',
    pricing: 'open-source', tags: ['Linux 폰', 'Lomiri', 'UBports', 'Waydroid'],
    specs: [
      { label: '지원 기기', value: 'Fairphone, Pixel 3a, OnePlus 등 (공식 목록)' },
      { label: '기반', value: 'Ubuntu 24.04 (20.04도 병행)' },
      { label: '업데이트', value: 'OTA 업데이트 (24.04 1.1, 2025-12)' },
      { label: '구글 서비스', value: '없음' },
      { label: '라이선스', value: 'GPL 계열 혼합' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Android'], openSource: true, license: 'GPL-3.0',
    pros: ['UBports Installer로 PC에서 GUI로 설치해요.', 'Waydroid로 안드로이드 앱 일부를 돌릴 수 있어요.'],
    catch: ['앱 생태계가 작아서 메신저나 은행 앱은 한계가 있어요.', '기기마다 지원하는 기능이 달라요.'],
    setup: [
      { text: 'devices.ubuntu-touch.io에서 내 기기 확인' },
      { text: 'UBports Installer로 설치' }
    ],
    links: [{ label: '지원 기기', url: 'https://devices.ubuntu-touch.io/' }],
    checked: '2026-11'
  },

  /* ---------- 데스크톱·라이브 ---------- */
  {
    id: 'tails', name: 'Tails', url: 'https://tails.net/', group: 'desktop',
    summary: 'USB로 부팅하고 흔적 없이 끝나는 Tor OS',
    description: 'USB로 부팅해서 쓰는 Debian 기반 라이브 OS예요. 모든 연결이 Tor를 거치고, 끄면 램이 지워져서 컴퓨터에 흔적이 남지 않아요. 남의 컴퓨터나 감시 위험이 있는 상황에서 잠깐 쓰기 좋아요.',
    pricing: 'open-source', tags: ['Tor', '라이브 USB', '익명', 'Debian'],
    specs: [
      { label: '하드웨어', value: 'x86-64 PC, 8 GB 이상 USB' },
      { label: '기반', value: 'Debian' },
      { label: '최신', value: 'Tails 7.18 (Tor Browser 16.0.3)' },
      { label: '업데이트', value: '수시 자동 업그레이드' },
      { label: '라이선스', value: 'GPL-3.0 외' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['기본으로 흔적이 남지 않고, 필요하면 암호화된 영구 저장소를 만들 수 있어요.', '공식 사이트의 설치 안내가 단계별로 잘 정리돼 있어요.'],
    catch: ['Tor 때문에 속도가 느리고 일부 사이트는 접속을 막아요.', '최신 노트북이나 일부 Wi-Fi 칩셋은 호환이 안 될 수 있어요.', 'USB 저장 공간은 일부만 영구 저장소로 쓰고 나머지는 휘발돼요.'],
    setup: [
      { text: 'tails.net에서 USB 이미지 내려받기' },
      { text: 'balenaEtcher 같은 도구로 USB에 쓰기' },
      { text: '부팅 메뉴에서 USB로 부팅' }
    ],
    links: [{ label: '설치 가이드', url: 'https://tails.net/install/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'qubes-os', name: 'Qubes OS', url: 'https://www.qubes-os.org/', group: 'desktop',
    summary: '앱마다 가상머신으로 가르는 격리 중심 OS',
    description: 'Xen 하이퍼바이저 위에서 작업, 개인, 일회용 같은 용도를 각각 별도 VM(qube)으로 나눠 돌리는 데스크톱 OS예요. 한 VM이 뚫려도 다른 VM은 안전하게 유지하는 것이 목표예요. 최신 안정판은 4.3.2예요.',
    pricing: 'open-source', tags: ['격리', 'Xen', 'VM', 'Whonix 통합'],
    specs: [
      { label: '하드웨어', value: 'VT-x/VT-d 또는 AMD-V/IOMMU, 램 16 GB 권장' },
      { label: '기반', value: 'Xen + Fedora, Debian, Whonix 템플릿' },
      { label: '최신', value: '4.3.2 (4.3 템플릿: Fedora 42, Debian 13, Whonix 18)' },
      { label: '업데이트', value: '템플릿별 패치, 4.2는 2026-06-21 종료' },
      { label: '라이선스', value: 'GPL-2.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux'], openSource: true, license: 'GPL-2.0',
    pros: ['한 PC에서 보안 등급이 다른 작업을 완전히 나눠 쓸 수 있어요.', 'Whonix와 통합되어 Tor 전용 qube를 쉽게 만들어요.'],
    catch: ['램, CPU 요구가 높고 호환되는 하드웨어가 제한적이라 설치 전 확인이 필요해요.', '배우는 데 시간이 걸리고 게임, 3D 가속은 거의 안 돼요.'],
    setup: [
      { text: '호환 하드웨어 목록(HCL)에서 내 기기 확인' },
      { text: 'ISO를 받아 서명을 검증하고 USB로 설치' }
    ],
    links: [{ label: '다운로드', url: 'https://www.qubes-os.org/downloads/' }, { label: '하드웨어 호환 목록', url: 'https://www.qubes-os.org/hcl/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'whonix', name: 'Whonix', url: 'https://www.whonix.org/', group: 'desktop',
    summary: '게이트웨이와 워크스테이션으로 IP 유출을 막는 Tor VM',
    description: 'Tor 게이트웨이와 워크스테이션 두 VM으로 나눠 만든 Debian 기반 익명화 OS예요. 워크스테이션은 인터넷 연결이 오직 Tor 게이트웨이를 통해서만 되기 때문에, 앱이 뚫려도 실제 IP는 새지 않아요. Whonix 18은 Debian 13 기반이에요.',
    pricing: 'open-source', tags: ['Tor', 'VM', 'Debian', '익명'],
    specs: [
      { label: '요구', value: 'KVM, VirtualBox, 또는 Qubes' },
      { label: '기반', value: 'Debian 13 (Whonix 18)' },
      { label: '업데이트', value: '18.x 포인트 릴리스, 구버전은 지원 중단' },
      { label: '구성', value: 'Whonix-Gateway + Whonix-Workstation' },
      { label: '라이선스', value: 'GPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['IP 유출 방어가 구조적으로 분리되어 있어요.', 'Qubes에는 템플릿으로 들어 있어 따로 설치 필요가 적어요.'],
    catch: ['VM 두 개를 돌려서 램 소모가 커요.', 'Whonix 18 미만 템플릿은 지원이 끝났으니 반드시 18로 올려야 해요.'],
    setup: [
      { text: '가상화 플랫폼(KVM 등)을 설치' },
      { text: 'whonix.org에서 이미지를 받아 가져오기' }
    ],
    links: [{ label: '다운로드', url: 'https://www.whonix.org/wiki/Download' }],
    checked: '2026-11'
  },
  {
    id: 'kicksecure', name: 'Kicksecure', url: 'https://www.kicksecure.com/', group: 'desktop',
    summary: 'Whonix 팀이 만든 하드닝된 Debian',
    description: 'Whonix 개발팀이 만든 보안 강화 Debian이에요. Tor는 쓰지 않고 커널과 서비스 설정을 하드닝한 평범한 데스크톱으로 쓰는 용도예요. 이미 Debian을 쓴다면 저장소만 추가해서 Kicksecure로 바꿀 수도 있어요.',
    pricing: 'open-source', tags: ['하드닝', 'Debian', 'Whonix 계열'],
    specs: [
      { label: '하드웨어', value: 'x86-64 PC 또는 VM' },
      { label: '기반', value: 'Debian 13 (18 버전)' },
      { label: '업데이트', value: 'Debian 보안 패치 + 자체 패키지' },
      { label: '구글 서비스', value: '해당 없음' },
      { label: '라이선스', value: 'GPL-3.0 외' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['Debian 호환이라 apt로 대부분의 소프트웨어를 쓸 수 있어요.', 'VM 이미지와 기존 Debian 변환 방식을 둘 다 제공해요.'],
    catch: ['단독 데스크톱용으로는 문서와 커뮤니티가 Whonix보다 작아요.', '설정이 보수적이라 일부 기능은 직접 풀어야 해요.'],
    setup: [
      { text: 'kicksecure.com에서 VM 이미지나 변환 안내 확인' }
    ],
    links: [{ label: '다운로드', url: 'https://www.kicksecure.com/wiki/Download' }],
    checked: '2026-11'
  },
  {
    id: 'secureblue', name: 'secureblue', url: 'https://secureblue.dev/', group: 'desktop',
    summary: 'Fedora Atomic에 하드닝을 얹은 불변 OS',
    description: 'Fedora Atomic(Universal Blue 계열) 이미지를 보안 위주로 강화한 불변 데스크톱 OS예요. 커널 파라미터와 앱 샌드박싱을 기본으로 조이고, 시스템은 읽기 전용으로 유지해요. 리눅스에 어느 정도 익숙한 사람에게 맞아요.',
    pricing: 'open-source', tags: ['Fedora', '불변 OS', '하드닝', 'Atomic'],
    specs: [
      { label: '하드웨어', value: 'x86-64 PC' },
      { label: '기반', value: 'Fedora Atomic Desktops' },
      { label: '업데이트', value: '이미지 단위 자동 업데이트' },
      { label: '구글 서비스', value: '해당 없음' },
      { label: '라이선스', value: 'Apache-2.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['기본값이 처음부터 조여져 있어요.', '이미지 방식이라 업데이트가 실패하면 되돌릴 수 있어요.'],
    catch: ['일부 앱과 기능이 하드닝 때문에 안 돼요. 호환성 문서를 읽어야 해요.', '프로젝트 규모가 작아서 장기 유지 여부는 지켜봐야 해요.'],
    setup: [
      { text: '공식 사이트의 설치 안내에서 이미지 고르기' },
      { text: '기존 Fedora Atomic에서 rebase하거나 ISO로 설치' }
    ],
    links: [{ label: '공식 사이트', url: 'https://secureblue.dev/' }],
    checked: '2026-11'
  },
  {
    id: 'fedora-silverblue', name: 'Fedora Silverblue', url: 'https://fedoraproject.org/atomic-desktops/silverblue/', group: 'desktop',
    summary: '읽기 전용 시스템으로 망가지지 않는 Fedora',
    description: 'Fedora Workstation의 불변 버전이에요. 시스템 파일이 읽기 전용이고 앱은 Flatpak이나 컨테이너로 돌려서, 시스템이 쉽게 꼬이지 않아요. 프라이버시 전용 OS는 아니지만 격리 구조 덕분에 안전하게 쓰기 좋아요.',
    pricing: 'open-source', tags: ['Fedora', '불변 OS', 'Flatpak', 'GNOME'],
    specs: [
      { label: '하드웨어', value: '일반 x86-64 PC' },
      { label: '기반', value: 'Fedora (현재 45), GNOME' },
      { label: '업데이트', value: '6개월 주기, 이미지 방식(rpm-ostree)' },
      { label: '구글 서비스', value: '해당 없음' },
      { label: '라이선스', value: 'GPL 등 여러 오픈소스' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux'], openSource: true, license: 'GPL-2.0',
    pros: ['업데이트가 실패해도 이전 이미지로 되돌려요.', 'Flatpak 샌드박스로 앱 권한을 조절해요.'],
    catch: ['rpm 패키지를 직접 깔면 재부팅이 필요해서 일반 Fedora보다 번거로워요.', '프라이버시 기능이 따로 있는 건 아니에요.'],
    setup: [
      { text: 'Silverblue ISO를 받아 설치' },
      { text: '앱은 Flatpak(소프트웨어 센터)으로 설치' }
    ],
    links: [{ label: '다운로드', url: 'https://fedoraproject.org/atomic-desktops/silverblue/' }],
    checked: '2026-11'
  },

  /* ---------- 입문용 리눅스 ---------- */
  {
    id: 'linux-mint', name: 'Linux Mint', url: 'https://linuxmint.com/', group: 'linux',
    summary: '윈도 같은 화면, 텔레메트리 없는 입문 정석',
    description: 'Ubuntu 기반의 사용자 친화적인 리눅스예요. 윈도와 비슷한 Cinnamon 데스크톱이 기본이고, 사용 데이터를 수집하지 않아요. 처음 리눅스를 써 보는 사람에게 가장 무난해요. 현재 최신은 22.3 Zena예요.',
    pricing: 'open-source', tags: ['Ubuntu 기반', 'Cinnamon', '입문', '텔레메트리 없음'],
    specs: [
      { label: '하드웨어', value: '램 2 GB(4 GB 권장), 디스크 20 GB' },
      { label: '기반', value: 'Ubuntu 24.04' },
      { label: '지원 기간', value: '22.3은 2029년 4월까지' },
      { label: '데스크톱', value: 'Cinnamon, MATE, Xfce' },
      { label: '라이선스', value: 'GPL 등' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['업데이트 관리자가 직관적이고 Snap은 기본으로 막아 뒀어요.', 'Cinnamon 화면이 윈도와 비슷해서 적응이 빨라요.'],
    catch: ['최신 하드웨어는 Ubuntu 커널 기준이라 아주 최신 기기는 지원이 늦을 수 있어요.', '프라이버시 기능은 기본에 가까워서 하드닝은 직접 해야 해요.'],
    setup: [
      { text: 'linuxmint.com에서 ISO 받기' },
      { text: 'USB로 부팅해 라이브 체험 후 설치' }
    ],
    links: [{ label: '다운로드', url: 'https://linuxmint.com/download.php' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'fedora-workstation', name: 'Fedora Workstation', url: 'https://fedoraproject.org/workstation/', group: 'linux',
    summary: '최신 소프트웨어를 빨리 받는 GNOME 정석',
    description: 'Red Hat이 후원하는 Fedora 프로젝트의 데스크톱 판이에요. 순정 GNOME에 최신 커널과 소프트웨어가 빠르게 들어와요. 기본으로 SELinux가 켜져 있고, 사용 통계 수집은 사용자가 동의해야만 켜져요.',
    pricing: 'open-source', tags: ['GNOME', 'Red Hat', 'SELinux', '최신'],
    specs: [
      { label: '하드웨어', value: '램 2 GB 이상, 디스크 15 GB 이상' },
      { label: '기반', value: 'Fedora (현재 45)' },
      { label: '지원 기간', value: '릴리스당 약 13개월, 6개월마다 새 버전' },
      { label: '데스크톱', value: 'GNOME 기본' },
      { label: '라이선스', value: 'GPL 등' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux'], openSource: true, license: 'GPL-2.0',
    pros: ['SELinux와 Wayland가 기본이에요.', '최신 커널이라 새 노트북 호환성이 좋아요.'],
    catch: ['6개월마다 업그레이드해야 해서 잊고 있으면 지원이 끊겨요.', 'MP3 같은 일부 코덱은 RPM Fusion 등 별도 설정이 필요해요.'],
    setup: [
      { text: 'Fedora Media Writer로 USB 만들기' },
      { text: '설치 후 소프트웨어 센터에서 Flatpak 앱 설치' }
    ],
    links: [{ label: '다운로드', url: 'https://fedoraproject.org/workstation/download' }],
    checked: '2026-11'
  },
  {
    id: 'ubuntu', name: 'Ubuntu', url: 'https://ubuntu.com/desktop', group: 'linux',
    summary: '자료가 가장 많은 입문 리눅스, 텔레메트리는 끄세요',
    description: 'Canonical이 만드는 가장 대중적인 리눅스예요. 현재 LTS는 26.04.1이고, 한국어 자료와 커뮤니티가 가장 풍부해요. 설치할 때 사용 데이터 전송 동의창이 뜨니 끄고 진행하면 돼요.',
    pricing: 'open-source', tags: ['LTS', 'GNOME', 'Snap', '입문'],
    specs: [
      { label: '하드웨어', value: '램 4 GB, 디스크 25 GB 이상 권장' },
      { label: '기반', value: 'Debian 계열, 현재 26.04.1 LTS' },
      { label: '지원 기간', value: 'LTS 5년 기본, Ubuntu Pro로 연장' },
      { label: '데스크톱', value: 'GNOME' },
      { label: '라이선스', value: 'GPL 등' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['한국어 자료와 질문 답변이 가장 많아요.', '대부분의 하드웨어와 상용 소프트웨어가 우선 지원돼요.'],
    catch: ['설치 시 사용 통계 보고(ubuntu-report)와 오류 보고(apport)가 있어서 직접 끄는 게 좋아요.', 'Snap 중심이라 시작 속도와 앱 격리 방식에 호불호가 있어요.', 'Ubuntu Pro 안내 문구가 업데이트 때 뜨기도 해요.'],
    setup: [
      { text: '설치 중 사용 데이터 전송 항목에서 보내지 않기를 선택' },
      { text: '설치 후 설정에서 오류 보고도 끄기' }
    ],
    links: [{ label: '다운로드', url: 'https://ubuntu.com/download/desktop' }],
    checked: '2026-11'
  },
  {
    id: 'pop-os', name: 'Pop!_OS (COSMIC)', url: 'https://system76.com/pop', group: 'linux',
    summary: 'Rust로 새로 만든 COSMIC 데스크톱의 첫 안정판',
    description: 'System76이 만든 Ubuntu 기반 배포판이에요. 2025년 12월 24.04 LTS에서 Rust로 처음부터 만든 COSMIC 데스크톱이 안정판으로 나왔고, 현재는 26.04 LTS까지 나왔어요. 타일링 창 관리가 기본이에요.',
    pricing: 'open-source', tags: ['COSMIC', 'Ubuntu 기반', 'System76', '타일링'],
    specs: [
      { label: '하드웨어', value: 'x86-64 PC' },
      { label: '기반', value: 'Ubuntu 26.04 LTS' },
      { label: '지원 기간', value: 'LTS 기준, 24.04 업그레이드는 12월 예정' },
      { label: '데스크톱', value: 'COSMIC' },
      { label: '라이선스', value: 'GPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['NVIDIA 드라이버가 들어간 별도 ISO가 있어요.', 'COSMIC은 새 코드라 가볍고 설정이 직관적이에요.'],
    catch: ['COSMIC은 아직 어려서 확장성과 호환성 문제가 가끔 있어요.', '한국어 입력기 설정은 직접 손봐야 할 수 있어요.'],
    setup: [
      { text: 'system76.com/pop에서 일반용 또는 NVIDIA용 ISO 받기' },
      { text: 'USB로 부팅해 설치' }
    ],
    links: [{ label: '다운로드', url: 'https://system76.com/pop/download' }],
    checked: '2026-11'
  },
  {
    id: 'zorin-os', name: 'Zorin OS', url: 'https://zorin.com/os/', group: 'linux',
    summary: '윈도 사용자를 위한 Ubuntu 기반, Core는 무료',
    description: 'Ubuntu 24.04를 바탕으로 윈도처럼 생긴 인터페이스를 입힌 배포판이에요. 현재 최신은 18.1이고, Core 에디션은 무료로 받아 쓸 수 있어요. 15년 이하 PC면 대체로 돌아간다고 안내해요.',
    pricing: 'freemium', tags: ['Ubuntu 기반', '윈도 느낌', 'Core 무료', 'Pro 유료'],
    specs: [
      { label: '하드웨어', value: '15년 이내 PC 대부분' },
      { label: '기반', value: 'Ubuntu 24.04' },
      { label: '최신', value: 'Zorin OS 18.1' },
      { label: '에디션', value: 'Core 무료, Pro 유료' },
      { label: '라이선스', value: 'GPL 등 (Pro 추가 기능은 유료)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['Core 에디션에서도 대부분 기능을 쓸 수 있어요.', '윈도 앱 지원 도구(Wine)와 설치 마법사가 편해요.'],
    catch: ['Pro 기능(추가 레이아웃, 앱)은 유료예요.'],
    setup: [
      { text: 'zorin.com에서 Core ISO 받기' },
      { text: 'USB로 부팅해 설치' }
    ],
    links: [{ label: '다운로드', url: 'https://zorin.com/os/download/' }],
    checked: '2026-11'
  },
  {
    id: 'elementary-os', name: 'elementary OS', url: 'https://elementary.io/', group: 'linux',
    summary: '맥 같은 깔끔함, 원하는 만큼 내는 Linux',
    description: 'Ubuntu 24.04 기반에 자체 Pantheon 데스크톱을 얹은 배포판이에요. 앱스토어(AppCenter)에서 개발자에게 직접 후원하는 방식이고, 현재 최신은 8.1.1이에요. 디자인이 통일되어 있어서 맥 느낌을 원하는 사람에게 맞아요.',
    pricing: 'open-source', tags: ['Ubuntu 기반', 'Pantheon', '깔끔한 UI', 'AppCenter'],
    specs: [
      { label: '하드웨어', value: '램 4 GB, 64비트 PC' },
      { label: '기반', value: 'Ubuntu 24.04' },
      { label: '최신', value: 'elementary OS 8.1.1' },
      { label: '다운로드', value: 'Pay What You Can (0원도 가능)' },
      { label: '라이선스', value: 'GPL-3.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['기본 앱이 깔끔하고 일관된 디자인이에요.', 'AppCenter의 Flatpak 앱은 권한 안내가 보여요.'],
    catch: ['릴리스가 느린 편이라 최신 하드웨어는 지원이 늦을 수 있어요.', '창 관리, 설정 커스터마이징 폭은 다른 데스크톱보다 좁아요.'],
    setup: [
      { text: 'elementary.io에서 금액을 0으로 두고 받기' },
      { text: 'USB로 부팅해 설치' }
    ],
    links: [{ label: '다운로드', url: 'https://elementary.io/' }],
    checked: '2026-11'
  },
  {
    id: 'bazzite', name: 'Bazzite', url: 'https://bazzite.gg/', group: 'linux',
    summary: '게임 특화 Fedora Atomic, 설치부터 Steam까지',
    description: 'Universal Blue가 만든 Fedora Atomic 기반 게임용 리눅스예요. NVIDIA 드라이버, Steam, 게임 모드가 처음부터 들어 있어요. PC뿐 아니라 Steam Deck 같은 휴대용 기기에도 올릴 수 있어요.',
    pricing: 'open-source', tags: ['Fedora', '게임', '불변 OS', 'Steam Deck'],
    specs: [
      { label: '하드웨어', value: 'x86-64 PC, Steam Deck, ROG Ally 등' },
      { label: '기반', value: 'Fedora Atomic' },
      { label: '업데이트', value: '이미지 단위 자동 업데이트' },
      { label: '데스크톱', value: 'KDE 또는 GNOME' },
      { label: '라이선스', value: 'Apache-2.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['NVIDIA 드라이버와 코덱이 이미 들어 있어요.', '업데이트가 안 맞으면 이전 이미지로 롤백해요.'],
    catch: ['프라이버시 전용은 아니고 게임에 맞춘 기본 설정이에요.', '일부 안티치트 게임은 리눅스에서 안 돼요.'],
    setup: [
      { text: 'bazzite.gg에서 내 기기에 맞는 이미지 고르기' },
      { text: 'USB로 설치 후 Steam 로그인' }
    ],
    links: [{ label: '다운로드', url: 'https://bazzite.gg/' }],
    checked: '2026-11'
  }
]);
