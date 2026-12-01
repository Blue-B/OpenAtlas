OpenAtlas.add('local-ai', [
  /* ===== 엔진·서버 ===== */
  {
    id: 'ollama', name: 'Ollama', url: 'https://ollama.com/', group: 'engine',
    summary: '명령어 한 줄로 모델을 받아 바로 돌리는 가장 쉬운 로컬 LLM 런타임',
    description: '모델 다운로드부터 실행, REST API 서버까지 한 번에 처리하는 로컬 LLM 런타임입니다. 2026년 들어 Apple Silicon에서는 MLX 기반 엔진을 사용해 맥에서의 속도가 크게 개선되었습니다. 대부분의 웹 UI와 앱이 Ollama를 기본 연동 대상으로 지원합니다.',
    pricing: 'open-source', tags: ['LLM', 'CLI', 'OpenAI 호환', 'API'],
    specs: [
      { label: 'OS', value: 'Windows · macOS · Linux' },
      { label: 'GPU 백엔드', value: 'CUDA · ROCm · Metal(MLX) · Vulkan' },
      { label: 'API', value: 'REST + OpenAI 호환 /v1' },
      { label: '라이선스', value: 'MIT' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Docker', 'CLI'], openSource: true, license: 'MIT',
    pros: ['설치 후 `ollama run 모델명` 한 줄이면 시작', '라이브러리에 새 모델이 빠르게 올라옴', '거의 모든 로컬 AI 도구가 연동 지원'],
    catch: ['일부 최신 대형 모델은 `:cloud` 태그(Ollama 클라우드)로만 제공되며 이는 로컬 실행이 아님', '세밀한 양자화·샘플링 제어는 llama.cpp 직접 사용보다 제한적'],
    setup: [{ text: '공식 사이트에서 설치 (Linux)', code: 'curl -fsSL https://ollama.com/install.sh | sh' }, { text: '모델 실행', code: 'ollama run gpt-oss:20b' }],
    links: [{ label: '모델 라이브러리', url: 'https://ollama.com/library' }], featured: true, checked: '2026-11'
  },
  {
    id: 'llama-cpp', name: 'llama.cpp', url: 'https://github.com/ggml-org/llama.cpp', group: 'engine',
    summary: 'GGUF 포맷의 표준 구현, CPU만으로도 돌아가는 로컬 추론의 근간',
    description: 'Ollama, LM Studio 등 많은 도구의 내부 엔진인 C/C++ 추론 라이브러리입니다. `llama-server`로 OpenAI 호환 API 서버를 띄울 수 있고, CPU·GPU 혼합 오프로딩으로 VRAM보다 큰 모델도 돌릴 수 있습니다.',
    pricing: 'open-source', tags: ['LLM', 'GGUF', 'CLI', 'OpenAI 호환'],
    specs: [
      { label: 'OS', value: 'Windows · macOS · Linux' },
      { label: 'GPU 백엔드', value: 'CUDA · ROCm · Metal · Vulkan · SYCL' },
      { label: '모델 포맷', value: 'GGUF (2~8비트 양자화)' },
      { label: '라이선스', value: 'MIT' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Docker', 'CLI'], openSource: true, license: 'MIT',
    pros: ['CPU·구형 GPU·Apple Silicon까지 가장 폭넓은 하드웨어 지원', '신규 모델 아키텍처 지원이 가장 빠른 편', '양자화·샘플링·서버 옵션을 세밀하게 제어'],
    catch: ['옵션이 많아 초보자에게는 CLI 설정이 번거로움', '다수 동시 요청 처리는 vLLM 같은 서빙 엔진보다 약함'],
    setup: [{ text: '릴리스에서 빌드된 바이너리를 받거나 직접 빌드' }, { text: 'Hugging Face의 GGUF를 바로 받아 서버 실행', code: 'llama-server -hf ggml-org/gpt-oss-20b-GGUF' }],
    checked: '2026-11'
  },
  {
    id: 'vllm', name: 'vLLM', url: 'https://github.com/vllm-project/vllm', group: 'engine',
    summary: '다중 사용자 동시 처리에 강한 고처리량 LLM 서빙 엔진',
    description: 'PagedAttention과 연속 배칭으로 GPU 처리량을 극대화하는 서빙 엔진입니다. 여러 명이 쓰는 사내·홈랩 서버나 에이전트 워크로드에 적합하며 OpenAI 호환 API 서버를 기본 제공합니다.',
    pricing: 'open-source', tags: ['LLM', '서빙', 'OpenAI 호환', 'GPU'],
    specs: [
      { label: 'OS', value: 'Linux (Docker 권장)' },
      { label: 'GPU 백엔드', value: 'CUDA · ROCm · TPU 등' },
      { label: 'API', value: 'OpenAI 호환 서버' },
      { label: '라이선스', value: 'Apache-2.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Docker', 'CLI'], openSource: true, license: 'Apache-2.0',
    pros: ['동시 요청이 많을 때 처리량이 매우 높음', '텐서 병렬로 여러 GPU에 대형 모델 분산 가능'], catch: ['주로 Linux + 서버급 GPU 대상이며 개인 PC·맥 사용에는 부적합', 'GGUF보다 Hugging Face 원본 가중치·FP8/AWQ 등 포맷을 주로 사용'],
    setup: [{ text: '설치', code: 'pip install vllm' }, { text: '서버 실행', code: 'vllm serve openai/gpt-oss-20b' }],
    checked: '2026-11'
  },
  {
    id: 'sglang', name: 'SGLang', url: 'https://github.com/sgl-project/sglang', group: 'engine',
    summary: 'DeepSeek·Qwen 등 대형 MoE 서빙에 강한 고성능 엔진',
    description: 'RadixAttention 기반 프리픽스 캐시와 구조화 출력에 강점이 있는 서빙 프레임워크입니다. DeepSeek 계열 같은 대형 MoE 모델의 멀티 GPU 서빙에서 많이 쓰이며 OpenAI 호환 API를 제공합니다.',
    pricing: 'open-source', tags: ['LLM', '서빙', 'OpenAI 호환', 'GPU'],
    specs: [{ label: 'OS', value: 'Linux (Docker 권장)' }, { label: 'GPU 백엔드', value: 'CUDA · ROCm 등' }, { label: 'API', value: 'OpenAI 호환 서버' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Docker', 'CLI'], openSource: true, license: 'Apache-2.0',
    pros: ['프리픽스 캐시로 반복 프롬프트·에이전트 워크로드에 유리', '대형 MoE 모델 서빙 최적화가 활발'], catch: ['서버급 GPU 환경이 전제이며 개인용으로는 설정이 무거움'],
    setup: [{ text: '설치', code: 'pip install "sglang[all]"' }, { text: '서버 실행', code: 'python -m sglang.launch_server --model-path Qwen/Qwen3.8-27B' }],
    checked: '2026-11'
  },
  {
    id: 'mlx-lm', name: 'MLX / mlx-lm', url: 'https://github.com/ml-explore/mlx-lm', group: 'engine',
    summary: 'Apple Silicon 통합 메모리에 최적화된 Apple 공식 LLM 도구',
    description: 'Apple의 MLX 프레임워크 위에서 LLM을 실행·양자화·파인튜닝하는 Python 패키지입니다. 맥에서 가장 빠른 축에 속하며 LoRA 파인튜닝과 OpenAI 호환 서버도 지원합니다.',
    pricing: 'open-source', tags: ['LLM', 'Apple Silicon', '파인튜닝', 'CLI'],
    specs: [{ label: 'OS', value: 'macOS (Apple Silicon)' }, { label: 'GPU 백엔드', value: 'Metal (MLX)' }, { label: '기능', value: '추론 · 양자화 · LoRA' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['macOS', 'CLI'], openSource: true, license: 'MIT',
    pros: ['M 시리즈 맥에서 통합 메모리를 효율적으로 활용', '맥에서 직접 LoRA 파인튜닝 가능'], catch: ['Apple Silicon 전용이며 Windows·NVIDIA 환경에서는 쓸 수 없음'],
    setup: [{ text: '설치', code: 'pip install mlx-lm' }, { text: '생성 실행', code: 'mlx_lm.generate --model mlx-community/<모델명> --prompt "안녕"' }],
    checked: '2026-11'
  },
  {
    id: 'localai', name: 'LocalAI', url: 'https://localai.io/', group: 'engine',
    summary: 'LLM·이미지·음성을 한 서버로 묶는 OpenAI 드롭인 대체',
    description: '텍스트 생성, 이미지, 음성 인식·합성, 임베딩을 하나의 OpenAI 호환 API로 제공하는 셀프호스팅 서버입니다. llama.cpp, whisper 등 여러 백엔드를 모델별로 붙여 쓰며 GPU 없이 CPU만으로도 동작합니다.',
    pricing: 'open-source', tags: ['LLM', '서빙', 'OpenAI 호환', 'Docker'],
    specs: [{ label: 'OS', value: 'Linux · macOS · Docker' }, { label: 'GPU 백엔드', value: 'CUDA · ROCm · Metal · Vulkan' }, { label: 'API', value: 'OpenAI 호환 (텍스트·이미지·음성)' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'macOS', 'Docker'], openSource: true, license: 'MIT',
    pros: ['기존 OpenAI SDK 코드를 주소만 바꿔 그대로 사용', '여러 모달리티를 한 서버에서 처리'], catch: ['백엔드 조합이 많아 초기 설정과 모델 설정 파일 이해가 필요'],
    setup: [{ text: 'Docker로 실행', code: 'docker run -p 8080:8080 localai/localai:latest' }],
    checked: '2026-11'
  },
  {
    id: 'koboldcpp', name: 'KoboldCpp', url: 'https://github.com/LostRuins/koboldcpp', group: 'engine',
    summary: '설치 없이 실행 파일 하나로 쓰는 llama.cpp 기반 올인원 서버',
    description: 'llama.cpp 기반의 단일 실행 파일로, 자체 웹 UI와 스토리·롤플레이 기능, 이미지 생성·음성 기능까지 함께 제공합니다. 롤플레이 용도의 SillyTavern 연동 백엔드로 특히 많이 쓰입니다.',
    pricing: 'open-source', tags: ['LLM', 'GGUF', '롤플레이', 'CLI'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: 'GPU 백엔드', value: 'CUDA · ROCm · Vulkan · Metal' }, { label: '모델 포맷', value: 'GGUF' }, { label: '라이선스', value: 'AGPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['실행 파일 하나로 설치 없이 시작', 'Vulkan 지원으로 AMD·구형 GPU에서도 쉽게 가속'], catch: ['UI가 투박하고 일반 채팅 용도로는 다른 앱이 더 편함'],
    checked: '2026-11'
  },
  {
    id: 'llamafile', name: 'llamafile', url: 'https://github.com/mozilla-ai/llamafile', group: 'engine',
    summary: '모델과 런타임을 실행 파일 하나로 묶어 배포하는 Mozilla.ai 프로젝트',
    description: '모델 가중치와 llama.cpp 런타임을 단일 파일로 묶어, 받아서 실행하기만 하면 되는 형태로 만드는 도구입니다. 설치가 어려운 환경이나 오프라인 배포에 유용합니다.',
    pricing: 'open-source', tags: ['LLM', 'GGUF', '오프라인', 'CLI'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: '형태', value: '단일 실행 파일' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'CLI'], openSource: true, license: 'Apache-2.0',
    pros: ['USB로 옮겨 오프라인 PC에서도 바로 실행', '의존성 설치 불필요'], catch: ['Windows는 단일 파일 크기 제한(4GB) 때문에 큰 모델은 외부 가중치 파일을 별도로 지정해야 함', '최신 모델 지원은 llama.cpp 본가보다 늦을 수 있음'],
    checked: '2026-11'
  },

  /* ===== 데스크톱 앱 ===== */
  {
    id: 'lm-studio', name: 'LM Studio', url: 'https://lmstudio.ai/', group: 'app',
    summary: '모델 검색·다운로드·채팅·API 서버까지 되는 가장 완성도 높은 GUI',
    description: 'Hugging Face 모델을 앱 안에서 검색해 받고 바로 채팅하며, 로컬 OpenAI 호환 서버도 켤 수 있는 데스크톱 앱입니다. 2025년 7월부터 업무 용도로도 무료이며, GGUF와 Apple Silicon용 MLX 모델을 모두 지원합니다.',
    pricing: 'free', tags: ['GUI', 'OpenAI 호환', 'MLX', '채팅'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: 'GPU 백엔드', value: 'CUDA · Vulkan · Metal(MLX)' }, { label: 'API', value: 'OpenAI 호환 로컬 서버' }, { label: '라이선스', value: '프리웨어 (비공개 소스)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: false,
    pros: ['모델 탐색부터 양자화 선택, 실행까지 GUI로 완결', '내 VRAM에 맞는지 미리 알려주는 호환성 표시', '업무 사용도 무료'], catch: ['앱 본체는 오픈소스가 아님', '일부 신규 기능은 베타로 먼저 나오고 안정성이 들쭉날쭉할 수 있음'],
    setup: [{ text: '공식 사이트에서 설치 파일 다운로드' }, { text: 'Discover 탭에서 모델 검색 후 다운로드, Chat 탭에서 실행' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'jan', name: 'Jan', url: 'https://jan.ai/', group: 'app',
    summary: '완전 오픈소스 ChatGPT 대체 데스크톱 앱, 클라우드 모델도 연결',
    description: '로컬 모델을 오프라인으로 돌리는 오픈소스 채팅 앱입니다. 원하면 OpenAI·Anthropic 등 원격 API 키도 같은 UI에 붙일 수 있고, 로컬 API 서버 기능도 제공합니다.',
    pricing: 'open-source', tags: ['GUI', '오프라인', 'OpenAI 호환', '채팅'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: 'GPU 백엔드', value: 'CUDA · Vulkan · Metal' }, { label: 'API', value: 'OpenAI 호환 로컬 서버' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['앱 전체가 오픈소스라 검증 가능', '로컬·클라우드 모델을 한 화면에서 전환'], catch: ['LM Studio에 비해 고급 모델 관리 기능은 단순'],
    checked: '2026-11'
  },
  {
    id: 'gpt4all', name: 'GPT4All', url: 'https://www.nomic.ai/gpt4all', group: 'app',
    summary: 'CPU만으로도 돌아가고 로컬 문서 검색(LocalDocs)을 내장한 앱',
    description: 'Nomic이 만든 오프라인 채팅 앱으로, 내 문서 폴더를 색인해 답변에 활용하는 LocalDocs가 특징입니다. GPU가 없는 노트북에서도 작은 모델을 쉽게 돌릴 수 있습니다.',
    pricing: 'open-source', tags: ['GUI', '오프라인', 'RAG', '채팅'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: 'GPU 백엔드', value: 'Vulkan · Metal · CUDA' }, { label: '기능', value: 'LocalDocs 문서 검색' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'MIT',
    pros: ['설치가 쉽고 저사양 PC에서도 동작', '문서 기반 질의응답이 기본 제공'], catch: ['최근 신규 모델·기능 지원 속도가 LM Studio·Ollama보다 느림'],
    checked: '2026-11'
  },
  {
    id: 'msty', name: 'Msty', url: 'https://msty.ai/', group: 'app',
    summary: '여러 모델 동시 비교와 지식 스택을 갖춘 예쁜 로컬 AI 앱',
    description: '로컬 모델과 원격 API를 한 앱에서 쓰고, 같은 질문을 여러 모델에 동시에 보내 비교하는 분할 채팅이 특징입니다. 로컬 Ollama 엔진이 내장되어 있어 별도 설치 없이 시작할 수 있습니다.',
    pricing: 'free', tags: ['GUI', '모델 비교', 'RAG', '채팅'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: '내장 엔진', value: 'Ollama 기반' }, { label: '라이선스', value: '프리웨어 (비공개 소스)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: false,
    pros: ['여러 모델 응답을 나란히 비교', '엔진 내장으로 설치가 간단'], catch: ['오픈소스가 아니며 일부 고급 기능은 유료 플랜 전용'],
    checked: '2026-11'
  },
  {
    id: 'anythingllm', name: 'AnythingLLM', url: 'https://anythingllm.com/', group: 'app',
    summary: '내 문서를 올리면 바로 RAG 챗봇이 되는 올인원 앱',
    description: 'PDF·문서·웹페이지를 워크스페이스에 올려 질의응답하는 RAG 중심 앱입니다. 내장 벡터 DB를 쓰므로 별도 설정 없이 동작하며, Ollama·LM Studio 등 다양한 로컬 백엔드와 연결됩니다. 데스크톱 앱과 Docker 서버판이 있습니다.',
    pricing: 'open-source', tags: ['GUI', 'RAG', '에이전트', 'Docker'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux · Docker' }, { label: '기능', value: 'RAG · 에이전트 · MCP' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Docker'], openSource: true, license: 'MIT',
    pros: ['문서 기반 챗봇을 별도 설정 없이 구성', '다양한 LLM·임베딩 백엔드를 선택 가능'], catch: ['호스팅형 클라우드 버전은 유료이며 데스크톱·셀프호스트 버전만 무료'],
    checked: '2026-11'
  },

  /* ===== 웹 UI ===== */
  {
    id: 'open-webui', name: 'Open WebUI', url: 'https://openwebui.com/', group: 'webui',
    summary: 'Ollama·OpenAI 호환 서버에 붙이는 ChatGPT 스타일 셀프호스트 UI',
    description: '다중 사용자, RAG, 웹 검색, 도구·함수 확장을 갖춘 가장 널리 쓰이는 셀프호스트 채팅 UI입니다. Ollama와 모든 OpenAI 호환 엔드포인트를 연결할 수 있고 Docker 한 줄로 띄울 수 있습니다.',
    pricing: 'open-source', tags: ['웹 UI', 'RAG', '다중 사용자', 'Docker'],
    specs: [{ label: '설치', value: 'Docker · pip' }, { label: '백엔드', value: 'Ollama · OpenAI 호환' }, { label: '기능', value: 'RAG · 웹 검색 · 사용자 관리' }, { label: '라이선스', value: 'BSD-3 기반 + 브랜딩 보존 조항' }],
    requirements: { card: false, phone: false, account: true }, platforms: ['Docker', 'Linux', 'macOS', 'Windows', 'Web'], openSource: false, license: 'BSD-3 기반 + 브랜딩 보존 조항',
    pros: ['기능이 가장 풍부하고 업데이트가 빠름', '가족·팀이 함께 쓰는 로컬 서비스 구축에 적합'], catch: ['LICENSE의 4조가 "Open WebUI" 이름·로고 변경·제거를 금지합니다. 최근 30일 사용자 50명 이하이거나 서면 허가를 받은 경우는 예외이며, 그 외에는 OSI 오픈소스가 아닙니다', '첫 실행 시 관리자 계정 생성이 필요(로컬에만 저장)'],
    setup: [{ text: 'Docker로 실행', code: 'docker run -d -p 3000:8080 -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main' }, { text: 'http://localhost:3000 접속 후 관리자 계정 생성' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'text-generation-webui', name: 'text-generation-webui', url: 'https://github.com/oobabooga/text-generation-webui', group: 'webui',
    summary: '로더·샘플러를 마음껏 만지는 파워 유저용 올인원 UI',
    description: 'oobabooga의 Gradio 기반 UI로, llama.cpp·ExLlama·Transformers 등 여러 로더를 바꿔가며 쓸 수 있습니다. 샘플링 파라미터와 LoRA 학습까지 다룰 수 있어 실험용으로 인기가 높습니다.',
    pricing: 'open-source', tags: ['웹 UI', '실험', 'LoRA', 'OpenAI 호환'],
    specs: [{ label: '설치', value: '원클릭 설치 스크립트' }, { label: '로더', value: 'llama.cpp · ExLlama · Transformers' }, { label: 'API', value: 'OpenAI 호환' }, { label: '라이선스', value: 'AGPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Web'], openSource: true, license: 'AGPL-3.0',
    pros: ['로더·샘플러 선택폭이 가장 넓음', 'LoRA 학습 등 실험 기능'], catch: ['설정 항목이 많아 입문자에게는 복잡', '일반 채팅 용도로는 Open WebUI가 더 매끄러움'],
    checked: '2026-11'
  },
  {
    id: 'sillytavern', name: 'SillyTavern', url: 'https://sillytavern.app/', group: 'webui',
    summary: '캐릭터·롤플레이 채팅에 특화된 프론트엔드',
    description: '캐릭터 카드, 월드 인포, 그룹 채팅 등 롤플레이용 기능을 갖춘 로컬 설치형 프론트엔드입니다. KoboldCpp, Ollama, OpenAI 호환 API 등 다양한 백엔드와 연결해 사용합니다.',
    pricing: 'open-source', tags: ['웹 UI', '롤플레이', '캐릭터', 'Node.js'],
    specs: [{ label: '설치', value: 'Node.js · Docker' }, { label: '백엔드', value: 'KoboldCpp · Ollama · OpenAI 호환' }, { label: '기능', value: '캐릭터 카드 · 월드 인포' }, { label: '라이선스', value: 'AGPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'Docker', 'Web'], openSource: true, license: 'AGPL-3.0',
    pros: ['캐릭터·세계관 관리 기능이 압도적', '확장 기능 생태계가 큼'], catch: ['UI 항목이 방대해 처음에는 학습 곡선이 있음', '모델 자체는 별도 백엔드가 필요'],
    checked: '2026-11'
  },
  {
    id: 'librechat', name: 'LibreChat', url: 'https://www.librechat.ai/', group: 'webui',
    summary: '여러 AI 제공자와 로컬 모델을 한 UI로 묶는 ChatGPT 클론',
    description: 'OpenAI, Anthropic, Google, Ollama 등 여러 엔드포인트를 한 인터페이스에서 전환해 쓰는 오픈소스 채팅 서비스입니다. 다중 사용자 인증과 에이전트·MCP 기능을 갖춰 팀용 셀프호스트에 적합합니다.',
    pricing: 'open-source', tags: ['웹 UI', '다중 사용자', '에이전트', 'Docker'],
    specs: [{ label: '설치', value: 'Docker Compose' }, { label: '백엔드', value: 'Ollama · OpenAI 호환 · 클라우드 API' }, { label: '기능', value: '에이전트 · MCP · 다중 사용자' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: true }, platforms: ['Docker', 'Web'], openSource: true, license: 'MIT',
    pros: ['MIT 라이선스로 상용 배포에도 자유로움', '로컬과 클라우드 모델을 같은 대화에서 혼용'], catch: ['MongoDB 등 구성 요소가 많아 Open WebUI보다 설치가 무거움'],
    checked: '2026-11'
  },
  {
    id: 'lobechat', name: 'LobeChat', url: 'https://lobehub.com/', group: 'webui',
    summary: '플러그인과 에이전트 마켓을 갖춘 세련된 UI의 채팅 프레임워크',
    description: '깔끔한 디자인과 PWA 지원, 에이전트·플러그인 마켓이 특징인 채팅 UI입니다. Ollama와 다수 클라우드 제공자를 지원하며 Docker나 Vercel로 직접 배포할 수 있습니다.',
    pricing: 'open-source', tags: ['웹 UI', '플러그인', 'PWA', 'Docker'],
    specs: [{ label: '설치', value: 'Docker · Vercel' }, { label: '백엔드', value: 'Ollama · 다수 클라우드 API' }, { label: '기능', value: '에이전트 · 플러그인 · PWA' }, { label: '라이선스', value: 'LobeHub 커뮤니티 라이선스 (Apache-2.0 기반 수정판)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Docker', 'Web'], openSource: true, license: 'LobeHub 커뮤니티 라이선스',
    pros: ['모바일에서도 쓰기 좋은 디자인', '에이전트 템플릿이 풍부'], catch: ['라이선스에 상용 이용 조건이 붙어 있어 사업적 사용 전 확인이 필요'],
    checked: '2026-11'
  },

  /* ===== 오픈 모델 ===== */
  {
    id: 'qwen3-8', name: 'Qwen3.8 (27B)', url: 'https://huggingface.co/Qwen/Qwen3.8-27B', group: 'model',
    summary: '24GB급 GPU 한 장에 맞는 2026년 하반기 로컬 최상위 범용 모델',
    description: '알리바바 Qwen팀이 2026년 8월 공개한 27B 덴스 멀티모달 모델로, 코딩·에이전트 작업에서 단일 소비자 GPU 기준 최상위권으로 평가됩니다. 같은 세대의 초대형 모델은 별도 라이선스이니 27B만 Apache-2.0임에 유의하세요.',
    pricing: 'open-source', tags: ['LLM', '멀티모달', '코딩', '에이전트'],
    specs: [{ label: '파라미터', value: '27B (덴스)' }, { label: '컨텍스트', value: '256K (Ollama 태그 기준)' }, { label: '4비트 용량', value: '약 18 GB (VRAM 24GB 권장)' }, { label: '라이선스', value: 'Apache-2.0' }, { label: '입력', value: '텍스트 · 이미지' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['24GB GPU·32GB 맥 한 대로 쓸 만한 성능', 'Apache-2.0으로 상업 사용 가능'], catch: ['VRAM 16GB 이하에서는 CPU 오프로딩으로 느려짐', '벤치마크 수치는 출처마다 달라 직접 써보고 판단하는 것이 좋음'],
    setup: [{ text: 'Ollama로 실행', code: 'ollama run qwen3.8:27b' }],
    links: [{ label: 'Ollama 라이브러리', url: 'https://ollama.com/library/qwen3.8' }], featured: true, checked: '2026-11'
  },
  {
    id: 'gemma-4', name: 'Gemma 4', url: 'https://ai.google.dev/gemma', group: 'model',
    summary: '2B~31B까지 폭넓은 크기, 처음으로 Apache-2.0이 된 구글 모델',
    description: '구글 DeepMind가 2026년 4월 공개한 오픈 모델로, 이전 세대의 커스텀 라이선스에서 Apache-2.0으로 바뀌었습니다. 소형 E2B·E4B부터 12B, 26B MoE(활성 3.8B), 31B 덴스까지 있어 노트북부터 24GB GPU까지 맞는 크기를 고를 수 있고 이미지 입력을 지원합니다.',
    pricing: 'open-source', tags: ['LLM', '멀티모달', '경량', '다국어'],
    specs: [{ label: '크기', value: 'E2B · E4B · 12B · 26B(MoE) · 31B' }, { label: '컨텍스트', value: '128K(소형) · 256K(12B 이상)' }, { label: '4비트 용량', value: '12B 약 8 GB · 26B 약 16~19 GB · 31B 약 19~20 GB' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['8GB급 GPU·노트북부터 선택지가 많음', '26B MoE는 활성 파라미터가 작아 속도가 빠름'], catch: ['한국어 품질은 크기에 따라 편차가 있어 소형 모델은 기대치를 낮추는 편이 좋음'],
    setup: [{ text: '12B 실행 (VRAM 약 8GB)', code: 'ollama run gemma4:12b' }],
    links: [{ label: 'Ollama 라이브러리', url: 'https://ollama.com/library/gemma4' }], checked: '2026-11'
  },
  {
    id: 'gpt-oss', name: 'gpt-oss', url: 'https://openai.com/index/introducing-gpt-oss/', group: 'model',
    summary: 'OpenAI의 오픈 웨이트, 20B는 16GB 메모리에서 추론형으로 동작',
    description: 'OpenAI가 공개한 Apache-2.0 MoE 추론 모델로, MXFP4 양자화 상태로 배포되어 별도 양자화 없이 바로 쓰입니다. 20b는 16GB 메모리, 120b는 80GB GPU 한 장에 맞습니다. 추론 강도를 조절할 수 있습니다.',
    pricing: 'open-source', tags: ['LLM', '추론', '에이전트', 'MoE'],
    specs: [{ label: '크기', value: '20B (활성 3.6B) · 120B' }, { label: '컨텍스트', value: '128K' }, { label: '용량', value: '20b 약 14 GB · 120b 약 65 GB' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['16GB 환경에서 추론 모델을 쓸 수 있는 몇 안 되는 선택지', '도구 호출·구조화 출력 지원'], catch: ['텍스트 전용이며 이미지 입력은 불가', '출시된 지 시간이 지나 최신 Qwen·Gemma 대비 성능 우위는 줄어듦'],
    setup: [{ text: '20b 실행', code: 'ollama run gpt-oss:20b' }],
    links: [{ label: 'Ollama 라이브러리', url: 'https://ollama.com/library/gpt-oss' }], checked: '2026-11'
  },
  {
    id: 'ministral-3', name: 'Ministral 3', url: 'https://mistral.ai/', group: 'model',
    summary: '3B·8B·14B 소형 라인, 노트북에서 돌리는 Apache-2.0 비전 모델',
    description: 'Mistral의 소형 오픈 모델 시리즈로 3B, 8B, 14B가 Ollama에 올라와 있습니다. 모두 이미지 입력과 256K 컨텍스트를 지원하며 Apache-2.0입니다. 대형 Mistral Large 4는 Ollama에서 클라우드 태그로만 제공됩니다.',
    pricing: 'open-source', tags: ['LLM', '멀티모달', '경량', '다국어'],
    specs: [{ label: '크기', value: '3B · 8B · 14B' }, { label: '컨텍스트', value: '256K' }, { label: '4비트 용량', value: '3B 약 3 GB · 8B 약 6 GB · 14B 약 9 GB' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['8GB 이하 환경에서도 비전 입력까지 가능', '유럽어 중심으로 균형 잡힌 소형 모델'], catch: ['Ollama 최신 버전이 필요하며 구버전에서는 실행되지 않을 수 있음', '한국어 성능은 Qwen·Gemma 대비 약한 편일 수 있음'],
    setup: [{ text: '8B 실행', code: 'ollama run ministral-3:8b' }],
    links: [{ label: 'Ollama 라이브러리', url: 'https://ollama.com/library/ministral-3' }], checked: '2026-11'
  },
  {
    id: 'deepseek-v4-flash', name: 'DeepSeek V4 Flash', url: 'https://huggingface.co/deepseek-ai', group: 'model',
    summary: '284B MoE에 1M 컨텍스트, 고급 워크스테이션용 MIT 모델',
    description: 'DeepSeek이 2026년 4월 공개한 MoE 모델로 모델 카드 기준 총 284B 중 활성 13B만 사용하며 MIT 라이선스입니다. 모델 카드에 "preview" 버전으로 표기되어 있습니다. Unsloth의 UD-Q4_K_XL GGUF가 약 155GB(파일 5개)라 대용량 RAM의 맥 스튜디오·워크스테이션급 환경이 전제입니다. Ollama 공식 라이브러리 페이지에는 로컬 실행용 태그가 노출되지 않습니다.',
    pricing: 'open-source', tags: ['LLM', 'MoE', '추론', '장문 컨텍스트'],
    specs: [{ label: '파라미터', value: '284B (활성 13B)' }, { label: '컨텍스트', value: '1M' }, { label: '4비트 용량', value: '약 155 GB (Unsloth UD-Q4_K_XL GGUF)' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'macOS'], openSource: true, license: 'MIT',
    pros: ['활성 파라미터가 작아 대용량 메모리만 있으면 속도는 의외로 나옴', '1M 컨텍스트와 MIT 라이선스'], catch: ['일반 PC로는 불가능하며 약 155GB 이상의 RAM·VRAM이 필요', '로컬 실행은 Unsloth 등 커뮤니티 GGUF에 의존하며 Ollama 공식 태그는 없음'],
    setup: [{ text: 'Unsloth GGUF를 Ollama로 직접 실행(대용량 메모리 필요)', code: 'ollama run hf.co/unsloth/DeepSeek-V4-Flash-GGUF:UD-Q4_K_XL' }],
    checked: '2026-11'
  },
  {
    id: 'glm-5-3-flash', name: 'GLM-5.3 Flash', url: 'https://huggingface.co/zai-org', group: 'model',
    summary: 'Z.ai의 MIT 라이선스 MoE, 320B에 활성 18B',
    description: 'Z.ai(智谱)의 GLM-5 시리즈 첫 네이티브 멀티모달 MoE 모델로 모델 카드 기준 총 320B, 활성 18B이며 MIT 라이선스입니다. config상 최대 컨텍스트는 1M입니다. 코딩·에이전트 용도로 쓰이지만 Unsloth UD-Q4_K_XL GGUF가 약 200GB라 개인 PC보다는 서버급 환경 대상입니다. Ollama에는 `:cloud` 태그만 있습니다.',
    pricing: 'open-source', tags: ['LLM', 'MoE', '코딩', '에이전트'],
    specs: [{ label: '파라미터', value: '320B (활성 18B)' }, { label: '컨텍스트', value: '1M' }, { label: '4비트 용량', value: '약 200 GB (Unsloth UD-Q4_K_XL GGUF)' }, { label: '입력', value: '텍스트 · 이미지' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux'], openSource: true, license: 'MIT',
    pros: ['MIT로 상용 이용 제약이 거의 없음', '대형 MoE 중에서는 활성 파라미터가 작은 편', '이미지 입력까지 지원하는 멀티모달'], catch: ['4비트에서도 약 200GB라 일반 환경에서는 로컬 실행이 비현실적', 'Ollama `:cloud` 태그는 로컬이 아니라 Ollama 클라우드 실행임'],
    links: [{ label: 'Ollama 라이브러리', url: 'https://ollama.com/library/glm-5.3-flash' }], checked: '2026-11'
  },

  /* ===== 이미지·음성 ===== */
  {
    id: 'comfyui', name: 'ComfyUI', url: 'https://www.comfy.org/', group: 'media',
    summary: '노드 기반으로 이미지·영상 생성 파이프라인을 짜는 사실상 표준',
    description: '이미지·영상 생성 모델을 노드 그래프로 연결해 쓰는 로컬 도구입니다. 새 오픈 모델이 나오면 가장 먼저 지원되는 경우가 많고, 커스텀 노드 생태계가 방대합니다. Windows용 데스크톱 앱도 제공합니다.',
    pricing: 'open-source', tags: ['이미지 생성', '노드', '영상', 'GUI'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: 'GPU 백엔드', value: 'CUDA · ROCm · Metal · Intel' }, { label: '지원', value: 'SDXL · FLUX 계열 · 영상 모델 등' }, { label: '라이선스', value: 'GPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['신규 모델 지원이 빠르고 워크플로를 공유·재현하기 쉬움', '낮은 VRAM에서도 오프로딩 옵션'], catch: ['노드 UI는 입문자에게 학습 곡선이 높음', '커스텀 노드는 서드파티라 보안·호환성 확인이 필요'],
    checked: '2026-11'
  },
  {
    id: 'sd-webui-forge', name: 'Stable Diffusion WebUI Forge', url: 'https://github.com/lllyasviel/stable-diffusion-webui-forge', group: 'media',
    summary: 'AUTOMATIC1111과 비슷한 UI에 메모리 효율을 높인 포크',
    description: 'A1111 스타일의 익숙한 탭형 UI를 유지하면서 VRAM 사용과 속도를 개선한 포크입니다. SDXL과 FLUX 계열을 지원하며 확장 기능 호환성이 높아 A1111 사용자의 이동이 쉽습니다.',
    pricing: 'open-source', tags: ['이미지 생성', 'GUI', 'Stable Diffusion', '웹 UI'],
    specs: [{ label: 'OS', value: 'Windows · Linux' }, { label: 'GPU 백엔드', value: 'CUDA 중심' }, { label: '라이선스', value: 'AGPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'Linux', 'Web'], openSource: true, license: 'AGPL-3.0',
    pros: ['A1111 사용자에게 익숙한 UI', '저VRAM에서 비교적 효율적'], catch: ['업데이트 주기가 불규칙해 최신 모델 지원은 ComfyUI보다 늦을 수 있음'],
    checked: '2026-11'
  },
  {
    id: 'invokeai', name: 'InvokeAI', url: 'https://invoke.ai/', group: 'media',
    summary: '캔버스 편집 중심의 깔끔한 이미지 생성 도구',
    description: '인페인팅·아웃페인팅과 레이어 기반 통합 캔버스에 강점이 있는 이미지 생성 도구입니다. 로컬 설치형 오픈소스(Community Edition)가 있으며 노드 워크플로도 지원합니다.',
    pricing: 'open-source', tags: ['이미지 생성', '캔버스', 'GUI', '인페인팅'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: 'GPU 백엔드', value: 'CUDA · ROCm · Metal' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Docker'], openSource: true, license: 'Apache-2.0',
    pros: ['캔버스 기반 편집 UX가 가장 직관적', '설치 관리용 런처 제공'], catch: ['신규 모델 지원은 ComfyUI보다 늦음', '공식 사이트는 유료 호스팅 서비스도 함께 홍보하므로 로컬 Community Edition을 구분해서 받아야 함'],
    checked: '2026-11'
  },
  {
    id: 'flux2', name: 'FLUX.2 [klein] / [dev]', url: 'https://bfl.ai/', group: 'media',
    summary: 'ComfyUI·Forge에서 쓰는 대표적 오픈 웨이트 이미지 생성·편집 모델',
    description: 'Black Forest Labs의 FLUX.2 세대 오픈 웨이트 모델로, 2025년 11월 32B 규모의 dev, 2026년 1월 경량 klein(4B·9B)이 공개되었습니다. klein 4B는 Apache-2.0이고 dev와 klein 9B는 비상업 라이선스입니다. 이미지 생성과 참조 이미지 편집을 한 모델에서 지원하며, 이전 세대인 FLUX.1(schnell은 Apache-2.0, dev는 비상업)도 여전히 널리 쓰입니다.',
    pricing: 'open-source', tags: ['이미지 생성', '이미지 편집', '모델', 'ComfyUI'],
    specs: [{ label: '크기', value: 'klein 4B · 9B / dev 32B' }, { label: '라이선스', value: 'klein 4B Apache-2.0 · dev·klein 9B 비상업' }, { label: 'klein 4B VRAM', value: '약 8 GB 이상 (공식 안내)' }, { label: '실행', value: 'ComfyUI · Forge 등' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'Linux'], openSource: false,
    pros: ['klein 4B는 Apache-2.0이고 일반 소비자 GPU에서 빠르게 동작', '텍스트-이미지 생성과 다중 참조 편집을 한 모델에서 지원'], catch: ['dev와 klein 9B는 상업적 사용이 제한되므로 쓰기 전에 라이선스 조건을 먼저 읽어야 함', 'dev(32B)는 VRAM 요구가 커서 양자화 버전을 쓰는 것이 일반적임'],
    checked: '2026-11'
  },
  {
    id: 'whisper-cpp', name: 'whisper.cpp / faster-whisper', url: 'https://github.com/ggml-org/whisper.cpp', group: 'media',
    summary: 'OpenAI Whisper를 로컬에서 빠르게 돌리는 두 가지 대표 구현',
    description: 'whisper.cpp는 C/C++로 CPU·Metal·CUDA에서 가볍게 동작하는 구현이고, faster-whisper는 CTranslate2 기반으로 NVIDIA GPU에서 빠르게 동작하는 Python 구현입니다. 한국어 음성 인식과 자막 생성 등을 오프라인으로 처리할 수 있습니다. 모델은 MIT 라이선스의 large-v3-turbo(약 809M 파라미터, 한국어 포함 다국어)가 속도와 정확도의 균형이 좋아 흔히 쓰입니다.',
    pricing: 'open-source', tags: ['음성 인식', 'STT', '자막', 'CLI'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: 'GPU 백엔드', value: 'CUDA · Metal · Vulkan (whisper.cpp)' }, { label: '추천 모델', value: 'large-v3-turbo (약 809M, MIT)' }, { label: '라이선스', value: 'MIT (두 프로젝트 모두)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'CLI'], openSource: true, license: 'MIT',
    pros: ['완전 오프라인 음성 인식', '한국어 포함 다국어 지원'], catch: ['large 모델은 정확하지만 느리며 환각(없는 문장 생성)이 나올 수 있음'],
    setup: [{ text: 'faster-whisper 설치', code: 'pip install faster-whisper' }],
    links: [{ label: 'faster-whisper', url: 'https://github.com/SYSTRAN/faster-whisper' }], checked: '2026-11'
  },
  {
    id: 'kokoro-tts', name: 'Kokoro TTS', url: 'https://huggingface.co/hexgrad/Kokoro-82M', group: 'media',
    summary: '82M 경량 CPU 실시간 TTS, 단 한국어는 미지원',
    description: '파라미터 82M의 경량 음성 합성 모델로 Apache-2.0 라이선스입니다. 노트북 CPU에서도 빠르게 동작하며 영어 품질이 특히 좋습니다. v1.0은 영어(미국·영국), 일본어, 중국어, 스페인어, 프랑스어, 힌디어, 이탈리아어, 브라질 포르투갈어의 8개 언어·54개 음성을 제공하며 한국어는 포함되지 않습니다.',
    pricing: 'open-source', tags: ['TTS', '음성 합성', '경량', 'CPU'],
    specs: [{ label: '크기', value: '82M 파라미터' }, { label: '실행', value: 'CPU로 충분' }, { label: '지원 언어', value: '8개 (한국어 없음)' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'CLI'], openSource: true, license: 'Apache-2.0',
    pros: ['크기 대비 음질이 매우 좋음', 'GPU 없이 실시간에 가까운 속도'], catch: ['한국어 음성이 없어 한국어 낭독 용도로는 쓸 수 없음. 한국어는 Piper의 kss 음성 등을 고려해야 함', '영어 외 언어는 음성 수가 적고 품질 편차가 큼'],
    checked: '2026-11'
  }
]);
