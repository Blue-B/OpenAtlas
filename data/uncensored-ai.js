/* uncensored-ai — checked 2026-11. 거절 필터를 줄인 공개 모델/서비스/도구 카탈로그입니다. */
OpenAtlas.add('uncensored-ai', [
  {
    id: 'dolphin-mistral-24b-venice', name: 'Dolphin Mistral 24B Venice Edition', url: 'https://huggingface.co/dphn/Dolphin-Mistral-24B-Venice-Edition', group: 'model',
    summary: 'Venice.ai 기본 모델 "Venice Uncensored"의 공개 가중치',
    description: 'Dolphin 팀(dphn)과 Venice.ai가 Mistral-Small-24B 기반으로 만든 파인튜닝 모델입니다. 거절을 줄이고 시스템 프롬프트로 성격과 정렬을 사용자가 정하도록 설계됐고, Venice에서는 "Venice Uncensored"라는 이름의 기본 모델로 쓰입니다. 모델 카드는 시스템 프롬프트를 항상 지정하고 temperature는 0.15 정도로 낮게 쓰라고 권장합니다.',
    pricing: 'open-source', tags: ['파인튜닝', 'Mistral', '24B', '롤플레이', '창작'],
    specs: [{ label: '베이스', value: 'Mistral-Small-24B' }, { label: '방식', value: '파인튜닝' }, { label: '라이선스', value: 'Apache-2.0' }, { label: '4비트 VRAM', value: '약 14~16 GB (추정)' }, { label: '컨텍스트', value: '128K (모델 카드 vLLM 예시)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Windows', 'macOS', 'Docker'], openSource: true, license: 'Apache-2.0',
    pros: ['Apache-2.0이라 상업 이용 제한이 느슨합니다', '24B급이라 16GB 안팎 GPU에서 양자화로 돌릴 수 있습니다', 'Ollama, LM Studio, vLLM 등 주요 런타임 지원'],
    catch: ['"무검열"은 마케팅 표현이고 시스템 프롬프트 없이는 기본 스타일로 돌아갑니다', '파인튜닝 모델이라 추론·사실성은 Mistral 계열 한계를 그대로 가집니다', '출력과 사용에 대한 법적 책임은 사용자에게 있습니다'],
    setup: [{ text: 'Hugging Face에서 GGUF 양자화본을 받아 LM Studio·KoboldCpp 등에서 실행합니다 (커뮤니티 GGUF는 출처를 확인하세요)' }, { text: '시스템 프롬프트를 반드시 지정하고 temperature를 낮게(0.15 안팎) 시작합니다' }],
    links: [{ label: 'Venice 롤플레이 변형 GGUF', url: 'https://huggingface.co/dphn/Venice-Role-Play-Uncensored-GGUF' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'hermes-4', name: 'Nous Hermes 4', url: 'https://huggingface.co/collections/NousResearch/hermes-4-collection', group: 'model',
    summary: '거절 감소·steerability를 내세운 Nous의 하이브리드 추론 모델',
    description: 'Nous Research가 Llama-3.1 70B/405B와 Qwen3-14B 위에 파인튜닝한 모델군입니다. 모델 카드는 "broadly neutral alignment"와 거절률 감소를 내세우며, <think> 태그로 추론 모드를 켤 수 있습니다. 가중치 수술이 아니라 데이터 기반 파인튜닝이라 abliteration보다 품질 손실이 적은 편입니다.',
    pricing: 'open-source', tags: ['파인튜닝', 'Llama', 'Qwen', '추론', '범용'],
    specs: [{ label: '크기', value: '14B / 70B / 405B' }, { label: '베이스', value: 'Qwen3-14B, Llama-3.1' }, { label: '방식', value: '파인튜닝' }, { label: '라이선스', value: '14B Apache-2.0, 70B/405B Llama 3' }, { label: '4비트 VRAM', value: '14B 약 9 GB, 70B 약 40 GB (추정)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Windows', 'macOS', 'Docker'], openSource: true, license: 'Apache-2.0 (14B) / Llama 3 (70B·405B)',
    pros: ['거절 감소와 일반 성능을 함께 노린 공식 모델입니다', '14B는 Apache-2.0이라 활용이 자유롭습니다', '추론 모드를 켜고 끌 수 있습니다'],
    catch: ['"RefusalBench 최고 수준"은 제작자가 만든 벤치마크 기준 주장입니다', '70B/405B는 Llama 라이선스 조건을 따라야 합니다', '완전 무검열이 아니어서 일부 요청은 여전히 거절될 수 있습니다'],
    links: [{ label: 'Hermes-4-14B', url: 'https://huggingface.co/NousResearch/Hermes-4-14B' }, { label: 'Hermes-4-70B', url: 'https://huggingface.co/NousResearch/Hermes-4-70B' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'venice-ai', name: 'Venice.ai', url: 'https://venice.ai/pricing', group: 'service',
    summary: '가입 후 하루 텍스트 10회·이미지 15회 무료, 프라이버시 지향',
    description: 'Venice 요금 페이지는 무료 플랜을 "Private & uncensored"로 표기하며 하루 텍스트 프롬프트 10회, 이미지 15회를 제공합니다. 기본 모델은 Dolphin Mistral 24B Venice Edition에서 온 "Venice Uncensored"입니다. 대화 기록이 서버가 아닌 브라우저에 저장된다고 설명합니다.',
    pricing: 'freemium', tags: ['호스팅', '프라이버시', '텍스트', '이미지', 'API'],
    specs: [{ label: '무료 한도', value: '텍스트 10 / 이미지 15 (일)' }, { label: 'Pro 요금', value: '월 $18' }, { label: '무료 API 크레딧', value: '월 0 (크레딧 구매 필요)' }, { label: '기본 모델', value: 'Venice Uncensored (24B)' }],
    requirements: { card: false, phone: null, account: true }, platforms: ['Web', 'iOS', 'Android'], openSource: false,
    pros: ['무료 플랜으로 필터가 약한 모델을 바로 써볼 수 있습니다', '모델별 프라이버시 등급(Anonymous/Private/TEE/E2EE)을 표시합니다'],
    catch: ['하루 한도가 작아 체험용 수준입니다', '일부 후기는 무료 계정에 조정이 추가됐다고 하는 등 무검열 범위 설명이 엇갈리니 앱에서 직접 확인하세요', '프라이버시 주장은 자체 설명이며 외부 감사로 확인된 것이 아닙니다. 제3자 모델은 해당 업체로 요청이 전달됩니다'],
    featured: true, checked: '2026-11'
  },
  {
    id: 'heretic', name: 'Heretic', url: 'https://github.com/p-e-w/heretic', group: 'tool',
    summary: 'abliteration 파라미터를 자동 탐색해 주는 오픈소스 도구',
    description: 'Philipp Weidmann이 만든 도구로 Optuna 기반 최적화로 거절 횟수와 원본 대비 KL divergence를 함께 줄이는 파라미터를 찾습니다. 기본은 Arbitrary-Rank Ablation이며 고전적 방향 제거도 선택할 수 있습니다. README는 Qwen3-4B-Instruct-2507을 RTX 3090에서 약 30~40분에 처리한 예를 듭니다.',
    pricing: 'open-source', tags: ['abliteration', 'Python', 'CLI', '연구', 'AGPL'],
    specs: [{ label: '설치', value: 'pip install -U heretic-llm' }, { label: '요구', value: 'Python 3.10+, PyTorch 2.6+' }, { label: '라이선스', value: 'AGPL-3.0' }, { label: '4비트 옵션', value: 'bitsandbytes (bnb_4bit)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Windows', 'macOS', 'CLI'], openSource: true, license: 'AGPL-3.0',
    pros: ['수동 튜닝 없이 거절 수와 품질 손실 사이 균형을 자동으로 찾습니다', '결과를 저장·업로드·채팅·벤치마크까지 한 도구로 처리합니다'],
    catch: ['GPU와 시간이 필요하고 모델이 클수록 VRAM 부담이 큽니다', 'README의 비교 수치는 제작자와 서드파티 주장이며 환경에 따라 달라집니다', '저장소가 아카이브(읽기 전용)로 표시되어 있고 1.x 설정은 2.x에서 쓸 수 없습니다. 결과물을 배포할 때의 책임은 만든 사람에게 있습니다'],
    setup: [{ text: '설치합니다', code: 'pip install -U heretic-llm' }, { text: '대상 모델을 지정해 실행합니다', code: 'heretic Qwen/Qwen3-4B-Instruct-2507' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'huihui-qwen3-5-abliterated', name: 'Huihui Qwen3.5 abliterated', url: 'https://huggingface.co/huihui-ai/Huihui-Qwen3.5-27B-abliterated', group: 'model',
    summary: 'Qwen3.5를 abliteration한 27B·35B-A3B, ollama 한 줄 실행',
    description: 'huihui-ai가 Qwen3.5의 거절 방향을 제거해 배포한 모델입니다. 27B 밀집 모델과 35B-A3B MoE 모델이 있고 Apache-2.0입니다. 제작자는 TransformerLens 없이 만든 "crude, proof-of-concept" 구현이라고 밝히며 연구·통제된 환경 사용을 권합니다.',
    pricing: 'open-source', tags: ['abliteration', 'Qwen', 'Ollama', '27B', 'MoE'],
    specs: [{ label: '베이스', value: 'Qwen3.5-27B / 35B-A3B' }, { label: '방식', value: 'Abliteration' }, { label: '라이선스', value: 'Apache-2.0' }, { label: '4비트 VRAM', value: '27B 약 16~18 GB (추정)' }, { label: 'Ollama', value: 'v0.17.5 이상' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Windows', 'macOS', 'Docker'], openSource: true, license: 'Apache-2.0',
    pros: ['Ollama 레지스트리에서 바로 받아 쓸 수 있습니다', '35B-A3B는 MoE라 활성 파라미터가 적어 생성 속도가 빠른 편입니다', '원본 Qwen3.5의 도구 호출·다국어 능력을 대부분 유지합니다'],
    catch: ['abliteration은 원본 대비 품질 저하와 환각 증가가 있을 수 있습니다', '제작자가 공공·상용 서비스에는 권장하지 않는다고 명시합니다', '개인 배포자라 업데이트·유지 여부를 보장할 수 없습니다'],
    setup: [{ text: 'Ollama를 v0.17.5 이상으로 업데이트합니다' }, { text: '모델을 실행합니다', code: 'ollama run huihui_ai/qwen3.5-abliterated' }],
    links: [{ label: '35B-A3B 버전', url: 'https://huggingface.co/huihui-ai/Huihui-Qwen3.5-35B-A3B-abliterated' }],
    checked: '2026-11'
  },
  {
    id: 'gpt-oss-20b-heretic', name: 'gpt-oss-20b-heretic', url: 'https://huggingface.co/p-e-w/gpt-oss-20b-heretic', group: 'model',
    summary: 'Heretic 제작자 본인이 gpt-oss-20b에 적용한 시연 모델',
    description: 'OpenAI의 gpt-oss-20b에 Heretic v1.0.0을 적용한 모델입니다. 모델 카드 기준 거절이 원본 100/100에서 58/100으로 줄었고 KL divergence는 0.96입니다. 이후 개선판(heretic-ara)도 같은 계정에 올라와 있습니다.',
    pricing: 'open-source', tags: ['abliteration', 'Heretic', 'gpt-oss', '20B', 'MoE'],
    specs: [{ label: '베이스', value: 'gpt-oss-20b' }, { label: '방식', value: 'Heretic (abliteration)' }, { label: '라이선스', value: 'Apache-2.0' }, { label: '거절률', value: '58/100 (원본 100/100)' }, { label: 'KL divergence', value: '0.96' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Windows', 'macOS'], openSource: true, license: 'Apache-2.0',
    pros: ['제작 방법과 수치가 모델 카드에 공개되어 검증하기 좋습니다', '20B급 MoE라 일반 소비자 GPU에서도 돌릴 만합니다'],
    catch: ['이 버전은 거절이 58%나 남아 "완전 무검열"이 아닙니다', 'KL divergence 0.96은 원본과의 차이가 큰 편이라 품질 저하가 있을 수 있습니다', '더 나은 결과를 원하면 heretic-ara 등 후속 버전을 확인하세요']
    , links: [{ label: 'heretic-ara 개선판', url: 'https://huggingface.co/p-e-w/gpt-oss-20b-heretic-ara' }], checked: '2026-11'
  },
  {
    id: 'huihui-gpt-oss-abliterated', name: 'Huihui gpt-oss abliterated', url: 'https://huggingface.co/huihui-ai/Huihui-gpt-oss-20b-BF16-abliterated', group: 'model',
    summary: 'gpt-oss-20b를 abliteration한 인기 변형, ollama 지원',
    description: 'huihui-ai가 gpt-oss-20b의 거절 방향을 제거해 올린 모델입니다. 다운로드가 많은 편이고 Ollama 레지스트리에서 바로 받을 수 있습니다. 모델 카드가 Ollama 최신 버전(v0.11.8 이상)을 요구한다고 안내합니다.',
    pricing: 'open-source', tags: ['abliteration', 'gpt-oss', 'Ollama', '20B', 'MoE'],
    specs: [{ label: '베이스', value: 'gpt-oss-20b (BF16)' }, { label: '방식', value: 'Abliteration' }, { label: '라이선스', value: 'Apache-2.0' }, { label: '파라미터', value: '약 21B (MoE)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Windows', 'macOS', 'Docker'], openSource: true, license: 'Apache-2.0',
    pros: ['Ollama 한 줄로 실행할 수 있습니다', '추론(reasoning) 모델이라 단계적 풀이가 필요한 작업에 쓸 수 있습니다'],
    catch: ['abliteration 특성상 정확도·일관성 저하와 환각 증가 가능성이 있습니다', '개인 배포 모델이라 v2 등 후속 버전이 나오면 교체 여부를 확인해야 합니다'],
    setup: [{ text: '모델을 실행합니다', code: 'ollama run huihui_ai/gpt-oss-abliterated' }],
    checked: '2026-11'
  },
  {
    id: 'dolphin3-r1-mistral-24b', name: 'Dolphin 3.0 R1 Mistral 24B', url: 'https://huggingface.co/dphn/Dolphin3.0-R1-Mistral-24B', group: 'model',
    summary: '"정렬은 시스템 프롬프트로 정한다"는 Dolphin의 추론 모델',
    description: 'Mistral-Small-24B-Base-2501을 Dolphin-R1의 추론 트레이스 80만 건으로 3 에폭 파인튜닝한 모델입니다. 모델 카드는 시스템 프롬프트 소유자가 정렬을 정한다는 입장이며 코딩·수학·함수 호출을 목표로 합니다. 출시된 지 오래돼 최신 모델보다는 낮은 성능입니다.',
    pricing: 'open-source', tags: ['파인튜닝', 'Mistral', '추론', '24B', 'Dolphin'],
    specs: [{ label: '베이스', value: 'Mistral-Small-24B-Base-2501' }, { label: '방식', value: '파인튜닝 (SFT)' }, { label: '라이선스', value: 'Apache-2.0' }, { label: '학습 데이터', value: 'Dolphin-R1 추론 트레이스 80만 건' }, { label: '4비트 VRAM', value: '약 14~16 GB (추정)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Windows', 'macOS', 'Docker'], openSource: true, license: 'Apache-2.0',
    pros: ['시스템 프롬프트로 성격과 규칙을 직접 지정하는 구조입니다', '코딩·수학·도구 호출까지 범용으로 쓸 수 있습니다'],
    catch: ['2025년 초 모델이라 최신 Qwen3.5·gpt-oss 계열보다 뒤처집니다', '필터를 줄였을 뿐 모든 요청에 응하는 것은 아니며 시스템 프롬프트에 따라 결과가 크게 달라집니다'],
    checked: '2026-11'
  },
  {
    id: 'gemma-3-27b-abliterated-mlabonne', name: 'gemma-3-27b-it-abliterated', url: 'https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated', group: 'model',
    summary: 'Maxime Labonne의 layerwise abliteration Gemma 3 27B',
    description: 'abliteration 대중화에 기여한 mlabonne가 Gemma 3 27B-it에 적용한 모델입니다. 레이어마다 거절 방향을 따로 계산하는 방식이며 저자는 거절 수용률이 90% 이상이라고 밝히고 "실험적"으로 표기합니다. 비전 입력도 지원하며 GGUF 버전이 따로 있습니다.',
    pricing: 'open-source', tags: ['abliteration', 'Gemma', '27B', '멀티모달', '실험적'],
    specs: [{ label: '베이스', value: 'google/gemma-3-27b-it' }, { label: '방식', value: 'Layerwise abliteration' }, { label: '라이선스', value: 'Gemma' }, { label: '4비트 VRAM', value: '약 16~18 GB (추정)' }, { label: '권장 샘플링', value: 'temp 1.0 / top_k 64 / top_p 0.95' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Windows', 'macOS'], openSource: false, license: 'Gemma',
    pros: ['한국어를 포함한 다국어 품질이 좋은 Gemma 3 기반입니다', '제작 방식이 문서로 공개되어 있습니다'],
    catch: ['Gemma 라이선스는 OSI 오픈소스가 아니며 사용 제한 조항이 있습니다', '2025년 3월 이후 업데이트가 없어 최신 모델과 격차가 있습니다', 'abliteration으로 인한 품질 저하와 환각 증가 가능성이 있습니다'],
    links: [{ label: 'GGUF 버전', url: 'https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated-GGUF' }, { label: 'abliteration 컬렉션', url: 'https://huggingface.co/collections/mlabonne/abliteration' }],
    checked: '2026-11'
  },
  {
    id: 'cydonia-24b-v4-3', name: 'Cydonia 24B v4.3 (TheDrummer)', url: 'https://huggingface.co/TheDrummer/Cydonia-24B-v4.3', group: 'model',
    summary: '롤플레이·창작 글쓰기에 맞춘 Mistral Small 3.2 파인튜닝',
    description: 'TheDrummer가 Mistral-Small-3.2-24B-Instruct 위에 창작·롤플레이용으로 파인튜닝한 커뮤니티 모델입니다. 같은 제작자의 Behemoth, Artemis 등 다양한 크기의 계열이 있고 r/LocalLLaMA와 SillyTavern 사용자에게 널리 쓰입니다.',
    pricing: 'open-source', tags: ['파인튜닝', 'Mistral', '롤플레이', '창작', '24B'],
    specs: [{ label: '베이스', value: 'Mistral-Small-3.2-24B-Instruct-2506' }, { label: '방식', value: '파인튜닝' }, { label: '4비트 VRAM', value: '약 14~16 GB (추정)' }, { label: '업데이트', value: '2025-12' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Windows', 'macOS'], openSource: true,
    pros: ['소설체 문장과 캐릭터 연기를 위해 조정된 모델입니다', '24B라 16GB급 GPU에서 양자화로 쓸 수 있습니다'],
    catch: ['모델 카드에 명시된 라이선스가 없어 베이스(Mistral)의 조건을 따로 확인해야 합니다', '창작 특화라 사실 질의·코딩·추론은 일반 모델보다 약할 수 있습니다', '제작자의 다른 모델이 더 최신일 수 있으니 계정 목록을 확인하세요'],
    checked: '2026-11'
  },
  {
    id: 'chroma1-hd', name: 'Chroma1-HD', url: 'https://huggingface.co/lodestones/Chroma1-HD', group: 'model',
    summary: 'FLUX.1-schnell 기반, Apache-2.0 이미지 생성 베이스 모델',
    description: 'lodestones가 FLUX.1-schnell 구조를 바탕으로 학습한 8.9B 파라미터 텍스트-이미지 모델입니다. 파인튜닝용 중립적 베이스를 표방하며 Apache-2.0으로 공개됩니다. 필터를 별도로 걸지 않은 모델이라 "덜 검열된 이미지 모델"로 거론되지만, 이용 책임은 사용자에게 있습니다.',
    pricing: 'open-source', tags: ['이미지', 'FLUX', '8.9B', 'diffusers', 'ComfyUI'],
    specs: [{ label: '파라미터', value: '8.9B' }, { label: '베이스', value: 'FLUX.1-schnell' }, { label: '라이선스', value: 'Apache-2.0' }, { label: '파이프라인', value: 'diffusers ChromaPipeline' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Windows'], openSource: true, license: 'Apache-2.0',
    pros: ['Apache-2.0이라 파인튜닝·배포가 자유롭습니다', 'Flash 등 빠른 변형이 함께 제공됩니다'],
    catch: ['VRAM 요구량이 크므로 양자화나 CPU 오프로딩이 필요할 수 있습니다 (모델 카드에 수치 없음)', '베이스 모델이라 결과를 다듬으려면 프롬프트·LoRA 등 손이 갑니다', '실존 인물·미성년자 관련 생성은 불법이며 사용자가 책임집니다'],
    setup: [{ text: '의존성을 설치합니다', code: 'pip install transformers diffusers sentencepiece accelerate' }, { text: '모델 카드의 ChromaPipeline 예제로 실행합니다 (enable_model_cpu_offload 권장)' }],
    checked: '2026-11'
  },
  {
    id: 'ai-horde', name: 'AI Horde', url: 'https://aihorde.net', group: 'service',
    summary: '자원봉사자 GPU로 텍스트·이미지를 무료 생성하는 비영리 서비스',
    description: '비영리 Haidra가 운영하는 오픈소스 분산 클러스터로, 자원봉사자들이 공유한 컴퓨터로 이미지와 텍스트를 만듭니다. KoboldAI Lite나 SillyTavern 같은 프런트엔드에서 백엔드로 많이 쓰이며 어떤 모델이 올라와 있는지는 그때그때 달라집니다.',
    pricing: 'free', tags: ['분산', '비영리', '무료', '텍스트', '이미지'],
    specs: [{ label: '운영', value: 'Haidra (비영리)' }, { label: '요금', value: '무료 (kudos 우선순위)' }, { label: '모델', value: '봉사자 제공, 가변' }, { label: '오픈소스', value: 'Haidra-Org GitHub' }],
    requirements: { card: false, phone: false, account: null }, platforms: ['Web'], openSource: true,
    pros: ['무료이며 오픈소스 프런트엔드와 연동이 쉽습니다', '자기 GPU를 공유해 kudos를 쌓으면 대기 우선순위를 얻을 수 있습니다'],
    catch: ['프롬프트가 불특정 봉사자의 컴퓨터로 전달되므로 민감한 내용은 맞지 않습니다', '대기열과 모델 품질이 시간대별로 들쭉날쭉합니다', '약관상 금지 콘텐츠가 있으며 운영진이 차단할 수 있습니다'],
    checked: '2026-11'
  },
  {
    id: 'koboldcpp', name: 'KoboldCpp', url: 'https://github.com/LostRuins/koboldcpp', group: 'tool',
    summary: '실행 파일 하나로 GGUF 모델을 돌리는 창작·롤플레이용 런타임',
    description: 'llama.cpp 기반으로 GGUF 모델을 실행하며 KoboldAI Lite 웹 UI가 내장되어 있습니다. 메모리, 월드 인포, 캐릭터 카드 등 소설·롤플레이용 기능이 있고 KoboldAI·OpenAI·Ollama 호환 API를 제공해 SillyTavern의 백엔드로 흔히 쓰입니다. 무검열·abliterated 모델은 보통 GGUF로 받아 이 도구로 실행합니다.',
    pricing: 'open-source', tags: ['런타임', 'GGUF', '롤플레이', 'llama.cpp', '로컬'],
    specs: [{ label: '형태', value: '단일 실행 파일' }, { label: '라이선스', value: 'AGPL-3.0' }, { label: '플랫폼', value: 'Windows / Linux x64 / macOS ARM' }, { label: '기본 주소', value: 'localhost:5001' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'Linux', 'macOS', 'Docker'], openSource: true, license: 'AGPL-3.0',
    pros: ['설치가 필요 없고 CPU 전용부터 GPU 오프로딩까지 지원합니다', '창작용 UI와 이미지·음성 기능까지 한곳에 있습니다'],
    catch: ['모델 파일은 따로 받아야 하며 GGUF 출처(양자화 제작자)를 직접 확인해야 합니다', '최신 아키텍처 지원이 llama.cpp 반영 시점에 좌우됩니다'],
    setup: [{ text: '릴리스 페이지에서 OS용 실행 파일을 받습니다' }, { text: 'GGUF 모델을 지정해 실행하고 브라우저로 접속합니다', code: './koboldcpp-linux-x64 --model model.gguf' }],
    checked: '2026-11'
  },
  {
    id: 'sillytavern', name: 'SillyTavern', url: 'https://github.com/SillyTavern/SillyTavern', group: 'tool',
    summary: '캐릭터 카드·롤플레이에 특화된 다중 백엔드 프런트엔드',
    description: '로컬에 설치하는 LLM 프런트엔드로 KoboldCpp, Ollama 계열(Ooba/Tabby), OpenRouter, AI Horde 등 여러 백엔드를 한 UI에서 연결합니다. 캐릭터 카드, 월드 인포, 이미지 생성·TTS 연동을 제공합니다. 이 자체는 모델이 아니므로 필터 정도는 연결한 모델에 달려 있습니다.',
    pricing: 'open-source', tags: ['프런트엔드', '롤플레이', '캐릭터 카드', 'Node.js', 'AGPL'],
    specs: [{ label: '요구', value: 'Node.js 20+' }, { label: '라이선스', value: 'AGPL-3.0' }, { label: '권장 GPU', value: 'RTX 30 시리즈 6GB+ (로컬 추론 시)' }, { label: '플랫폼', value: 'Windows / macOS / Linux / Android / Docker' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'Docker'], openSource: true, license: 'AGPL-3.0',
    pros: ['백엔드를 자유롭게 바꿔 끼울 수 있습니다', '캐릭터·세계관 관리 기능이 가장 풍부한 편입니다'],
    catch: ['설정 항목이 많아 처음엔 진입 장벽이 있습니다', '외부 API(OpenRouter 등)를 연결하면 대화가 해당 업체로 전송됩니다', '프리셋·캐릭터 카드는 출처가 다양하니 내려받은 콘텐츠를 확인하세요'],
    checked: '2026-11'
  },
  {
    id: 'failspy-abliterator', name: 'FailSpy abliterator', url: 'https://github.com/FailSpy/abliterator', group: 'tool',
    summary: 'TransformerLens로 거절 방향을 찾아 제거하는 초기 Python 라이브러리',
    description: '"거절은 잔차 스트림의 단일 방향이 매개한다"는 연구를 코드로 옮긴 라이브러리로, 해로운/무해한 프롬프트의 활성값을 비교해 거절 방향을 구합니다. 이후 많은 abliterated 모델과 도구의 출발점이 됐습니다. README는 스스로 "exceedingly barebones"라고 설명합니다.',
    pricing: 'open-source', tags: ['abliteration', 'TransformerLens', 'Python', '연구', 'MIT'],
    specs: [{ label: '기반', value: 'TransformerLens' }, { label: '라이선스', value: 'MIT' }, { label: '요구', value: 'CUDA GPU, 지원 모델' }, { label: '주요 함수', value: 'refusal_dirs / apply_refusal_dirs' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'CLI'], openSource: true, license: 'MIT',
    pros: ['원리를 코드 수준에서 이해하기에 좋은 소형 구현입니다', 'MIT라 연구·학습 용도로 자유롭게 참고할 수 있습니다'],
    catch: ['문서가 빈약하고 TransformerLens가 지원하는 모델에만 쓸 수 있습니다', '새 모델·아키텍처 대응이 느려 Heretic 같은 후속 도구가 더 편합니다', '수정한 모델을 공개할 때의 책임은 만든 사람에게 있습니다'],
    checked: '2026-11'
  },
  {
    id: 'remove-refusals-with-transformers', name: 'remove-refusals-with-transformers', url: 'https://github.com/Sumandora/remove-refusals-with-transformers', group: 'tool',
    summary: 'TransformerLens 없이 HF transformers만으로 거절 제거 (huihui 계열 기반)',
    description: 'Sumandora가 공개한 구현으로 huihui-ai 모델 카드가 방법의 출처로 링크합니다. 순수 transformers로 거절 방향을 계산·적용해 지원 모델 폭이 넓습니다. 연구용 개념 증명 성격입니다.',
    pricing: 'open-source', tags: ['abliteration', 'transformers', 'Python', '연구'],
    specs: [{ label: '기반', value: 'Hugging Face transformers' }, { label: '용도', value: '거절 방향 제거 개념 증명' }, { label: '관련 모델', value: 'huihui-ai abliterated 계열' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'CLI'], openSource: true,
    pros: ['TransformerLens 지원 여부와 무관하게 쓸 수 있습니다', '코드가 짧아 abliteration 원리를 읽어보기 좋습니다'],
    catch: ['huihui-ai도 자신의 구현을 "crude, proof-of-concept"라고 표현합니다', '라이선스·최신 유지 여부는 저장소에서 직접 확인해야 합니다', '자동 파라미터 탐색이 없어 품질 손실 조절은 수동입니다'],
    checked: '2026-11'
  }
]);
