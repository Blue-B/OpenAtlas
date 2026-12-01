OpenAtlas.add("free-cloud", [
  {
    "id": "supabase",
    "name": "Supabase",
    "url": "https://supabase.com/pricing",
    "group": "database",
    "summary": "Postgres·인증·스토리지를 한 번에 주는 오픈소스 BaaS",
    "description": "Postgres 데이터베이스에 인증, 파일 스토리지, Edge Functions, 실시간 기능까지 묶어 제공하는 오픈소스 백엔드입니다. 무료 플랜은 활성 프로젝트 2개까지 쓸 수 있습니다.",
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
      "표준 Postgres라 이전이 쉬움",
      "인증·스토리지·Edge Functions가 한 대시보드에 있음"
    ],
    "catch": [
      "1주일 정도 활동이 없으면 프로젝트가 자동 일시정지됨",
      "무료 플랜에는 자동 백업이 없음",
      "활성 프로젝트는 2개로 제한"
    ],
    "setup": [
      {
        "text": "대시보드에서 새 프로젝트 생성"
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
    "summary": "S3 호환, 송신(egress) 무료, 10 GB 상시 무료",
    "description": "S3 API와 호환되는 오브젝트 스토리지로 외부 전송 요금이 없습니다. 이미지·백업·정적 파일 저장소로 쓰기 좋고 매달 일정 요청까지 무료입니다.",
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
      "egress 요금이 없어 공개 파일 배포에 유리",
      "S3 SDK·rclone을 그대로 사용"
    ],
    "catch": [
      "R2 활성화에 결제 수단 등록이 필요함",
      "무료 구간은 Standard 스토리지에만 적용",
      "초과분은 과금됨"
    ],
    "featured": true,
    "checked": "2026-11"
  },
  {
    "id": "cloudflare-workers-pages",
    "name": "Cloudflare Workers & Pages",
    "url": "https://developers.cloudflare.com/workers/platform/pricing/",
    "group": "hosting",
    "summary": "정적 요청 무제한 무료, Workers는 하루 10만 요청",
    "description": "정적 사이트와 서버리스 함수를 글로벌 엣지에서 돌립니다. 정적 자산 요청은 무료이며 동적 코드는 일 10만 요청까지 무료입니다.",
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
      "대역폭 걱정 없이 정적 사이트를 호스팅",
      "KV·D1·R2 같은 스토리지와 바로 연결"
    ],
    "catch": [
      "CPU 10 ms 제한으로 무거운 연산은 불가",
      "일일 한도 초과 시 오류 반환 (UTC 00:00 초기화)"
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
    "description": "GitHub에 내장된 CI/CD입니다. 공개 저장소에서 표준 호스티드 러너는 무료이며 셀프 호스티드 러너도 요금이 없습니다.",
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
      "마켓플레이스 액션이 풍부함",
      "공개 프로젝트는 사실상 무제한"
    ],
    "catch": [
      "무료 분량은 금액 기준이라 분 수는 러너 종류에 따라 달라짐",
      "큰 러너는 공개 저장소여도 과금됨"
    ],
    "featured": true,
    "checked": "2026-11"
  },
  {
    "id": "neon",
    "name": "Neon",
    "url": "https://neon.com/pricing",
    "group": "database",
    "summary": "유휴 시 0으로 줄어드는 서버리스 Postgres, 브랜치 지원",
    "description": "컴퓨트가 5분 유휴 후 0으로 내려가는 서버리스 Postgres입니다. 브랜치로 DB를 복제해 테스트하기 좋고, 무료 플랜에서도 프로젝트를 많이 만들 수 있습니다.",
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
      "유휴 시 컴퓨트 비용이 없어 소규모 앱에 적합",
      "브랜치 기능으로 마이그레이션 테스트가 쉬움"
    ],
    "catch": [
      "유휴 후 첫 연결에 콜드 스타트 지연이 있음",
      "프로젝트당 스토리지 1 GB와 월 100 CU-hours를 넘기면 유료 플랜이 필요함",
      "Databricks의 Lakebase 제품군으로 편입되어 요금제 구성이 계속 바뀌는 중"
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
    "summary": "영구 무료 512 MB MongoDB 클러스터, 3노드 레플리카셋",
    "description": "Atlas의 무료 클러스터로 MongoDB 8.0 3노드 레플리카셋이 제공됩니다. 프로젝트당 1개만 만들 수 있으며 학습과 작은 앱에 쓰기 좋습니다.",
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
      "카드 없이 영구 무료",
      "레플리카셋 구성이라 기본 안정성이 있음"
    ],
    "catch": [
      "30일간 연결이 없으면 자동 일시정지됨 (재개 가능)",
      "초과 시 에러 대신 속도 제한(throttle)이 걸림",
      "용량 자동 확장이 없음"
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
    "summary": "DB 100개까지 쓰는 엣지 SQLite(libSQL), 읽기 5억 행/월",
    "description": "SQLite 호환 libSQL 기반 엣지 데이터베이스입니다. 사용자별·테넌트별 DB를 따로 만드는 구조에 잘 맞고, 임베디드 레플리카로 로컬 읽기 속도를 낼 수 있습니다.",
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
      "SQLite 문법 그대로 사용",
      "다수의 DB를 만들어도 한도 안에서 무료"
    ],
    "catch": [
      "무료 한도를 넘기면 자동 과금되지 않고, 유료 플랜으로 올려야 함",
      "2026년 10월 Supabase가 Turso 인수를 발표했고(공식 블로그) 무료 플랜은 요금 페이지에 그대로 있음. 인수 후 요금 변경 여부는 아직 공개되지 않음"
    ],
    "setup": [
      {
        "text": "CLI 설치 후 로그인",
        "code": "turso auth login"
      },
      {
        "text": "DB 생성",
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
    "summary": "HTTP로도 쓰는 서버리스 Redis, 256 MB·월 50만 명령 무료",
    "description": "요청 단위로 과금되는 서버리스 Redis입니다. REST API를 지원해 Vercel·Cloudflare Workers 같은 엣지 환경에서 캐시, 레이트 리밋, 세션 저장소로 쓰기 좋습니다.",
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
      "REST API로 엣지·서버리스에서 바로 연결",
      "레이트 리밋 SDK 등 도구가 잘 갖춰짐"
    ],
    "catch": [
      "2025년에 일 1만 명령에서 월 50만 명령 기준으로 바뀌어, 트래픽이 많으면 금방 소진됨",
      "무료 DB는 계정당 1개뿐"
    ],
    "checked": "2026-11"
  },
  {
    "id": "cloudflare-d1",
    "name": "Cloudflare D1 · KV",
    "url": "https://developers.cloudflare.com/workers/platform/pricing/",
    "group": "database",
    "summary": "Workers에 붙는 SQLite D1(5 GB)과 KV 1 GB 무료",
    "description": "Cloudflare Workers에서 쓰는 서버리스 SQLite DB(D1)와 키-값 저장소(KV)입니다. 일일 한도 안에서 무료이며 Workers·Pages와 함께 쓰는 구성이 가장 자연스럽습니다.",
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
      "Workers와 같은 계정·배포 흐름으로 설정이 간단함",
      "정적 자산 요청은 무제한 무료"
    ],
    "catch": [
      "한도는 매일 00:00 UTC에 초기화되며 초과 시 해당 작업이 실패함",
      "KV 쓰기가 하루 1,000회로 적어 쓰기 많은 용도에는 부적합"
    ],
    "checked": "2026-11"
  },
  {
    "id": "aiven-free",
    "name": "Aiven Free Plan",
    "url": "https://aiven.io/pricing",
    "group": "database",
    "summary": "PostgreSQL·MySQL·Valkey를 각각 1개씩 주는 관리형 무료 플랜",
    "description": "Aiven이 PostgreSQL, MySQL, Valkey용으로 제공하는 단일 노드 무료 서비스입니다. 서비스 종류마다 하나씩 만들 수 있고, 실제 서버 인스턴스에 접속하는 방식이라 서버리스 DB와 성격이 다릅니다.",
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
      "전용 VM이라 연결 수나 요청 수 제한 걱정이 적음",
      "유료 플랜으로 그대로 업그레이드 가능"
    ],
    "catch": [
      "2025년 5월 스토리지가 5 GB에서 1 GB로 줄어듦",
      "사용하지 않는 인스턴스는 중지될 수 있음",
      "프로덕션 용도는 권장되지 않음"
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
    "summary": "10 GB 상시 무료 S3 호환 스토리지, egress 월 평균 저장량의 3배 무료",
    "description": "S3 호환 API를 지원하는 저렴한 오브젝트 스토리지입니다. 처음 10 GB는 항상 무료이고, 전송은 평균 저장량의 3배까지 무료입니다.",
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
      "백업 도구(rclone, Restic 등)와 호환이 폭넓음",
      "초과 단가가 낮음"
    ],
    "catch": [
      "무료 구간을 넘는 저장분은 과금됨",
      "egress 무료분을 넘으면 GB당 $0.01"
    ],
    "checked": "2026-11"
  },
  {
    "id": "google-drive",
    "name": "Google Drive (Google One 무료)",
    "url": "https://one.google.com/about/plans",
    "group": "storage",
    "summary": "15 GB를 Gmail·Photos와 함께 쓰는 가장 흔한 무료 클라우드",
    "description": "구글 계정에 기본으로 포함되는 15 GB 저장 공간입니다. Docs·Sheets 협업과 안드로이드 연동이 강점이며 여러 구글 서비스가 같은 용량을 나눠 씁니다.",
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
      "웹·모바일·데스크톱 앱이 모두 완성도가 높음",
      "Docs 등 문서 협업이 가능"
    ],
    "catch": [
      "Gmail과 Photos가 같은 15 GB를 나눠 씀",
      "종단간 암호화가 아님"
    ],
    "checked": "2026-11"
  },
  {
    "id": "mega",
    "name": "MEGA",
    "url": "https://mega.io/",
    "group": "storage",
    "summary": "기본 20 GB와 종단간 암호화를 주는 클라우드 드라이브",
    "description": "뉴질랜드 기반의 종단간 암호화 클라우드 스토리지입니다. 무료 계정은 20 GB를 제공하며 데스크톱·모바일 동기화 앱을 지원합니다.",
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
      "무료 용량이 큰 편이고 E2EE가 기본",
      "크로스 플랫폼 동기화 앱 제공"
    ],
    "catch": [
      "요금 페이지는 무료 계정의 전송량을 \"Limited\"로만 표기하고 구체적 수치를 공개하지 않음. 대용량 반복 다운로드는 제한될 수 있음",
      "휴지통은 7~30일 사이로 자동 비워짐"
    ],
    "checked": "2026-12"
  },
  {
    "id": "koofr",
    "name": "Koofr",
    "url": "https://koofr.eu/pricing/",
    "group": "storage",
    "summary": "10 GB 무료에 다른 클라우드까지 한곳에서 연결하는 유럽 드라이브",
    "description": "EU 기반 클라우드 스토리지로 10 GB 무료 플랜을 제공합니다. Google Drive·Dropbox 같은 외부 클라우드를 연결해 한 화면에서 관리할 수 있고, 이 연결분은 용량 제한에 포함되지 않습니다.",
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
      "WebDAV 등 표준 프로토콜 지원",
      "여러 클라우드를 한곳에서 관리"
    ],
    "catch": [
      "기본 저장은 E2EE가 아님",
      "무료 용량 이상은 유료"
    ],
    "checked": "2026-11"
  },
  {
    "id": "proton-drive",
    "name": "Proton Drive",
    "url": "https://proton.me/drive/pricing",
    "group": "storage",
    "summary": "5 GB 무료, 전부 종단간 암호화된 프라이버시 드라이브",
    "description": "Proton 계정에 포함되는 종단간 암호화 클라우드 스토리지입니다. 스위스 기반이며 Proton Mail 등과 같은 계정으로 이용합니다.",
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
      "모든 파일이 E2EE이며 클라이언트 코드가 공개됨",
      "Proton Mail 등 다른 서비스와 계정 통합"
    ],
    "catch": [
      "무료 용량이 작은 편",
      "기능이 구글 드라이브만큼 풍부하지는 않음"
    ],
    "checked": "2026-11"
  },
  {
    "id": "filen",
    "name": "Filen",
    "url": "https://filen.io/",
    "group": "storage",
    "summary": "10 GB 무료 종단간 암호화 드라이브, 무제한 대역폭",
    "description": "독일 기반의 제로 지식 종단간 암호화 클라우드입니다. 무료 계정에 10 GB가 제공되며 유료 플랜과 동일한 암호화가 적용됩니다.",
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
      "무료인데 10 GB와 E2EE를 모두 제공",
      "동기화 앱과 CLI 지원"
    ],
    "catch": [
      "무료 계정은 3개월간 로그인하지 않으면 데이터가 삭제됨(공식 문서). 삭제 전 안내 메일이 오지만 석 달에 한 번은 로그인해야 함",
      "무료 10 GB는 가입 시 한 번만 지급됨. VPN·프록시로 가입하면 계정은 만들어져도 무료 용량이 지급되지 않음(공식 블로그)",
      "요금 정책이 자주 바뀌는 신생 서비스"
    ],
    "checked": "2026-12"
  },
  {
    "id": "vercel-hobby",
    "name": "Vercel Hobby",
    "url": "https://vercel.com/docs/plans/hobby",
    "group": "hosting",
    "summary": "Next.js 최적 호스팅, 월 100 GB 전송 (비상업 용도)",
    "description": "Next.js 제작사의 호스팅으로 Git 푸시 즉시 배포와 프리뷰 배포를 제공합니다. Hobby 플랜은 개인·비상업적 용도로만 쓸 수 있습니다.",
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
      "Git 연동 배포와 프리뷰 URL이 매우 편함",
      "Next.js 기능을 가장 먼저 지원"
    ],
    "catch": [
      "Hobby는 비상업 개인 용도 전용 (상업 사용은 Pro 필요)",
      "한도 초과 시 30일 대기가 필요하며 추가 구매 불가"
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
    "summary": "월 300 크레딧 기반 무료 호스팅, 배포 프리뷰 무제한",
    "description": "정적 사이트와 함수를 Git 연동으로 배포합니다. 현재는 배포·컴퓨트·대역폭·요청을 하나의 크레딧 풀로 합산하는 방식이며, 무료 플랜은 월 300 크레딧까지 쓸 수 있습니다.",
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
      "하나의 크레딧 풀이라 지표를 따로 볼 필요가 없음",
      "배포 프리뷰가 무제한이며 글로벌 CDN 포함"
    ],
    "catch": [
      "월 300 크레딧이 한도라 트래픽이 큰 사이트엔 부족할 수 있음",
      "크레딧 환산 비율과 플랜 구성이 자주 개편되어 신청 전 요금 페이지와 대조해야 함"
    ],
    "checked": "2026-12"
  },
  {
    "id": "github-pages",
    "name": "GitHub Pages",
    "url": "https://docs.github.com/en/pages",
    "group": "hosting",
    "summary": "저장소 하나로 정적 사이트를 무료 호스팅하는 가장 단순한 방법",
    "description": "GitHub 저장소의 정적 파일을 그대로 서비스합니다. Jekyll 빌드와 GitHub Actions 배포를 지원하고 사용자 정의 도메인도 연결할 수 있습니다.",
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
      "설정이 거의 없고 완전 무료",
      "커스텀 도메인과 HTTPS 지원"
    ],
    "catch": [
      "정적 사이트 전용으로 서버 코드는 못 돌림",
      "상업적 서비스 호스팅 용도는 이용 정책상 제한됨"
    ],
    "checked": "2026-11"
  },
  {
    "id": "firebase-hosting",
    "name": "Firebase Hosting",
    "url": "https://firebase.google.com/pricing",
    "group": "hosting",
    "summary": "Spark 플랜에서 10 GB 저장, 하루 360 MB 전송",
    "description": "구글 CDN 위에서 정적 사이트와 SPA를 배포하는 서비스입니다. Spark(무료) 플랜에서 사용할 수 있고 프리뷰 채널과 커스텀 도메인을 지원합니다.",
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
      "firebase CLI로 한 줄 배포",
      "Firebase 인증·DB와 함께 쓰기 쉬움"
    ],
    "catch": [
      "하루 360 MB 전송은 트래픽 있는 사이트에는 빠듯함",
      "Cloud Functions 등은 Spark에서 쓸 수 없음 (Blaze 필요)"
    ],
    "setup": [
      {
        "text": "초기화 후 배포",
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
    "summary": "1 GB·월 200 GB 대역폭 무료의 레트로 웹 호스팅",
    "description": "손으로 만든 개인 홈페이지에 특화된 정적 호스팅입니다. 웹 에디터와 업로드로 간편히 올릴 수 있습니다.",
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
      "가입만 하면 바로 업로드할 수 있음",
      "대역폭 한도가 넉넉함"
    ],
    "catch": [
      "무료 계정은 올릴 수 있는 파일 형식이 제한됨",
      "커스텀 도메인은 유료 (Supporter)"
    ],
    "checked": "2026-11"
  },
  {
    "id": "firebase-spark",
    "name": "Firebase Spark",
    "url": "https://firebase.google.com/pricing",
    "group": "baas",
    "summary": "인증 5만 MAU와 Firestore를 카드 없이 쓰는 구글 BaaS",
    "description": "Firebase의 무료(Spark) 플랜입니다. 인증, Firestore, 호스팅을 무료 할당량 내에서 쓸 수 있습니다.",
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
      "모바일 SDK가 풍부하고 문서가 많음",
      "카드 없이 시작 가능"
    ],
    "catch": [
      "Cloud Storage와 Cloud Functions는 Spark에서 쓸 수 없고 Blaze(종량제) 필요",
      "SMS 전화 인증은 Spark에서 제공되지 않음",
      "구글 종속 구조"
    ],
    "checked": "2026-11"
  },
  {
    "id": "appwrite-cloud",
    "name": "Appwrite Cloud",
    "url": "https://appwrite.io/pricing",
    "group": "baas",
    "summary": "오픈소스 BaaS, 75K MAU·2 GB 저장 무료",
    "description": "인증, 데이터베이스, 스토리지, 함수를 제공하는 오픈소스 백엔드입니다. Cloud 무료 플랜 또는 셀프 호스팅 둘 다 가능합니다.",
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
      "언제든 셀프 호스팅으로 옮길 수 있음",
      "SDK 지원 언어가 다양함"
    ],
    "catch": [
      "무료 프로젝트는 1주일 비활성 시 일시정지됨",
      "한도 초과 시 프로젝트가 읽기 전용으로 동결됨"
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
    "summary": "실시간 반응형 백엔드, 함수 호출 100만 건/월 무료",
    "description": "TypeScript로 작성하는 서버 함수와 실시간 DB를 묶은 백엔드 플랫폼입니다. 쿼리 결과가 자동으로 실시간 갱신됩니다.",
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
      "실시간 동기화가 기본 동작",
      "타입 안전한 클라이언트 코드 생성"
    ],
    "catch": [
      "Convex 전용 API라 다른 서비스로 이전이 어려움",
      "무료 플랜은 백업과 커스텀 도메인 미포함"
    ],
    "checked": "2026-11"
  },
  {
    "id": "clerk-hobby",
    "name": "Clerk Hobby",
    "url": "https://clerk.com/pricing",
    "group": "baas",
    "summary": "사전 제작 로그인 UI와 MRU 5만 명까지 무료 인증",
    "description": "가입·로그인·프로필 UI를 컴포넌트로 제공하는 인증 서비스입니다. Hobby 플랜은 카드 없이 쓸 수 있습니다.",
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
      "프런트엔드 컴포넌트로 몇 분 만에 인증 구현",
      "커스텀 도메인 포함"
    ],
    "catch": [
      "MFA, 패스키, SMS 코드, 브랜딩 제거는 무료 플랜에 없음",
      "MRU는 가입 후 재방문한 사용자 기준"
    ],
    "checked": "2026-11"
  },
  {
    "id": "auth0-free",
    "name": "Auth0 Free",
    "url": "https://auth0.com/pricing",
    "group": "baas",
    "summary": "월 25,000 MAU까지 무료인 인증 플랫폼, 패스키 지원",
    "description": "Okta의 인증 서비스 Auth0의 무료 플랜입니다. 소셜 로그인과 패스키 등 주요 기능이 포함됩니다.",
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
      "표준 OIDC·OAuth 지원과 문서가 풍부",
      "소셜 연결이 무제한"
    ],
    "catch": [
      "커스텀 도메인은 카드 인증이 필요",
      "무료 플랜은 커뮤니티 지원만 제공"
    ],
    "checked": "2026-11"
  },
  {
    "id": "gitlab-ci",
    "name": "GitLab CI/CD (Free)",
    "url": "https://about.gitlab.com/pricing/",
    "group": "devtools",
    "summary": "월 400 컴퓨트 분과 프로젝트당 10 GiB 저장",
    "description": "GitLab.com Free 티어에서 쓰는 CI/CD와 저장소 호스팅입니다. 자체 러너를 연결하면 분 수 제한이 없습니다.",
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
      "자체 러너는 분 수 제한 없음",
      "이슈·레지스트리까지 통합"
    ],
    "catch": [
      "공유 러너 분량이 적음",
      "비공개 그룹은 5명까지만 무료"
    ],
    "checked": "2026-11"
  },
  {
    "id": "cloudflare-tunnel",
    "name": "Cloudflare Tunnel & Zero Trust Free",
    "url": "https://www.cloudflare.com/plans/zero-trust-services/",
    "group": "devtools",
    "summary": "포트 개방 없이 로컬 서비스를 공개하는 터널, 50명까지 무료",
    "description": "cloudflared가 아웃바운드로 연결해 홈서버나 로컬 개발 서버를 포트포워딩 없이 도메인으로 노출합니다. Zero Trust 무료 플랜은 50명까지 쓸 수 있습니다.",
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
      "공인 IP나 포트 개방이 필요 없음",
      "Access로 로그인 보호를 얹을 수 있음"
    ],
    "catch": [
      "HTTP/S 중심이며 SSH·TCP는 별도 설정이 필요",
      "도메인을 Cloudflare에 등록해야 편함"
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
    "summary": "월 5,000 에러까지 무료인 에러 추적, 1인용",
    "description": "에러와 성능 모니터링을 제공하는 Sentry의 무료 Developer 플랜입니다. 개인 프로젝트와 소규모 앱에 적합합니다.",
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
      "SDK가 거의 모든 언어를 지원",
      "스택트레이스와 릴리스 추적이 강력"
    ],
    "catch": [
      "사용자 1명으로 협업은 불가",
      "이벤트 한도가 작아 노이즈가 많으면 금방 소진"
    ],
    "checked": "2026-11"
  },
  {
    "id": "grafana-cloud-free",
    "name": "Grafana Cloud Free",
    "url": "https://grafana.com/pricing/",
    "group": "devtools",
    "summary": "메트릭 1만 시리즈·로그 50 GB 상시 무료 관측 스택",
    "description": "메트릭, 로그, 트레이스, 프로파일을 한곳에서 보는 Grafana의 호스티드 서비스입니다. 무료 플랜은 상시 무료입니다.",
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
      "홈서버·소규모 서비스 관측에 충분한 한도",
      "Prometheus·Loki·Tempo 표준 호환"
    ],
    "catch": [
      "보관 기간 14일",
      "사용자 3명까지만 활성"
    ],
    "checked": "2026-11"
  },
  {
    "id": "uptimerobot",
    "name": "UptimeRobot Free",
    "url": "https://uptimerobot.com/pricing/",
    "group": "devtools",
    "summary": "모니터 50개를 5분 간격으로 무료 감시",
    "description": "웹사이트와 포트의 가동 여부를 점검하고 알림을 보내는 서비스입니다. 무료 플랜은 개인·상업 프로젝트 모두 쓸 수 있다고 안내합니다.",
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
      "설정이 매우 간단",
      "개인·상업 프로젝트 모두 대상"
    ],
    "catch": [
      "점검 간격이 5분으로 길음",
      "고급 알림·상태 페이지는 유료"
    ],
    "checked": "2026-11"
  },
  {
    "id": "tailscale-personal",
    "name": "Tailscale Personal",
    "url": "https://tailscale.com/pricing",
    "group": "devtools",
    "summary": "6명·기기 무제한 무료 WireGuard 메시 VPN",
    "description": "WireGuard 기반 메시 VPN으로 집·클라우드 기기를 사설망처럼 연결합니다. 무료 Personal 플랜은 홈랩과 개인 용도를 위한 것입니다.",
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
      "설정이 매우 쉬운 NAT 통과 VPN",
      "개인 기기 수에 제한이 없음"
    ],
    "catch": [
      "개인·홈랩 용도 중심 플랜이며 팀 기능은 유료",
      "로그인에 외부 ID 제공자(구글 등)가 필요"
    ],
    "setup": [
      {
        "text": "설치 후 로그인",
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
    "summary": "스위스 기반, 가입 후 미션으로 최대 10 GB까지 늘리는 드라이브",
    "description": "스위스 기반 클라우드 스토리지로 유럽·미국 데이터센터 중 저장 위치를 고를 수 있습니다. 무료 Basic 플랜은 가입 시 2 GB를 주고, 튜토리얼 완료와 친구 초대 등으로 최대 10 GB까지 늘릴 수 있습니다.",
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
      "데스크톱 가상 드라이브와 모바일 자동 백업 지원",
      "데이터센터 위치(EU/US)를 선택 가능"
    ],
    "catch": [
      "무료 계정은 12개월간 활동이 없으면 계정과 파일이 삭제됨(공식 안내). 로그인만 해도 타이머가 초기화됨",
      "종단간 암호화(Crypto)는 유료 부가 기능이며 무료 플랜의 10 GB는 미션을 완료해야 채워짐"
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
    "summary": "Windows에 기본 통합된 5 GB 무료 클라우드",
    "description": "Microsoft 계정만 있으면 5 GB를 무료로 쓰는 클라우드 스토리지입니다. Windows 폴더 백업과 모바일 사진 업로드가 기본 통합되어 있고 Office 웹앱으로 문서를 바로 편집할 수 있습니다.",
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
      "Windows·Office와 바로 연동",
      "Office 웹앱으로 문서 무료 편집"
    ],
    "catch": [
      "5 GB는 파일, 사진, Outlook.com 첨부가 함께 쓰는 용량임",
      "종단간 암호화가 아니므로 민감한 파일에는 부적합함"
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
    "description": "Prisma가 운영하는 서버리스 Postgres입니다. 무료 플랜은 요금이 0원으로 고정(Spend limit $0)되어 초과 과금이 생기지 않고, 연결 풀링과 Prisma Studio가 모든 플랜에 포함됩니다.",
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
      "무료 플랜은 요금이 $0로 고정되어 과금 사고가 없음",
      "연결 풀링과 Prisma ORM 연동이 기본"
    ],
    "catch": [
      "무료 플랜은 백업이 없음",
      "월 20만 작업과 2 GB를 넘기면 유료 플랜이 필요함"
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
    "summary": "30 MB 단일 DB를 주는 공식 관리형 Redis",
    "description": "Redis 공식 클라우드의 무료 플랜입니다. 공유 인프라의 30 MB 단일 데이터베이스를 상시 무료로 제공하며 AWS·Azure·GCP 리전에서 고를 수 있습니다.",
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
      "공식 Redis라 호환성 걱정이 없음",
      "캐시·세션 저장용 학습에 충분함"
    ],
    "catch": [
      "30 MB와 단일 DB라 실서비스 캐시로는 작음",
      "지원은 커뮤니티뿐이고 SLA는 best effort임"
    ],
    "checked": "2026-12"
  },
  {
    "id": "pinecone-starter",
    "name": "Pinecone Starter",
    "url": "https://www.pinecone.io/pricing/",
    "group": "database",
    "summary": "벡터 DB 2 GB를 무료로 쓰는 Starter 플랜",
    "description": "관리형 벡터 데이터베이스 Pinecone의 무료 플랜입니다. 벡터·문서 인덱스, 통합 임베딩과 리랭킹, Assistant까지 쓸 수 있어 RAG 프로토타입에 맞습니다.",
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
      "통합 임베딩으로 임베딩 모델을 따로 호스팅할 필요가 없음",
      "12월 31일까지 임베딩 토큰이 2배(프로모션)"
    ],
    "catch": [
      "Starter는 us-east-1 한 곳만 지원하고 프로젝트는 1개임",
      "저장·읽기·쓰기 한도를 넘기면 Builder($20/월) 이상으로 올려야 함"
    ],
    "checked": "2026-12"
  },
  {
    "id": "qdrant-cloud-free",
    "name": "Qdrant Cloud Free",
    "url": "https://qdrant.tech/pricing/",
    "group": "database",
    "summary": "카드 없는 1 GB RAM 벡터 DB 클러스터, 오픈소스",
    "description": "오픈소스 벡터 검색 엔진 Qdrant의 관리형 무료 클러스터입니다. 단일 노드 1개를 상시 무료로 주며 선택된 모델은 클라우드 추론도 무료입니다.",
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
      "같은 엔진을 로컬·Docker로 그대로 쓸 수 있음",
      "선택된 모델의 클라우드 추론이 무료"
    ],
    "catch": [
      "유휴 무료 클러스터는 1주 뒤 자동 중지되고 4주간 재활성화하지 않으면 삭제됨(공식 문서)",
      "단일 노드라 고가용성과 백업이 없음"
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
    "summary": "노드 20만 개까지 무료로 쓰는 관리형 그래프 DB",
    "description": "Neo4j의 관리형 그래프 데이터베이스 무료 인스턴스입니다. 카드 없이 시작해 Cypher 쿼리와 시각화 도구를 쓸 수 있어 그래프 모델링 학습과 소규모 지식 그래프에 맞습니다.",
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
      "카드 없이 그래프 도구 전체를 체험할 수 있음",
      "지식 그래프·GraphRAG 실습에 적합"
    ],
    "catch": [
      "72시간 활동이 없으면 자동 일시정지되며, 일시정지가 90일을 넘으면 삭제됨(공식 블로그)",
      "노드·관계 한도를 넘으면 쓰기가 막혀 유료 플랜이 필요함"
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
    "summary": "명령 한 줄로 배포, 커스텀 도메인·HTTPS까지 무료인 정적 호스팅",
    "description": "npm으로 설치한 CLI 하나로 폴더를 곧바로 배포하는 정적 호스팅입니다. 무료 플랜도 프로젝트 수와 커스텀 도메인에 제한이 없고 인증서도 자동 발급됩니다.",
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
      "설치 후 `surge`만 치면 바로 배포됨",
      "커스텀 도메인과 인증서가 무료이며 체험 기간도 없음"
    ],
    "catch": [
      "비밀번호 보호와 리디렉션·리라이트는 Pro($30/월) 기능임",
      "이메일 인증 전 신규 계정은 배포 한도가 절반임"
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
    "description": "V8 아이솔레이트에서 JavaScript·TypeScript 앱과 정적 사이트를 실행하는 엣지 호스팅입니다. 2026년 2월 정식 출시됐지만 Deno가 Cloudflare에 합류하면서 서비스 종료가 예고되었습니다.",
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
      "Next·Astro·SvelteKit 등 주요 프레임워크 지원",
      "GitHub 연동과 PR별 프리뷰 도메인"
    ],
    "catch": [
      "공식 사이트 배너에 \"Deno Deploy will be sunset in April 2027\"이 게시되어 있어 새로 시작하기에는 부적합함",
      "종료 전까지 기존 앱은 계속 동작한다고 공지됨. 신규 프로젝트는 Cloudflare Workers 등 대안을 권장"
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
    "summary": "Postgres+GraphQL+인증을 묶은 오픈소스 BaaS, 사용자 무제한",
    "description": "Postgres, Hasura GraphQL, 인증, 스토리지, 함수를 한 번에 제공하는 오픈소스 백엔드입니다. Starter 플랜은 월 0원으로 사용자 수 제한이 없습니다.",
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
      "사용자 수 제한이 없고 OAuth 제공자를 쓸 수 있음",
      "셀프호스팅으로 옮길 수 있는 오픈소스"
    ],
    "catch": [
      "무료 프로젝트는 1주일 동안 활동이 없으면 일시정지됨",
      "무료 플랜은 프로젝트 1개뿐이며 백업과 PITR은 유료임"
    ],
    "checked": "2026-12"
  },
  {
    "id": "kinde",
    "name": "Kinde",
    "url": "https://kinde.com/pricing/",
    "group": "baas",
    "summary": "MAU 10,500명까지 무료인 인증·결제 연동 플랫폼",
    "description": "인증, 조직(B2B) 관리, 권한과 구독 결제를 함께 제공하는 서비스입니다. 무료 플랜에서도 MFA와 소셜 로그인, 커스텀 도메인을 쓸 수 있습니다.",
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
      "무료 MAU 한도가 넉넉하고 MFA·SMS 로그인 포함",
      "커스텀 도메인과 조직 기능을 무료로 제공"
    ],
    "catch": [
      "Kinde로 결제를 받으면 거래당 0.7% 수수료가 붙음",
      "역할·기능 플래그·웹훅 수 제한이 있어 팀 규모가 커지면 Pro($25/월)가 필요함"
    ],
    "checked": "2026-12"
  },
  {
    "id": "better-stack",
    "name": "Better Stack",
    "url": "https://betterstack.com/pricing",
    "group": "devtools",
    "summary": "모니터 10개와 상태 페이지, 로그·예외 추적까지 무료",
    "description": "업타임 모니터링, 상태 페이지, 로그, 예외 추적(Sentry 호환)을 한곳에서 쓰는 관측 도구입니다. 개인 프로젝트용 무료 플랜이 있습니다.",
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
      "모니터링·로그·상태 페이지를 한 대시보드에서 관리",
      "Slack·이메일 알림 포함"
    ],
    "catch": [
      "무료 플랜은 개인 프로젝트용이며 로그 보관이 3일뿐임",
      "전화·SMS 호출 같은 온콜 기능은 유료임"
    ],
    "checked": "2026-12"
  },
  {
    "id": "healthchecks-io",
    "name": "Healthchecks.io",
    "url": "https://healthchecks.io/pricing/",
    "group": "devtools",
    "summary": "크론잡 20개를 감시하는 오픈소스 하트비트 모니터",
    "description": "크론잡과 백업 스크립트가 제때 도는지 핑 방식으로 감시하고, 멈추면 알림을 보내는 서비스입니다. 서버를 직접 안 두고 curl 한 줄이면 됩니다.",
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
      "설정이 curl 한 줄로 끝남",
      "직접 셀프호스팅도 가능한 오픈소스"
    ],
    "catch": [
      "여러 계정을 만들어 한도를 우회하는 것은 약관 위반임",
      "무료 한도(20개)를 넘기면 유료 플랜이 필요함"
    ],
    "setup": [
      {
        "text": "작업 끝에 핑 전송",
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
    "summary": "월 3,000통, 하루 100통 무료인 개발자용 메일 API",
    "description": "API와 SMTP로 트랜잭션 메일을 보내는 개발자용 이메일 서비스입니다. React Email과 연동이 쉽고 무료 플랜에서도 도메인 3개를 연결할 수 있습니다.",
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
      "SDK와 API가 간결해 몇 분 만에 연동됨",
      "커스텀 도메인 인증(DKIM·SPF) 지원"
    ],
    "catch": [
      "무료 플랜은 하루 100통 제한이 있어 대량 발송에 부적합함",
      "수신 인박스 3개를 넘기거나 일일 제한을 풀려면 Pro($20/월)가 필요함"
    ],
    "checked": "2026-12"
  },
  {
    "id": "brevo",
    "name": "Brevo",
    "url": "https://www.brevo.com/pricing/",
    "group": "service",
    "summary": "하루 300통 무료, 트랜잭션·마케팅 메일을 함께 쓰는 서비스",
    "description": "이메일 마케팅과 트랜잭션 메일(API·SMTP 릴레이)을 함께 제공하는 서비스입니다. 무료 플랜은 카드 없이 시작하며 하루 300통까지 보낼 수 있습니다.",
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
      "SMTP 릴레이와 API를 모두 지원",
      "마케팅 캠페인 도구와 한 계정에서 사용"
    ],
    "catch": [
      "무료 플랜 메일에는 Brevo 로고가 항상 붙고, 제거하려면 유료 플랜이 필요함",
      "캠페인 수신자가 300명을 넘으면 다음 날 재발송해야 함(공식 도움말)"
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
    "summary": "월 25 크레딧으로 이미지·영상 변환과 CDN까지 무료",
    "description": "이미지와 영상을 업로드하고 URL로 변환·최적화해 CDN으로 전달하는 미디어 플랫폼입니다. 무료 플랜은 카드 없이 월 25 크레딧을 줍니다.",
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
      "URL 파라미터만으로 리사이즈·포맷 변환을 처리",
      "업로드 위젯과 검색 API 포함"
    ],
    "catch": [
      "저장, 변환, 대역폭이 하나의 크레딧을 나눠 쓰므로 트래픽이 늘면 금방 소진됨",
      "유료 부가 기능(AI 태깅 등)은 포함되지 않음"
    ],
    "checked": "2026-12"
  },
  {
    "id": "algolia-free",
    "name": "Algolia Build (Free)",
    "url": "https://www.algolia.com/pricing/",
    "group": "service",
    "summary": "월 검색 1만 건, 레코드 5만 개까지 무료인 호스팅 검색 API",
    "description": "밀리초 단위 응답의 호스팅 검색 서비스입니다. 무료 플랜은 카드 없이 쓸 수 있고 검색, 추천, 크롤러를 모두 맛볼 수 있습니다.",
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
      "프런트엔드 UI 컴포넌트(InstantSearch)가 잘 갖춰짐",
      "타이포 허용·패싯 검색이 기본"
    ],
    "catch": [
      "월 검색 1만 건이라 트래픽 있는 사이트엔 금방 부족함",
      "무료 플랜은 일부 기능만 포함됨(상세 비교표 참고)"
    ],
    "checked": "2026-12"
  },
  {
    "id": "cloudflare-turnstile",
    "name": "Cloudflare Turnstile",
    "url": "https://developers.cloudflare.com/turnstile/plans/",
    "group": "service",
    "summary": "챌린지 무제한 무료인 프라이버시 친화적 CAPTCHA 대안",
    "description": "사용자에게 퍼즐을 풀게 하지 않고 봇을 걸러내는 CAPTCHA 대체 서비스입니다. Cloudflare 다른 서비스 없이 단독으로 쓸 수 있으며, 광고 리타기팅용 데이터를 수집하지 않는다고 밝힙니다.",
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
      "사용 횟수 제한 없이 무료",
      "프라이버시 정책상 광고용 데이터 수집을 하지 않음"
    ],
    "catch": [
      "무료 계정은 위젯 20개까지이며 엔터프라이즈 기능은 별도 계약임",
      "서버 쪽 토큰 검증 호출을 직접 구현해야 함"
    ],
    "checked": "2026-12"
  }
]);
