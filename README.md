# OpenAtlas

[![Deploy to GitHub Pages](https://github.com/Blue-B/OpenAtlas/actions/workflows/pages.yml/badge.svg)](https://github.com/Blue-B/OpenAtlas/actions/workflows/pages.yml)

무료·프라이버시 도구를 한곳에 모은 한국어 색인이에요. 항목마다 사양, 카드·전화번호가 필요한지, 솔직한 “주의할 점”, 빠른 시작 방법, 마지막으로 확인한 달을 적었어요.

빌드 없는 정적 사이트예요. **https://blue-b.github.io/OpenAtlas/**

## 분류

16개 분류, 563개 항목 (2026-12 확인). 인프라 · AI · 프라이버시 · 도구 네 영역으로 묶었어요.

| 영역 | 분류 | 항목 | 예시 |
| --- | --- | ---: | --- |
| 인프라 | 무료 VPS | 41 | Oracle Cloud Always Free, 네이버 클라우드 신규 크레딧, Render |
| 인프라 | 무료 클라우드 | 60 | Supabase, Cloudflare R2, 네이버 MYBOX, Neon |
| 인프라 | 무료 도메인·DNS | 30 | is-a.dev, Cloudflare DNS, Duck DNS, DNS4EU |
| 인프라 | 셀프호스팅 | 46 | Immich, Jellyfin, Vaultwarden, Uptime Kuma |
| AI | 무료 AI | 56 | Google AI Studio, Groq, 카카오톡 속 ChatGPT, K-EXAONE |
| AI | 로컬 AI | 56 | Ollama, LM Studio, Open WebUI, EXAONE, Qwen |
| AI | 무검열 AI | 34 | Dolphin Venice, Hermes 4, Heretic, Venice.ai |
| 프라이버시 | 암호화 메신저 | 34 | Signal, SimpleX Chat, Element, Proton Mail |
| 프라이버시 | 무료 VPN·익명망 | 30 | Proton VPN Free, WireGuard, Tor Browser, Tailscale |
| 프라이버시 | 비밀번호 관리자 | 28 | Bitwarden, KeePassXC, Proton Pass, Ente Auth |
| 프라이버시 | 프라이버시 브라우저·검색 | 33 | Brave, LibreWolf, SearXNG, uBlock Origin |
| 프라이버시 | 이메일 별칭·임시메일 | 19 | SimpleLogin, DuckDuckGo Email Protection, Firefox Relay |
| 프라이버시 | 프라이버시 OS | 20 | GrapheneOS, Tails, Qubes OS, Linux Mint |
| 도구 | 노트·오피스 | 26 | Obsidian, LibreOffice, 한컴독스, CryptPad |
| 도구 | 디자인·영상·음악 | 30 | Affinity, GIMP, DaVinci Resolve, Blender |
| 도구 | 파일 전송 | 20 | SwissTransfer, LocalSend, croc, Wormhole |

## 기능

- 첫 화면 검색창: 입력하는 대로 전체 항목에서 바로 찾아 줘요 (`/` 또는 `Ctrl`/`⌘` + `K`)
- 상황별로 찾기: “디스코드 봇 24시간 돌리기”, “한글(HWP) 문서 공짜로 열기” 같은 묶음 18개 (`#/s/<id>`)
- 최근 바뀐 것: 무료 조건이 바뀌거나 서비스가 끝난 소식을 날짜순으로
- 비교하기: 최대 4개를 나란히 놓고 비교, 비교 링크 공유 가능
- 저장: ★로 저장하고 `#/saved`에서 모아 보기 (브라우저에만 저장돼요)
- 필터: 하위 분류, 태그, 카드 불필요, 전화번호 불필요, 오픈소스. 상태가 URL에 남아서 그대로 공유돼요
- 항목 딥링크 `#/free-vps/<id>`, 마크다운으로 복사
- 키보드: `j`/`k` 이동, `o` 열기, `s` 저장, `c` 비교, `?` 단축키 보기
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

분류 정의는 `data/categories.js`, 항목은 `data/*.js`에 있고, 스키마와 작성 규칙은 [CONTRIBUTING.md](CONTRIBUTING.md)에 정리했어요. 고친 뒤에는 검증을 돌려 주세요.

```bash
node scripts/validate.js
```

## 링크 점검

`data/*.js`에 있는 모든 URL에 요청을 보내 죽은 링크를 찾아요. 분류 id를 넘기면 그 분류만 검사해요.

```bash
node scripts/check-links.js          # 전체
node scripts/check-links.js vps      # 한 분류만
```

프록시 뒤에서 실행할 때는 앞에 `NODE_USE_ENV_PROXY=1`을 붙여요(Node 22.21+). 401·403·429 응답은 봇 차단으로 보고 실패로 세지 않아요.

## 배포

`main`에 푸시하면 [`.github/workflows/pages.yml`](.github/workflows/pages.yml)이 데이터를 검증한 뒤 GitHub Pages로 배포해요. [`link-check.yml`](.github/workflows/link-check.yml)은 매주 월요일 링크를 점검하고, 죽은 링크가 있으면 이슈를 열어요.

## 사용한 오픈소스

- [Pretendard](https://github.com/orioncactus/pretendard) (OFL) — 한글 서체
- [Archivo](https://fonts.google.com/specimen/Archivo) (OFL, Google Fonts) — 라틴 서체
- [Lucide](https://lucide.dev) (ISC) — 아이콘
- [Fuse.js](https://www.fusejs.io) (Apache-2.0) — 검색

[freevps.surge.sh](https://freevps.surge.sh)에서 영감을 받았어요. 디자인은 Anthropic의 오픈소스 [frontend-design 스킬](https://github.com/anthropics/skills) 방향을 따랐어요.

## 면책

- 무료 플랜의 한도와 조건은 수시로 바뀌어요. 각 항목의 "마지막 확인" 월을 보고, 가입 전 공식 페이지를 다시 확인하세요.
- 무검열 AI 항목은 정보 정리가 목적이에요. 합법적인 범위에서 쓸 책임은 사용자에게 있어요.
- VPN·익명 네트워크 사용을 제한하는 나라가 있어요. 거주 지역의 법을 먼저 확인하세요.
- 제휴(어필리에이트) 링크는 쓰지 않아요.

## 라이선스

코드는 [MIT](LICENSE)예요. 각 서비스의 이름과 상표는 해당 소유자의 것이에요.

## English

OpenAtlas is a Korean-language, static, no-build directory of free and privacy-focused tech across 16 categories grouped into infrastructure (free VPS, free cloud, free domains & DNS, self-hosted apps), AI (free AI, local AI, uncensored AI), privacy (encrypted messengers, free VPNs, password managers, private browsers & search, email aliases, privacy operating systems) and tools (notes & office, creative tools, file transfer). Each entry lists specs, whether a card or phone is required, honest catches, quick-start steps, and the month it was last checked.

Run it locally with `python3 -m http.server`. Add or edit entries under `data/` following CONTRIBUTING.md, then run `node scripts/validate.js`. Free tiers change often, uncensored-AI use must be lawful (your responsibility), and there are no affiliate links. Code is MIT-licensed.
