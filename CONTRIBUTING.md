# Contributing to OpenAtlas

모든 데이터는 `data/<category>.js` 파일 안에 있습니다. 빌드 단계는 없습니다.

## 데이터 파일 형식

```js
OpenAtlas.add('vps', [
  {
    id: 'oracle-cloud-always-free',     // 필수. 카테고리 안에서 고유한 kebab-case
    name: 'Oracle Cloud Always Free',   // 필수. 공식 서비스명
    url: 'https://www.oracle.com/cloud/free/', // 필수. 공식 페이지 (https)
    group: 'vps',                        // 필수. data/categories.js 의 group id
    summary: 'ARM 2코어·12 GB를 계속 공짜로 쓰는 VM', // 필수. 한 줄, 60자 이내
    description: '해요체 2~3문장.',        // 필수
    pricing: 'free',                     // 필수. free | freemium | open-source | credit | trial
    tags: ['ARM', 'IPv4', 'Ubuntu'],     // 필수. 2~6개, 짧게
    specs: [                             // 필수. 3~6개, 핵심 수치
      { label: 'CPU', value: '4 OCPU (Ampere A1)' },
      { label: 'RAM', value: '24 GB' }
    ],
    requirements: {                      // 선택. 알 수 없으면 null
      card: true,                        // 신용카드 필요 여부
      phone: true,                       // 전화번호 인증 필요 여부
      account: true                      // 가입 필요 여부
    },
    platforms: ['Web', 'Linux'],         // 선택. Web | Windows | macOS | Linux | iOS | Android | Docker | CLI
    openSource: false,                   // 필수. true | false
    license: 'MIT',                      // 선택. openSource 일 때
    pros: ['...'],                       // 필수. 1~3개
    catch: ['...'],                      // 필수. 1~3개. 함정·제한사항 (유휴 회수, 지역 제한 등)
    setup: [                             // 선택. 2~5단계 빠른 시작
      { text: '설명', code: 'optional shell command' }
    ],
    links: [{ label: '문서', url: 'https://...' }], // 선택
    featured: false,                     // 선택. 카테고리당 3~4개만 true (추천)
    checked: '2026-11'                   // 필수. 마지막 확인 YYYY-MM
  }
]);
```

## 원칙

- 공식 문서/요금 페이지에서 확인한 수치만 적습니다. 확실하지 않으면 적지 않습니다.
- 함정(`catch`)을 숨기지 않습니다. 유휴 회수, 지역 제한, 체험판 만료 등을 정직하게 씁니다.
- 레퍼럴/제휴 링크는 넣지 않습니다.
- 문장은 **해요체**로 씁니다 (“~해요 / ~예요 / ~돼요”). `summary`만 마침표 없는 짧은 구로 씁니다.
- 번역투(“~을 제공합니다”, “~에 특화된”)와 과장(“가장 강력한”, “완벽한”)을 피하고 숫자·조건을 구체적으로 적습니다.
- 시간은 한국 시간을 함께 적습니다 (예: 00:00 UTC, 한국 시간 오전 9시).

## 최근 바뀐 것 · 상황별 추천

- `data/changelog.js`: 무료 조건 변경, 서비스 종료 소식. `{ date, category, item, text }`, 최신순.
- `data/scenarios.js`: “디스코드 봇 24시간 돌리기” 같은 상황별 묶음. `{ id, title, blurb, icon, items: [{ category, id, why }] }`.
- 두 파일의 항목 참조는 `node scripts/validate.js`가 실제 항목이 있는지 검사합니다.
