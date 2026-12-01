# OpenAtlas 배포·자동화 구조 (DevOps 노트)

이 문서는 OpenAtlas가 어떻게 검증되고 배포되는지, GitHub Actions 파일을 어떤 생각으로 짰는지 설명합니다.
정적 사이트 하나를 굴리는 최소 구성이지만, 실제 서비스 파이프라인과 뼈대는 같습니다.

## 한눈에 보기

```text
개발자 ──push──▶ develop 브랜치          (작업·리뷰용, 배포 안 됨)
                     │  검수 끝나면
                     ▼
                main 브랜치 ──push──▶ GitHub Actions "Pages" 워크플로
                                         ├─ validate : 데이터 스키마 검사 (실패하면 여기서 멈춤)
                                         └─ deploy   : _site 폴더만 묶어서 GitHub Pages에 배포
                                                         ▼
                                         https://blue-b.github.io/OpenAtlas/

매주 월요일 ──cron──▶ "Link check" 워크플로 ── 죽은 링크가 있으면 이슈 자동 생성
```

## 브랜치 전략

| 브랜치 | 역할 | 배포 |
| --- | --- | --- |
| `develop` | 기능 개발, 데이터 추가, 중간 커밋 | 안 함 |
| `main` | 검수가 끝난 버전만 들어감 | 푸시될 때마다 자동 배포 |

`main`에 들어가는 것 = 사이트에 공개되는 것입니다. 그래서 `main`에는 리뷰를 거친 커밋만 넣습니다.
팀으로 일한다면 `develop → main` Pull Request를 만들고, 아래 `validate` 잡을 "필수 상태 체크"로 걸어 두면
검증이 실패한 코드는 병합 자체가 막힙니다 (Settings → Branches → Branch protection rules).

## `.github/workflows/pages.yml` 해설

GitHub Actions는 저장소의 `.github/workflows/*.yml` 파일을 읽어서 실행합니다. 파일 하나 = 워크플로 하나입니다.

### 1. 언제 실행되나 (`on`)

```yaml
on:
  push:
    branches: [main]        # main에 푸시되면 → 검증 + 배포
  pull_request:
    branches: [main]        # main으로 가는 PR이면 → 검증만 (배포는 아래 if 조건으로 막음)
  workflow_dispatch:        # Actions 탭에서 "Run workflow" 버튼으로 수동 실행
```

### 2. 권한 (`permissions`)

```yaml
permissions:
  contents: read            # 기본값은 최소 권한: 코드 읽기만
```

워크플로마다 `GITHUB_TOKEN`이라는 임시 토큰이 자동으로 발급됩니다. 권한은 필요한 만큼만 줍니다.
배포 잡에만 따로 `pages: write`(Pages에 올리기)와 `id-token: write`(OIDC로 "이 배포는 이 저장소의 이 워크플로가 했다"를 증명)를 추가합니다.

### 3. 잡 1: `validate`

```yaml
validate:
  runs-on: ubuntu-latest
  steps:
    - uses: actions/checkout@v4          # 저장소 코드를 러너에 받기
    - uses: actions/setup-node@v4        # Node 22 설치
      with: { node-version: 22 }
    - run: node scripts/validate.js      # 실패(exit 1)하면 잡 실패
```

`scripts/validate.js`는 `data/*.js`의 모든 항목이 스키마(CONTRIBUTING.md)를 지키는지 검사하고,
문제가 있으면 종료 코드 1을 돌려줍니다. Actions는 종료 코드가 0이 아니면 그 스텝을 실패로 처리합니다.
**"깨진 데이터는 배포되지 않는다"**가 이 잡의 목적입니다.

### 4. 잡 2: `deploy`

```yaml
deploy:
  needs: validate                                   # validate가 성공해야만 시작
  if: github.ref == 'refs/heads/main' && (github.event_name == 'push' || github.event_name == 'workflow_dispatch')
  environment:
    name: github-pages                              # 배포 "환경". 보호 규칙이 여기에 걸림
    url: ${{ steps.deployment.outputs.page_url }}   # 배포 후 Actions 화면에 링크 표시
  concurrency:
    group: pages
    cancel-in-progress: false                       # 배포가 겹치면 앞의 것을 끝까지 기다림
  steps:
    - uses: actions/checkout@v4
    - uses: actions/configure-pages@v5              # Pages 설정 확인 (Pages가 꺼져 있으면 여기서 실패)
    - name: Stage site files                        # 공개할 파일만 _site로 복사
      run: |
        mkdir -p _site
        for f in index.html 404.html .nojekyll CONTRIBUTING.md README.md assets data; do
          if [ -e "$f" ]; then cp -r "$f" _site/; fi
        done
    - uses: actions/upload-pages-artifact@v3        # _site를 압축해 아티팩트로 업로드
      with: { path: _site }
    - id: deployment
      uses: actions/deploy-pages@v4                 # 아티팩트를 Pages에 배포
```

