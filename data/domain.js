OpenAtlas.add('domain', [
  /* ───────── 무료 서브도메인 ───────── */
  {
    id: 'is-a-dev', name: 'is-a.dev', url: 'https://www.is-a.dev/', group: 'subdomain',
    summary: 'GitHub PR 한 번으로 받는 yourname.is-a.dev 무료 주소',
    description: '개발자를 위한 무료 서브도메인으로, 공식 저장소를 포크해 JSON 파일을 추가하고 PR을 올리면 병합 후 몇 분 안에 DNS가 반영됩니다. Cloudflare의 Project Alexandria 후원으로 운영됩니다. 포트폴리오나 비영리 개발 프로젝트에 가장 무난한 선택입니다.',
    pricing: 'free', tags: ['서브도메인', 'GitHub PR', '개발자', '평생 무료'],
    specs: [
      { label: '신청 방식', value: 'GitHub PR (JSON 파일)' },
      { label: '반영 시간', value: '병합 후 몇 분 (리뷰는 자원봉사라 가변)' },
      { label: '레코드', value: 'A, AAAA, CNAME, MX, TXT, SRV, CAA 등' },
      { label: 'NS 위임', value: '특정 경우에만 승인' },
      { label: '갱신', value: '별도 갱신 절차 없음' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: true, license: 'MIT',
    pros: ['카드와 전화번호 없이 GitHub 계정만 있으면 됩니다.', 'GitHub Pages, Vercel, Netlify, Cloudflare Pages 등 대부분의 호스팅과 연결할 수 있습니다.'],
    catch: ['루트 서브도메인(yourname.is-a.dev)은 소프트웨어 개발과 관련된 비영리 용도만 허용되며, 그 외에는 중첩 서브도메인을 써야 합니다.', '리뷰어가 자원봉사자라 병합 시간이 보장되지 않고, 약관 위반 시 도메인이 제거될 수 있습니다.', 'NS 레코드는 특정 경우에만 승인되므로 자기 DNS 서버로 통째로 위임하기는 어렵습니다.'],
    setup: [
      { text: '공식 register 저장소를 포크하고 domains 폴더에 이름.json 파일을 만듭니다.' },
      { text: '문서의 JSON 구조에 맞춰 CNAME 또는 A 레코드를 적고 PR을 엽니다.' },
      { text: '병합되면 몇 분 안에 DNS가 반영되므로 호스팅 쪽 커스텀 도메인 설정을 맞춥니다.' }
    ],
    links: [{ label: '문서', url: 'https://docs.is-a.dev/' }, { label: 'GitHub 저장소', url: 'https://github.com/is-a-dev/register' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'digitalplat-freedomain', name: 'DigitalPlat FreeDomain', url: 'https://dash.domain.digitalplat.org/', group: 'subdomain',
    summary: 'us.kg, dpdns.org 등 5개 접미사로 쓰는 무료 도메인',
    description: '비영리 DigitalPlat Foundation이 운영하는 무료 서브도메인 서비스로 .DPDNS.ORG, .US.KG, .QZZ.IO, .XX.KG, .QD.JE를 제공합니다. 공식 README는 50만 개 넘는 도메인이 등록됐다고 밝히며, 외부 네임서버를 지정해 Cloudflare 같은 DNS에 연결하는 방식으로 씁니다. 개인 한 사람이 만든 프로젝트라는 점은 알고 쓰는 것이 좋습니다.',
    pricing: 'free', tags: ['서브도메인', 'us.kg', '커스텀 NS', '대시보드'],
    specs: [
      { label: '접미사', value: '.dpdns.org · .us.kg · .qzz.io · .xx.kg · .qd.je' },
      { label: '등록 방식', value: '웹 대시보드' },
      { label: 'NS 위임', value: '가능 (커스텀 네임서버 지정)' },
      { label: '운영', value: 'DigitalPlat Foundation (개인 개발자)' }
    ],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web'], openSource: true, license: 'AGPL-3.0',
    pros: ['외부 DNS로 NS를 넘길 수 있어 Cloudflare 무료 플랜과 조합하기 좋습니다.', '결제 정보 없이 여러 접미사 중에서 고를 수 있습니다.'],
    catch: ['남용이 많은 공유 접미사라 일부 메일 서비스와 보안 필터가 이 도메인을 스팸이나 위험으로 취급할 수 있습니다.', '상위 도메인의 레지스트리 정책과 운영자 사정에 따라 영향을 받으며, 악용 신고가 들어오면 도메인이 정지될 수 있습니다.', '신청 요건과 승인 절차는 바뀔 수 있으므로 가입 화면의 현재 안내를 따라야 합니다.']
    ,
    links: [{ label: 'GitHub (공지·FAQ)', url: 'https://github.com/DigitalPlatDev/FreeDomain' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'eu-org', name: 'EU.org', url: 'https://nic.eu.org/', group: 'subdomain',
    summary: '1996년부터 이어진 .eu.org 무료 서브도메인, 승인이 매우 느림',
    description: '개인과 비영리 단체가 국가 NIC 비용을 감당하지 못할 때를 위해 1996년부터 무료 서브도메인을 나눠 주는 서비스입니다. 신청 때 자기 네임서버를 지정하는 방식이라 NS 위임이 가능하고 갱신 비용도 없습니다. 다만 신청 처리 속도는 공식적으로 공개되지 않으며, 커뮤니티에서는 승인이 몇 달에서 해를 넘긴다는 이야기가 많습니다.',
    pricing: 'free', tags: ['서브도메인', 'NS 위임', '비영리', '평생 무료'],
    specs: [
      { label: '신청 방식', value: '웹 폼 (계정 가입 후 신청)' },
      { label: 'NS 위임', value: '가능 (신청 시 네임서버 필요)' },
      { label: '처리 기간', value: '공식 미공개, 수개월 이상 사례 다수' },
      { label: '용도', value: '개인·비영리 중심, 상업은 최후 수단 권장' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['승인되면 비용 없이 오래 유지되는 .eu.org 이름을 자기 네임서버로 완전히 제어할 수 있습니다.', '운영 이력이 길고 정책이 공개돼 있습니다.'],
    catch: ['처리 기간이 길고 신규 신청이 승인되지 않았다는 사용자 글이 많아 빠른 도메인이 필요하면 맞지 않습니다.', '신청 전에 동작하는 네임서버를 미리 준비해야 합니다.', '스팸, 피싱, 악성코드 배포가 확인되면 회수됩니다. 상업 사이트는 정책상 강하게 만류됩니다.']
    ,
    links: [{ label: '일반 정책', url: 'https://nic.eu.org/policy.html' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'pp-ua', name: 'PP.UA (nic.ua)', url: 'https://nic.ua/en/domains/.pp.ua', group: 'subdomain',
    summary: '등록·갱신 모두 0원인 진짜 도메인 .pp.ua, 휴대폰 인증 필요',
    description: '우크라이나 개인용 존인 .pp.ua는 nic.ua에서 등록과 갱신이 모두 무료이며, 일반 도메인처럼 자유롭게 DNS를 설정할 수 있습니다. 결제로 본인 확인을 할 수 없는 대신 휴대폰 번호에 SMS 코드로 활성화하는 방식입니다. 서브도메인 서비스가 아니라 별도 존이라 NS 지정도 자유롭습니다.',
    pricing: 'free', tags: ['도메인', '휴대폰 인증', 'NS 위임', 'WHOIS 공개'],
    specs: [
      { label: '등록·갱신', value: '무료' },
      { label: '활성화', value: 'SMS 또는 Telegram 봇 (번호에 묶임)' },
      { label: '한도', value: '번호당 30일에 3개까지' },
      { label: '갱신 시점', value: '만료 4개월 전부터 가능' },
      { label: 'WHOIS', value: '공개, 숨길 수 없음' }
    ],
    requirements: { card: false, phone: true, account: true }, platforms: ['Web'], openSource: false,
    pros: ['등록 비용과 갱신 비용이 모두 없고 NS를 자유롭게 지정할 수 있습니다.', '서브도메인이 아닌 독립 도메인이라 쿠키와 평판이 다른 사용자와 섞이지 않습니다.'],
    catch: ['갱신 때마다 같은 휴대폰 번호로 다시 활성화해야 하며, 번호가 바뀌면 지원팀에 변경을 요청해야 합니다.', 'WHOIS 정보가 공개되고 정확해야 하므로 개인정보 노출을 감수해야 합니다.', '국제 SMS 수신이 안 되면 활성화가 막힐 수 있습니다.']
    ,
    links: [{ label: 'PP.UA 제한 사항', url: 'https://nic.ua/en/knowledge-base/pp-ua-domains-restrictions' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'js-org', name: 'JS.ORG', url: 'https://js.org/', group: 'subdomain',
    summary: 'JavaScript 프로젝트라면 foo.js.org를 PR 한 번으로',
    description: 'GitHub Pages 사이트에 CNAME 파일을 넣고 저장소에 PR을 올리면 foo.js.org 같은 주소를 24시간 안에 받을 수 있습니다. 공식 안내는 JavaScript와 분명한 관련이 있는 합리적인 내용의 페이지여야 한다고 요구하며, 저장소 규칙은 최근 더 엄격해졌습니다.',
    pricing: 'free', tags: ['서브도메인', 'GitHub Pages', 'JavaScript', 'PR'],
    specs: [
      { label: '신청 방식', value: 'GitHub PR + CNAME 파일' },
      { label: '반영 시간', value: '보통 24시간 이내' },
      { label: '대상', value: 'GitHub Pages 사이트 (JS 관련)' },
      { label: 'NS 위임', value: '불가 (CNAME 방식)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: true, license: 'CC0-1.0',
    pros: ['짧고 깔끔한 foo.js.org 이름을 받을 수 있습니다.', '카드, 전화번호 없이 GitHub 계정만으로 신청합니다.'],
    catch: ['JavaScript와 관련 없는 개인 홈페이지, 블로그, 빈 페이지는 거절되며 저장소 문서는 새 신청에 더 엄격한 기준을 적용합니다.', 'GitHub Pages를 쓰는 사이트만 대상이고 직접 DNS 레코드를 관리할 수 없습니다.', '운영자는 서비스 약관상 사이트 내용의 책임이 소유자에게 있다고 밝힙니다.']
    ,
    links: [{ label: 'GitHub 저장소', url: 'https://github.com/js-org/js.org' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'github-student-pack-domain', name: 'GitHub Student Pack 도메인', url: 'https://education.github.com/pack', group: 'subdomain',
    summary: '재학생이면 Namecheap .me 도메인 1년 무료',
    description: 'GitHub Student Developer Pack의 Namecheap 혜택으로 .me 도메인 1년과 SSL 인증서 1년을 받을 수 있습니다. 학생 인증을 통과한 사람만 대상이라 일반 사용자에게는 해당되지 않습니다. 진짜 도메인을 받는다는 점이 서브도메인 서비스와 다릅니다.',
    pricing: 'trial', tags: ['학생', '.me', '1년', 'Namecheap'],
    specs: [
      { label: '혜택', value: '.me 도메인 1년 + SSL 1년' },
      { label: '대상', value: '학위·졸업장 과정 재학생 (13세 이상)' },
      { label: '무료 기간', value: '1년, 이후 정가' },
      { label: 'NS 위임', value: '가능 (일반 도메인)' }
    ],
    requirements: { card: null, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['진짜 도메인이라 NS, 메일, DNSSEC 등을 제한 없이 쓸 수 있습니다.'],
    catch: ['학생 인증이 필요하고 재학 증명이 승인되지 않으면 받을 수 없습니다.', '1년 뒤에는 정가로 갱신해야 하며, 갱신하지 않으면 도메인을 잃습니다.', '혜택 내용은 시기에 따라 바뀔 수 있어 팩 페이지의 현재 목록을 확인해야 합니다.']
    ,
    links: [{ label: 'Student Developer Pack', url: 'https://education.github.com/pack' }],
    featured: false, checked: '2026-11'
  },

  /* ───────── DNS 호스팅 ───────── */
  {
    id: 'cloudflare-dns', name: 'Cloudflare DNS (Free 플랜)', url: 'https://www.cloudflare.com/application-services/products/dns/', group: 'dns',
    summary: '무료 Anycast DNS에 DNSSEC까지, 가장 무난한 선택',
    description: '이미 가진 도메인의 네임서버를 Cloudflare로 옮기면 무료 플랜에서 DNS 호스팅과 DNSSEC을 쓸 수 있습니다. 대시보드와 API가 잘 갖춰져 있고 DDNS 스크립트, 자동 인증서 발급 도구와도 널리 연동됩니다. 도메인 자체는 따로 가지고 있어야 합니다.',
    pricing: 'freemium', tags: ['DNS 호스팅', 'DNSSEC', 'Anycast', 'API'],
    specs: [
      { label: '레코드 한도', value: '존당 200개 (2024-09-01 이후 생성), 이전 1,000개' },
      { label: 'DNSSEC', value: '무료 플랜 지원' },
      { label: '필요 조건', value: '도메인 소유, 네임서버 변경' },
      { label: '관할', value: '미국 (Cloudflare, Inc.)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['DNSSEC과 API가 무료이고 전 세계 Anycast로 응답이 빠릅니다.', '프록시, CNAME 평탄화 등 부가 기능과 쉽게 이어집니다.'],
    catch: ['도메인을 직접 가지고 있어야 하며, 전체 위임은 네임서버를 Cloudflare로 바꾸는 방식입니다.', '2024-09-01 이후 만든 존은 레코드 한도가 200개로 줄었습니다.', '일부 무료 서브도메인(예: 공유 접미사)은 Cloudflare 존으로 추가할 수 없는 경우가 있습니다.']
    ,
    links: [{ label: 'DNS 레코드 FAQ', url: 'https://developers.cloudflare.com/dns/faq/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'desec', name: 'deSEC', url: 'https://desec.io/', group: 'dns',
    summary: '독일 비영리가 운영하는 DNSSEC 기본 무료 DNS와 DDNS',
    description: '독일 베를린의 비영리 단체 deSEC e.V.가 운영하는 오픈소스 DNS 호스팅으로 모든 존에 DNSSEC이 기본 적용됩니다. REST API가 중심이라 certbot 등과 연동하기 좋고 dedyn.io 서브도메인으로 동적 DNS도 제공합니다. 후원으로 운영되므로 광고나 유료 플랜이 없습니다.',
    pricing: 'free', tags: ['DNS 호스팅', 'DNSSEC', '비영리', 'API', '오픈소스'],
    specs: [
      { label: 'DNSSEC', value: '기본 활성화' },
      { label: '운영', value: 'deSEC e.V. (독일, 비영리)' },
      { label: 'DDNS', value: 'dedyn.io, 도메인당 2분에 2회' },
      { label: '레코드 쓰기', value: '도메인당 15/분, 100/시, 300/일' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'CLI'], openSource: true, license: 'MIT',
    pros: ['DNSSEC 기본 적용, 광고 없음, 가입은 이메일만으로 됩니다.', 'API가 단순해서 Let\'s Encrypt DNS-01 자동화에 잘 맞습니다.'],
    catch: ['쓰기 요청에 속도 제한이 있어 레코드를 대량 변경할 때는 벌크 요청을 써야 합니다.', '웹 UI는 단순한 편이라 프록시나 리다이렉트 같은 부가 기능은 없습니다.']
    ,
    links: [{ label: 'API 문서', url: 'https://desec.readthedocs.io/en/latest/' }, { label: '속도 제한', url: 'https://desec.readthedocs.io/en/latest/rate-limits.html' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'hurricane-electric-dns', name: 'Hurricane Electric Free DNS', url: 'https://dns.he.net/', group: 'dns',
    summary: '백본 사업자 HE가 주는 무료 DNS, 역방향 존과 슬레이브 지원',
    description: '인터넷 백본 사업자 Hurricane Electric이 제공하는 무료 DNS 호스팅으로 한 계정에서 여러 도메인을 관리할 수 있습니다. IPv6 역방향 존과 보조(슬레이브) 서버 구성을 지원해 자체 DNS와 섞어 쓰기 좋습니다. 인터페이스는 구식이지만 오래 유지되어 온 서비스입니다.',
    pricing: 'free', tags: ['DNS 호스팅', 'IPv6', '역방향 DNS', '슬레이브'],
    specs: [
      { label: '레코드 유형', value: 'A, AAAA, ALIAS, CNAME, CAA, MX, SRV, TXT 등' },
      { label: '도메인 수', value: '계정당 여러 개' },
      { label: '부가 기능', value: '역방향 존, 슬레이브 DNS, 지리 분산 서버' },
      { label: '네트워크', value: 'IPv4/IPv6 듀얼스택' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['IPv6 역방향 존과 슬레이브 구성까지 무료로 됩니다.', '백본 사업자가 운영하는 서버라 안정적입니다.'],
    catch: ['API와 UI가 단순하고 오래된 편이라 자동화 도구 지원은 Cloudflare보다 적습니다.', '공식 페이지에서 계정 한도를 명시하지 않아 대량 도메인용으로는 적합하지 않을 수 있습니다.']
    ,
    links: [{ label: 'Free DNS 포털', url: 'https://dns.he.net/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'bunny-dns', name: 'Bunny DNS', url: 'https://bunny.net/pricing/dns/', group: 'dns',
    summary: '2026년 6월부터 쿼리 무제한·존 500개 무료 (최소 $1 요금 조건)',
    description: 'bunny.net이 2026년 6월에 DNS 요금을 없애 쿼리 요금 없이 최대 500개 존을 무료로 호스팅하도록 바꿨습니다. 스크립트로 응답을 바꾸는 Smart DNS와 모니터링도 추가 요금 없이 들어 있습니다. 다만 DNS만 쓰는 계정에는 월 $1 최소 계정 요금이 적용됩니다.',
    pricing: 'freemium', tags: ['DNS 호스팅', 'Anycast', 'Smart DNS', 'API'],
    specs: [
      { label: '무료 범위', value: '존 500개, 쿼리 무제한' },
      { label: '레코드', value: '존당 5,000개' },
      { label: '최소 요금', value: 'DNS만 쓰면 월 $1 계정 요금' },
      { label: '부가', value: 'Smart DNS, 모니터링 포함' }
    ],
    requirements: { card: null, phone: false, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['쿼리 요금이 없고 존 500개까지 지원해 도메인이 많아도 부담이 적습니다.', '존당 레코드 한도가 5,000개로 넉넉합니다.'],
    catch: ['DNS만 쓰는 계정에는 월 $1 최소 계정 요금이 있어 완전한 무료는 아닙니다.', '무료 전환이 최근이라 DNSSEC과 IPv6 등 세부 기능은 공식 문서의 최신 내용을 확인해야 합니다.']
    ,
    links: [{ label: 'DNS 한도 문서', url: 'https://bunny.net/docs/dns/limits.md' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'cloudns-free', name: 'ClouDNS Free', url: 'https://www.cloudns.net/pricing/', group: 'dns',
    summary: '존 1개·레코드 50개·월 50만 쿼리까지 영구 무료',
    description: '불가리아의 ClouDNS가 무료 플랜으로 DNS 호스팅 존 1개와 레코드 50개, 월 50만 쿼리를 제공합니다. 무료 계정으로도 동적 DNS 호스트네임 1개와 이메일 포워딩 1개를 쓸 수 있습니다. 개인 사이트 하나를 올리기에는 충분하지만 확장 여지는 작습니다.',
    pricing: 'freemium', tags: ['DNS 호스팅', 'DDNS', '무료 플랜'],
    specs: [
      { label: '존', value: '1개' },
      { label: '레코드', value: '50개' },
      { label: '쿼리', value: '월 50만' },
      { label: '부가', value: '동적 DNS 1개, 메일 포워딩 1개' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web'], openSource: false,
    pros: ['가입만 하면 바로 쓰는 영구 무료 플랜이고 채팅 지원이 있습니다.', 'DDNS와 메일 포워딩이 같이 포함됩니다.'],
    catch: ['월 쿼리가 50만을 넘으면 서비스가 제한되거나 유료 전환이 필요할 수 있습니다.', '존이 1개뿐이라 도메인이 여러 개면 유료 플랜이 필요합니다.']
    ,
    links: [{ label: '무료 DNS 소개', url: 'https://www.cloudns.net/landing/page/free-dns/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'luadns-free', name: 'LuaDNS Free', url: 'https://www.luadns.com/pricing.html', group: 'dns',
    summary: '도메인 3개·레코드 30개, DNSSEC·API 포함 무료 플랜',
    description: 'LuaDNS의 Free 패키지는 도메인 3개, 레코드 30개, 무제한 쿼리를 Anycast 네트워크에서 제공합니다. 무료 플랜에도 DNSSEC, API, 동적 DNS, AXFR 전송이 들어 있습니다. 영역 파일을 Git으로 관리하는 방식이 특징입니다.',
    pricing: 'freemium', tags: ['DNS 호스팅', 'DNSSEC', 'API', 'Git'],
    specs: [
      { label: '도메인', value: '3개' },
      { label: '레코드', value: '30개' },
      { label: '최소 TTL', value: '5분' },
      { label: '포함 기능', value: 'DNSSEC, API, DDNS, AXFR' },
      { label: '쿼리', value: '월 무제한' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['무료 플랜에 DNSSEC과 API가 포함되고 쿼리 제한이 없습니다.', 'Git 저장소에서 존 설정을 코드처럼 관리할 수 있습니다.'],
    catch: ['레코드가 30개뿐이고 최소 TTL이 5분이라 빠른 전환이 필요한 용도에는 맞지 않습니다.', '유료 Basic 플랜은 연 $29부터라 규모를 키우면 비용이 듭니다.']
    ,
    links: [{ label: '가격표', url: 'https://www.luadns.com/pricing.html' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'porkbun-dns', name: 'Porkbun DNS', url: 'https://porkbun.com/products/dns_management', group: 'dns',
    summary: '다른 곳에서 산 도메인도 올릴 수 있는 무료 DNS 관리',
    description: 'Porkbun은 DNS 호스팅을 무료로 제공하며 공식 페이지는 자체 네임서버로 호스팅하고 커스텀 레코드를 만들 수 있다고 설명합니다. 다른 등록기관의 도메인도 네임서버만 바꾸면 쓸 수 있습니다. Cloudflare 계정을 만들고 싶지 않을 때의 대안입니다.',
    pricing: 'free', tags: ['DNS 호스팅', '무료 DNS', '등록기관'],
    specs: [
      { label: '요금', value: '무료 (Porkbun 계정 필요)' },
      { label: '대상', value: 'Porkbun 및 외부 등록 도메인' },
      { label: '필요 조건', value: '도메인 소유, 네임서버 변경' },
      { label: '관할', value: '미국' }
    ],
    requirements: { card: null, phone: false, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['등록기관과 DNS를 한곳에서 관리할 수 있고 API가 제공됩니다.', '별도 요금 없이 커스텀 레코드를 만들 수 있습니다.'],
    catch: ['공식 페이지가 레코드 한도와 SLA를 명시하지 않아 상용 서비스의 핵심 DNS로는 근거가 약합니다.', '과거 네임서버를 쓰던 도메인은 새 네임서버로 재지정해야 할 수 있습니다.']
    ,
    links: [{ label: 'DNS 관리 소개', url: 'https://porkbun.com/products/dns_management' }],
    featured: false, checked: '2026-11'
  },

  /* ───────── 동적 DNS ───────── */
  {
    id: 'duckdns', name: 'Duck DNS', url: 'https://www.duckdns.org/', group: 'ddns',
    summary: '소셜 로그인 후 바로 쓰는 .duckdns.org 무료 DDNS',
    description: 'Google, GitHub 등으로 로그인해 이름.duckdns.org 서브도메인을 만들고 토큰이 든 URL을 호출해 IP를 갱신하는 무료 동적 DNS입니다. 공식 문서는 여러 도메인을 쉼표로 묶어 한 번에 갱신하고, IP를 비우면 게이트웨이 IP를 자동 감지한다고 설명합니다. 자기 도메인을 duckdns 레코드로 CNAME 연결하는 용도로도 쓸 수 있습니다.',
    pricing: 'free', tags: ['DDNS', '서브도메인', 'API', '소셜 로그인'],
    specs: [
      { label: '갱신 방식', value: 'HTTP(S) GET + 토큰' },
      { label: '가입', value: 'Google·GitHub·Reddit 등 로그인' },
      { label: 'IPv6', value: '자동 감지 불가, 직접 지정' },
      { label: '인프라', value: 'AWS 기반' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'CLI', 'Docker'], openSource: false,
    pros: ['가입이 가장 간단하고 라우터, 스크립트, Docker 이미지 등 연동 예제가 많습니다.', '메일 가입이나 주기적 확인 절차 없이 쓸 수 있습니다.'],
    catch: ['IPv6 주소는 자동 감지되지 않아 직접 넘겨야 합니다.', '공유 접미사라 일부 메일 서비스가 duckdns.org를 스팸 취급하며, 메일 서버를 직접 운영해야 합니다.', '정식 SLA가 없는 개인 프로젝트 성격의 서비스입니다.']
    ,
    setup: [
      { text: '로그인한 뒤 원하는 서브도메인을 만들고 토큰을 복사합니다.' },
      { text: '갱신 URL을 cron으로 주기적으로 호출합니다.', code: 'curl "https://www.duckdns.org/update?domains=myname&token=TOKEN&ip="' }
    ],
    links: [{ label: 'FAQ', url: 'https://www.duckdns.org/faqs.jsp' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'noip-free', name: 'No-IP Free', url: 'https://www.noip.com/free', group: 'ddns',
    summary: '무료 호스트네임 1개, 30일마다 확인 클릭 필요',
    description: 'No-IP의 무료 플랜은 호스트네임 1개와 동적 DNS 업데이트 클라이언트, URL·포트 80 리다이렉트를 카드 없이 제공합니다. 오래된 DDNS 서비스라 라우터와 NAS에서 기본 지원하는 경우가 많습니다. 대신 30일마다 확인 절차를 거치지 않으면 호스트네임이 만료됩니다.',
    pricing: 'freemium', tags: ['DDNS', '라우터', '30일 확인', 'NAS'],
    specs: [
      { label: '호스트네임', value: '1개' },
      { label: '갱신 조건', value: '30일마다 확인' },
      { label: '지원', value: '이메일' },
      { label: '유료 플랜', value: 'Enhanced 등 (만료 없음)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Windows', 'macOS', 'Linux', 'Web'], openSource: false,
    pros: ['라우터, NAS, DVR 등 대부분의 장비에서 설정 메뉴로 지원합니다.', '카드 없이 가입하고 공식 업데이트 클라이언트를 받을 수 있습니다.'],
    catch: ['30일마다 확인하지 않으면 호스트네임이 만료되어 접속이 끊깁니다.', '무료 호스트네임이 1개뿐이고 선택 가능한 도메인도 제한적입니다.', '공유 접미사라 메일 발신 평판이 낮을 수 있습니다.']
    ,
    links: [{ label: '무료/유료 한도 안내', url: 'https://www.noip.com/support/knowledgebase/free-enhanced-limitations' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'dynu', name: 'Dynu', url: 'https://www.dynu.com/Membership', group: 'ddns',
    summary: '만료 없는 무료 계정, 호스트와 레코드 각 4개',
    description: 'Dynu 무료 계정은 공식 요금표 기준으로 도메인 4개, 서브도메인 4개, 커스텀 DNS 레코드 4개를 쓸 수 있고 쿼리 수 제한이 없습니다. 공식 설명은 무료 계정이 만료되지 않으며 삭제하기 전까지 동적 DNS가 계속 동작한다고 밝힙니다. 연 $9.99 멤버십을 내면 한도가 200개로 늘어납니다.',
    pricing: 'freemium', tags: ['DDNS', '무료 계정', 'API', '무제한 쿼리'],
    specs: [
      { label: '무료 한도', value: '도메인·서브도메인·레코드 각 4개' },
      { label: '쿼리', value: '무제한' },
      { label: '만료', value: '없음 (무료 계정)' },
      { label: '유료', value: '멤버 연 $9.99 (한도 200)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'Windows', 'macOS', 'Linux'], openSource: false,
    pros: ['주기적 확인 없이 계속 쓸 수 있고 쿼리가 무제한입니다.', '자기 도메인도 올려서 커스텀 레코드로 관리할 수 있습니다.'],
    catch: ['무료 한도가 4개씩이고 HTTPS 리다이렉트, 존 가져오기 같은 기능은 유료 멤버 전용입니다.', '레코드와 호스트 한도를 넘기려면 유료 멤버십이 필요합니다.']
    ,
    links: [{ label: 'IP 업데이트 프로토콜', url: 'https://www.dynu.com/en-US/DynamicDNS/IP-Update-Protocol' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'freedns-afraid', name: 'FreeDNS (afraid.org)', url: 'https://freedns.afraid.org/', group: 'ddns',
    summary: '수백 개 공유 도메인에 서브도메인을 만드는 20년 넘은 DDNS',
    description: '회원이 공개한 공유 도메인 중에서 골라 무료 서브도메인을 만들고, 단일 URL 호출로 IPv4·IPv6를 갱신하는 오래된 서비스입니다. 자기 도메인을 올려 무료 DNS 호스팅으로 쓰거나 보조 DNS(AXFR)로 연결할 수도 있고, 웹 포워딩도 제공합니다. 공유 도메인은 소유자 사정으로 사라질 수 있다는 점이 가장 큰 위험입니다.',
    pricing: 'freemium', tags: ['DDNS', '서브도메인', 'DNS 호스팅', '보조 DNS'],
    specs: [
      { label: '서브도메인', value: '회원 공유 도메인에서 선택' },
      { label: '갱신', value: 'URL 호출 (IPv4/IPv6)' },
      { label: '추가 기능', value: '웹 포워딩, 보조 DNS(AXFR), IPv6 역방향' },
      { label: '유료', value: 'Premium 멤버십 (한도 확대)' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'CLI'], openSource: false,
    pros: ['IPv6 갱신, 웹 포워딩, 보조 DNS까지 무료로 되는 기능이 풍부합니다.', '자기 도메인을 올려 무료 호스팅하거나 다른 회원에게 서브도메인을 나눠 줄 수 있습니다.'],
    catch: ['공유 도메인은 소유자가 삭제하거나 문제가 생기면 broken 상태로 사라질 수 있다고 FAQ가 경고합니다.', '남용된 공유 도메인이 많아 일부 서비스와 메일에서 차단되거나 평판이 낮습니다.', '무료 계정은 서브도메인 개수에 한도가 있습니다. 정확한 수치는 가입 후 계정 화면에서 확인합니다.']
    ,
    links: [{ label: 'FAQ', url: 'https://freedns.afraid.org/faq/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'desec-dedyn', name: 'deSEC dedyn.io', url: 'https://desec.io/', group: 'ddns',
    summary: 'DNSSEC이 적용된 무료 DDNS, 광고 없는 비영리 운영',
    description: 'deSEC 계정으로 dedyn.io 서브도메인을 만들어 동적 DNS로 쓸 수 있고, 같은 계정에서 자기 도메인의 DNS도 호스팅합니다. 도메인당 2분에 2회까지 갱신할 수 있고 API로 레코드를 직접 다루는 방식입니다. 광고와 유료 플랜이 없는 비영리 서비스입니다.',
    pricing: 'free', tags: ['DDNS', 'DNSSEC', '비영리', 'API'],
    specs: [
      { label: '갱신 한도', value: '도메인당 2분에 2회' },
      { label: 'DNSSEC', value: '기본 적용' },
      { label: '운영', value: 'deSEC e.V. (독일)' },
      { label: '갱신 방식', value: 'HTTP API + 토큰' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Web', 'CLI'], openSource: true, license: 'MIT',
    pros: ['DNSSEC과 비영리 운영이라는 신뢰 요소가 있고 광고가 없습니다.', '같은 계정으로 자기 도메인 DNS까지 관리할 수 있습니다.'],
    catch: ['갱신 속도 제한이 있어 IP가 자주 바뀌는 환경에서는 갱신이 지연될 수 있습니다.', '라우터 기본 DDNS 목록에는 없는 경우가 많아 사용자 지정 URL 설정이 필요합니다.']
    ,
    setup: [
      { text: 'deSEC에 가입하고 dedyn.io 서브도메인을 만든 뒤 토큰을 발급합니다.' },
      { text: '공식 문서의 dynDNS 갱신 URL을 cron이나 라우터에 등록합니다.' }
    ],
    links: [{ label: 'dynDNS 설정 문서', url: 'https://desec.readthedocs.io/en/latest/dyndns/configure.html' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'cloudflare-ddns-updater', name: 'cloudflare-ddns (favonia)', url: 'https://github.com/favonia/cloudflare-ddns', group: 'ddns',
    summary: 'Cloudflare API로 내 도메인에 DDNS를 만드는 Docker 도구',
    description: '공인 IP를 감지해 Cloudflare API로 A·AAAA 레코드를 갱신하는 오픈소스 업데이터입니다. 기존 레코드의 프록시 상태, TTL, 주석을 그대로 유지하고 와일드카드와 국제화 도메인도 지원합니다. 자기 도메인과 Cloudflare 계정이 있으면 서브도메인 제한 없이 DDNS를 쓸 수 있습니다.',
    pricing: 'open-source', tags: ['DDNS', 'Docker', 'Cloudflare', 'IPv6', '셀프호스팅'],
    specs: [
      { label: '지원 레코드', value: 'A, AAAA (와일드카드 포함)' },
      { label: '실행 방식', value: 'Docker 이미지' },
      { label: '알림', value: 'Shoutrrr (메일, 메신저, 웹훅)' },
      { label: '필요 조건', value: 'Cloudflare 존과 API 토큰' }
    ],
    requirements: { card: false, phone: false, account: true }, platforms: ['Docker', 'Linux', 'CLI'], openSource: true, license: 'Apache-2.0',
    pros: ['자기 도메인을 쓰므로 공유 접미사의 평판 문제나 회수 위험이 없습니다.', '프록시 상태와 TTL을 보존하고 IPv6도 지원합니다.'],
    catch: ['도메인을 직접 가지고 있어야 하며 Cloudflare로 네임서버를 옮겨야 합니다.', '직접 도커 컨테이너를 상시 실행하고 API 토큰을 관리해야 합니다.']
    ,
    setup: [
      { text: 'Cloudflare에서 Zone DNS 편집 권한의 API 토큰을 발급합니다.' },
      { text: '컨테이너를 실행해 도메인을 지정합니다.', code: 'docker run -d --network host -e CLOUDFLARE_API_TOKEN=TOKEN -e DOMAINS=home.example.com favonia/cloudflare-ddns:latest' }
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/favonia/cloudflare-ddns' }],
    featured: false, checked: '2026-11'
  },

  /* ───────── 공개 DNS 리졸버 ───────── */
  {
    id: 'cloudflare-1111', name: 'Cloudflare 1.1.1.1', url: 'https://developers.cloudflare.com/1.1.1.1/', group: 'resolver',
    summary: '로그 25시간 내 삭제, 외부 감사까지 받은 빠른 리졸버',
    description: '1.1.1.1은 가입 없이 쓰는 공개 리졸버로 DoH, DoT, ODoH 암호화를 지원합니다. 공식 문서는 공개 리졸버 로그가 25시간 안에 삭제된다고 밝히고, 2026년 블로그는 핵심 약속이 독립 검토로 확인됐다고 설명합니다. 악성 사이트 차단(1.1.1.2)과 성인물까지 차단하는 가족용(1.1.1.3) 변형도 있습니다.',
    pricing: 'free', tags: ['DoH', 'DoT', 'DNSSEC', '가족 필터', '프라이버시'],
    specs: [
      { label: '프로토콜', value: 'DoH · DoT · ODoH' },
      { label: '로그', value: '25시간 안에 삭제' },
      { label: '필터', value: '1.1.1.2 악성, 1.1.1.3 악성+성인' },
      { label: '관할', value: '미국 (Cloudflare, Inc.)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Web'], openSource: false,
    pros: ['설정 없이 IP만 바꿔도 되고 응답이 대체로 빠릅니다.', '로그 정책이 문서와 외부 감사로 확인됩니다.'],
    catch: ['미국 기업이 운영하므로 해당 법률의 영향을 받습니다.', '샘플링된 일부 통계 데이터는 25시간 이후에도 남습니다.', '개인 필터 설정은 불가능하고 1.1.1.2, 1.1.1.3의 고정 필터만 선택할 수 있습니다.']
    ,
    links: [{ label: '암호화 설정', url: 'https://developers.cloudflare.com/1.1.1.1/encryption/' }, { label: '개인정보 정책', url: 'https://developers.cloudflare.com/1.1.1.1/privacy/public-dns-resolver/' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'quad9', name: 'Quad9', url: 'https://www.quad9.net/', group: 'resolver',
    summary: '스위스 재단이 운영하는 악성 도메인 차단 리졸버 9.9.9.9',
    description: 'Quad9는 스위스 재단이 운영하는 비영리 리졸버로 기본 주소 9.9.9.9에서 악성 도메인 차단과 DNSSEC 검증을 함께 제공합니다. 모든 주소에서 DNSSEC 검증이 켜져 있고, 차단이 없는 9.9.9.10과 ECS 켠 9.9.9.11 변형도 있습니다. 개인정보 정책은 스위스 법과 EU, 미국 정의 중 가장 엄격한 쪽을 따라 IP 주소도 개인정보로 취급한다고 밝힙니다.',
    pricing: 'free', tags: ['DoH', 'DoT', 'DNSCrypt', '악성 차단', '비영리'],
    specs: [
      { label: '프로토콜', value: 'DoH · DoT · DNSCrypt' },
      { label: 'DNSSEC', value: '모든 주소에서 검증' },
      { label: '변형', value: '9.9.9.9 차단, 9.9.9.10 비차단, 9.9.9.11 ECS' },
      { label: '관할', value: '스위스 (Quad9 Foundation)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: false,
    pros: ['가입 없이 악성 도메인 차단과 DNSSEC 검증이 한 번에 됩니다.', '스위스 재단이라 개인정보 정책이 엄격하고 투명성 보고서를 냅니다.'],
    catch: ['광고 차단은 하지 않으며 차단 목록을 사용자가 편집할 수 없습니다.', '오탐으로 정상 사이트가 막히면 비차단 주소(9.9.9.10)로 바꿔야 합니다.']
    ,
    links: [{ label: '주소와 기능', url: 'https://www.quad9.net/service/service-addresses-and-features/' }, { label: '개인정보 정책', url: 'https://www.quad9.net/privacy/policy/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'adguard-dns', name: 'AdGuard DNS (Public)', url: 'https://adguard-dns.io/en/public-dns.html', group: 'resolver',
    summary: '가입 없이 광고·추적기를 막는 DoH·DoT·DoQ 리졸버',
    description: 'AdGuard의 무료 공개 DNS는 기본 서버에서 광고와 추적기를 막고, 필터가 없는 서버와 성인물·세이프서치를 켜는 가족용 서버를 따로 제공합니다. DoH, DoT, DoQ를 지원하고 안드로이드 개인 DNS에 호스트네임만 넣으면 됩니다. 개별 설정과 통계가 필요하면 가입형 AdGuard DNS 대시보드가 있습니다.',
    pricing: 'freemium', tags: ['DoH', 'DoT', 'DoQ', '광고 차단', '가족 필터'],
    specs: [
      { label: '프로토콜', value: 'DoH · DoT · DoQ · DNSCrypt' },
      { label: '서버', value: '기본(차단) · 비필터 · 가족용' },
      { label: '호스트', value: 'dns.adguard-dns.com' },
      { label: '로그', value: '익명화 (Privacy Guides 분류)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Web'], openSource: true, license: 'AGPL-3.0',
    pros: ['설정 없이 호스트네임만 넣으면 기기 전체에서 광고가 줄어듭니다.', 'DoQ까지 지원하며 서버 코드(AdGuardDNS)가 GitHub에 공개돼 있습니다.'],
    catch: ['공식 문서가 DoQ를 실험적 프로토콜로 분류하고 ISP나 검열에 막힐 수 있다고 경고합니다.', '공개 서버는 필터를 사용자가 바꿀 수 없고, 맞춤 설정은 계정이 필요합니다.']
    ,
    links: [{ label: '프로토콜 선택', url: 'https://adguard-dns.io/kb/public-dns/choosing-a-protocol/' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'nextdns', name: 'NextDNS', url: 'https://nextdns.io/', group: 'resolver',
    summary: '월 30만 쿼리 무료, 기기별 필터·로그를 설정하는 클라우드 DNS',
    description: '무료 플랜은 월 30만 쿼리, 기기 수와 설정 수 무제한이며 모든 기능을 쓸 수 있습니다. 광고, 추적기, 악성, 성인물 필터와 로그 보관 기간을 세밀하게 정할 수 있고 가입 없이 임시로 써 볼 수도 있습니다. 한도를 넘으면 차단 없는 일반 DNS로 동작합니다.',
    pricing: 'freemium', tags: ['DoH', 'DoT', '맞춤 필터', '로그 설정', '쿼리 한도'],
    specs: [
      { label: '무료 한도', value: '월 30만 쿼리' },
      { label: '초과 시', value: '필터 없는 일반 DNS로 동작' },
      { label: '프로토콜', value: 'DoH · DoT' },
      { label: '유료', value: 'Pro 월 $1.99 (무제한)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Web'], openSource: false,
    pros: ['필터, 로그, 규칙을 계정별로 세밀하게 조정할 수 있습니다.', '무료로도 기기 수와 설정 수에 제한이 없습니다.'],
    catch: ['한도(월 30만 쿼리)를 넘으면 월말까지 차단 기능이 꺼지며 가족 전체가 쓰면 빨리 소진됩니다.', '미국 법인(NextDNS Inc.)이 운영하고 로그를 켜면 쿼리가 서버에 저장됩니다.']
    ,
    links: [{ label: '요금', url: 'https://nextdns.io/pricing' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'control-d-free', name: 'Control D Free DNS', url: 'https://controld.com/free-dns', group: 'resolver',
    summary: '가입 없이 쓰는 무로그 공개 리졸버, 프리셋 필터 제공',
    description: 'Windscribe 자매사 Control D가 제공하는 무료 공개 리졸버로 계정 없이 필터 프리셋(비필터, 악성, 광고·추적, 소셜, 가족용)을 고를 수 있습니다. 공식 FAQ는 개별 브라우징 기록, 타임스탬프, 로그를 저장하지 않는다고 밝힙니다. DoH/HTTP3와 DoT 같은 암호화 프로토콜을 지원합니다.',
    pricing: 'freemium', tags: ['DoH', 'DoT', '무로그', '필터 프리셋'],
    specs: [
      { label: '프로토콜', value: 'DoH/HTTP3 · DoT' },
      { label: '로그', value: '저장 안 함 (공식 주장)' },
      { label: '프리셋', value: '비필터·악성·광고·소셜·가족·우회' },
      { label: '관할', value: '캐나다 (토론토)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Web'], openSource: false,
    pros: ['프리셋만 고르면 되고 지역 검열을 우회하는 Advanced 옵션이 있습니다.', '무로그를 공식적으로 밝히며 가입 없이 쓸 수 있습니다.'],
    catch: ['개인 맞춤 필터와 통계는 유료 플랜(개인 월 $3)에서만 가능합니다.', '무로그는 운영사의 자기 선언이며 외부 감사 보고서는 공개돼 있지 않습니다.']
    ,
    links: [{ label: '가격', url: 'https://controld.com/pricing' }],
    featured: false, checked: '2026-11'
  },
  {
    id: 'google-public-dns', name: 'Google Public DNS (8.8.8.8)', url: 'https://developers.google.com/speed/public-dns', group: 'resolver',
    summary: '가장 널리 쓰이는 8.8.8.8, 대신 IP가 24~48시간 로그에 남음',
    description: '8.8.8.8과 8.8.4.4는 가장 오래되고 안정적인 공개 리졸버이며 DoH, DoT, DNSSEC 검증을 지원합니다. 공식 개인정보 문서는 IP와 쿼리 상세를 담은 임시 로그를 24~48시간 보관하고, 도시 단위 위치만 남기는 영구 로그를 별도로 둔다고 밝힙니다. 속도와 가용성이 우선이고 프라이버시는 크게 신경 쓰지 않을 때 쓰는 선택입니다.',
    pricing: 'free', tags: ['DoH', 'DoT', 'DNSSEC', '안정성'],
    specs: [
      { label: '프로토콜', value: 'DoH · DoT' },
      { label: '임시 로그', value: 'IP 포함, 24~48시간 보관' },
      { label: '영구 로그', value: '도시·지역 수준으로 익명화' },
      { label: '관할', value: '미국 (Google LLC)' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Web'], openSource: false,
    pros: ['전 세계에서 가장 흔히 쓰이고 가용성이 높아 문제 확인용 기준 리졸버로 좋습니다.', 'DNSSEC 검증과 DoH, DoT를 지원합니다.'],
    catch: ['임시 로그에 IP와 쿼리가 24~48시간 남고, 보안과 남용 대응을 위해 더 오래 보관될 수 있습니다.', '필터 기능이 없어 광고·악성 차단은 되지 않습니다.']
    ,
    links: [{ label: '개인정보 문서', url: 'https://developers.google.com/speed/public-dns/privacy' }],
    featured: false, checked: '2026-11'
  }
]);
