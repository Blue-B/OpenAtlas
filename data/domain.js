OpenAtlas.add('domain', [
  /* ───────── 무료 서브도메인 ───────── */
  {
    id: 'is-a-dev', name: 'is-a.dev', url: 'https://www.is-a.dev/', group: 'subdomain',
    summary: 'GitHub PR 한 번으로 받는 yourname.is-a.dev 주소',
    description: '개발자용 무료 서브도메인이에요. 공식 저장소를 포크해서 JSON 파일을 하나 추가하고 PR을 올리면, 병합된 뒤 몇 분 안에 DNS가 반영돼요. Cloudflare의 Project Alexandria 후원으로 운영하고, 포트폴리오나 비영리 개발 프로젝트에 가장 무난해요.',
    pricing: 'free', tags: ['서브도메인', 'GitHub PR', '개발자', '평생 무료'],
    specs: [
      { label: '신청 방식', value: 'GitHub PR (JSON 파일)' },
      { label: '반영 시간', value: '병합 후 몇 분' },
      { label: '레코드', value: 'A, AAAA, CNAME, MX, TXT, SRV, CAA 등' },
      { label: 'NS 위임', value: '특정 경우에만 승인' },
      { label: '갱신', value: '별도 절차 없음' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: true, license: 'MIT',
    pros: ['카드도 전화번호도 필요 없고 GitHub 계정만 있으면 돼요.', 'GitHub Pages, Vercel, Netlify, Cloudflare Pages 같은 호스팅에 다 연결돼요.'],
    catch: ['yourname.is-a.dev 형태는 소프트웨어 개발과 관련된 비영리 용도만 허용해요. 그 외에는 중첩 서브도메인을 써야 해요.', '리뷰어가 자원봉사자라 병합 시간이 정해져 있지 않고, 약관을 어기면 도메인이 지워질 수 있어요.', 'NS 레코드는 특정 경우에만 승인돼서 내 DNS 서버로 통째로 넘기기는 어려워요.'],
    setup: [
      { text: '공식 register 저장소를 포크하고 domains 폴더에 이름.json 만들기' },
      { text: '문서의 JSON 구조대로 CNAME 또는 A 레코드를 적고 PR 열기' },
      { text: '병합되면 호스팅 쪽 커스텀 도메인 설정 맞추기' }
    ],
    links: [{ label: '문서', url: 'https://docs.is-a.dev/' }, { label: 'GitHub 저장소', url: 'https://github.com/is-a-dev/register' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'digitalplat-freedomain', name: 'DigitalPlat FreeDomain', url: 'https://dash.domain.digitalplat.org/', group: 'subdomain',
    summary: 'us.kg, dpdns.org 등 5개 접미사 중 골라 쓰는 무료 도메인',
    description: '비영리 DigitalPlat Foundation이 운영하는 무료 서브도메인이에요. .DPDNS.ORG, .US.KG, .QZZ.IO, .XX.KG, .QD.JE 중에서 고를 수 있어요. 공식 README는 등록된 도메인이 50만 개를 넘었다고 하고, 외부 네임서버를 지정해서 Cloudflare 같은 DNS에 연결해 쓰는 방식이에요. 개인 한 사람이 만든 프로젝트라는 건 알고 쓰세요.',
    pricing: 'free', tags: ['서브도메인', 'us.kg', '커스텀 NS', '대시보드'],
    specs: [
      { label: '접미사', value: '.dpdns.org, .us.kg, .qzz.io, .xx.kg, .qd.je' },
      { label: '등록 방식', value: '웹 대시보드' },
      { label: 'NS 위임', value: '가능' },
      { label: '운영', value: 'DigitalPlat Foundation (개인 개발자)' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web'], openSource: true, license: 'AGPL-3.0',
    pros: ['NS를 외부 DNS로 넘길 수 있어서 Cloudflare 무료 플랜과 같이 쓰기 좋아요.', '결제 정보 없이 여러 접미사 중에서 고를 수 있어요.'],
    catch: ['남용이 많은 공유 접미사라 일부 메일 서비스와 보안 필터가 스팸이나 위험 도메인으로 봐요.', '상위 도메인 레지스트리 정책과 운영자 사정에 영향을 받고, 악용 신고가 들어오면 정지될 수 있어요.', '신청 요건과 승인 절차가 바뀔 수 있으니 가입 화면의 현재 안내를 따라야 해요.'],
    links: [{ label: 'GitHub (공지·FAQ)', url: 'https://github.com/DigitalPlatDev/FreeDomain' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'eu-org', name: 'EU.org', url: 'https://nic.eu.org/', group: 'subdomain',
    summary: '1996년부터 이어진 .eu.org 서브도메인, 승인은 매우 느림',
    description: '개인과 비영리 단체가 국가 NIC 비용을 감당하기 어려울 때를 위해 1996년부터 무료 서브도메인을 나눠 주는 서비스예요. 신청할 때 내 네임서버를 적는 방식이라 NS 위임이 되고, 갱신 비용도 없어요. 처리 속도는 공식적으로 공개하지 않고, 커뮤니티에서는 승인에 몇 달에서 1년 넘게 걸렸다는 글이 많아요.',
    pricing: 'free', tags: ['서브도메인', 'NS 위임', '비영리', '평생 무료'],
    specs: [
      { label: '신청 방식', value: '웹 폼 (가입 후 신청)' },
      { label: 'NS 위임', value: '가능 (신청 시 네임서버 필요)' },
      { label: '처리 기간', value: '공식 미공개, 수개월 이상 사례 다수' },
      { label: '용도', value: '개인·비영리 중심' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['승인되면 비용 없이 오래 쓰는 .eu.org 이름을 내 네임서버로 완전히 다룰 수 있어요.', '운영 이력이 길고 정책이 공개돼 있어요.'],
    catch: ['처리 기간이 길고 승인이 안 났다는 후기가 많아서 빨리 필요하면 맞지 않아요.', '신청 전에 동작하는 네임서버를 미리 준비해야 해요.', '스팸, 피싱, 악성코드 배포가 확인되면 회수해요. 상업 사이트는 정책상 말려요.'],
    links: [{ label: '일반 정책', url: 'https://nic.eu.org/policy.html' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'pp-ua', name: 'PP.UA (nic.ua)', url: 'https://nic.ua/en/domains/.pp.ua', group: 'subdomain',
    summary: '등록도 갱신도 0원인 진짜 도메인 .pp.ua, 휴대폰 인증 필요',
    description: '우크라이나 개인용 존인 .pp.ua는 nic.ua에서 등록과 갱신이 모두 무료예요. 서브도메인 서비스가 아니라 독립된 존이라 DNS를 일반 도메인처럼 자유롭게 설정할 수 있어요. 결제 대신 휴대폰 번호로 SMS 코드를 받아 활성화해요.',
    pricing: 'free', tags: ['도메인', '휴대폰 인증', 'NS 위임', 'WHOIS 공개'],
    specs: [
      { label: '등록·갱신', value: '무료' },
      { label: '활성화', value: 'SMS 또는 Telegram 봇' },
      { label: '한도', value: '번호당 30일에 3개' },
      { label: '갱신 시점', value: '만료 4개월 전부터' },
      { label: 'WHOIS', value: '공개, 숨길 수 없음' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['Web'], openSource: false,
    pros: ['등록과 갱신 비용이 둘 다 없고 NS를 마음대로 지정할 수 있어요.', '쿠키와 평판이 다른 사용자와 섞이지 않는 독립 도메인이에요.'],
    catch: ['갱신할 때마다 같은 번호로 다시 활성화해야 하고, 번호가 바뀌면 지원팀에 요청해야 해요.', 'WHOIS가 공개되고 정확해야 해서 개인정보가 노출돼요.', '국제 SMS를 못 받으면 활성화가 막힐 수 있어요.'],
    links: [{ label: 'PP.UA 제한 사항', url: 'https://nic.ua/en/knowledge-base/pp-ua-domains-restrictions' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'js-org', name: 'JS.ORG', url: 'https://js.org/', group: 'subdomain',
    summary: 'JavaScript 프로젝트라면 foo.js.org를 PR 한 번으로',
    description: 'GitHub Pages 사이트에 CNAME 파일을 넣고 저장소에 PR을 올리면 foo.js.org 같은 주소를 24시간 안에 받을 수 있어요. 공식 안내는 JavaScript와 분명히 관련 있는 합리적인 내용이어야 한다고 하고, 저장소 규칙은 최근 더 엄격해졌어요.',
    pricing: 'free', tags: ['서브도메인', 'GitHub Pages', 'JavaScript', 'PR'],
    specs: [
      { label: '신청 방식', value: 'GitHub PR + CNAME 파일' },
      { label: '반영 시간', value: '보통 24시간 이내' },
      { label: '대상', value: 'GitHub Pages 사이트 (JS 관련)' },
      { label: 'NS 위임', value: '불가 (CNAME 방식)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: true, license: 'CC0-1.0',
    pros: ['짧고 깔끔한 foo.js.org 이름을 받을 수 있어요.', '카드도 전화번호도 없이 GitHub 계정만으로 신청해요.'],
    catch: ['JavaScript와 상관없는 개인 홈페이지, 블로그, 빈 페이지는 거절돼요. 새 신청에는 기준이 더 엄격해요.', 'GitHub Pages 사이트만 대상이라 DNS 레코드를 직접 못 다뤄요.', '약관상 사이트 내용의 책임은 소유자에게 있어요.'],
    links: [{ label: 'GitHub 저장소', url: 'https://github.com/js-org/js.org' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'github-student-pack-domain', name: 'GitHub Student Pack 도메인', url: 'https://education.github.com/pack', group: 'subdomain',
    summary: '재학생이면 Namecheap .me 도메인 1년 무료',
    description: 'GitHub Student Developer Pack의 Namecheap 혜택으로 .me 도메인 1년과 SSL 인증서 1년을 받아요. 학생 인증을 통과한 사람만 쓸 수 있어서 일반 사용자는 해당되지 않아요. 서브도메인이 아니라 진짜 도메인을 받는다는 점이 달라요.',
    pricing: 'trial', tags: ['학생', '.me', '1년', 'Namecheap'],
    specs: [
      { label: '혜택', value: '.me 도메인 1년 + SSL 1년' },
      { label: '대상', value: '학위·졸업장 과정 재학생 (13세 이상)' },
      { label: '무료 기간', value: '1년, 이후 정가' },
      { label: 'NS 위임', value: '가능' }
    ],
    requirements: { card: null, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['진짜 도메인이라 NS, 메일, DNSSEC을 제한 없이 쓸 수 있어요.'],
    catch: ['학생 인증이 필요하고, 재학 증명이 승인되지 않으면 못 받아요.', '1년 뒤에는 정가로 갱신해야 하고, 안 하면 도메인을 잃어요.', '혜택 내용은 시기에 따라 바뀌니 팩 페이지의 현재 목록을 확인해야 해요.'],
    links: [{ label: 'Student Developer Pack', url: 'https://education.github.com/pack' }],
    featured: false, checked: '2026-11'
  },

  /* ───────── DNS 호스팅 ───────── */
  {
    id: 'cloudflare-dns', name: 'Cloudflare DNS (Free 플랜)', url: 'https://www.cloudflare.com/application-services/products/dns/', group: 'dns',
    summary: '무료 Anycast DNS에 DNSSEC까지, 가장 무난한 선택',
    description: '이미 가진 도메인의 네임서버를 Cloudflare로 옮기면 무료 플랜에서 DNS 호스팅과 DNSSEC을 쓸 수 있어요. 대시보드와 API가 잘 갖춰져 있고 DDNS 스크립트나 자동 인증서 도구와도 널리 연동돼요. 도메인은 따로 가지고 있어야 해요.',
    pricing: 'freemium', tags: ['DNS 호스팅', 'DNSSEC', 'Anycast', 'API'],
    specs: [
      { label: '레코드 한도', value: '존당 200개 (2024-09-01 이후 생성), 이전 1,000개' },
      { label: 'DNSSEC', value: '무료 플랜 지원' },
      { label: '필요 조건', value: '도메인 소유, 네임서버 변경' },
      { label: '관할', value: '미국 (Cloudflare, Inc.)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['DNSSEC과 API가 무료이고 전 세계 Anycast라 응답이 빨라요.', '프록시, CNAME 평탄화 같은 부가 기능과 쉽게 이어져요.'],
    catch: ['도메인을 직접 가지고 있어야 하고, 네임서버를 Cloudflare로 바꿔야 해요.', '2024-09-01 이후 만든 존은 레코드 한도가 200개로 줄었어요.', '공유 접미사 같은 일부 무료 서브도메인은 Cloudflare 존으로 추가가 안 될 수 있어요.'],
    links: [{ label: 'DNS 레코드 FAQ', url: 'https://developers.cloudflare.com/dns/faq/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'desec', name: 'deSEC', url: 'https://desec.io/', group: 'dns',
    summary: '독일 비영리가 운영하는 DNSSEC 기본 DNS와 DDNS',
    description: '독일 베를린의 비영리 단체 deSEC e.V.가 운영하는 오픈소스 DNS 호스팅이에요. 모든 존에 DNSSEC이 기본으로 켜져 있고, REST API 중심이라 certbot 같은 도구와 연동하기 좋아요. dedyn.io 서브도메인으로 동적 DNS도 쓸 수 있어요. 후원으로 운영해서 광고도 유료 플랜도 없어요.',
    pricing: 'free', tags: ['DNS 호스팅', 'DNSSEC', '비영리', 'API', '오픈소스'],
    specs: [
      { label: 'DNSSEC', value: '기본 활성화' },
      { label: '운영', value: 'deSEC e.V. (독일, 비영리)' },
      { label: 'DDNS', value: 'dedyn.io, 도메인당 2분에 2회' },
      { label: '레코드 쓰기', value: '도메인당 15/분, 100/시, 300/일' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'CLI'], openSource: true, license: 'MIT',
    pros: ['DNSSEC이 기본이고 광고가 없고, 가입은 이메일만 있으면 돼요.', 'API가 단순해서 Let\'s Encrypt DNS-01 자동화에 잘 맞아요.'],
    catch: ['쓰기 요청에 속도 제한이 있어서 레코드를 대량으로 바꿀 때는 벌크 요청을 써야 해요.', '웹 UI가 단순해서 프록시나 리다이렉트 같은 부가 기능은 없어요.'],
    links: [{ label: 'API 문서', url: 'https://desec.readthedocs.io/en/latest/' }, { label: '속도 제한', url: 'https://desec.readthedocs.io/en/latest/rate-limits.html' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'hurricane-electric-dns', name: 'Hurricane Electric Free DNS', url: 'https://dns.he.net/', group: 'dns',
    summary: '백본 사업자 HE의 무료 DNS, 역방향 존과 슬레이브 지원',
    description: '인터넷 백본 사업자 Hurricane Electric이 운영하는 무료 DNS 호스팅이에요. 한 계정에서 도메인 여러 개를 관리할 수 있고, IPv6 역방향 존과 슬레이브 서버 구성도 돼요. 화면은 구식이지만 오래 유지돼 온 서비스예요.',
    pricing: 'free', tags: ['DNS 호스팅', 'IPv6', '역방향 DNS', '슬레이브'],
    specs: [
      { label: '레코드 유형', value: 'A, AAAA, ALIAS, CNAME, CAA, MX, SRV, TXT 등' },
      { label: '도메인 수', value: '계정당 여러 개' },
      { label: '부가 기능', value: '역방향 존, 슬레이브 DNS' },
      { label: '네트워크', value: 'IPv4/IPv6 듀얼스택' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['IPv6 역방향 존과 슬레이브 구성까지 무료예요.', '백본 사업자가 운영하는 서버라 안정적이에요.'],
    catch: ['UI와 API가 단순하고 오래돼서 자동화 도구 지원은 Cloudflare보다 적어요.', '계정당 한도를 공식 페이지에 적어 두지 않아서 도메인이 아주 많으면 맞지 않을 수 있어요.'],
    links: [{ label: 'Free DNS 포털', url: 'https://dns.he.net/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'hetzner-dns', name: 'Hetzner DNS', url: 'https://www.hetzner.com/dns-console', group: 'dns',
    summary: '독일 호스팅사가 주는 무료 DNS, 존 25개와 API 포함',
    description: 'Hetzner Console에서 존과 레코드를 만들고 고치고 지우는 일이 전부 무료예요. 같은 기능을 REST API로도 쓸 수 있고, 기본 존 한도는 25개예요. 도메인은 Hetzner에서 사든 다른 곳에서 사든 상관없어요.',
    pricing: 'free', tags: ['DNS 호스팅', 'API', '독일', '무료'],
    specs: [
      { label: '요금', value: '무료 (콘솔과 API)' },
      { label: '존 한도', value: '기본 25개, 티켓으로 상향' },
      { label: '레코드', value: 'A, AAAA, CAA, MX, SRV, TXT 등' },
      { label: 'DNSSEC', value: '미지원' },
      { label: '관할', value: '독일 (Hetzner Online GmbH)' }
    ],
    requirements: { card: null, phone: null, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['존 25개까지 요금 없이 쓰고 API와 CLI도 같이 줘요.', '잘못 위임된 존은 28일 뒤 지우는 식으로 정리가 깔끔해요.'],
    catch: ['공식 페이지가 DNSSEC은 지원하지 않는다고 밝혀요.', 'Hetzner 계정이 있어야 하고, 네임서버를 Hetzner로 바꾸지 않으면 존이 28일 뒤 자동 삭제돼요.'],
    links: [{ label: '공식 문서', url: 'https://docs.hetzner.com/dns-console/dns/general/dns-overview' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'bunny-dns', name: 'Bunny DNS', url: 'https://bunny.net/pricing/dns/', group: 'dns',
    summary: '2026년 6월부터 쿼리 무제한, 존 500개 무료 (최소 $1)',
    description: 'bunny.net이 2026년 6월에 DNS 요금을 없애서, 쿼리 요금 없이 최대 500개 존을 호스팅할 수 있어요. 스크립트로 응답을 바꾸는 Smart DNS와 모니터링도 추가 요금이 없어요. 다만 DNS만 쓰는 계정에도 월 $1 최소 계정 요금이 붙어요.',
    pricing: 'freemium', tags: ['DNS 호스팅', 'Anycast', 'Smart DNS', 'API'],
    specs: [
      { label: '무료 범위', value: '존 500개, 쿼리 무제한' },
      { label: '레코드', value: '존당 5,000개' },
      { label: '최소 요금', value: 'DNS만 쓰면 월 $1' },
      { label: '부가', value: 'Smart DNS, 모니터링 포함' }
    ],
    requirements: { card: null, phone: false, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['쿼리 요금이 없고 존을 500개까지 둘 수 있어서 도메인이 많아도 부담이 적어요.', '존당 레코드 한도가 5,000개로 넉넉해요.'],
    catch: ['DNS만 쓰는 계정도 월 $1 최소 요금이 있어서 완전한 무료는 아니에요.', '무료 전환이 최근이라 DNSSEC, IPv6 같은 세부 기능은 공식 문서의 최신 내용을 봐야 해요.'],
    links: [{ label: 'DNS 한도 문서', url: 'https://bunny.net/docs/dns/limits.md' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'cloudns-free', name: 'ClouDNS Free', url: 'https://www.cloudns.net/pricing/', group: 'dns',
    summary: '존 1개, 레코드 50개, 월 50만 쿼리까지 영구 무료',
    description: '불가리아 ClouDNS의 무료 플랜은 존 1개, 레코드 50개, 월 50만 쿼리를 줘요. 동적 DNS 호스트네임 1개와 이메일 포워딩 1개도 같이 써요. 개인 사이트 하나 올리기엔 충분하지만 늘려 갈 여지는 작아요.',
    pricing: 'freemium', tags: ['DNS 호스팅', 'DDNS', '무료 플랜'],
    specs: [
      { label: '존', value: '1개' },
      { label: '레코드', value: '50개' },
      { label: '쿼리', value: '월 50만' },
      { label: '부가', value: 'DDNS 1개, 메일 포워딩 1개' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['가입만 하면 바로 쓰는 영구 무료 플랜이고 채팅 지원이 있어요.', 'DDNS와 메일 포워딩이 같이 들어 있어요.'],
    catch: ['월 쿼리가 50만을 넘으면 제한되거나 유료 전환이 필요할 수 있어요.', '존이 1개뿐이라 도메인이 여러 개면 유료 플랜이 필요해요.'],
    links: [{ label: '무료 DNS 소개', url: 'https://www.cloudns.net/landing/page/free-dns/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'luadns-free', name: 'LuaDNS Free', url: 'https://www.luadns.com/pricing.html', group: 'dns',
    summary: '도메인 3개, 레코드 30개에 DNSSEC과 API까지 무료',
    description: 'LuaDNS Free 패키지는 Anycast 네트워크에서 도메인 3개, 레코드 30개, 무제한 쿼리를 줘요. 무료인데도 DNSSEC, API, 동적 DNS, AXFR 전송이 들어 있어요. 존 파일을 Git으로 관리할 수 있는 게 특징이에요.',
    pricing: 'freemium', tags: ['DNS 호스팅', 'DNSSEC', 'API', 'Git'],
    specs: [
      { label: '도메인', value: '3개' },
      { label: '레코드', value: '30개' },
      { label: '최소 TTL', value: '5분' },
      { label: '포함 기능', value: 'DNSSEC, API, DDNS, AXFR' },
      { label: '쿼리', value: '월 무제한' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['무료 플랜에 DNSSEC과 API가 들어 있고 쿼리 제한이 없어요.', 'Git 저장소로 존 설정을 코드처럼 관리할 수 있어요.'],
    catch: ['레코드가 30개뿐이고 최소 TTL이 5분이라 빠른 전환이 필요한 곳엔 안 맞아요.', '유료 Basic은 연 $29부터라 규모를 키우면 비용이 생겨요.'],
    links: [{ label: '가격표', url: 'https://www.luadns.com/pricing.html' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'porkbun-dns', name: 'Porkbun DNS', url: 'https://porkbun.com/products/dns_management', group: 'dns',
    summary: '다른 곳에서 산 도메인도 올릴 수 있는 무료 DNS 관리',
    description: 'Porkbun은 DNS 호스팅을 무료로 줘요. 공식 페이지에 따르면 자체 네임서버로 호스팅하고 커스텀 레코드를 만들 수 있어요. 다른 등록기관에서 산 도메인도 네임서버만 바꾸면 쓸 수 있어서, Cloudflare 계정이 싫을 때 대안이 돼요.',
    pricing: 'free', tags: ['DNS 호스팅', '무료 DNS', '등록기관'],
    specs: [
      { label: '요금', value: '무료 (Porkbun 계정 필요)' },
      { label: '대상', value: 'Porkbun 및 외부 등록 도메인' },
      { label: '필요 조건', value: '도메인 소유, 네임서버 변경' },
      { label: '관할', value: '미국' }
    ],
    requirements: { card: null, phone: false, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['등록기관과 DNS를 한곳에서 관리하고 API도 있어요.', '별도 요금 없이 커스텀 레코드를 만들 수 있어요.'],
    catch: ['레코드 한도와 SLA를 공식 페이지에 적어 두지 않아서 핵심 서비스의 DNS로 믿기엔 근거가 약해요.', '다른 네임서버를 쓰던 도메인은 새 네임서버로 다시 지정해야 해요.'],
    links: [{ label: 'DNS 관리 소개', url: 'https://porkbun.com/products/dns_management' }],
    featured: false, checked: '2026-11'
  },

  /* ───────── 동적 DNS ───────── */
  {
    id: 'duckdns', name: 'Duck DNS', url: 'https://www.duckdns.org/', group: 'ddns',
    summary: '소셜 로그인 후 바로 쓰는 .duckdns.org 무료 DDNS',
    description: 'Google, GitHub 등으로 로그인해서 이름.duckdns.org 서브도메인을 만들고, 토큰이 든 URL을 호출해 IP를 갱신하는 무료 동적 DNS예요. 공식 문서에 따르면 도메인을 쉼표로 묶어 한 번에 갱신할 수 있고, IP를 비워 두면 게이트웨이 IP를 자동으로 잡아요. 내 도메인에서 duckdns 레코드로 CNAME을 걸어 쓰기도 해요.',
    pricing: 'free', tags: ['DDNS', '서브도메인', 'API', '소셜 로그인'],
    specs: [
      { label: '갱신 방식', value: 'HTTP(S) GET + 토큰' },
      { label: '가입', value: 'Google, GitHub, Reddit 등 로그인' },
      { label: 'IPv6', value: '자동 감지 불가, 직접 지정' },
      { label: '인프라', value: 'AWS 기반' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'CLI', 'Docker'], openSource: false,
    pros: ['가입이 제일 간단하고 라우터, 스크립트, Docker 이미지 예제가 많아요.', '메일 가입이나 주기적인 확인 절차 없이 쓸 수 있어요.'],
    catch: ['IPv6 주소는 자동으로 못 잡아서 직접 넘겨야 해요.', '공유 접미사라 일부 메일 서비스가 duckdns.org를 스팸으로 봐요.', '정식 SLA가 없는 개인 프로젝트 성격의 서비스예요.'],
    setup: [
      { text: '로그인해서 서브도메인을 만들고 토큰 복사' },
      { text: '갱신 URL을 cron으로 주기적으로 호출', code: 'curl "https://www.duckdns.org/update?domains=myname&token=TOKEN&ip="' }
    ],
    links: [{ label: 'FAQ', url: 'https://www.duckdns.org/faqs.jsp' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'noip-free', name: 'No-IP Free', url: 'https://www.noip.com/free', group: 'ddns',
    summary: '무료 호스트네임 1개, 30일마다 확인 필요',
    description: 'No-IP 무료 플랜은 호스트네임 1개, 동적 DNS 업데이트 클라이언트, URL과 포트 80 리다이렉트를 카드 없이 줘요. 오래된 DDNS라서 라우터와 NAS가 기본으로 지원하는 경우가 많아요. 대신 30일마다 확인하지 않으면 호스트네임이 만료돼요.',
    pricing: 'freemium', tags: ['DDNS', '라우터', '30일 확인', 'NAS'],
    specs: [
      { label: '호스트네임', value: '1개' },
      { label: '갱신 조건', value: '30일마다 확인' },
      { label: '지원', value: '이메일' },
      { label: '유료 플랜', value: 'Enhanced 등 (만료 없음)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux', 'Web'], openSource: false,
    pros: ['라우터, NAS, DVR 대부분이 설정 메뉴에서 지원해요.', '카드 없이 가입하고 공식 업데이트 클라이언트를 받을 수 있어요.'],
    catch: ['30일마다 확인하지 않으면 호스트네임이 만료돼서 접속이 끊겨요.', '무료 호스트네임이 1개뿐이고 고를 수 있는 도메인도 제한적이에요.', '공유 접미사라 메일 발신 평판이 낮을 수 있어요.'],
    links: [{ label: '무료/유료 한도 안내', url: 'https://www.noip.com/support/knowledgebase/free-enhanced-limitations' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'dynu', name: 'Dynu', url: 'https://www.dynu.com/Membership', group: 'ddns',
    summary: '만료 없는 무료 계정, 호스트와 레코드 각 4개',
    description: 'Dynu 무료 계정은 공식 요금표 기준으로 도메인 4개, 서브도메인 4개, 커스텀 DNS 레코드 4개를 쓸 수 있고 쿼리 제한이 없어요. 무료 계정은 만료되지 않고 삭제하기 전까지 동적 DNS가 계속 동작한다고 해요. 연 $9.99 멤버십을 내면 한도가 200개로 늘어요.',
    pricing: 'freemium', tags: ['DDNS', '무료 계정', 'API', '무제한 쿼리'],
    specs: [
      { label: '무료 한도', value: '도메인, 서브도메인, 레코드 각 4개' },
      { label: '쿼리', value: '무제한' },
      { label: '만료', value: '없음 (무료 계정)' },
      { label: '유료', value: '멤버 연 $9.99 (한도 200)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'Linux'], openSource: false,
    pros: ['주기적인 확인 없이 계속 쓸 수 있고 쿼리도 무제한이에요.', '내 도메인을 올려서 커스텀 레코드로 관리할 수도 있어요.'],
    catch: ['무료 한도가 4개씩이고, HTTPS 리다이렉트나 존 가져오기는 유료 멤버 전용이에요.', '호스트와 레코드를 4개 넘게 쓰려면 유료 멤버십이 필요해요.'],
    links: [{ label: 'IP 업데이트 프로토콜', url: 'https://www.dynu.com/en-US/DynamicDNS/IP-Update-Protocol' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'dynv6', name: 'dynv6', url: 'https://dynv6.com/', group: 'ddns',
    summary: 'IPv6 접두사가 바뀌어도 호스트 주소를 유지하는 무료 DDNS',
    description: '독일 Digineo GmbH가 운영하는 무료 동적 DNS예요. dynv6.net, dns.army, v6.rocks 같은 도메인에서 호스트네임을 고르거나 내 도메인을 위임해 쓸 수 있어요. MAC 주소나 호스트 ID를 바뀌는 IPv6 접두사와 합쳐서 주소를 만들어 줘서, 포트포워딩 없이 집 안 기기에 바로 접속하기 좋아요.',
    pricing: 'free', tags: ['DDNS', 'IPv6', 'API', 'TSIG', '독일'],
    specs: [
      { label: '제공 도메인', value: 'dynv6.net, dns.army, dns.navy, v6.army, v6.navy, v6.rocks' },
      { label: '갱신 방식', value: 'REST, Update, DynDNS API, SSH, TSIG' },
      { label: '부가', value: '웹훅, 내 도메인 위임' },
      { label: '운영', value: 'Digineo GmbH (독일)' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['IPv6 접두사가 바뀌어도 기기별 주소를 유지해 줘요.', '갱신 방법이 다양하고 IP가 바뀔 때 웹훅도 보낼 수 있어요.'],
    catch: ['공식 페이지가 DDoS 방어와 SLA는 아직 없으니 중요한 서비스에 쓰지 말라고 안내해요.', '공유 도메인이라 일부 서비스와 메일에서 평판이 낮을 수 있어요.'],
    links: [{ label: '공식 사이트', url: 'https://dynv6.com/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'freedns-afraid', name: 'FreeDNS (afraid.org)', url: 'https://freedns.afraid.org/', group: 'ddns',
    summary: '수백 개 공유 도메인에 서브도메인을 만드는 20년 넘은 DDNS',
    description: '회원이 공개한 공유 도메인 중에서 골라 무료 서브도메인을 만들고, URL 하나로 IPv4와 IPv6를 갱신하는 오래된 서비스예요. 내 도메인을 올려 무료 DNS로 쓰거나 보조 DNS(AXFR)로 연결할 수 있고, 웹 포워딩도 돼요. 공유 도메인이 소유자 사정으로 사라질 수 있다는 게 가장 큰 위험이에요.',
    pricing: 'freemium', tags: ['DDNS', '서브도메인', 'DNS 호스팅', '보조 DNS'],
    specs: [
      { label: '서브도메인', value: '회원 공유 도메인에서 선택' },
      { label: '갱신', value: 'URL 호출 (IPv4/IPv6)' },
      { label: '추가 기능', value: '웹 포워딩, 보조 DNS, IPv6 역방향' },
      { label: '유료', value: 'Premium 멤버십 (한도 확대)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['IPv6 갱신, 웹 포워딩, 보조 DNS까지 무료로 되는 기능이 많아요.', '내 도메인을 올려 호스팅하거나 다른 회원에게 서브도메인을 나눠 줄 수 있어요.'],
    catch: ['소유자가 지우거나 문제가 생기면 공유 도메인이 사라질 수 있다고 FAQ가 경고해요.', '남용된 공유 도메인이 많아서 일부 서비스와 메일에서 막히거나 평판이 낮아요.', '무료 계정은 서브도메인 개수에 한도가 있고, 정확한 수치는 가입 후 계정 화면에서 보여요.'],
    links: [{ label: 'FAQ', url: 'https://freedns.afraid.org/faq/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'desec-dedyn', name: 'deSEC dedyn.io', url: 'https://desec.io/', group: 'ddns',
    summary: 'DNSSEC이 적용된 무료 DDNS, 광고 없는 비영리 운영',
    description: 'deSEC 계정으로 dedyn.io 서브도메인을 만들어 동적 DNS로 쓸 수 있고, 같은 계정에서 내 도메인 DNS도 호스팅해요. 도메인당 2분에 2회까지 갱신할 수 있고, API로 레코드를 직접 다루는 방식이에요. 광고도 유료 플랜도 없는 비영리 서비스예요.',
    pricing: 'free', tags: ['DDNS', 'DNSSEC', '비영리', 'API'],
    specs: [
      { label: '갱신 한도', value: '도메인당 2분에 2회' },
      { label: 'DNSSEC', value: '기본 적용' },
      { label: '운영', value: 'deSEC e.V. (독일)' },
      { label: '갱신 방식', value: 'HTTP API + 토큰' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'CLI'], openSource: true, license: 'MIT',
    pros: ['비영리 운영에 DNSSEC까지 적용돼 있고 광고가 없어요.', '같은 계정으로 내 도메인 DNS까지 관리할 수 있어요.'],
    catch: ['갱신 속도 제한이 있어서 IP가 자주 바뀌는 환경에선 갱신이 늦어질 수 있어요.', '라우터 기본 DDNS 목록에 없는 경우가 많아서 사용자 지정 URL로 설정해야 해요.'],
    setup: [
      { text: 'deSEC에 가입하고 dedyn.io 서브도메인 만든 뒤 토큰 발급' },
      { text: '공식 문서의 dynDNS 갱신 URL을 cron이나 라우터에 등록' }
    ],
    links: [{ label: 'dynDNS 설정 문서', url: 'https://desec.readthedocs.io/en/latest/dyndns/configure.html' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'cloudflare-ddns-updater', name: 'cloudflare-ddns (favonia)', url: 'https://github.com/favonia/cloudflare-ddns', group: 'ddns',
    summary: 'Cloudflare API로 내 도메인에 DDNS를 만드는 Docker 도구',
    description: '공인 IP를 감지해서 Cloudflare API로 A, AAAA 레코드를 갱신하는 오픈소스 업데이터예요. 기존 레코드의 프록시 상태, TTL, 주석은 그대로 두고, 와일드카드와 국제화 도메인도 지원해요. 내 도메인과 Cloudflare 계정만 있으면 서브도메인 제한 없이 DDNS를 쓸 수 있어요.',
    pricing: 'open-source', tags: ['DDNS', 'Docker', 'Cloudflare', 'IPv6', '셀프호스팅'],
    specs: [
      { label: '지원 레코드', value: 'A, AAAA (와일드카드 포함)' },
      { label: '실행 방식', value: 'Docker 이미지' },
      { label: '알림', value: 'Shoutrrr (메일, 메신저, 웹훅)' },
      { label: '필요 조건', value: 'Cloudflare 존과 API 토큰' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Docker', 'Linux', 'CLI'], openSource: true, license: 'Apache-2.0',
    pros: ['내 도메인을 쓰니까 공유 접미사의 평판 문제도 회수 위험도 없어요.', '프록시 상태와 TTL을 그대로 두고 IPv6도 지원해요.'],
    catch: ['도메인이 있어야 하고 네임서버를 Cloudflare로 옮겨야 해요.', '컨테이너를 상시 실행하고 API 토큰도 직접 관리해야 해요.'],
    setup: [
      { text: 'Cloudflare에서 Zone DNS 편집 권한 API 토큰 발급' },
      { text: '컨테이너를 실행하고 도메인 지정', code: 'docker run -d --network host -e CLOUDFLARE_API_TOKEN=TOKEN -e DOMAINS=home.example.com favonia/cloudflare-ddns:latest' }
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/favonia/cloudflare-ddns' }],
    featured: false, checked: '2026-11'
  },

  /* ───────── 공개 DNS 리졸버 ───────── */
  {
    id: 'cloudflare-1111', name: 'Cloudflare 1.1.1.1', url: 'https://developers.cloudflare.com/1.1.1.1/', group: 'resolver',
    summary: '로그 25시간 내 삭제, 외부 검토까지 받은 빠른 리졸버',
    description: '1.1.1.1은 가입 없이 쓰는 공개 리졸버로 DoH, DoT, ODoH 암호화를 지원해요. 공식 문서는 공개 리졸버 로그를 25시간 안에 지운다고 하고, 2026년 블로그는 핵심 약속이 독립 검토로 확인됐다고 설명해요. 악성 사이트를 막는 1.1.1.2와 성인물까지 막는 가족용 1.1.1.3도 있어요.',
    pricing: 'free', tags: ['DoH', 'DoT', 'DNSSEC', '가족 필터', '프라이버시'],
    specs: [
      { label: '프로토콜', value: 'DoH, DoT, ODoH' },
      { label: '로그', value: '25시간 안에 삭제' },
      { label: '필터', value: '1.1.1.2 악성, 1.1.1.3 악성+성인' },
      { label: '관할', value: '미국 (Cloudflare, Inc.)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Web'], openSource: false,
    pros: ['IP만 바꾸면 되고 응답이 대체로 빨라요.', '로그 정책이 문서와 외부 검토로 확인돼요.'],
    catch: ['미국 기업이 운영해서 미국 법의 영향을 받아요.', '샘플링한 일부 통계 데이터는 25시간 뒤에도 남아요.', '개인 필터 설정은 안 되고 1.1.1.2, 1.1.1.3의 고정 필터만 골라 쓸 수 있어요.'],
    links: [{ label: '암호화 설정', url: 'https://developers.cloudflare.com/1.1.1.1/encryption/' }, { label: '개인정보 정책', url: 'https://developers.cloudflare.com/1.1.1.1/privacy/public-dns-resolver/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'quad9', name: 'Quad9', url: 'https://www.quad9.net/', group: 'resolver',
    summary: '스위스 재단이 운영하는 악성 도메인 차단 리졸버 9.9.9.9',
    description: 'Quad9는 스위스 재단이 운영하는 비영리 리졸버예요. 기본 주소 9.9.9.9에서 악성 도메인 차단과 DNSSEC 검증을 같이 해 줘요. 모든 주소에서 DNSSEC 검증이 켜져 있고, 차단 없는 9.9.9.10과 ECS를 켠 9.9.9.11도 있어요. 개인정보 정책은 스위스 법, EU, 미국 정의 중 가장 엄격한 쪽을 따라 IP 주소도 개인정보로 다룬다고 해요.',
    pricing: 'free', tags: ['DoH', 'DoT', 'DNSCrypt', '악성 차단', '비영리'],
    specs: [
      { label: '프로토콜', value: 'DoH, DoT, DNSCrypt' },
      { label: 'DNSSEC', value: '모든 주소에서 검증' },
      { label: '변형', value: '9.9.9.9 차단, 9.9.9.10 비차단, 9.9.9.11 ECS' },
      { label: '관할', value: '스위스 (Quad9 Foundation)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: false,
    pros: ['가입 없이 악성 도메인 차단과 DNSSEC 검증이 한 번에 돼요.', '스위스 재단이라 개인정보 정책이 엄격하고 투명성 보고서를 내요.'],
    catch: ['광고 차단은 안 하고, 차단 목록을 직접 고칠 수 없어요.', '오탐으로 정상 사이트가 막히면 비차단 주소(9.9.9.10)로 바꿔야 해요.'],
    links: [{ label: '주소와 기능', url: 'https://www.quad9.net/service/service-addresses-and-features/' }, { label: '개인정보 정책', url: 'https://www.quad9.net/privacy/policy/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'dns4eu', name: 'DNS4EU', url: 'https://www.joindns4.eu/for-public', group: 'resolver',
    summary: 'EU가 지원하는 유럽 인프라 리졸버, 변형 5종',
    description: 'EU 집행위가 자금을 대고 Whalebone이 운영하는 공개 리졸버로 2025년 6월에 공개됐어요. 쿼리를 EU 안의 인프라에서 EU법에 따라 처리하고, 클라이언트 IP는 로그에 남기기 전에 완전히 익명화한다고 해요. 악성 차단, 어린이 보호, 광고 차단을 조합한 변형이 5가지 있어요.',
    pricing: 'free', tags: ['DoH', 'DoT', 'DNSSEC', 'EU', '악성 차단'],
    specs: [
      { label: '기본 주소', value: '86.54.11.1 (보호형)' },
      { label: '변형', value: '보호, +어린이, +광고, +둘 다, 무필터' },
      { label: '프로토콜', value: 'DoH, DoT' },
      { label: '로그', value: 'IP 완전 익명화 (공식)' },
      { label: '관할', value: 'EU' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Web'], openSource: false,
    pros: ['가입 없이 쓰고, Chrome의 보안 DNS 목록에도 들어 있어요.', '쿼리를 팔거나 프로파일링하지 않는다고 공식 페이지가 밝혀요.'],
    catch: ['공식 페이지가 유럽 개인 사용자 대상이라고 하고, 기업망용은 아니에요.', '유럽 인프라라 한국에서는 응답이 느릴 수 있어요. 공식 속도 비교도 유럽에서 잰 값이에요.', '법원 명령에 따른 차단은 오탐이 아니라서 예외 신고가 안 돼요.'],
    links: [{ label: '공식 안내', url: 'https://www.joindns4.eu/for-public' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'adguard-dns', name: 'AdGuard DNS (Public)', url: 'https://adguard-dns.io/en/public-dns.html', group: 'resolver',
    summary: '가입 없이 광고와 추적기를 막는 DoH, DoT, DoQ 리졸버',
    description: 'AdGuard의 무료 공개 DNS는 기본 서버에서 광고와 추적기를 막아요. 필터 없는 서버와 성인물, 세이프서치를 켜는 가족용 서버도 따로 있어요. DoH, DoT, DoQ를 지원해서 안드로이드 개인 DNS에는 호스트네임만 넣으면 돼요. 개별 설정과 통계가 필요하면 가입형 대시보드를 쓰면 돼요.',
    pricing: 'freemium', tags: ['DoH', 'DoT', 'DoQ', '광고 차단', '가족 필터'],
    specs: [
      { label: '프로토콜', value: 'DoH, DoT, DoQ, DNSCrypt' },
      { label: '서버', value: '기본(차단), 비필터, 가족용' },
      { label: '호스트', value: 'dns.adguard-dns.com' },
      { label: '로그', value: '익명화 (Privacy Guides 분류)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Web'], openSource: true, license: 'AGPL-3.0',
    pros: ['호스트네임만 넣으면 기기 전체에서 광고가 줄어요.', 'DoQ까지 되고 서버 코드(AdGuardDNS)가 GitHub에 공개돼 있어요.'],
    catch: ['공식 문서가 DoQ를 실험적 프로토콜로 분류하고, ISP나 검열에 막힐 수 있다고 경고해요.', '공개 서버는 필터를 바꿀 수 없고, 맞춤 설정은 계정이 있어야 해요.'],
    links: [{ label: '프로토콜 선택', url: 'https://adguard-dns.io/kb/public-dns/choosing-a-protocol/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'nextdns', name: 'NextDNS', url: 'https://nextdns.io/', group: 'resolver',
    summary: '월 30만 쿼리 무료, 기기별 필터와 로그를 정하는 클라우드 DNS',
    description: '무료 플랜은 월 30만 쿼리까지 쓰고, 기기 수와 설정 수는 제한이 없어요. 광고, 추적기, 악성, 성인물 필터와 로그 보관 기간을 세밀하게 정할 수 있고, 가입 없이 임시로 써 볼 수도 있어요. 한도를 넘으면 차단 없는 일반 DNS로 동작해요.',
    pricing: 'freemium', tags: ['DoH', 'DoT', '맞춤 필터', '로그 설정', '쿼리 한도'],
    specs: [
      { label: '무료 한도', value: '월 30만 쿼리' },
      { label: '초과 시', value: '필터 없는 일반 DNS' },
      { label: '프로토콜', value: 'DoH, DoT' },
      { label: '유료', value: 'Pro 월 $1.99 (무제한)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Web'], openSource: false,
    pros: ['필터, 로그, 규칙을 계정별로 세밀하게 조정할 수 있어요.', '무료여도 기기 수와 설정 수에 제한이 없어요.'],
    catch: ['월 30만 쿼리를 넘으면 월말까지 차단 기능이 꺼지고, 가족이 같이 쓰면 금방 소진돼요.', '미국 법인(NextDNS Inc.)이 운영하고, 로그를 켜면 쿼리가 서버에 저장돼요.'],
    links: [{ label: '요금', url: 'https://nextdns.io/pricing' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'control-d-free', name: 'Control D Free DNS', url: 'https://controld.com/free-dns', group: 'resolver',
    summary: '가입 없이 쓰는 무로그 공개 리졸버, 프리셋 필터 제공',
    description: 'Windscribe 자매사 Control D의 무료 공개 리졸버예요. 계정 없이 비필터, 악성, 광고·추적, 소셜, 가족용 프리셋을 골라 쓸 수 있어요. 공식 FAQ는 개별 브라우징 기록, 타임스탬프, 로그를 저장하지 않는다고 밝혀요. DoH/HTTP3와 DoT를 지원해요.',
    pricing: 'freemium', tags: ['DoH', 'DoT', '무로그', '필터 프리셋'],
    specs: [
      { label: '프로토콜', value: 'DoH/HTTP3, DoT' },
      { label: '로그', value: '저장 안 함 (공식 주장)' },
      { label: '프리셋', value: '비필터, 악성, 광고, 소셜, 가족, 우회' },
      { label: '관할', value: '캐나다 (토론토)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Web'], openSource: false,
    pros: ['프리셋만 고르면 되고, 지역 검열을 우회하는 Advanced 옵션도 있어요.', '무로그를 공식적으로 밝히고 가입 없이 쓸 수 있어요.'],
    catch: ['개인 맞춤 필터와 통계는 유료 플랜(개인 월 $3)에서만 돼요.', '무로그는 운영사의 자기 선언이고 외부 감사 보고서는 공개돼 있지 않아요.'],
    links: [{ label: '가격', url: 'https://controld.com/pricing' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'opendns', name: 'OpenDNS (Cisco)', url: 'https://www.opendns.com/home-internet-security/', group: 'resolver',
    summary: '가입 없는 Family Shield와 계정형 Home, 둘 다 무료',
    description: 'Cisco가 운영하는 OpenDNS의 가정용 무료 상품은 세 가지예요. 가입 없이 성인물을 막는 Family Shield, 기본 보호만 하는 Public Service, 계정을 만들어 필터를 직접 정하는 Home이 있어요. 공유기에 DNS 주소만 넣으면 집 안 모든 기기에 적용돼요.',
    pricing: 'free', tags: ['가족 필터', '성인물 차단', '공유기', 'Cisco'],
    specs: [
      { label: 'Family Shield', value: '208.67.222.123, 208.67.220.123' },
      { label: 'Home', value: '계정 가입, 필터 직접 설정' },
      { label: '요금', value: '모두 무료' },
      { label: '관할', value: '미국 (Cisco)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Web'], openSource: false,
    pros: ['Family Shield는 가입 없이 DNS 주소만 바꾸면 돼요.', '공유기에 넣으면 TV, 게임기까지 한 번에 적용돼요.'],
    catch: ['계정형 Home을 쓰려면 가입이 필요해요.', 'DoH, DoT 같은 암호화 설정은 공식 안내 페이지에서 확인하지 못했어요.', '로그 보관 기간 등 개인정보 정책은 Cisco 정책 문서를 따로 봐야 해요.'],
    links: [{ label: '소개', url: 'https://www.opendns.com/home-internet-security/' }, { label: 'Cisco FamilyShield 안내', url: 'https://www.cisco.com/c/en/us/support/docs/security/umbrella/225803-understand-opendns-familyshield.pdf' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'cleanbrowsing-free', name: 'CleanBrowsing Free', url: 'https://cleanbrowsing.org/filters', group: 'resolver',
    summary: '가입 없이 쓰는 Family, Adult, Security 필터 DNS',
    description: '부모용으로 만든 무료 필터 DNS예요. 계정 없이 Family(성인물과 프록시·VPN까지 차단), Adult(성인물만 차단), Security(피싱과 악성 도메인만 차단) 세 가지 중에서 골라요. 필터마다 IPv4, IPv6 주소와 DoH, DoT 호스트가 따로 있어요.',
    pricing: 'freemium', tags: ['DoH', 'DoT', '가족 필터', '악성 차단'],
    specs: [
      { label: 'Family', value: '185.228.168.168, 185.228.169.168' },
      { label: 'Adult', value: '185.228.168.10, 185.228.169.11' },
      { label: 'Security', value: '185.228.168.9, 185.228.169.9' },
      { label: '프로토콜', value: 'DoH, DoT' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Web'], openSource: false,
    pros: ['가입 없이 필터 세 가지 중 하나만 고르면 끝이에요.', 'Family는 프록시와 VPN 도메인도 막아서 우회가 어려워요.'],
    catch: ['공식 페이지가 무료는 속도 제한이 있고 지원이 없다고 밝혀요.', '필터 설정을 바꾸려면 유료 플랜(계정 필요)이 필요해요.', '공식 페이지가 부모용이고 기관용이 아니라고 안내해요.'],
    links: [{ label: '필터와 주소', url: 'https://cleanbrowsing.org/filters' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'google-public-dns', name: 'Google Public DNS (8.8.8.8)', url: 'https://developers.google.com/speed/public-dns', group: 'resolver',
    summary: '가장 널리 쓰는 8.8.8.8, 대신 IP가 24~48시간 로그에 남아요',
    description: '8.8.8.8과 8.8.4.4는 가장 오래되고 안정적인 공개 리졸버로, DoH, DoT, DNSSEC 검증을 지원해요. 공식 개인정보 문서는 IP와 쿼리 상세가 담긴 임시 로그를 24~48시간 보관하고, 도시 단위 위치만 남기는 영구 로그를 따로 둔다고 해요. 속도와 가용성이 우선이고 프라이버시는 크게 신경 쓰지 않을 때 맞아요.',
    pricing: 'free', tags: ['DoH', 'DoT', 'DNSSEC', '안정성'],
    specs: [
      { label: '프로토콜', value: 'DoH, DoT' },
      { label: '임시 로그', value: 'IP 포함, 24~48시간' },
      { label: '영구 로그', value: '도시·지역 수준으로 익명화' },
      { label: '관할', value: '미국 (Google LLC)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Web'], openSource: false,
    pros: ['가장 흔하게 쓰고 가용성이 높아서 문제 확인용 기준 리졸버로 좋아요.', 'DNSSEC 검증과 DoH, DoT를 지원해요.'],
    catch: ['임시 로그에 IP와 쿼리가 24~48시간 남고, 보안과 남용 대응을 위해 더 오래 보관될 수 있어요.', '필터가 없어서 광고나 악성 사이트는 막지 못해요.'],
    links: [{ label: '개인정보 문서', url: 'https://developers.google.com/speed/public-dns/privacy' }],
    featured: false, checked: '2026-11'
  }
]);
