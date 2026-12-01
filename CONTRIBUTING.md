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
    summary: 'ARM 4코어·24GB를 평생 무료로 주는 가장 강력한 무료 VM', // 필수. 한 줄, 60자 이내
    description: '2~4문장 한국어 설명.',   // 필수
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
- 문장은 간결한 한국어 “~합니다 / ~입니다” 체로 통일합니다.
