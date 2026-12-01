OpenAtlas.add("free-cloud", [
  {
    "id": "supabase",
    "name": "Supabase",
    "url": "https://supabase.com/pricing",
    "group": "database",
    "summary": "Postgres, 인증, 스토리지를 한 대시보드에서 쓰는 오픈소스 BaaS",
    "description": "Postgres 위에 인증, 파일 스토리지, Edge Functions, 실시간 기능을 한꺼번에 얹은 오픈소스 백엔드예요. 무료 플랜은 활성 프로젝트 2개까지 쓸 수 있어서 사이드 프로젝트를 시작하기 좋아요.",
    "pricing": "freemium",
    "tags": [
      "Postgres",
      "BaaS",
      "인증",
      "스토리지"
    ],
    "specs": [
      {
        "label": "DB 용량",
        "value": "500 MB / 프로젝트"
      },
      {
        "label": "파일 스토리지",
        "value": "1 GB"
      },
      {
        "label": "Egress",
        "value": "5 GB (+캐시 5 GB)"
      },
      {
        "label": "인증 MAU",
        "value": "50,000"
      },
      {
        "label": "활성 프로젝트",
        "value": "2개"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": true,
    "license": "Apache-2.0",
    "pros": [
      "표준 Postgres라 나중에 옮기기 쉬워요",
      "인증, 스토리지, Edge Functions를 대시보드 하나에서 다뤄요"
    ],
    "catch": [
      "일주일쯤 활동이 없으면 프로젝트가 자동으로 일시정지돼요",
      "무료 플랜에는 자동 백업이 없어요",
      "활성 프로젝트는 2개까지만 돼요"
    ],
    "setup": [
      {
        "text": "대시보드에서 새 프로젝트 만들기"
      },
      {
        "text": "로컬 개발용 CLI 설치",
        "code": "npm i -g supabase"
      }
    ],
    "links": [
      {
        "label": "프로젝트 일시정지 안내",
        "url": "https://supabase.com/docs/guides/platform/pausing"
      }
    ],
    "featured": true,
    "checked": "2026-11"
  },
  {
    "id": "cloudflare-r2",
    "name": "Cloudflare R2",
    "url": "https://developers.cloudflare.com/r2/pricing/",
    "group": "storage",
    "summary": "S3 호환에 egress 무료, 10 GB는 계속 공짜",
    "description": "S3 API와 호환되는 오브젝트 스토리지인데 외부로 나가는 전송 요금이 없어요. 이미지, 백업, 정적 파일을 올려 두기 좋고 매달 일정량의 요청까지 무료예요.",
    "pricing": "freemium",
    "tags": [
      "S3 호환",
      "오브젝트",
      "egress 무료"
    ],
    "specs": [
      {
        "label": "저장",
        "value": "10 GB-월 (Standard)"
      },
      {
        "label": "Class A",
        "value": "100만 / 월"
      },
      {
        "label": "Class B",
        "value": "1,000만 / 월"
      },
      {
        "label": "Egress",
        "value": "무료"
      }
    ],
    "requirements": {
      "card": true,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "egress 요금이 없어서 공개 파일을 뿌리기에 유리해요",
      "S3 SDK나 rclone을 그대로 쓸 수 있어요"
    ],
    "catch": [
      "R2를 켜려면 결제 수단을 등록해야 해요",
      "무료 구간은 Standard 스토리지에만 적용돼요",
      "한도를 넘은 만큼은 과금돼요"
    ],
    "featured": true,
    "checked": "2026-11"
  },
  {
    "id": "cloudflare-workers-pages",
    "name": "Cloudflare Workers & Pages",
    "url": "https://developers.cloudflare.com/workers/platform/pricing/",
    "group": "hosting",
    "summary": "정적 요청은 무제한 무료, Workers는 하루 10만 요청",
    "description": "정적 사이트와 서버리스 함수를 전 세계 엣지에서 돌려요. 정적 파일 요청은 무료고, 동적 코드는 하루 10만 요청까지 무료예요.",
    "pricing": "freemium",
    "tags": [
      "정적 사이트",
      "엣지",
      "서버리스",
      "CDN"
    ],
    "specs": [
      {
        "label": "Workers 요청",
        "value": "10만 / 일"
      },
      {
        "label": "CPU 시간",
        "value": "10 ms / 호출"
      },
      {
        "label": "정적 자산",
        "value": "무제한 무료"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "트래픽 걱정 없이 정적 사이트를 올릴 수 있어요",
      "KV, D1, R2 같은 저장소를 바로 붙일 수 있어요"
    ],
    "catch": [
      "호출당 CPU 10 ms 제한이라 무거운 연산은 못 해요",
      "일일 한도를 넘으면 오류가 나요. 오전 9시(한국 시간, 00:00 UTC)에 초기화돼요"
    ],
    "setup": [
      {
        "text": "Wrangler로 배포",
        "code": "npx wrangler deploy"
      }
    ],
    "featured": true,
    "checked": "2026-11"
  },
  {
    "id": "github-actions",
    "name": "GitHub Actions",
    "url": "https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions",
    "group": "devtools",
    "summary": "공개 저장소는 CI 무제한 무료, 비공개는 월 $12 상당",
    "description": "GitHub에 들어 있는 CI/CD예요. 공개 저장소에서는 표준 러너가 무료고, 셀프 호스티드 러너도 요금이 없어요.",
    "pricing": "freemium",
    "tags": [
      "CI/CD",
      "자동화",
      "GitHub"
    ],
    "specs": [
      {
        "label": "공개 저장소",
        "value": "표준 러너 무료"
      },
      {
        "label": "비공개 저장소",
        "value": "월 $12 상당 (Linux 약 2,000분)"
      },
      {
        "label": "아티팩트",
        "value": "500 MB"
      },
      {
        "label": "캐시",
        "value": "10 GB / 저장소"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web"
    ],
    "openSource": false,
    "pros": [
      "마켓플레이스 액션이 많아요",
      "공개 프로젝트는 사실상 무제한이에요"
    ],
    "catch": [
      "무료 분량이 금액 기준이라 러너 종류에 따라 쓸 수 있는 분이 달라져요",
      "큰 러너는 공개 저장소여도 돈이 들어요"
    ],
    "featured": true,
    "checked": "2026-11"
  },
  {
    "id": "neon",
    "name": "Neon",
    "url": "https://neon.com/pricing",
    "group": "database",
    "summary": "놀면 0으로 줄어드는 서버리스 Postgres, 브랜치도 돼요",
    "description": "5분 동안 쓰지 않으면 컴퓨트가 0으로 내려가는 서버리스 Postgres예요. 브랜치로 DB를 복제해 테스트하기 좋고, 무료 플랜에서도 프로젝트를 많이 만들 수 있어요.",
    "pricing": "freemium",
    "tags": [
      "Postgres",
      "서버리스",
      "브랜칭"
    ],
    "specs": [
      {
        "label": "프로젝트",
        "value": "최대 100개"
      },
      {
        "label": "스토리지",
        "value": "1 GB / 프로젝트"
      },
      {
        "label": "컴퓨트",
        "value": "100 CU-hours / 월·프로젝트"
      },
      {
        "label": "최대 크기",
        "value": "2 CU (8 GB RAM)"
      },
      {
        "label": "오브젝트 스토리지",
        "value": "5 GB"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": true,
    "license": "Apache-2.0",
    "pros": [
      "안 쓰는 동안은 컴퓨트 비용이 없어서 작은 앱에 잘 맞아요",
      "브랜치로 마이그레이션을 미리 시험해 볼 수 있어요"
    ],
    "catch": [
      "한동안 쉰 뒤 첫 연결은 콜드 스타트 때문에 느려요",
      "프로젝트당 1 GB나 월 100 CU-hours를 넘으면 유료 플랜이 필요해요",
      "Databricks의 Lakebase 제품군에 편입되면서 요금제 구성이 계속 바뀌고 있어요"
    ],
    "links": [
      {
        "label": "무료 플랜 한도",
        "url": "https://neon.com/faqs/free-plan-limits-and-quotas"
      }
    ],
    "checked": "2026-12"
  },
  {
    "id": "mongodb-atlas-free",
    "name": "MongoDB Atlas Free (M0)",
    "url": "https://www.mongodb.com/pricing",
    "group": "database",
    "summary": "카드 없이 쓰는 영구 무료 512 MB MongoDB, 3노드 레플리카셋",
    "description": "Atlas의 무료 클러스터로, MongoDB 8.0 3노드 레플리카셋을 줘요. 프로젝트당 1개만 만들 수 있고, 학습이나 작은 앱에 쓰기 좋아요.",
    "pricing": "free",
    "tags": [
      "MongoDB",
      "NoSQL",
      "문서DB"
    ],
    "specs": [
      {
        "label": "용량",
        "value": "0.5 GB"
      },
      {
        "label": "연결 수",
        "value": "최대 500"
      },
      {
        "label": "처리량",
        "value": "100 ops/초"
      },
      {
        "label": "전송량",
        "value": "주 10 GB in / 10 GB out"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "카드 없이 계속 무료로 쓸 수 있어요",
      "레플리카셋이라 기본 안정성이 있어요"
    ],
    "catch": [
      "30일 동안 연결이 없으면 자동으로 일시정지돼요. 다시 켤 수는 있어요",
      "한도를 넘으면 에러 대신 속도가 느려져요",
      "용량이 자동으로 늘어나지 않아요"
    ],
    "links": [
      {
        "label": "무료 클러스터 제한",
        "url": "https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/"
      }
    ],
    "checked": "2026-11"
  },
  {
    "id": "turso",
    "name": "Turso",
    "url": "https://turso.tech/pricing",
    "group": "database",
    "summary": "DB 100개까지 쓰는 엣지 SQLite(libSQL), 읽기 5억 행 포함",
    "description": "SQLite 호환 libSQL 기반의 엣지 데이터베이스예요. 사용자마다, 테넌트마다 DB를 따로 만드는 구조에 잘 맞고, 임베디드 레플리카를 쓰면 로컬처럼 빠르게 읽을 수 있어요.",
    "pricing": "freemium",
    "tags": [
      "SQLite",
      "엣지",
      "libSQL"
    ],
    "specs": [
      {
        "label": "데이터베이스",
        "value": "100개"
      },
      {
        "label": "스토리지",
        "value": "5 GB"
      },
      {
        "label": "읽은 행",
        "value": "5억 / 월"
      },
      {
        "label": "쓴 행",
        "value": "1,000만 / 월"
      },
      {
        "label": "동기화",
        "value": "3 GB / 월"
      }
    ],
    "requirements": {
      "card": null,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": true,
    "license": "MIT",
    "pros": [
      "SQLite 문법을 그대로 써요",
      "DB를 여러 개 만들어도 한도 안이면 무료예요"
    ],
    "catch": [
      "한도를 넘겨도 자동 과금은 안 되고, 유료 플랜으로 올려야 해요",
      "2026년 10월 Supabase의 인수 발표가 있었어요(공식 블로그). 무료 플랜은 요금 페이지에 그대로 있고, 인수 뒤 요금이 바뀔지는 아직 알려지지 않았어요"
    ],
    "setup": [
      {
        "text": "CLI로 로그인",
        "code": "turso auth login"
      },
      {
        "text": "DB 만들기",
        "code": "turso db create my-db"
      }
    ],
    "checked": "2026-12"
  },
  {
    "id": "upstash-redis",
    "name": "Upstash Redis",
    "url": "https://upstash.com/pricing/redis",
    "group": "database",
    "summary": "HTTP로도 쓰는 서버리스 Redis, 256 MB에 월 50만 명령 무료",
    "description": "요청 단위로 과금하는 서버리스 Redis예요. REST API가 있어서 Vercel이나 Cloudflare Workers 같은 엣지 환경에서 캐시, 레이트 리밋, 세션 저장소로 쓰기 좋아요.",
    "pricing": "freemium",
    "tags": [
      "Redis",
      "캐시",
      "서버리스",
      "엣지"
    ],
    "specs": [
      {
        "label": "데이터 크기",
        "value": "256 MB"
      },
      {
        "label": "명령 수",
        "value": "50만 / 월"
      },
      {
        "label": "무료 DB",
        "value": "계정당 1개"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web"
    ],
    "openSource": false,
    "pros": [
      "REST API로 엣지와 서버리스에서 바로 연결해요",
      "레이트 리밋 SDK 같은 도구가 잘 갖춰져 있어요"
    ],
    "catch": [
      "2025년에 하루 1만 명령에서 월 50만 명령 기준으로 바뀌어서, 트래픽이 많으면 금방 다 써요",
      "무료 DB는 계정당 1개예요"
    ],
    "checked": "2026-11"
  },
  {
    "id": "cloudflare-d1",
    "name": "Cloudflare D1 · KV",
    "url": "https://developers.cloudflare.com/workers/platform/pricing/",
    "group": "database",
    "summary": "Workers에 붙는 SQLite D1(5 GB)과 KV 1 GB 무료",
    "description": "Cloudflare Workers에서 쓰는 서버리스 SQLite DB(D1)와 키-값 저장소(KV)예요. 일일 한도 안에서 무료고, Workers나 Pages와 같이 쓸 때 가장 자연스러워요.",
    "pricing": "freemium",
    "tags": [
      "SQLite",
      "KV",
      "엣지",
      "Workers"
    ],
    "specs": [
      {
        "label": "D1 저장",
        "value": "5 GB (DB 10개)"
      },
      {
        "label": "D1 읽기",
        "value": "500만 행 / 일"
      },
      {
        "label": "D1 쓰기",
        "value": "10만 행 / 일"
      },
      {
        "label": "KV 저장",
        "value": "1 GB"
      },
      {
        "label": "KV 쓰기",
        "value": "1,000 / 일"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "Workers와 같은 계정, 같은 배포 흐름이라 설정이 간단해요",
      "정적 파일 요청은 무제한 무료예요"
    ],
    "catch": [
      "한도는 매일 오전 9시(한국 시간)에 초기화되고, 넘으면 해당 작업이 실패해요",
      "KV 쓰기가 하루 1,000회뿐이라 쓰기가 많은 용도엔 안 맞아요"
    ],
    "checked": "2026-11"
  },
  {
    "id": "aiven-free",
    "name": "Aiven Free Plan",
    "url": "https://aiven.io/pricing",
    "group": "database",
    "summary": "PostgreSQL, MySQL, Valkey를 하나씩 주는 관리형 무료 플랜",
    "description": "Aiven이 PostgreSQL, MySQL, Valkey용으로 주는 단일 노드 무료 서비스예요. 종류마다 하나씩 만들 수 있고, 서버리스가 아니라 실제 서버 인스턴스에 접속하는 방식이에요.",
    "pricing": "free",
    "tags": [
      "Postgres",
      "MySQL",
      "Valkey",
      "관리형"
    ],
    "specs": [
      {
        "label": "PostgreSQL",
        "value": "1 CPU · 1 GB RAM · 1 GB 디스크"
      },
      {
        "label": "노드",
        "value": "단일 노드"
      },
      {
        "label": "개수",
        "value": "서비스 종류당 1개"
      }
    ],
    "requirements": {
      "card": false,
      "phone": null,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "전용 VM이라 연결 수나 요청 수 걱정이 적어요",
      "유료 플랜으로 그대로 올릴 수 있어요"
    ],
    "catch": [
      "2025년 5월에 스토리지가 5 GB에서 1 GB로 줄었어요",
      "안 쓰는 인스턴스는 중지될 수 있어요",
      "프로덕션 용도로는 권장하지 않아요"
    ],
    "links": [
      {
        "label": "PostgreSQL 무료 티어 문서",
        "url": "https://aiven.io/docs/products/postgresql/concepts/pg-free-tier"
      }
    ],
    "checked": "2026-11"
  },
  {
    "id": "backblaze-b2",
    "name": "Backblaze B2",
    "url": "https://www.backblaze.com/cloud-storage/pricing",
    "group": "storage",
    "summary": "10 GB 상시 무료 S3 호환 스토리지, 전송은 저장량의 3배까지 무료",
    "description": "S3 호환 API를 쓰는 저렴한 오브젝트 스토리지예요. 처음 10 GB는 계속 무료고, 월 평균 저장량의 3배까지는 전송도 무료예요.",
    "pricing": "freemium",
    "tags": [
      "S3 호환",
      "오브젝트",
      "백업"
    ],
    "specs": [
      {
        "label": "무료 저장",
        "value": "10 GB"
      },
      {
        "label": "Egress",
        "value": "월 평균 저장량의 3배까지 무료"
      },
      {
        "label": "API 호출",
        "value": "Class A·B·C 무료"
      }
    ],
    "requirements": {
      "card": false,
      "phone": null,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "rclone, Restic 같은 백업 도구와 잘 맞아요",
      "무료 구간을 넘어도 단가가 낮아요"
    ],
    "catch": [
      "무료 10 GB를 넘는 저장분은 과금돼요",
      "무료 전송분을 넘으면 GB당 $0.01이 붙어요"
    ],
    "checked": "2026-11"
  },
  {
    "id": "google-drive",
    "name": "Google Drive (Google One 무료)",
    "url": "https://one.google.com/about/plans",
    "group": "storage",
    "summary": "Gmail, Photos와 나눠 쓰는 15 GB, 제일 흔한 무료 클라우드",
    "description": "구글 계정에 기본으로 들어 있는 15 GB 저장 공간이에요. Docs, Sheets 협업과 안드로이드 연동이 강점이고, 여러 구글 서비스가 같은 용량을 나눠 써요.",
    "pricing": "freemium",
    "tags": [
      "개인 드라이브",
      "협업",
      "앱 풍부"
    ],
    "specs": [
      {
        "label": "무료 용량",
        "value": "15 GB (Gmail·Photos 공유)"
      },
      {
        "label": "E2EE",
        "value": "아니오"
      },
      {
        "label": "공유",
        "value": "링크·협업 지원"
      }
    ],
    "requirements": {
      "card": false,
      "phone": null,
      "account": true
    },
    "platforms": [
      "Web",
      "Windows",
      "macOS",
      "iOS",
      "Android"
    ],
    "openSource": false,
    "pros": [
      "웹, 모바일, 데스크톱 앱이 다 잘 만들어져 있어요",
      "Docs로 문서를 같이 편집할 수 있어요"
    ],
    "catch": [
      "Gmail과 Photos가 같은 15 GB를 같이 써요",
      "종단간 암호화는 아니에요"
    ],
    "checked": "2026-11"
  },
  {
    "id": "mega",
    "name": "MEGA",
    "url": "https://mega.io/",
    "group": "storage",
    "summary": "기본 20 GB에 종단간 암호화까지 주는 클라우드 드라이브",
    "description": "뉴질랜드 기반의 종단간 암호화 클라우드 스토리지예요. 무료 계정에 20 GB를 주고, 데스크톱과 모바일 동기화 앱도 있어요.",
    "pricing": "freemium",
    "tags": [
      "개인 드라이브",
      "E2EE",
      "대용량"
    ],
    "specs": [
      {
        "label": "무료 용량",
        "value": "20 GB"
      },
      {
        "label": "E2EE",
        "value": "예"
      },
      {
        "label": "전송 한도",
        "value": "\"Limited\", 수치 비공개"
      },
      {
        "label": "파일 버전",
        "value": "100개"
      },
      {
        "label": "화상 통화",
        "value": "최대 1시간, 100명"
      }
    ],
    "requirements": {
      "card": false,
      "phone": null,
      "account": true
    },
    "platforms": [
      "Web",
      "Windows",
      "macOS",
      "Linux",
      "iOS",
      "Android"
    ],
    "openSource": false,
    "pros": [
      "무료 용량이 큰 편이고 E2EE가 기본이에요",
      "여러 플랫폼용 동기화 앱이 있어요"
    ],
    "catch": [
      "요금 페이지가 무료 계정의 전송량을 \"Limited\"로만 적고 수치는 공개하지 않아요. 큰 파일을 반복해서 받으면 막힐 수 있어요",
      "휴지통은 7~30일 뒤에 자동으로 비워져요"
    ],
    "checked": "2026-12"
  },
  {
    "id": "koofr",
    "name": "Koofr",
    "url": "https://koofr.eu/pricing/",
    "group": "storage",
    "summary": "10 GB 무료에 다른 클라우드까지 한곳에 붙이는 유럽 드라이브",
    "description": "EU 기반 클라우드 스토리지로 무료 10 GB를 줘요. Google Drive나 Dropbox 같은 외부 클라우드를 연결해 한 화면에서 볼 수 있고, 연결한 용량은 무료 한도에 들어가지 않아요.",
    "pricing": "freemium",
    "tags": [
      "개인 드라이브",
      "유럽",
      "클라우드 통합"
    ],
    "specs": [
      {
        "label": "무료 용량",
        "value": "10 GB"
      },
      {
        "label": "E2EE",
        "value": "아니오 (선택적 Vault 별도)"
      },
      {
        "label": "외부 클라우드 연결",
        "value": "용량 제한 미적용"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "Windows",
      "macOS",
      "Linux",
      "iOS",
      "Android"
    ],
    "openSource": false,
    "pros": [
      "WebDAV 같은 표준 프로토콜을 지원해요",
      "여러 클라우드를 한곳에서 관리할 수 있어요"
    ],
    "catch": [
      "기본 저장은 E2EE가 아니에요",
      "10 GB를 넘으면 유료예요"
    ],
    "checked": "2026-11"
  },
  {
    "id": "proton-drive",
    "name": "Proton Drive",
    "url": "https://proton.me/drive/pricing",
    "group": "storage",
    "summary": "5 GB 무료, 파일 전부 종단간 암호화되는 프라이버시 드라이브",
    "description": "Proton 계정에 들어 있는 종단간 암호화 클라우드 스토리지예요. 스위스 회사가 운영하고, Proton Mail 같은 서비스와 계정을 같이 써요.",
    "pricing": "freemium",
    "tags": [
      "개인 드라이브",
      "E2EE",
      "프라이버시"
    ],
    "specs": [
      {
        "label": "무료 용량",
        "value": "5 GB"
      },
      {
        "label": "E2EE",
        "value": "예"
      },
      {
        "label": "관할",
        "value": "스위스"
      }
    ],
    "requirements": {
      "card": false,
      "phone": null,
      "account": true
    },
    "platforms": [
      "Web",
      "Windows",
      "macOS",
      "iOS",
      "Android"
    ],
    "openSource": false,
    "pros": [
      "모든 파일이 E2EE고 클라이언트 코드가 공개돼 있어요",
      "Proton Mail 등과 계정을 같이 써요"
    ],
    "catch": [
      "무료 용량이 작은 편이에요",
      "기능은 구글 드라이브만큼 풍부하지 않아요"
    ],
    "checked": "2026-11"
  },
  {
    "id": "filen",
    "name": "Filen",
    "url": "https://filen.io/",
    "group": "storage",
    "summary": "10 GB 무료 종단간 암호화 드라이브, 대역폭 제한 없음",
    "description": "독일 기반의 제로 지식 종단간 암호화 클라우드예요. 무료 계정에 10 GB를 주고, 유료 플랜과 같은 암호화를 써요.",
    "pricing": "freemium",
    "tags": [
      "개인 드라이브",
      "E2EE",
      "프라이버시"
    ],
    "specs": [
      {
        "label": "무료 용량",
        "value": "10 GB (가입 시 1회)"
      },
      {
        "label": "E2EE",
        "value": "예 (제로 지식)"
      },
      {
        "label": "유료 대역폭",
        "value": "무제한"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "Windows",
      "macOS",
      "Linux",
      "iOS",
      "Android"
    ],
    "openSource": false,
    "pros": [
      "무료인데 10 GB와 E2EE를 둘 다 줘요",
      "동기화 앱과 CLI가 있어요"
    ],
    "catch": [
      "무료 계정은 3개월 동안 로그인하지 않으면 데이터가 지워져요(공식 문서). 삭제 전에 안내 메일이 오지만, 석 달에 한 번은 로그인해야 해요",
      "무료 10 GB는 가입할 때 한 번만 줘요. VPN이나 프록시로 가입하면 계정은 만들어져도 용량이 안 들어와요(공식 블로그)",
      "요금 정책이 자주 바뀌는 신생 서비스예요"
    ],
    "checked": "2026-12"
  },
  {
    "id": "vercel-hobby",
    "name": "Vercel Hobby",
    "url": "https://vercel.com/docs/plans/hobby",
    "group": "hosting",
    "summary": "Next.js 만든 곳의 호스팅, 월 100 GB 전송 (비상업 용도)",
    "description": "Next.js를 만든 회사의 호스팅이에요. Git에 푸시하면 바로 배포되고 프리뷰 배포도 만들어 줘요. Hobby 플랜은 개인, 비상업 용도로만 쓸 수 있어요.",
    "pricing": "freemium",
    "tags": [
      "Next.js",
      "서버리스",
      "비상업",
      "CDN"
    ],
    "specs": [
      {
        "label": "Fast Data Transfer",
        "value": "100 GB / 월"
      },
      {
        "label": "Function 호출",
        "value": "100만 / 월"
      },
      {
        "label": "프로젝트",
        "value": "200개"
      },
      {
        "label": "배포",
        "value": "100회 / 일"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "Git 연동 배포와 프리뷰 URL이 아주 편해요",
      "Next.js 새 기능을 가장 먼저 지원해요"
    ],
    "catch": [
      "Hobby는 비상업 개인 용도 전용이에요. 상업 용도는 Pro가 필요해요",
      "한도를 넘으면 30일을 기다려야 하고 추가 구매도 안 돼요"
    ],
    "setup": [
      {
        "text": "CLI로 배포",
        "code": "npx vercel"
      }
    ],
    "checked": "2026-11"
  },
  {
    "id": "netlify-free",
    "name": "Netlify Free",
    "url": "https://www.netlify.com/pricing/",
    "group": "hosting",
    "summary": "월 300 크레딧으로 쓰는 무료 호스팅, 배포 프리뷰 무제한",
    "description": "정적 사이트와 함수를 Git 연동으로 배포해요. 지금은 배포, 컴퓨트, 대역폭, 요청을 크레딧 하나로 합산하고, 무료 플랜은 월 300 크레딧까지 쓸 수 있어요.",
    "pricing": "freemium",
    "tags": [
      "정적 사이트",
      "Jamstack",
      "크레딧"
    ],
    "specs": [
      {
        "label": "크레딧",
        "value": "300 / 월 (한도)"
      },
      {
        "label": "동시 빌드",
        "value": "1개"
      },
      {
        "label": "배포 프리뷰",
        "value": "무제한"
      },
      {
        "label": "커스텀 도메인",
        "value": "지원"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "크레딧 풀이 하나라 지표를 따로따로 볼 필요가 없어요",
      "배포 프리뷰가 무제한이고 글로벌 CDN도 들어 있어요"
    ],
    "catch": [
      "월 300 크레딧이 한도라 트래픽 큰 사이트엔 모자랄 수 있어요",
      "크레딧 환산과 플랜 구성이 자주 바뀌니 가입 전에 요금 페이지를 다시 확인하세요"
    ],
    "checked": "2026-12"
  },
  {
    "id": "github-pages",
    "name": "GitHub Pages",
    "url": "https://docs.github.com/en/pages",
    "group": "hosting",
    "summary": "저장소 하나로 끝나는 가장 단순한 정적 사이트 호스팅",
    "description": "GitHub 저장소의 정적 파일을 그대로 서비스해요. Jekyll 빌드와 GitHub Actions 배포를 지원하고, 내 도메인도 연결할 수 있어요.",
    "pricing": "free",
    "tags": [
      "정적 사이트",
      "문서",
      "블로그"
    ],
    "specs": [
      {
        "label": "사이트 크기",
        "value": "게시 사이트 최대 1 GB"
      },
      {
        "label": "대역폭",
        "value": "월 100 GB (소프트 한도)"
      },
      {
        "label": "빌드",
        "value": "시간당 10회 (소프트 한도)"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web"
    ],
    "openSource": false,
    "pros": [
      "설정이 거의 없고 완전 무료예요",
      "커스텀 도메인과 HTTPS를 지원해요"
    ],
    "catch": [
      "정적 사이트 전용이라 서버 코드는 못 돌려요",
      "이용 정책상 상업 서비스를 호스팅하는 용도는 제한돼요"
    ],
    "checked": "2026-11"
  },
  {
    "id": "firebase-hosting",
    "name": "Firebase Hosting",
    "url": "https://firebase.google.com/pricing",
    "group": "hosting",
    "summary": "Spark 플랜에서 저장 10 GB, 전송 하루 360 MB",
    "description": "구글 CDN으로 정적 사이트와 SPA를 배포하는 서비스예요. 무료 Spark 플랜에서 쓸 수 있고, 프리뷰 채널과 커스텀 도메인을 지원해요.",
    "pricing": "freemium",
    "tags": [
      "정적 사이트",
      "SPA",
      "CDN"
    ],
    "specs": [
      {
        "label": "저장",
        "value": "10 GB"
      },
      {
        "label": "전송",
        "value": "360 MB / 일"
      },
      {
        "label": "요금제",
        "value": "Spark (무료)"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "firebase CLI 한 줄로 배포돼요",
      "Firebase 인증, DB와 같이 쓰기 쉬워요"
    ],
    "catch": [
      "하루 360 MB 전송은 방문자가 있는 사이트엔 빠듯해요",
      "Cloud Functions 등은 Spark에서 못 써요. Blaze 플랜이 필요해요"
    ],
    "setup": [
      {
        "text": "초기화하고 배포",
        "code": "firebase init hosting && firebase deploy"
      }
    ],
    "checked": "2026-11"
  },
  {
    "id": "neocities",
    "name": "Neocities",
    "url": "https://neocities.org/",
    "group": "hosting",
    "summary": "1 GB에 월 200 GB 대역폭까지 무료인 레트로 웹 호스팅",
    "description": "손으로 만드는 개인 홈페이지를 위한 정적 호스팅이에요. 웹 에디터로 쓰거나 파일을 올려서 간단히 배포해요.",
    "pricing": "freemium",
    "tags": [
      "정적 사이트",
      "개인 홈페이지"
    ],
    "specs": [
      {
        "label": "저장",
        "value": "1 GB"
      },
      {
        "label": "대역폭",
        "value": "200 GB / 월"
      },
      {
        "label": "파일 형식",
        "value": "HTML·CSS·JS·이미지·폰트 등 제한"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": true,
    "license": "MIT",
    "pros": [
      "가입하면 바로 올릴 수 있어요",
      "대역폭 한도가 넉넉해요"
    ],
    "catch": [
      "무료 계정은 올릴 수 있는 파일 형식이 제한돼요",
      "커스텀 도메인은 유료(Supporter)예요"
    ],
    "checked": "2026-11"
  },
  {
    "id": "firebase-spark",
    "name": "Firebase Spark",
    "url": "https://firebase.google.com/pricing",
    "group": "baas",
    "summary": "인증 5만 MAU와 Firestore를 카드 없이 쓰는 구글 BaaS",
    "description": "Firebase의 무료 Spark 플랜이에요. 무료 할당량 안에서 인증, Firestore, 호스팅을 쓸 수 있어요.",
    "pricing": "freemium",
    "tags": [
      "BaaS",
      "인증",
      "Firestore",
      "모바일"
    ],
    "specs": [
      {
        "label": "Firestore 저장",
        "value": "1 GiB"
      },
      {
        "label": "Firestore 읽기·쓰기",
        "value": "5만 / 2만 (일)"
      },
      {
        "label": "인증",
        "value": "50,000 MAU"
      },
      {
        "label": "호스팅",
        "value": "10 GB · 360 MB/일"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "iOS",
      "Android",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "모바일 SDK가 풍부하고 문서가 많아요",
      "카드 없이 시작할 수 있어요"
    ],
    "catch": [
      "Cloud Storage와 Cloud Functions는 Spark에서 못 쓰고 Blaze(종량제)가 필요해요",
      "SMS 전화 인증은 Spark에 없어요",
      "구글 생태계에 묶이는 구조예요"
    ],
    "checked": "2026-11"
  },
  {
    "id": "appwrite-cloud",
    "name": "Appwrite Cloud",
    "url": "https://appwrite.io/pricing",
    "group": "baas",
    "summary": "오픈소스 BaaS, 75K MAU와 2 GB 저장 무료",
    "description": "인증, 데이터베이스, 스토리지, 함수를 한꺼번에 주는 오픈소스 백엔드예요. Cloud 무료 플랜으로 쓰거나 직접 셀프 호스팅할 수 있어요.",
    "pricing": "freemium",
    "tags": [
      "BaaS",
      "오픈소스",
      "인증",
      "셀프호스팅"
    ],
    "specs": [
      {
        "label": "MAU",
        "value": "75,000"
      },
      {
        "label": "스토리지",
        "value": "2 GB"
      },
      {
        "label": "대역폭",
        "value": "5 GB"
      },
      {
        "label": "프로젝트",
        "value": "2개"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "Docker",
      "CLI"
    ],
    "openSource": true,
    "license": "BSD-3-Clause",
    "pros": [
      "언제든 셀프 호스팅으로 옮길 수 있어요",
      "SDK가 지원하는 언어가 많아요"
    ],
    "catch": [
      "무료 프로젝트는 일주일 동안 활동이 없으면 일시정지돼요",
      "한도를 넘으면 프로젝트가 읽기 전용으로 멈춰요"
    ],
    "setup": [
      {
        "text": "셀프 호스팅 설치",
        "code": "docker run -it --rm -v /var/run/docker.sock:/var/run/docker.sock appwrite/appwrite install"
      }
    ],
    "checked": "2026-11"
  },
  {
    "id": "convex",
    "name": "Convex",
    "url": "https://www.convex.dev/pricing",
    "group": "baas",
    "summary": "실시간으로 갱신되는 백엔드, 함수 호출 월 100만 건 무료",
    "description": "TypeScript로 짜는 서버 함수와 실시간 DB를 묶은 백엔드 플랫폼이에요. 쿼리 결과가 바뀌면 화면이 자동으로 갱신돼요.",
    "pricing": "freemium",
    "tags": [
      "BaaS",
      "실시간",
      "TypeScript"
    ],
    "specs": [
      {
        "label": "DB 저장",
        "value": "0.5 GB"
      },
      {
        "label": "파일 저장",
        "value": "1 GB"
      },
      {
        "label": "함수 호출",
        "value": "100만 / 월"
      },
      {
        "label": "데이터 egress",
        "value": "1 GB"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "실시간 동기화가 기본으로 돼요",
      "타입이 안전한 클라이언트 코드를 만들어 줘요"
    ],
    "catch": [
      "Convex 전용 API라 다른 서비스로 옮기기 어려워요",
      "무료 플랜엔 백업과 커스텀 도메인이 없어요"
    ],
    "checked": "2026-11"
  },
  {
    "id": "clerk-hobby",
    "name": "Clerk Hobby",
    "url": "https://clerk.com/pricing",
    "group": "baas",
    "summary": "미리 만들어진 로그인 UI와 MRU 5만 명까지 무료 인증",
    "description": "가입, 로그인, 프로필 화면을 컴포넌트로 주는 인증 서비스예요. Hobby 플랜은 카드 없이 쓸 수 있어요.",
    "pricing": "freemium",
    "tags": [
      "인증",
      "React",
      "Next.js"
    ],
    "specs": [
      {
        "label": "사용자",
        "value": "50,000 MRU / 앱"
      },
      {
        "label": "소셜 로그인",
        "value": "3개까지"
      },
      {
        "label": "세션",
        "value": "7일 고정"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web"
    ],
    "openSource": false,
    "pros": [
      "프런트엔드 컴포넌트로 몇 분 만에 인증을 붙여요",
      "커스텀 도메인이 포함돼요"
    ],
    "catch": [
      "MFA, 패스키, SMS 코드, 브랜딩 제거는 무료 플랜에 없어요",
      "MRU는 가입한 뒤 다시 방문한 사용자만 세요"
    ],
    "checked": "2026-11"
  },
  {
    "id": "auth0-free",
    "name": "Auth0 Free",
    "url": "https://auth0.com/pricing",
    "group": "baas",
    "summary": "월 25,000 MAU까지 무료인 인증 플랫폼, 패스키 지원",
    "description": "Okta의 인증 서비스 Auth0의 무료 플랜이에요. 소셜 로그인과 패스키 같은 주요 기능이 들어 있어요.",
    "pricing": "freemium",
    "tags": [
      "인증",
      "SSO",
      "OAuth"
    ],
    "specs": [
      {
        "label": "MAU",
        "value": "25,000"
      },
      {
        "label": "조직",
        "value": "5개"
      },
      {
        "label": "로그 보관",
        "value": "1일"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web"
    ],
    "openSource": false,
    "pros": [
      "표준 OIDC와 OAuth를 지원하고 문서가 풍부해요",
      "소셜 연결 수에 제한이 없어요"
    ],
    "catch": [
      "커스텀 도메인은 카드 인증이 필요해요",
      "무료 플랜은 커뮤니티 지원만 있어요"
    ],
    "checked": "2026-11"
  },
  {
    "id": "gitlab-ci",
    "name": "GitLab CI/CD (Free)",
    "url": "https://about.gitlab.com/pricing/",
    "group": "devtools",
    "summary": "월 400 컴퓨트 분에 프로젝트당 10 GiB 저장",
    "description": "GitLab.com Free 티어의 CI/CD와 저장소 호스팅이에요. 자체 러너를 연결하면 분 수 제한 없이 쓸 수 있어요.",
    "pricing": "freemium",
    "tags": [
      "CI/CD",
      "Git",
      "자체 러너"
    ],
    "specs": [
      {
        "label": "컴퓨트 분",
        "value": "400 / 월 (그룹당)"
      },
      {
        "label": "저장소",
        "value": "10 GiB / 프로젝트"
      },
      {
        "label": "사용자",
        "value": "비공개 그룹 5명"
      }
    ],
    "requirements": {
      "card": null,
      "phone": null,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "자체 러너는 분 수 제한이 없어요",
      "이슈와 레지스트리까지 한곳에 있어요"
    ],
    "catch": [
      "공유 러너 분량이 적어요",
      "비공개 그룹은 5명까지만 무료예요"
    ],
    "checked": "2026-11"
  },
  {
    "id": "cloudflare-tunnel",
    "name": "Cloudflare Tunnel & Zero Trust Free",
    "url": "https://www.cloudflare.com/plans/zero-trust-services/",
    "group": "devtools",
    "summary": "포트를 열지 않고 로컬 서비스를 공개하는 터널, 50명까지 무료",
    "description": "cloudflared가 바깥쪽으로 연결을 만들어서, 홈서버나 로컬 개발 서버를 포트포워딩 없이 도메인으로 노출해요. Zero Trust 무료 플랜은 50명까지 쓸 수 있어요.",
    "pricing": "freemium",
    "tags": [
      "터널",
      "Zero Trust",
      "홈서버"
    ],
    "specs": [
      {
        "label": "사용자",
        "value": "50명까지 무료"
      },
      {
        "label": "터널",
        "value": "모든 플랜에서 제공"
      },
      {
        "label": "로그 보관",
        "value": "24시간"
      }
    ],
    "requirements": {
      "card": null,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Linux",
      "macOS",
      "Windows",
      "Docker",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "공인 IP나 포트 개방이 필요 없어요",
      "Access를 얹어서 로그인 보호를 걸 수 있어요"
    ],
    "catch": [
      "HTTP/S 위주라 SSH나 TCP는 따로 설정해야 해요",
      "도메인을 Cloudflare에 등록해 두는 편이 편해요"
    ],
    "setup": [
      {
        "text": "터널 실행",
        "code": "cloudflared tunnel --url http://localhost:3000"
      }
    ],
    "checked": "2026-11"
  },
  {
    "id": "sentry-developer",
    "name": "Sentry Developer",
    "url": "https://sentry.io/pricing/",
    "group": "devtools",
    "summary": "월 5,000 에러까지 무료인 1인용 에러 추적",
    "description": "에러와 성능을 모니터링하는 Sentry의 무료 Developer 플랜이에요. 개인 프로젝트나 작은 앱에 맞아요.",
    "pricing": "freemium",
    "tags": [
      "에러 추적",
      "모니터링",
      "디버깅"
    ],
    "specs": [
      {
        "label": "사용자",
        "value": "1명"
      },
      {
        "label": "에러",
        "value": "5,000 / 월"
      },
      {
        "label": "보관",
        "value": "30일"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web"
    ],
    "openSource": false,
    "pros": [
      "거의 모든 언어의 SDK가 있어요",
      "스택트레이스와 릴리스 추적이 잘돼요"
    ],
    "catch": [
      "사용자가 1명뿐이라 같이 쓰기는 어려워요",
      "이벤트 한도가 작아서 노이즈가 많으면 금방 바닥나요"
    ],
    "checked": "2026-11"
  },
  {
    "id": "grafana-cloud-free",
    "name": "Grafana Cloud Free",
    "url": "https://grafana.com/pricing/",
    "group": "devtools",
    "summary": "메트릭 1만 시리즈, 로그 50 GB까지 계속 무료인 관측 스택",
    "description": "메트릭, 로그, 트레이스, 프로파일을 한곳에서 보는 Grafana의 호스티드 서비스예요. 무료 플랜은 기간 제한이 없어요.",
    "pricing": "freemium",
    "tags": [
      "관측성",
      "모니터링",
      "대시보드"
    ],
    "specs": [
      {
        "label": "메트릭",
        "value": "10,000 활성 시리즈"
      },
      {
        "label": "로그",
        "value": "50 GB / 월"
      },
      {
        "label": "트레이스",
        "value": "50 GB / 월"
      },
      {
        "label": "보관",
        "value": "14일"
      },
      {
        "label": "사용자",
        "value": "3명"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web"
    ],
    "openSource": false,
    "pros": [
      "홈서버나 작은 서비스를 보기엔 한도가 충분해요",
      "Prometheus, Loki, Tempo 표준과 호환돼요"
    ],
    "catch": [
      "데이터 보관 기간이 14일이에요",
      "활성 사용자는 3명까지예요"
    ],
    "checked": "2026-11"
  },
  {
    "id": "uptimerobot",
    "name": "UptimeRobot Free",
    "url": "https://uptimerobot.com/pricing/",
    "group": "devtools",
    "summary": "모니터 50개를 5분 간격으로 무료 감시",
    "description": "웹사이트와 포트가 살아 있는지 점검하고 알림을 보내 주는 서비스예요. 무료 플랜은 개인과 상업 프로젝트 모두 쓸 수 있다고 안내해요.",
    "pricing": "freemium",
    "tags": [
      "업타임",
      "모니터링",
      "알림"
    ],
    "specs": [
      {
        "label": "모니터",
        "value": "50개"
      },
      {
        "label": "점검 간격",
        "value": "5분"
      },
      {
        "label": "알림",
        "value": "이메일 등 기본 제공"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "iOS",
      "Android"
    ],
    "openSource": false,
    "pros": [
      "설정이 아주 간단해요",
      "개인, 상업 프로젝트 모두 쓸 수 있어요"
    ],
    "catch": [
      "점검 간격이 5분으로 긴 편이에요",
      "고급 알림과 상태 페이지는 유료예요"
    ],
    "checked": "2026-11"
  },
  {
    "id": "tailscale-personal",
    "name": "Tailscale Personal",
    "url": "https://tailscale.com/pricing",
    "group": "devtools",
    "summary": "사용자 6명, 기기 무제한 무료 WireGuard 메시 VPN",
    "description": "WireGuard 기반 메시 VPN으로 집과 클라우드의 기기를 사설망처럼 이어 줘요. 무료 Personal 플랜은 홈랩과 개인 용도를 위한 거예요.",
    "pricing": "freemium",
    "tags": [
      "VPN",
      "WireGuard",
      "홈랩"
    ],
    "specs": [
      {
        "label": "사용자",
        "value": "최대 6명"
      },
      {
        "label": "기기",
        "value": "무제한"
      },
      {
        "label": "태그 리소스",
        "value": "50개 포함"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Windows",
      "macOS",
      "Linux",
      "iOS",
      "Android",
      "Docker",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "NAT 뒤에 있어도 설정이 아주 쉬워요",
      "개인 기기 수에 제한이 없어요"
    ],
    "catch": [
      "개인, 홈랩 위주 플랜이라 팀 기능은 유료예요",
      "로그인에 구글 같은 외부 ID 제공자가 필요해요"
    ],
    "setup": [
      {
        "text": "설치하고 로그인",
        "code": "curl -fsSL https://tailscale.com/install.sh | sh && sudo tailscale up"
      }
    ],
    "checked": "2026-11"
  },
  {
    "id": "pcloud",
    "name": "pCloud",
    "url": "https://www.pcloud.com/",
    "group": "storage",
    "summary": "스위스 드라이브, 가입 2 GB에서 미션을 깨면 최대 10 GB",
    "description": "스위스 기반 클라우드 스토리지로, 유럽이나 미국 데이터센터 중 저장 위치를 고를 수 있어요. 무료 Basic 플랜은 가입하면 2 GB를 주고, 튜토리얼 완료나 친구 초대 같은 미션으로 최대 10 GB까지 늘어나요.",
    "pricing": "freemium",
    "tags": [
      "클라우드 드라이브",
      "스위스",
      "동기화"
    ],
    "specs": [
      {
        "label": "무료 용량",
        "value": "최대 10 GB (가입 시 2 GB)"
      },
      {
        "label": "공유 링크 트래픽",
        "value": "50 GB / 월"
      },
      {
        "label": "저장 위치",
        "value": "유럽 또는 미국"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "Windows",
      "macOS",
      "Linux",
      "iOS",
      "Android"
    ],
    "openSource": false,
    "pros": [
      "데스크톱 가상 드라이브와 모바일 자동 백업이 있어요",
      "데이터센터를 EU나 US 중에 고를 수 있어요"
    ],
    "catch": [
      "무료 계정은 12개월 동안 활동이 없으면 계정과 파일이 지워져요(공식 안내). 로그인만 해도 타이머가 초기화돼요",
      "종단간 암호화(Crypto)는 유료 부가 기능이고, 10 GB는 미션을 다 해야 채워져요"
    ],
    "links": [
      {
        "label": "플랜 상세",
        "url": "https://help.pcloud.com/article/plan-details"
      },
      {
        "label": "비활성 계정 정책",
        "url": "https://help.pcloud.com/article/account-inactivity"
      }
    ],
    "checked": "2026-12"
  },
  {
    "id": "onedrive",
    "name": "Microsoft OneDrive",
    "url": "https://www.microsoft.com/microsoft-365/onedrive/online-cloud-storage",
    "group": "storage",
    "summary": "Windows에 기본으로 붙어 있는 5 GB 무료 클라우드",
    "description": "Microsoft 계정만 있으면 5 GB를 무료로 쓰는 클라우드 스토리지예요. Windows 폴더 백업과 모바일 사진 업로드가 기본으로 연결되고, Office 웹앱으로 문서를 바로 고칠 수 있어요.",
    "pricing": "freemium",
    "tags": [
      "클라우드 드라이브",
      "Microsoft",
      "동기화"
    ],
    "specs": [
      {
        "label": "무료 용량",
        "value": "5 GB"
      },
      {
        "label": "공유 범위",
        "value": "OneDrive·Outlook.com 첨부 합산"
      },
      {
        "label": "Outlook 메일",
        "value": "15 GB (별도)"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "Windows",
      "macOS",
      "iOS",
      "Android"
    ],
    "openSource": false,
    "pros": [
      "Windows와 Office에 바로 연동돼요",
      "Office 웹앱으로 문서를 무료로 편집해요"
    ],
    "catch": [
      "5 GB를 파일, 사진, Outlook.com 첨부가 같이 써요",
      "종단간 암호화가 아니라서 민감한 파일은 피하는 게 좋아요"
    ],
    "links": [
      {
        "label": "Microsoft 저장소 FAQ",
        "url": "https://support.microsoft.com/en-us/office/microsoft-storage-faqs-8fca6272-3427-4cce-a437-2c5ed84550a9"
      }
    ],
    "checked": "2026-12"
  },
  {
    "id": "prisma-postgres",
    "name": "Prisma Postgres",
    "url": "https://www.prisma.io/pricing",
    "group": "database",
    "summary": "카드 없이 DB 50개, 월 20만 작업까지 주는 서버리스 Postgres",
    "description": "Prisma가 운영하는 서버리스 Postgres예요. 무료 플랜은 요금이 0원으로 고정(Spend limit $0)돼서 초과 과금이 없고, 연결 풀링과 Prisma Studio가 모든 플랜에 들어 있어요.",
    "pricing": "freemium",
    "tags": [
      "Postgres",
      "서버리스",
      "Prisma"
    ],
    "specs": [
      {
        "label": "작업(Operations)",
        "value": "20만 / 월"
      },
      {
        "label": "스토리지",
        "value": "2 GB"
      },
      {
        "label": "데이터베이스",
        "value": "50개"
      },
      {
        "label": "백업",
        "value": "무료 플랜 미제공"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "요금이 $0로 고정돼서 과금 사고가 없어요",
      "연결 풀링과 Prisma ORM 연동이 기본이에요"
    ],
    "catch": [
      "무료 플랜에는 백업이 없어요",
      "월 20만 작업이나 2 GB를 넘으면 유료 플랜이 필요해요"
    ],
    "links": [
      {
        "label": "요금제",
        "url": "https://www.prisma.io/pricing"
      }
    ],
    "checked": "2026-12"
  },
  {
    "id": "redis-cloud-free",
    "name": "Redis Cloud Free",
    "url": "https://redis.io/pricing/",
    "group": "database",
    "summary": "30 MB 단일 DB를 주는 Redis 공식 관리형 서비스",
    "description": "Redis 공식 클라우드의 무료 플랜이에요. 공유 인프라의 30 MB 단일 데이터베이스를 계속 무료로 주고, AWS, Azure, GCP 리전 중에서 고를 수 있어요.",
    "pricing": "freemium",
    "tags": [
      "Redis",
      "캐시",
      "KV"
    ],
    "specs": [
      {
        "label": "용량",
        "value": "30 MB"
      },
      {
        "label": "데이터베이스",
        "value": "1개 (공유 배포)"
      },
      {
        "label": "SLA",
        "value": "Best effort"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "공식 Redis라 호환성 걱정이 없어요",
      "캐시나 세션 저장을 배우기엔 충분해요"
    ],
    "catch": [
      "30 MB에 DB 하나라 실서비스 캐시로는 작아요",
      "지원은 커뮤니티뿐이고 SLA는 best effort예요"
    ],
    "checked": "2026-12"
  },
  {
    "id": "pinecone-starter",
    "name": "Pinecone Starter",
    "url": "https://www.pinecone.io/pricing/",
    "group": "database",
    "summary": "벡터 DB 2 GB를 무료로 쓰는 Starter 플랜",
    "description": "관리형 벡터 데이터베이스 Pinecone의 무료 플랜이에요. 벡터와 문서 인덱스, 통합 임베딩과 리랭킹, Assistant까지 쓸 수 있어서 RAG 프로토타입에 맞아요.",
    "pricing": "freemium",
    "tags": [
      "벡터 DB",
      "RAG",
      "AI"
    ],
    "specs": [
      {
        "label": "스토리지",
        "value": "최대 2 GB"
      },
      {
        "label": "인덱스",
        "value": "최대 5개"
      },
      {
        "label": "리전",
        "value": "AWS us-east-1만"
      },
      {
        "label": "인덱스당 네임스페이스",
        "value": "100개"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "통합 임베딩이라 임베딩 모델을 따로 띄우지 않아도 돼요",
      "12월 31일까지 임베딩 토큰이 2배예요(프로모션)"
    ],
    "catch": [
      "Starter는 us-east-1 한 곳만 되고 프로젝트도 1개예요",
      "저장, 읽기, 쓰기 한도를 넘으면 Builder($20/월) 이상으로 올려야 해요"
    ],
    "checked": "2026-12"
  },
  {
    "id": "qdrant-cloud-free",
    "name": "Qdrant Cloud Free",
    "url": "https://qdrant.tech/pricing/",
    "group": "database",
    "summary": "카드 없이 쓰는 1 GB RAM 벡터 DB 클러스터, 오픈소스",
    "description": "오픈소스 벡터 검색 엔진 Qdrant의 관리형 무료 클러스터예요. 단일 노드 1개를 계속 무료로 주고, 일부 모델은 클라우드 추론도 무료예요.",
    "pricing": "freemium",
    "tags": [
      "벡터 DB",
      "RAG",
      "오픈소스"
    ],
    "specs": [
      {
        "label": "CPU",
        "value": "0.5 vCPU"
      },
      {
        "label": "RAM",
        "value": "1 GB"
      },
      {
        "label": "디스크",
        "value": "4 GB"
      },
      {
        "label": "노드",
        "value": "단일 노드"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "Docker",
      "CLI"
    ],
    "openSource": true,
    "license": "Apache-2.0",
    "pros": [
      "같은 엔진을 로컬이나 Docker에서 그대로 쓸 수 있어요",
      "선택된 모델은 클라우드 추론이 무료예요"
    ],
    "catch": [
      "안 쓰는 무료 클러스터는 1주 뒤 자동 중지되고, 4주 동안 다시 켜지 않으면 삭제돼요(공식 문서)",
      "단일 노드라 고가용성과 백업이 없어요"
    ],
    "links": [
      {
        "label": "클러스터 생성 문서",
        "url": "https://qdrant.tech/documentation/cloud/create-cluster/"
      }
    ],
    "checked": "2026-12"
  },
  {
    "id": "neo4j-auradb-free",
    "name": "Neo4j AuraDB Free",
    "url": "https://neo4j.com/pricing/",
    "group": "database",
    "summary": "노드 20만 개까지 무료인 관리형 그래프 DB",
    "description": "Neo4j의 관리형 그래프 데이터베이스 무료 인스턴스예요. 카드 없이 시작해서 Cypher 쿼리와 시각화 도구를 쓸 수 있어서, 그래프 모델링을 배우거나 작은 지식 그래프를 만들기에 좋아요.",
    "pricing": "freemium",
    "tags": [
      "그래프 DB",
      "Cypher",
      "지식 그래프"
    ],
    "specs": [
      {
        "label": "노드",
        "value": "최대 20만 개"
      },
      {
        "label": "관계",
        "value": "최대 40만 개"
      },
      {
        "label": "스토리지",
        "value": "1 GB"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "카드 없이 그래프 도구를 전부 써 볼 수 있어요",
      "지식 그래프, GraphRAG 실습에 잘 맞아요"
    ],
    "catch": [
      "72시간 동안 활동이 없으면 자동 일시정지되고, 일시정지가 90일을 넘으면 삭제돼요(공식 블로그)",
      "노드나 관계 한도를 넘으면 쓰기가 막혀서 유료 플랜이 필요해요"
    ],
    "links": [
      {
        "label": "한도 문서",
        "url": "https://neo4j.com/docs/aura/quotas-and-limits/"
      }
    ],
    "checked": "2026-12"
  },
  {
    "id": "surge",
    "name": "Surge",
    "url": "https://surge.sh/pricing",
    "group": "hosting",
    "summary": "명령 한 줄로 배포, 커스텀 도메인과 HTTPS도 무료인 정적 호스팅",
    "description": "npm으로 설치한 CLI 하나로 폴더를 바로 배포하는 정적 호스팅이에요. 무료 플랜도 프로젝트 수와 커스텀 도메인에 제한이 없고, 인증서도 자동으로 발급돼요.",
    "pricing": "freemium",
    "tags": [
      "정적 호스팅",
      "CLI",
      "커스텀 도메인"
    ],
    "specs": [
      {
        "label": "프로젝트·도메인",
        "value": "무제한"
      },
      {
        "label": "프로젝트 크기",
        "value": "450 MB, 10,100 파일"
      },
      {
        "label": "배포 횟수",
        "value": "도메인당 15분 30회, 일 200회"
      },
      {
        "label": "리비전",
        "value": "최근 100개 롤백"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "CLI",
      "Web"
    ],
    "openSource": false,
    "pros": [
      "설치하고 `surge`만 치면 배포돼요",
      "커스텀 도메인과 인증서가 무료고 체험 기간도 없어요"
    ],
    "catch": [
      "비밀번호 보호와 리디렉션, 리라이트는 Pro($30/월) 기능이에요",
      "이메일 인증 전의 새 계정은 배포 한도가 절반이에요"
    ],
    "setup": [
      {
        "text": "CLI 설치",
        "code": "npm install --global surge"
      },
      {
        "text": "빌드 폴더 배포",
        "code": "surge ./dist"
      }
    ],
    "checked": "2026-12"
  },
  {
    "id": "deno-deploy",
    "name": "Deno Deploy",
    "url": "https://deno.com/pricing",
    "group": "hosting",
    "summary": "월 100만 요청 무료 엣지 JS 호스팅, 2027년 4월 종료 예정",
    "description": "V8 아이솔레이트에서 JavaScript, TypeScript 앱과 정적 사이트를 돌리는 엣지 호스팅이에요. 2026년 2월에 정식 출시됐지만, Deno가 Cloudflare에 합류하면서 서비스 종료가 예고됐어요.",
    "pricing": "freemium",
    "tags": [
      "엣지",
      "TypeScript",
      "서버리스"
    ],
    "specs": [
      {
        "label": "요청",
        "value": "100만 / 월"
      },
      {
        "label": "Egress",
        "value": "20 GiB / 월"
      },
      {
        "label": "Active CPU",
        "value": "10시간 / 월"
      },
      {
        "label": "커스텀 도메인",
        "value": "5개"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "Next, Astro, SvelteKit 같은 주요 프레임워크를 지원해요",
      "GitHub 연동과 PR별 프리뷰 도메인이 있어요"
    ],
    "catch": [
      "공식 사이트에 \"Deno Deploy will be sunset in April 2027\" 배너가 있어서 지금 시작하기엔 맞지 않아요",
      "종료 전까지 기존 앱은 계속 돈다고 공지됐어요. 새 프로젝트는 Cloudflare Workers 같은 대안을 권해요"
    ],
    "links": [
      {
        "label": "사용량·한도 문서",
        "url": "https://docs.deno.com/deploy/usage/"
      }
    ],
    "checked": "2026-12"
  },
  {
    "id": "nhost",
    "name": "Nhost",
    "url": "https://nhost.io/pricing",
    "group": "baas",
    "summary": "Postgres, GraphQL, 인증을 묶은 오픈소스 BaaS, 사용자 수 무제한",
    "description": "Postgres, Hasura GraphQL, 인증, 스토리지, 함수를 한 번에 주는 오픈소스 백엔드예요. Starter 플랜은 월 0원이고 사용자 수 제한이 없어요.",
    "pricing": "freemium",
    "tags": [
      "Postgres",
      "GraphQL",
      "인증"
    ],
    "specs": [
      {
        "label": "프로젝트",
        "value": "1개"
      },
      {
        "label": "DB",
        "value": "1 GB"
      },
      {
        "label": "스토리지",
        "value": "1 GB"
      },
      {
        "label": "Egress",
        "value": "5 GB"
      },
      {
        "label": "사용자",
        "value": "무제한"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI",
      "Docker"
    ],
    "openSource": true,
    "license": "MIT",
    "pros": [
      "사용자 수 제한이 없고 OAuth 제공자도 쓸 수 있어요",
      "셀프 호스팅으로 옮길 수 있는 오픈소스예요"
    ],
    "catch": [
      "무료 프로젝트는 일주일 동안 활동이 없으면 일시정지돼요",
      "무료 플랜은 프로젝트 1개뿐이고, 백업과 PITR은 유료예요"
    ],
    "checked": "2026-12"
  },
  {
    "id": "kinde",
    "name": "Kinde",
    "url": "https://kinde.com/pricing/",
    "group": "baas",
    "summary": "MAU 10,500명까지 무료인 인증, 결제 연동 플랫폼",
    "description": "인증, 조직(B2B) 관리, 권한, 구독 결제를 같이 주는 서비스예요. 무료 플랜에서도 MFA, 소셜 로그인, 커스텀 도메인을 쓸 수 있어요.",
    "pricing": "freemium",
    "tags": [
      "인증",
      "B2B",
      "MFA"
    ],
    "specs": [
      {
        "label": "MAU",
        "value": "10,500명"
      },
      {
        "label": "환경",
        "value": "2개 (운영·개발)"
      },
      {
        "label": "커스텀 역할",
        "value": "5개"
      },
      {
        "label": "웹훅",
        "value": "1개"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web"
    ],
    "openSource": false,
    "pros": [
      "무료 MAU가 넉넉하고 MFA와 SMS 로그인도 들어 있어요",
      "커스텀 도메인과 조직 기능이 무료예요"
    ],
    "catch": [
      "Kinde로 결제를 받으면 거래마다 0.7% 수수료가 붙어요",
      "역할, 기능 플래그, 웹훅 수에 제한이 있어서 팀이 커지면 Pro($25/월)가 필요해요"
    ],
    "checked": "2026-12"
  },
  {
    "id": "better-stack",
    "name": "Better Stack",
    "url": "https://betterstack.com/pricing",
    "group": "devtools",
    "summary": "모니터 10개와 상태 페이지, 로그와 예외 추적까지 무료",
    "description": "업타임 모니터링, 상태 페이지, 로그, 예외 추적(Sentry 호환)을 한곳에서 쓰는 관측 도구예요. 개인 프로젝트용 무료 플랜이 있어요.",
    "pricing": "freemium",
    "tags": [
      "모니터링",
      "상태 페이지",
      "로그"
    ],
    "specs": [
      {
        "label": "모니터·하트비트",
        "value": "10개"
      },
      {
        "label": "상태 페이지",
        "value": "1개"
      },
      {
        "label": "예외",
        "value": "10만 / 월"
      },
      {
        "label": "로그 보관",
        "value": "3 GB, 3일"
      },
      {
        "label": "메트릭",
        "value": "30 GB"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web"
    ],
    "openSource": false,
    "pros": [
      "모니터링, 로그, 상태 페이지를 대시보드 하나에서 관리해요",
      "Slack과 이메일 알림이 들어 있어요"
    ],
    "catch": [
      "무료 플랜은 개인 프로젝트용이고 로그 보관이 3일뿐이에요",
      "전화나 SMS 호출 같은 온콜 기능은 유료예요"
    ],
    "checked": "2026-12"
  },
  {
    "id": "healthchecks-io",
    "name": "Healthchecks.io",
    "url": "https://healthchecks.io/pricing/",
    "group": "devtools",
    "summary": "크론잡 20개를 감시하는 오픈소스 하트비트 모니터",
    "description": "크론잡이나 백업 스크립트가 제때 도는지 핑으로 확인하고, 멈추면 알림을 보내 주는 서비스예요. 서버를 따로 둘 필요 없이 curl 한 줄이면 돼요.",
    "pricing": "freemium",
    "tags": [
      "크론",
      "모니터링",
      "오픈소스"
    ],
    "specs": [
      {
        "label": "체크",
        "value": "20개"
      },
      {
        "label": "로그",
        "value": "체크당 100개"
      },
      {
        "label": "오픈소스 지원",
        "value": "비영리·OSS는 Business 무료"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": true,
    "license": "BSD-3-Clause",
    "pros": [
      "설정이 curl 한 줄로 끝나요",
      "직접 셀프 호스팅할 수도 있어요"
    ],
    "catch": [
      "계정을 여러 개 만들어 한도를 피하는 건 약관 위반이에요",
      "무료 한도(20개)를 넘으면 유료 플랜이 필요해요"
    ],
    "setup": [
      {
        "text": "작업 끝에 핑 보내기",
        "code": "curl -fsS -m 10 --retry 5 https://hc-ping.com/<체크-UUID>"
      }
    ],
    "checked": "2026-12"
  },
  {
    "id": "resend",
    "name": "Resend",
    "url": "https://resend.com/pricing",
    "group": "service",
    "summary": "월 3,000통에 하루 100통까지 무료인 개발자용 메일 API",
    "description": "API와 SMTP로 트랜잭션 메일을 보내는 개발자용 이메일 서비스예요. React Email과 연동이 쉽고, 무료 플랜에서도 도메인 3개를 연결할 수 있어요.",
    "pricing": "freemium",
    "tags": [
      "이메일 API",
      "SMTP",
      "트랜잭션"
    ],
    "specs": [
      {
        "label": "발송",
        "value": "3,000통 / 월"
      },
      {
        "label": "일일 한도",
        "value": "100통 / 일"
      },
      {
        "label": "도메인",
        "value": "3개"
      },
      {
        "label": "데이터 보관",
        "value": "30일"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "SDK와 API가 간결해서 몇 분이면 붙여요",
      "커스텀 도메인 인증(DKIM, SPF)을 지원해요"
    ],
    "catch": [
      "하루 100통 제한이 있어서 대량 발송엔 안 맞아요",
      "일일 제한을 풀려면 Pro($20/월)가 필요해요"
    ],
    "checked": "2026-12"
  },
  {
    "id": "brevo",
    "name": "Brevo",
    "url": "https://www.brevo.com/pricing/",
    "group": "service",
    "summary": "하루 300통 무료, 트랜잭션과 마케팅 메일을 한 계정에서",
    "description": "이메일 마케팅과 트랜잭션 메일(API, SMTP 릴레이)을 같이 쓰는 서비스예요. 무료 플랜은 카드 없이 시작하고 하루 300통까지 보낼 수 있어요.",
    "pricing": "freemium",
    "tags": [
      "이메일 API",
      "SMTP",
      "마케팅"
    ],
    "specs": [
      {
        "label": "발송",
        "value": "300통 / 일"
      },
      {
        "label": "유형",
        "value": "마케팅·트랜잭션 공용"
      },
      {
        "label": "연락처",
        "value": "캠페인당 제한 없음"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web"
    ],
    "openSource": false,
    "pros": [
      "SMTP 릴레이와 API를 둘 다 지원해요",
      "마케팅 캠페인 도구를 같은 계정에서 써요"
    ],
    "catch": [
      "무료 플랜 메일에는 Brevo 로고가 항상 붙어요. 없애려면 유료 플랜이 필요해요",
      "캠페인 수신자가 300명을 넘으면 다음 날 다시 보내야 해요(공식 도움말)"
    ],
    "links": [
      {
        "label": "무료 플랜 한도",
        "url": "https://help.brevo.com/hc/en-us/articles/208580669"
      }
    ],
    "checked": "2026-12"
  },
  {
    "id": "cloudinary-free",
    "name": "Cloudinary Free",
    "url": "https://cloudinary.com/pricing",
    "group": "service",
    "summary": "월 25 크레딧으로 이미지와 영상 변환, CDN까지 무료",
    "description": "이미지와 영상을 올리면 URL로 변환하고 최적화해서 CDN으로 내보내 주는 미디어 플랫폼이에요. 무료 플랜은 카드 없이 월 25 크레딧을 줘요.",
    "pricing": "freemium",
    "tags": [
      "이미지",
      "영상",
      "CDN"
    ],
    "specs": [
      {
        "label": "크레딧",
        "value": "25 / 월"
      },
      {
        "label": "사용자",
        "value": "3명, 계정 1개"
      },
      {
        "label": "기능",
        "value": "변환·영상 트랜스코딩·CDN 전송"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "URL 파라미터만으로 리사이즈와 포맷 변환이 돼요",
      "업로드 위젯과 검색 API가 들어 있어요"
    ],
    "catch": [
      "저장, 변환, 대역폭이 크레딧 하나를 나눠 써서 트래픽이 늘면 금방 닳아요",
      "AI 태깅 같은 유료 부가 기능은 빠져 있어요"
    ],
    "checked": "2026-12"
  },
  {
    "id": "algolia-free",
    "name": "Algolia Build (Free)",
    "url": "https://www.algolia.com/pricing/",
    "group": "service",
    "summary": "월 검색 1만 건, 레코드 5만 개까지 무료인 호스팅 검색 API",
    "description": "응답이 밀리초 단위인 호스팅 검색 서비스예요. 무료 플랜은 카드 없이 쓸 수 있고, 검색, 추천, 크롤러를 다 써 볼 수 있어요.",
    "pricing": "freemium",
    "tags": [
      "검색",
      "API",
      "추천"
    ],
    "specs": [
      {
        "label": "검색 요청",
        "value": "1만 / 월"
      },
      {
        "label": "레코드",
        "value": "5만 개"
      },
      {
        "label": "추천 요청",
        "value": "5천 / 월"
      },
      {
        "label": "크롤",
        "value": "5천 / 월"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "InstantSearch 같은 프런트엔드 UI 컴포넌트가 잘 갖춰져 있어요",
      "오타 허용과 패싯 검색이 기본이에요"
    ],
    "catch": [
      "월 검색 1만 건이라 방문자가 있는 사이트엔 금방 모자라요",
      "무료 플랜에는 일부 기능만 들어 있어요(자세한 건 비교표 참고)"
    ],
    "checked": "2026-12"
  },
  {
    "id": "cloudflare-turnstile",
    "name": "Cloudflare Turnstile",
    "url": "https://developers.cloudflare.com/turnstile/plans/",
    "group": "service",
    "summary": "챌린지 횟수 무제한 무료인 프라이버시 친화 CAPTCHA 대안",
    "description": "사용자에게 퍼즐을 풀게 하지 않고 봇을 걸러 내는 CAPTCHA 대체 서비스예요. 다른 Cloudflare 서비스 없이 혼자 써도 되고, 광고 리타기팅용 데이터는 수집하지 않는다고 해요.",
    "pricing": "free",
    "tags": [
      "CAPTCHA",
      "봇 방어",
      "프라이버시"
    ],
    "specs": [
      {
        "label": "위젯",
        "value": "계정당 20개"
      },
      {
        "label": "챌린지",
        "value": "무제한"
      },
      {
        "label": "위젯 유형",
        "value": "전체 지원"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web"
    ],
    "openSource": false,
    "pros": [
      "횟수 제한 없이 무료예요",
      "프라이버시 정책상 광고용 데이터를 모으지 않아요"
    ],
    "catch": [
      "무료 계정은 위젯 20개까지고, 엔터프라이즈 기능은 별도 계약이에요",
      "서버에서 토큰을 검증하는 호출을 직접 구현해야 해요"
    ],
    "checked": "2026-12"
  },
  {
    "id": "firestore",
    "name": "Cloud Firestore",
    "url": "https://firebase.google.com/pricing",
    "group": "database",
    "summary": "문서형 NoSQL, 저장 1 GiB와 하루 읽기 5만 건 무료",
    "description": "구글의 서버리스 문서 데이터베이스예요. 실시간 리스너와 오프라인 캐시가 되어서 모바일, 웹 앱의 데이터 저장소로 많이 써요. Spark 플랜의 무료 할당량 안에서 카드 없이 쓸 수 있어요.",
    "pricing": "freemium",
    "tags": [
      "NoSQL",
      "문서DB",
      "실시간",
      "Firebase"
    ],
    "specs": [
      {
        "label": "저장",
        "value": "1 GiB"
      },
      {
        "label": "읽기",
        "value": "5만 / 일"
      },
      {
        "label": "쓰기",
        "value": "2만 / 일"
      },
      {
        "label": "삭제",
        "value": "2만 / 일"
      },
      {
        "label": "Egress",
        "value": "10 GiB / 월"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "실시간 동기화와 오프라인 캐시가 기본이에요",
      "Firebase 인증, 호스팅과 한 프로젝트에서 같이 써요"
    ],
    "catch": [
      "일일 한도를 넘으면 그날은 요청이 막혀요",
      "쿼리가 단순한 편이라 조인이나 집계가 많은 앱엔 불편해요",
      "구글 쪽 API에 묶여서 다른 DB로 옮기기 어려워요"
    ],
    "links": [
      {
        "label": "Firestore 할당량",
        "url": "https://firebase.google.com/docs/firestore/quotas"
      }
    ],
    "checked": "2026-12"
  },
  {
    "id": "nile",
    "name": "Nile",
    "url": "https://www.thenile.dev/pricing",
    "group": "database",
    "summary": "테넌트별 DB를 무제한 만드는 Postgres, 멈추지 않는 무료 플랜",
    "description": "B2B SaaS처럼 고객사마다 데이터를 나누는 앱을 위한 서버리스 Postgres예요. 데이터베이스와 테넌트 수가 무제한이고, 인스턴스 대신 쿼리량으로 과금해요. 무료 플랜은 유휴 때문에 멈추지 않는다고 안내해요.",
    "pricing": "freemium",
    "tags": [
      "Postgres",
      "멀티테넌트",
      "서버리스",
      "인증"
    ],
    "specs": [
      {
        "label": "스토리지",
        "value": "1 GB"
      },
      {
        "label": "쿼리 토큰",
        "value": "5,000만 / 월"
      },
      {
        "label": "데이터베이스",
        "value": "무제한"
      },
      {
        "label": "테넌트",
        "value": "무제한"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "무료 플랜도 일시정지 없이 항상 켜져 있어요",
      "테넌트 격리와 인증 기능이 DB에 들어 있어요"
    ],
    "catch": [
      "무료 플랜은 스토리지 1 GB에 쿼리 토큰 5,000만이 한도예요",
      "브랜치, 테넌트 단위 백업, SOC 2는 아직 \"Coming soon\"으로 표기돼 있어요",
      "SLA는 Pro($15/월)부터 붙어요"
    ],
    "checked": "2026-12"
  },
  {
    "id": "supertokens",
    "name": "SuperTokens",
    "url": "https://supertokens.com/pricing",
    "group": "baas",
    "summary": "MAU 5,000명까지 무료, 셀프 호스팅은 제한 없는 오픈소스 인증",
    "description": "이메일, 소셜, 패스워드리스 로그인과 세션 관리를 주는 오픈소스 인증 솔루션이에요. 직접 호스팅하면 사용자 수 제한 없이 무료고, 클라우드는 MAU 5,000명까지 무료예요.",
    "pricing": "freemium",
    "tags": [
      "인증",
      "오픈소스",
      "셀프호스팅",
      "세션"
    ],
    "specs": [
      {
        "label": "클라우드 무료",
        "value": "5,000 MAU"
      },
      {
        "label": "초과 단가",
        "value": "$0.02 / MAU"
      },
      {
        "label": "셀프 호스팅",
        "value": "제한 없음"
      },
      {
        "label": "대시보드 사용자",
        "value": "3명 무료"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "Docker"
    ],
    "openSource": true,
    "license": "Apache-2.0",
    "pros": [
      "같은 코드를 셀프 호스팅으로 옮길 수 있어요",
      "로그인 UI와 RBAC, 사용자 관리 대시보드가 들어 있어요"
    ],
    "catch": [
      "MFA와 계정 연결은 유료 부가 기능($100/월부터)이에요",
      "5,000 MAU를 넘으면 MAU당 $0.02가 붙어요",
      "무료 플랜은 커뮤니티 지원이에요"
    ],
    "checked": "2026-12"
  },
  {
    "id": "infisical",
    "name": "Infisical",
    "url": "https://infisical.com/pricing",
    "group": "devtools",
    "summary": "오픈소스 시크릿 관리, 5 identity까지 무료",
    "description": "API 키와 환경 변수를 한곳에 모아 관리하는 오픈소스 시크릿 관리 도구예요. 사람이나 CI 같은 머신 하나를 identity로 세는데, 무료 플랜은 5개까지 쓸 수 있고 프로젝트 수 제한은 없어요.",
    "pricing": "freemium",
    "tags": [
      "시크릿",
      "환경변수",
      "오픈소스",
      "보안"
    ],
    "specs": [
      {
        "label": "Identity",
        "value": "5개"
      },
      {
        "label": "프로젝트",
        "value": "무제한"
      },
      {
        "label": "환경",
        "value": "3개"
      },
      {
        "label": "Secret sync",
        "value": "10개"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI",
      "Docker"
    ],
    "openSource": true,
    "license": "MIT",
    "pros": [
      "GitHub, Vercel, AWS 같은 곳으로 시크릿을 자동 동기화해요",
      "시크릿 공유와 참조, 오버라이드가 무료 플랜에도 있어요"
    ],
    "catch": [
      "사람과 머신을 합쳐 5 identity가 한도예요",
      "권한 제어, 시크릿 로테이션, 버전 관리는 Pro($20/identity/월)부터예요",
      "감사 로그도 Pro 이상에서만 보관돼요"
    ],
    "setup": [
      {
        "text": "CLI 설치",
        "code": "npm install -g @infisical/cli"
      },
      {
        "text": "로그인하고 시크릿 주입해서 실행",
        "code": "infisical login && infisical run -- npm start"
      }
    ],
    "checked": "2026-12"
  },
  {
    "id": "doppler",
    "name": "Doppler",
    "url": "https://www.doppler.com/pricing",
    "group": "devtools",
    "summary": "3명까지 무료인 호스티드 시크릿 매니저",
    "description": "환경 변수와 시크릿을 중앙에서 관리하고 CLI로 개발 서버에 주입해 주는 서비스예요. Developer 플랜은 3명까지 무료고, 프로젝트와 환경도 넉넉히 만들 수 있어요.",
    "pricing": "freemium",
    "tags": [
      "시크릿",
      "환경변수",
      "CLI",
      "보안"
    ],
    "specs": [
      {
        "label": "사용자",
        "value": "3명 무료"
      },
      {
        "label": "프로젝트",
        "value": "10개"
      },
      {
        "label": "환경",
        "value": "4개"
      },
      {
        "label": "Config sync",
        "value": "5개"
      },
      {
        "label": "활동 로그",
        "value": "3일"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "CLI"
    ],
    "openSource": false,
    "pros": [
      "CLI로 로컬 개발 환경에 시크릿을 바로 넣어요",
      "API와 웹훅, 시크릿 참조까지 무료 플랜에 있어요"
    ],
    "catch": [
      "4번째 사용자부터 1명당 월 $8이에요",
      "활동 로그는 3일만 남아요",
      "역할 기반 접근 제어와 SSO는 Team($21/사용자/월)부터예요"
    ],
    "setup": [
      {
        "text": "CLI 설치 후 로그인",
        "code": "doppler login"
      },
      {
        "text": "시크릿 주입해서 실행",
        "code": "doppler run -- npm start"
      }
    ],
    "checked": "2026-12"
  },
  {
    "id": "gitlab-pages",
    "name": "GitLab Pages",
    "url": "https://docs.gitlab.com/user/project/pages/",
    "group": "hosting",
    "summary": "모든 티어에서 무료인 정적 사이트, 커스텀 도메인 150개",
    "description": "GitLab 저장소에서 CI/CD 파이프라인으로 정적 사이트를 배포해요. Hugo, Jekyll, Gatsby 같은 생성기나 순수 HTML도 되고, GitHub Pages 대신 쓰는 사람이 많아요.",
    "pricing": "free",
    "tags": [
      "정적 사이트",
      "CI/CD",
      "커스텀 도메인",
      "GitLab"
    ],
    "specs": [
      {
        "label": "사이트 크기",
        "value": "1 GB"
      },
      {
        "label": "커스텀 도메인",
        "value": "사이트당 150개"
      },
      {
        "label": "비용",
        "value": "모든 티어 무료"
      },
      {
        "label": "배포",
        "value": "GitLab CI/CD"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web"
    ],
    "openSource": true,
    "license": "MIT",
    "pros": [
      "커스텀 도메인과 SSL/TLS 인증서를 무료로 연결해요",
      "접근 제어로 비공개 사이트도 만들 수 있어요"
    ],
    "catch": [
      "`.gitlab-ci.yml`로 배포 파이프라인을 직접 짜야 해요",
      "PHP 같은 서버 사이드 처리는 안 돼요",
      "배포하면 CI 컴퓨트 분(무료 월 400분)을 써요"
    ],
    "links": [
      {
        "label": "GitLab.com 한도",
        "url": "https://docs.gitlab.com/user/gitlab_com/"
      }
    ],
    "checked": "2026-12"
  },
  {
    "id": "box-individual",
    "name": "Box (Individual)",
    "url": "https://www.box.com/pricing",
    "group": "storage",
    "summary": "10 GB 무료, 파일 하나는 250 MB까지",
    "description": "기업용으로 유명한 Box의 개인 무료 플랜이에요. 10 GB를 주고 파일 공유와 전자서명(Box Sign)을 달마다 5건까지 쓸 수 있어요.",
    "pricing": "freemium",
    "tags": [
      "개인 드라이브",
      "협업",
      "전자서명"
    ],
    "specs": [
      {
        "label": "무료 용량",
        "value": "10 GB"
      },
      {
        "label": "파일 크기",
        "value": "250 MB"
      },
      {
        "label": "Box Sign",
        "value": "5건 / 월"
      },
      {
        "label": "E2EE",
        "value": "아니오"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web",
      "Windows",
      "macOS",
      "iOS",
      "Android"
    ],
    "openSource": false,
    "pros": [
      "공유 링크와 협업 기능이 잘 다듬어져 있어요",
      "Office, Google Workspace 같은 앱과 연동돼요"
    ],
    "catch": [
      "파일 하나가 250 MB를 넘으면 올릴 수 없어요",
      "종단간 암호화가 아니에요",
      "공식 요금 페이지가 봇 차단으로 잘 안 열려서 검색 결과로 수치를 확인했어요"
    ],
    "checked": "2026-12"
  },
  {
    "id": "naver-mybox",
    "name": "네이버 MYBOX",
    "url": "https://mybox.naver.com",
    "group": "storage",
    "summary": "국내 최대 수준 30 GB 무료, 사진 정리에 강한 네이버 드라이브",
    "description": "네이버 계정으로 쓰는 클라우드 스토리지예요. 무료로 30 GB를 주고, 사진 자동 백업과 날짜, 인물, 장소별 정리가 강점이에요. 한국어 앱과 원화 결제를 지원해요.",
    "pricing": "freemium",
    "tags": [
      "개인 드라이브",
      "사진 백업",
      "한국어",
      "네이버"
    ],
    "specs": [
      {
        "label": "무료 용량",
        "value": "30 GB"
      },
      {
        "label": "플랫폼",
        "value": "웹, 모바일, PC"
      },
      {
        "label": "유료",
        "value": "MYBOX+ 구독"
      }
    ],
    "requirements": {
      "card": false,
      "phone": null,
      "account": true
    },
    "platforms": [
      "Web",
      "Windows",
      "macOS",
      "iOS",
      "Android"
    ],
    "openSource": false,
    "pros": [
      "한국 서비스라 한국어와 원화 결제가 편해요",
      "2026년 8월부터 개인 액세스 토큰으로 쓰는 Open API가 생겼어요"
    ],
    "catch": [
      "네이버 계정이 필요해요",
      "종단간 암호화를 쓴다는 안내는 찾지 못했어요",
      "해외 서비스와 달리 한국어 외 지원은 거의 없어요"
    ],
    "checked": "2026-12"
  },
  {
    "id": "mailtrap",
    "name": "Mailtrap",
    "url": "https://mailtrap.io/pricing/",
    "group": "service",
    "summary": "월 4,000통 무료 발송에 테스트 샌드박스까지",
    "description": "트랜잭션 메일 발송(Email Live Sending)과 테스트용 가짜 받은편지함(Email Sandbox)을 같이 쓰는 서비스예요. 제품마다 무료 플랜이 따로 있어요.",
    "pricing": "freemium",
    "tags": [
      "이메일 API",
      "SMTP",
      "샌드박스",
      "트랜잭션"
    ],
    "specs": [
      {
        "label": "발송",
        "value": "4,000통 / 월"
      },
      {
        "label": "일일 한도",
        "value": "150통 / 일"
      },
      {
        "label": "도메인",
        "value": "1개"
      },
      {
        "label": "로그 보관",
        "value": "3일"
      },
      {
        "label": "사용자",
        "value": "1명"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web"
    ],
    "openSource": false,
    "pros": [
      "개발 중에는 샌드박스로 실제 발송 없이 메일을 확인해요",
      "API와 SMTP를 둘 다 지원해요"
    ],
    "catch": [
      "무료 플랜은 하루 150통에 도메인 1개뿐이에요",
      "로그가 3일만 남아요",
      "Live Sending, Sandbox, Marketing은 따로 과금돼서 플랜이 서로 이어지지 않아요"
    ],
    "checked": "2026-12"
  },
  {
    "id": "imagekit",
    "name": "ImageKit",
    "url": "https://imagekit.io/plans",
    "group": "service",
    "summary": "월 20 GB 대역폭까지 무료인 이미지 최적화 CDN",
    "description": "이미지와 영상을 URL로 리사이즈하고 포맷을 바꿔서 CDN으로 내보내 주는 서비스예요. Forever free 플랜은 월 20 GB 대역폭과 3 GB 미디어 라이브러리를 줘요.",
    "pricing": "freemium",
    "tags": [
      "이미지",
      "CDN",
      "영상",
      "DAM"
    ],
    "specs": [
      {
        "label": "대역폭",
        "value": "20 GB / 월"
      },
      {
        "label": "DAM 스토리지",
        "value": "3 GB"
      },
      {
        "label": "비디오 유닛",
        "value": "500 / 월"
      },
      {
        "label": "사용자",
        "value": "2명"
      }
    ],
    "requirements": {
      "card": false,
      "phone": false,
      "account": true
    },
    "platforms": [
      "Web"
    ],
    "openSource": false,
    "pros": [
      "URL 파라미터로 변환하고 CDN까지 한 번에 돼요",
      "S3나 R2 같은 외부 스토리지도 원본으로 연결해요"
    ],
    "catch": [
      "대역폭 20 GB를 넘으면 Lite($9/월)로 올려야 해요",
      "커스텀 도메인은 Pro($89/월)부터예요",
      "무료 플랜은 커뮤니티 지원만 있어요"
    ],
    "checked": "2026-12"
  }
]);