포인트 몇 가지:

- **`needs`**로 잡 순서를 만듭니다. 잡은 기본적으로 병렬 실행이라 순서가 필요하면 반드시 적어야 합니다.
- **`_site`로 복사하는 이유**: 저장소 전체를 올리면 `.github/`, `scripts/` 같은 내부 파일까지 공개됩니다. 배포물은 필요한 것만 담습니다.
- **`.nojekyll`**: GitHub Pages는 기본으로 Jekyll을 돌리는데, 이 파일이 있으면 그 단계를 건너뜁니다. 빌드가 없는 순수 정적 사이트라 필요 없습니다.
- **`concurrency`**: 짧은 시간에 두 번 푸시해도 배포가 엉키지 않게 한 줄로 세웁니다.

## `.github/workflows/link-check.yml` 해설

무료 서비스 정보는 금방 낡습니다. 사람이 매번 링크를 눌러 볼 수 없으니 일주일에 한 번 자동으로 점검합니다.

- `schedule: cron: '17 3 * * 1'` → 매주 월요일 03:17(UTC). 정각(00분)은 GitHub 서버가 몰려서 지연되기 쉬워 일부러 17분으로 잡았습니다.
- `node scripts/check-links.js`가 실패(진짜 404·5xx·DNS 오류)를 찾으면 잡이 실패하고,
  `actions/github-script`가 "Broken links found" 이슈를 만들거나 기존 이슈에 댓글을 답니다.
- 401·403·429(봇 차단)는 실패로 세지 않습니다. 사람이 열면 잘 열리는 페이지가 많기 때문입니다.

## 처음 설정할 때 저장소에서 해야 하는 일

워크플로 파일만으로는 안 되고, 저장소 설정 두 가지가 필요합니다.

1. **Settings → Pages → Build and deployment → Source: "GitHub Actions"**
   꺼져 있으면 `configure-pages` 스텝에서 실패합니다.
2. **`github-pages` 환경의 배포 브랜치 허용**
   Pages를 켜면 `github-pages`라는 Environment가 자동으로 생기고, 기본값으로 **저장소의 기본 브랜치만** 배포할 수 있습니다.
   기본 브랜치가 `develop`인데 `main`에서 배포하면 아래 오류로 deploy 잡이 스텝 하나 없이 바로 실패합니다.

   ```text
   Branch "main" is not allowed to deploy to github-pages due to environment protection rules.
   ```

   해결 방법은 둘 중 하나입니다.
   - Settings → General → Default branch를 `main`으로 변경 (권장), 또는
   - Settings → Environments → `github-pages` → Deployment branches and tags에 `main` 추가

   설정을 바꾼 뒤 Actions 탭에서 실패한 실행을 "Re-run all jobs" 하거나, `main`에 새 커밋을 푸시하면 됩니다.

## 실패했을 때 읽는 법

| 증상 | 원인 | 조치 |
| --- | --- | --- |
| `validate` 실패 | 데이터 스키마 위반 | 로그의 `✗ 항목id: 이유`를 보고 `data/*.js` 수정 → 로컬에서 `node scripts/validate.js` |
| `configure-pages` 실패 | Pages가 꺼져 있음 | 위 설정 1 |
| `deploy` 잡이 스텝 없이 실패 | 환경 보호 규칙 | 위 설정 2 |
| Link check 이슈 생성 | 링크가 죽음 | 이슈의 표를 보고 URL 교체, 서비스 종료면 항목 삭제 |

## 로컬에서 CI와 같은 검사 돌리기

```bash
node scripts/validate.js
```

```bash
node scripts/check-links.js
```

```bash
python3 -m http.server 8000
```

## 더 해 볼 만한 것

- **브랜치 보호**: `main`에 직접 푸시 금지 + `validate` 통과 필수.
- **PR 미리보기**: PR마다 임시 URL로 배포 (Cloudflare Pages나 Netlify의 PR preview를 쓰면 간단합니다).
- **Lighthouse CI**: 배포 전에 성능·접근성 점수가 기준 아래로 떨어지면 실패시키기.
- **Dependabot**: `actions/checkout@v4` 같은 액션 버전을 자동으로 올리는 PR 받기 (`.github/dependabot.yml`).
