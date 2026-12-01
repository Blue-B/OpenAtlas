# OpenAtlas

[![Deploy to GitHub Pages](https://github.com/Blue-B/OpenAtlas/actions/workflows/pages.yml/badge.svg)](https://github.com/Blue-B/OpenAtlas/actions/workflows/pages.yml)

무료·프라이버시 기술을 한곳에 모은 한국어 큐레이션 디렉터리입니다. 항목마다 사양, 카드·전화번호 인증 필요 여부, 솔직한 "주의할 점", 빠른 시작 단계, 마지막 확인 월을 적었습니다.

빌드 없는 정적 사이트입니다. **https://blue-b.github.io/OpenAtlas/**

## 분류

11개 분류, 357개 항목 (2026-11 확인). 인프라 · AI · 프라이버시 세 영역으로 묶었습니다.

| 영역 | 분류 | 항목 | 예시 |
| --- | --- | ---: | --- |
| 인프라 | 무료 VPS | 32 | Oracle Cloud Always Free, Google Cloud e2-micro, Hugging Face Spaces |
| 인프라 | 무료 클라우드 | 50 | Supabase, Cloudflare R2, Neon, Resend |
| 인프라 | 무료 도메인·DNS | 25 | is-a.dev, Cloudflare DNS, Duck DNS, Quad9 |
| 인프라 | 셀프호스팅 | 33 | Immich, Jellyfin, Vaultwarden, Uptime Kuma |
| AI | 무료 AI | 48 | Google AI Studio, Groq, GitHub Copilot Free, NotebookLM |
| AI | 로컬 AI | 45 | Ollama, LM Studio, Open WebUI, EXAONE, Qwen |
| AI | 무검열 AI | 28 | Dolphin Venice, Hermes 4, Heretic, Venice.ai |
| 프라이버시 | 암호화 메신저 | 28 | Signal, SimpleX Chat, Element, Proton Mail |
| 프라이버시 | 무료 VPN·익명망 | 23 | Proton VPN Free, WireGuard, Tor Browser, Tailscale |
| 프라이버시 | 비밀번호 관리자 | 20 | Bitwarden, KeePassXC, Proton Pass, Ente Auth |
| 프라이버시 | 프라이버시 브라우저·검색 | 25 | Brave, LibreWolf, SearXNG, uBlock Origin |

## 기능

- 분류별 페이지: `#/free-vps` 처럼 해시 경로로 이동, 하단에서 이전·다음 분류로 이어 보기
- 항목 딥링크: `#/free-vps/<id>`
- 하위 분류·카드 불필요·전화번호 불필요·오픈소스 필터와 정렬 상태가 URL에 저장되어 그대로 공유 가능
- `/` 또는 `Ctrl`/`⌘` + `K`로 전체 검색 (Fuse.js)
- 항목을 마크다운으로 복사
- 빌드·번들러·패키지 설치 없음 (순수 HTML/CSS/JS)

## 로컬에서 실행

```bash
python3 -m http.server 8000
# http://localhost:8000
```

`file://`로 열면 일부 기능이 동작하지 않을 수 있으니 간단한 정적 서버를 쓰세요.

## 폴더 구조

```text
index.html            페이지 뼈대 (CDN 폰트·아이콘·검색 라이브러리 로드)
assets/css/style.css  디자인 토큰과 전체 스타일
assets/js/app.js      해시 라우팅, 필터, 검색 팔레트, 항목 렌더링
data/categories.js    분류와 하위 분류 정의
data/<분류>.js        분류별 항목 데이터
scripts/validate.js   데이터 스키마 검사
scripts/check-links.js  링크 점검
```

## 데이터 추가·수정

분류 정의는 `data/categories.js`, 항목은 `data/*.js`에 있고, 스키마와 작성 규칙은 [CONTRIBUTING.md](CONTRIBUTING.md)에 정리했습니다. 수정 후 검증하세요.

```bash
node scripts/validate.js
```

## 링크 점검

`data/*.js`에 있는 모든 URL에 요청을 보내 죽은 링크를 찾습니다. 분류 id를 넘기면 그 분류만 검사합니다.

```bash
node scripts/check-links.js          # 전체
node scripts/check-links.js vps      # 한 분류만
```

프록시 뒤에서 실행할 때는 앞에 `NODE_USE_ENV_PROXY=1`을 붙입니다(Node 22.21+). 401·403·429 응답은 봇 차단으로 보고 실패로 세지 않습니다.

## 배포

`main`에 푸시하면 [`.github/workflows/pages.yml`](.github/workflows/pages.yml)이 데이터를 검증한 뒤 GitHub Pages로 배포합니다. [`link-check.yml`](.github/workflows/link-check.yml)은 매주 월요일 링크를 점검하고, 죽은 링크가 있으면 이슈를 엽니다.

## 사용한 오픈소스

- [Pretendard](https://github.com/orioncactus/pretendard) (OFL) — 한글 서체
- [Archivo](https://fonts.google.com/specimen/Archivo) (OFL, Google Fonts) — 라틴 서체
- [Lucide](https://lucide.dev) (ISC) — 아이콘
- [Fuse.js](https://www.fusejs.io) (Apache-2.0) — 검색

[freevps.surge.sh](https://freevps.surge.sh)에서 영감을 받았습니다. 디자인은 Anthropic의 오픈소스 [frontend-design 스킬](https://github.com/anthropics/skills) 방향을 따랐습니다.

## 면책

- 무료 플랜의 한도와 조건은 수시로 바뀝니다. 각 항목의 "마지막 확인" 월을 보고, 가입 전 공식 페이지를 다시 확인하세요.
- 무검열 AI 항목은 정보 제공 목적입니다. 합법적인 사용의 책임은 전적으로 사용자에게 있습니다.
- VPN·익명 네트워크 사용을 제한하는 나라가 있습니다. 거주 지역의 법을 먼저 확인하세요.
- 제휴(어필리에이트) 링크는 사용하지 않습니다.

## 라이선스

코드는 [MIT](LICENSE)입니다. 각 서비스의 이름과 상표는 해당 소유자의 것입니다.

## English

OpenAtlas is a Korean-language, static, no-build directory of free and privacy-focused tech across 11 categories grouped into infrastructure (free VPS, free cloud, free domains & DNS, self-hosted apps), AI (free AI, local AI, uncensored AI) and privacy (encrypted messengers, free VPNs, password managers, private browsers & search). Each entry lists specs, whether a card or phone is required, honest catches, quick-start steps, and the month it was last checked.

Run it locally with `python3 -m http.server`. Add or edit entries under `data/` following CONTRIBUTING.md, then run `node scripts/validate.js`. Free tiers change often, uncensored-AI use must be lawful (your responsibility), and there are no affiliate links. Code is MIT-licensed.
