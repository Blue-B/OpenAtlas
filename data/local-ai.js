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

  {
    id: 'exllamav3-tabbyapi', name: 'ExLlamaV3 + TabbyAPI', url: 'https://github.com/turboderp-org/exllamav3', group: 'engine',
    summary: 'NVIDIA GPU 한 장에서 EXL3 저비트 양자화로 큰 모델을 돌리는 엔진',
    description: 'ExLlamaV3는 일반 소비자용 GPU에서 LLM을 돌리는 추론 라이브러리로, QTIP 기반의 EXL3 양자화와 텐서·전문가 병렬, MoE용 CPU 오프로딩을 지원합니다. OpenAI 호환 API 서버는 공식 백엔드인 TabbyAPI가 맡습니다.',
    pricing: 'open-source', tags: ['LLM', '양자화', 'NVIDIA', 'OpenAI 호환'],
    specs: [{ label: 'GPU 백엔드', value: 'CUDA (PyTorch CUDA 12.4 이상)' }, { label: '양자화', value: 'EXL3 (2~8비트) + 캐시 양자화' }, { label: 'API 서버', value: 'TabbyAPI (OpenAI 호환)' }, { label: '라이선스', value: 'ExLlamaV3 MIT · TabbyAPI AGPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'Linux', 'Docker', 'CLI'], openSource: true, license: 'MIT / AGPL-3.0',
    pros: ['같은 VRAM에서 저비트로도 품질 손실이 적게 양자화된 모델을 쓸 수 있음', '연속 배칭·추측 디코딩·멀티모달 지원'],
    catch: ['NVIDIA CUDA 전용이라 AMD·맥에서는 쓸 수 없음', 'TabbyAPI는 저장소에서 취미 프로젝트이며 프로덕션 서버용이 아니라고 밝히고 롤링 릴리스라 설정이 바뀔 수 있음'],
    setup: [{ text: 'ExLlamaV3 설치 (PyTorch는 먼저 설치)', code: 'pip install exllamav3' }, { text: 'TabbyAPI 설치와 모델 로드는 TabbyAPI 위키의 Getting Started를 따릅니다' }],
    links: [{ label: 'TabbyAPI', url: 'https://github.com/theroyallab/tabbyAPI' }], checked: '2026-11'
  },
  {
    id: 'lemonade', name: 'Lemonade', url: 'https://github.com/lemonade-sdk/lemonade', group: 'engine',
    summary: 'AMD Ryzen AI NPU·Radeon GPU까지 쓰는 OpenAI 호환 로컬 AI 서버',
    description: 'AMD 엔지니어가 최적화에 참여한 커뮤니티 프로젝트로, 채팅·코딩·음성·이미지 생성을 한 서버에서 처리합니다. GGUF, FLM, ONNX 모델을 CPU·GPU·NPU에서 돌리며 OpenAI·Anthropic·Ollama 호환 API를 제공합니다. 모바일(iOS·Android) 클라이언트 앱도 있습니다.',
    pricing: 'open-source', tags: ['LLM', 'AMD', 'NPU', 'OpenAI 호환'],
    specs: [{ label: 'OS', value: 'Windows 11 · Linux · macOS · Docker' }, { label: '하드웨어', value: 'Ryzen AI NPU · Radeon · CPU' }, { label: '모델 포맷', value: 'GGUF · FLM · ONNX' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Docker', 'CLI'], openSource: true, license: 'Apache-2.0',
    pros: ['Ryzen AI NPU·Radeon을 겨냥한 최적화가 들어간 서버', 'LLM·Whisper·이미지 생성을 한 곳에서 관리'],
    catch: ['NPU 가속은 Ryzen AI 계열 하드웨어에서만 의미가 있음', '지원 모델과 백엔드가 빠르게 바뀌어 문서의 모델명이 달라질 수 있음'],
    setup: [{ text: '설치 후 모델 실행 (README 예시)', code: 'lemonade run Gemma-4-E2B-it-GGUF' }],
    checked: '2026-11'
  },
  {
    id: 'mistral-rs', name: 'mistral.rs', url: 'https://github.com/EricLBuehler/mistral.rs', group: 'engine',
    summary: 'Rust로 만든 멀티모달 추론 엔진, OpenAI·Anthropic API 동시 제공',
    description: 'Rust 기반 추론 엔진으로 텍스트·이미지·영상·음성 모델을 실행하고, ISQ(실행 시 양자화)와 페이지드 어텐션을 지원합니다. `mistralrs serve`로 OpenAI 호환 API와 Anthropic Messages 호환 엔드포인트를 함께 띄울 수 있고 Python·Rust SDK도 제공합니다.',
    pricing: 'open-source', tags: ['LLM', 'Rust', '멀티모달', 'OpenAI 호환'],
    specs: [{ label: 'GPU 백엔드', value: 'CUDA · Metal · CPU' }, { label: 'API', value: 'OpenAI 호환 + Anthropic Messages' }, { label: '기능', value: 'ISQ · 페이지드 어텐션 · GGUF' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'CLI'], openSource: true, license: 'MIT',
    pros: ['이미지·영상·음성 입력 모델을 한 엔진에서 처리', '에이전트용 웹 검색·코드 실행 런타임 내장'],
    catch: ['llama.cpp·Ollama에 비해 사용자와 자료가 적음', '릴리스마다 메모리 관련 옵션이 바뀌는 경우가 있어 업그레이드 가이드를 읽어야 함'],
    links: [{ label: '문서', url: 'https://docs.mistralrs.dev/' }], checked: '2026-11'
  },
  {
    id: 'unsloth', name: 'Unsloth', url: 'https://unsloth.ai/', group: 'engine',
    summary: '적은 VRAM으로 파인튜닝하고 GGUF로 내보내는 데스크톱 앱',
    description: '모델 실행과 학습을 한 앱에서 하는 Unsloth Studio(Windows·macOS·Linux)와 파인튜닝 라이브러리입니다. LoRA·QLoRA·강화학습을 지원하며 학습 결과를 GGUF 등으로 내보내 Ollama·llama.cpp에서 바로 쓸 수 있습니다. 이 목록의 많은 모델이 Unsloth가 양자화한 GGUF로 배포됩니다.',
    pricing: 'open-source', tags: ['파인튜닝', 'LoRA', 'GGUF', 'GUI'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: '학습 성능', value: '2배 빠르고 VRAM 70% 절감 (개발사 주장)' }, { label: '내보내기', value: 'GGUF · FP8 등' }, { label: '라이선스', value: 'Apache-2.0 + Studio AGPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'CLI'], openSource: true, license: 'Apache-2.0 / AGPL-3.0',
    pros: ['무료 Colab 노트북으로도 소형 모델 파인튜닝 가능', '학습부터 GGUF 변환까지 한 흐름'],
    catch: ['속도·VRAM 절감 수치는 개발사 벤치마크 기준임', '저장소에 Apache-2.0 LICENSE와 studio/LICENSE.AGPL-3.0이 함께 있으므로 사내 배포 전 적용 범위를 읽어야 함'],
    setup: [{ text: 'macOS·Linux·WSL 설치 스크립트', code: 'curl -fsSL https://unsloth.ai/install.sh | sh' }],
    links: [{ label: 'GitHub', url: 'https://github.com/unslothai/unsloth' }], checked: '2026-11'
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

  {
    id: 'page-assist', name: 'Page Assist', url: 'https://github.com/n4ze3m/page-assist', group: 'app',
    summary: '브라우저 사이드바에서 로컬 모델에게 현재 페이지를 묻는 확장',
    description: 'Chrome·Brave·Edge·Firefox용 오픈소스 확장으로, 어떤 웹페이지에서든 사이드바나 웹 UI로 로컬 모델과 대화합니다. Ollama와 OpenAI 호환 엔드포인트(LM Studio, llamafile 등)를 연결할 수 있습니다.',
    pricing: 'open-source', tags: ['브라우저 확장', 'Ollama', '채팅', '사이드바'],
    specs: [{ label: '브라우저', value: 'Chrome · Brave · Edge · Firefox' }, { label: '백엔드', value: 'Ollama · OpenAI 호환' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Windows', 'macOS', 'Linux'], openSource: true, license: 'MIT',
    pros: ['별도 서버 UI 없이 보던 페이지 위에서 바로 질문', '웹스토어에서 한 번에 설치'],
    catch: ['모델 자체는 Ollama 등 별도 백엔드가 필요함', '브라우저 확장이라 작은 화면 위 사이드바 중심이며 서버형 다중 사용자 기능은 없음'],
    checked: '2026-11'
  },
  {
    id: 'cherry-studio', name: 'Cherry Studio', url: 'https://github.com/CherryHQ/cherry-studio', group: 'app',
    summary: '여러 모델·에이전트·지식베이스를 묶은 AGPL 데스크톱 AI 작업대',
    description: 'OpenAI·Anthropic·Gemini 같은 클라우드 모델과 Ollama·LM Studio 로컬 모델을 한 앱에서 쓰는 데스크톱 클라이언트입니다. 에이전트, 지식베이스, MCP·Skills 확장, 예약 작업을 지원하며 iOS·Android 앱도 있습니다.',
    pricing: 'open-source', tags: ['GUI', '에이전트', 'MCP', 'RAG'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux (+ iOS · Android)' }, { label: '로컬 연동', value: 'Ollama · LM Studio' }, { label: '기능', value: '에이전트 · 지식베이스 · MCP' }, { label: '라이선스', value: 'AGPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: true, license: 'AGPL-3.0',
    pros: ['클라우드와 로컬 모델을 한 화면에서 비교·전환', '에이전트·지식베이스·MCP를 한 앱에서 설정'],
    catch: ['AGPL-3.0이라 제품에 내장해 배포하려면 소스 공개 의무가 생기며 예외는 개발사와 별도 상업 라이선스로 협의해야 함', '앱 자체는 모델을 실행하지 않아 로컬 백엔드를 따로 설치해야 함'],
    checked: '2026-11'
  },
  {
    id: 'pocketpal-ai', name: 'PocketPal AI', url: 'https://github.com/a-ghorbani/pocketpal-ai', group: 'app',
    summary: '스마트폰 안에서 GGUF 모델을 오프라인으로 돌리는 앱',
    description: 'iOS·Android에서 GGUF 모델을 기기 안에서 실행하는 오픈소스 앱입니다. Hugging Face에서 모델을 검색해 내려받고, whisper.cpp 기반 음성 입력도 지원합니다. CPU, GPU(iOS Metal·Android OpenCL), Qualcomm Hexagon NPU 경로를 쓰고 계정이 필요 없습니다.',
    pricing: 'freemium', tags: ['모바일', '오프라인', 'GGUF', '온디바이스'],
    specs: [{ label: 'OS', value: 'iOS · Android' }, { label: '모델', value: 'GGUF (Hugging Face에서 검색)' }, { label: '가속', value: 'Metal · OpenCL · Hexagon NPU' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['iOS', 'Android'], openSource: true, license: 'MIT',
    pros: ['계정·클라우드 없이 폰에서 완전 오프라인 동작', '앱 안에서 모델 검색과 다운로드'],
    catch: ['스토어 빌드는 핸즈프리 음성과 로컬 API 서버를 여는 일회성 유료 PocketPal Plus가 있음(소스 빌드에는 포함)', '폰 메모리 한계로 쓸 만한 모델은 수 B 규모 이하이며 발열·배터리 소모가 큼'],
    checked: '2026-11'
  },
  {
    id: 'opencode', name: 'OpenCode', url: 'https://opencode.ai/', group: 'app',
    summary: '터미널·데스크톱에서 쓰는 MIT 오픈소스 코딩 에이전트',
    description: '터미널, 데스크톱 앱에서 동작하는 오픈소스 코딩 에이전트로 전체 권한의 build 에이전트와 읽기 전용 plan 에이전트를 Tab 키로 전환합니다. 여러 모델 제공자를 설정할 수 있으며 Unsloth 문서도 로컬 모델 연결 대상으로 `unsloth start opencode`를 제공합니다.',
    pricing: 'open-source', tags: ['코딩 에이전트', 'CLI', '터미널', 'MIT'],
    specs: [{ label: 'OS', value: 'macOS · Linux · Windows' }, { label: '형태', value: '터미널(TUI) · 데스크톱 앱' }, { label: '설치', value: 'curl 스크립트 · Homebrew · npm' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['macOS', 'Linux', 'Windows', 'CLI'], openSource: true, license: 'MIT',
    pros: ['모델 제공자에 묶이지 않아 로컬 모델로도 쓸 수 있음', '읽기 전용 plan 모드로 변경 전 계획부터 검토'],
    catch: ['코딩 에이전트는 도구 호출을 많이 하므로 작은 로컬 모델에서는 품질이 크게 떨어질 수 있음', '저장소가 sst에서 anomalyco 조직으로 옮겨졌고 설치 안내가 자주 바뀜'],
    setup: [{ text: '설치 (README 기준)', code: 'curl -fsSL https://opencode.ai/v2/install | bash' }],
    checked: '2026-11'
  },
  {
    id: 'cline', name: 'Cline', url: 'https://github.com/cline/cline', group: 'app',
    summary: 'VS Code·터미널 코딩 에이전트, Ollama·LM Studio 로컬 모델 연결',
    description: 'IDE, 터미널(CLI), 데스크톱에서 쓰는 Apache-2.0 오픈소스 코딩 에이전트입니다. README가 Ollama와 LM Studio를 로컬 모델 연결 대상으로 안내하며, CLI는 CI/CD용 헤드리스 실행도 지원합니다.',
    pricing: 'open-source', tags: ['코딩 에이전트', 'VS Code', 'CLI', 'Ollama'],
    specs: [{ label: '형태', value: 'VS Code 확장 · CLI · 데스크톱' }, { label: '로컬 연동', value: 'Ollama · LM Studio' }, { label: 'CLI 설치', value: 'npm i -g cline' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'CLI'], openSource: true, license: 'Apache-2.0',
    pros: ['IDE 안에서 파일 편집·명령 실행을 승인하며 진행', '로컬 모델과 클라우드 모델을 같은 UI에서 선택'],
    catch: ['작은 로컬 모델은 긴 도구 호출 흐름에서 자주 실패하므로 컨텍스트가 큰 모델이 필요함', '개발사의 유료 제공자 연동도 함께 홍보되므로 로컬 모델 설정을 직접 골라야 함'],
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
    pros: ['모바일에서도 쓰기 좋은 디자인', '에이전트 템플릿이 풍부'], catch: ['라이선스에 상용 이용 조건이 붙어 있어 사업적 사용 전 약관을 읽어야 함'],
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

  {
    id: 'exaone-4-5', name: 'EXAONE 4.5', url: 'https://huggingface.co/LGAI-EXAONE/EXAONE-4.5-33B', group: 'model',
    summary: 'LG AI연구원의 한국어 강한 33B 비전 모델, 비상업 라이선스',
    description: 'LG AI연구원이 2026년 4월 공개한 첫 오픈 웨이트 비전 언어 모델로 33B(언어 모델 31.7B + 비전 인코더 1.29B)입니다. 한국어·영어·스페인어·독일어·일본어·베트남어를 지원하고 한국어 문맥 추론과 문서 이해에 강점이 있다고 소개됩니다. 공식 GGUF가 있어 llama.cpp로 바로 돌릴 수 있습니다. 같은 계열의 K-EXAONE 2.0(750B, 활성 37B)은 Apache-2.0이지만 소비자 PC용은 아닙니다.',
    pricing: 'open-source', tags: ['LLM', '한국어', '멀티모달', 'GGUF'],
    specs: [{ label: '파라미터', value: '33B (덴스, 비전 포함)' }, { label: '컨텍스트', value: '262,144 토큰' }, { label: 'Q4_K_M 용량', value: '약 20 GB (공식 GGUF)' }, { label: '라이선스', value: 'EXAONE AI Model License 1.2 NC (비상업)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: false,
    pros: ['한국어 성능을 앞세운 국내 대기업 모델', '공식 GGUF(Q4~Q8)와 llama.cpp 지원'],
    catch: ['라이선스가 비상업용(NC)이라 상업적 사용과 외부 배포가 금지되며 연구·개인 용도에 한함', '이미지 입력에는 mmproj 파일이 따로 필요하고 llama.cpp b9453 이상이 필요함'],
    setup: [{ text: 'llama.cpp로 공식 GGUF 실행 (Q4_K_M)', code: 'llama-server -hf LGAI-EXAONE/EXAONE-4.5-33B-GGUF:Q4_K_M' }],
    links: [{ label: '공식 GGUF', url: 'https://huggingface.co/LGAI-EXAONE/EXAONE-4.5-33B-GGUF' }, { label: 'Ollama의 이전 세대 exaone3.5', url: 'https://ollama.com/library/exaone3.5' }], checked: '2026-11'
  },
  {
    id: 'hyperclova-x-seed', name: 'HyperCLOVA X SEED', url: 'https://huggingface.co/naver-hyperclovax', group: 'model',
    summary: '네이버의 한국어 특화 오픈 모델, 32B Think은 이미지·영상 입력',
    description: '네이버가 공개한 HyperCLOVA X SEED 시리즈로, 2025년 12월 공개된 SEED 32B Think(덴스 32B, 컨텍스트 128K)은 텍스트·이미지·영상을 입력받는 추론형 비전 언어 모델입니다. 한국어 지식·수능 수학 풀이 등을 강조하며 8B 옴니 모델과 14B Think 등 작은 크기도 올라와 있습니다.',
    pricing: 'open-source', tags: ['LLM', '한국어', '멀티모달', '추론'],
    specs: [{ label: '파라미터', value: '32B Think · 14B Think · 8B Omni 등' }, { label: '컨텍스트', value: '128K (32B Think)' }, { label: '공식 추론 환경', value: 'A100 80GB 4장 (OmniServe)' }, { label: '라이선스', value: 'HyperCLOVA X SEED 라이선스 (비OSI)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Docker'], openSource: false,
    pros: ['한국어와 한국 문화·시험 문제에 맞춘 모델', '라이선스가 로열티 없는 사용·수정·배포를 허용하고 일부 조건에만 별도 허가를 요구'],
    catch: ['공식 추론 가이드가 A100 80GB 4장을 요구해 개인 PC용이 아니며 소형 모델이나 커뮤니티 양자화를 써야 함', '라이선스 4조에 따라 월간 활성 사용자 1,000만 명 초과 또는 네이버와 경쟁하는 서비스는 별도 라이선스를 요청해야 함'],
    links: [{ label: 'SEED 32B Think', url: 'https://huggingface.co/naver-hyperclovax/HyperCLOVAX-SEED-Think-32B' }], checked: '2026-11'
  },
  {
    id: 'kanana-2', name: 'Kanana-2', url: 'https://huggingface.co/kakaocorp', group: 'model',
    summary: '카카오의 한국어 소형·MoE 모델, 3B부터 30B-A3B까지',
    description: '카카오가 공개한 Kanana-2 시리즈로, 2026년 7월 공개된 3B·1.3B 소형 모델과 2026년 1월 공개된 30B-A3B(총 30B, 활성 3B) MoE 모델이 있습니다. 한국어·영어·일본어·중국어·태국어·베트남어를 지원하며 새 토크나이저로 한국어 토큰 효율을 이전 세대보다 30% 이상 개선했다고 소개됩니다. 사용자 데이터는 학습에 쓰지 않았다고 밝힙니다.',
    pricing: 'open-source', tags: ['LLM', '한국어', '경량', 'MoE'],
    specs: [{ label: '크기', value: '1.3B · 3B · 30B-A3B (활성 3B)' }, { label: '컨텍스트', value: '32,768 토큰' }, { label: '30B 모델', value: 'instruct · thinking (2601)' }, { label: '라이선스', value: 'Kanana 라이선스 (비OSI)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: false,
    pros: ['3B·1.3B는 노트북에서도 한국어 챗봇으로 쓸 만한 크기', '30B-A3B는 활성 파라미터가 작아 속도 부담이 적음'],
    catch: ['공식 저장소는 Hugging Face 가중치 중심이며 GGUF는 커뮤니티 변환본을 직접 찾아야 함', 'API·클라우드로 제3자에게 재판매하거나 SI·온디바이스 제품에 넣어 판매하려면 카카오의 별도 상업 라이선스가 필요함'],
    links: [{ label: 'Kanana-2 3B instruct', url: 'https://huggingface.co/kakaocorp/kanana-2-3b-instruct' }, { label: 'Kanana-2 30B-A3B thinking', url: 'https://huggingface.co/kakaocorp/kanana-2-30b-a3b-thinking-2601' }], checked: '2026-11'
  },

  /* ===== 이미지·음성 ===== */
  {
    id: 'comfyui', name: 'ComfyUI', url: 'https://www.comfy.org/', group: 'media',
    summary: '노드 기반으로 이미지·영상 생성 파이프라인을 짜는 사실상 표준',
    description: '이미지·영상 생성 모델을 노드 그래프로 연결해 쓰는 로컬 도구입니다. 새 오픈 모델이 나오면 가장 먼저 지원되는 경우가 많고, 커스텀 노드 생태계가 방대합니다. Windows용 데스크톱 앱도 제공합니다.',
    pricing: 'open-source', tags: ['이미지 생성', '노드', '영상', 'GUI'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: 'GPU 백엔드', value: 'CUDA · ROCm · Metal · Intel' }, { label: '지원', value: 'SDXL · FLUX 계열 · 영상 모델 등' }, { label: '라이선스', value: 'GPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['신규 모델 지원이 빠르고 워크플로를 공유·재현하기 쉬움', '낮은 VRAM에서도 오프로딩 옵션'], catch: ['노드 UI는 입문자에게 학습 곡선이 높음', '커스텀 노드는 서드파티라 보안·호환성을 직접 검토해야 함'],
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
  },
  {
    id: 'piper-tts', name: 'Piper', url: 'https://github.com/OHF-Voice/piper1-gpl', group: 'media',
    summary: '라즈베리파이에서도 도는 빠른 로컬 TTS, 한국어 음성 1종 제공',
    description: 'Home Assistant 음성 비서 등에서 쓰이는 빠른 로컬 신경망 TTS 엔진입니다. 개발이 Open Home Foundation의 piper1-gpl 저장소로 옮겨졌고 `pip install piper-tts`로 설치합니다. 공식 음성 목록에 약 60개 언어 190개 음성이 있으며 한국어는 ko_KR-kss-medium 하나뿐입니다.',
    pricing: 'open-source', tags: ['TTS', '음성 합성', 'CPU', 'CLI'],
    specs: [{ label: '설치', value: 'pip install piper-tts' }, { label: '한국어 음성', value: 'ko_KR-kss-medium 1종' }, { label: '실행', value: 'CPU · 라즈베리파이급' }, { label: '라이선스', value: 'GPL-3.0 (엔진) · 음성별 별도' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'CLI'], openSource: true, license: 'GPL-3.0',
    pros: ['GPU 없이 빠르고 가벼운 완전 오프라인 TTS', '웹 서버·Python·C/C++ API 제공'],
    catch: ['예전 MIT 저장소(rhasspy/piper)는 이전되었고 현재는 GPL-3.0이므로 제품 내장 시 조건을 따져야 함', '음성마다 라이선스가 달라 상업 이용 전에 해당 음성의 라이선스를 따로 읽어야 함', '저장소가 메인테이너를 구한다고 공지하고 있음'],
    links: [{ label: '음성 목록', url: 'https://huggingface.co/rhasspy/piper-voices' }], checked: '2026-11'
  },
  {
    id: 'wan-2-2', name: 'Wan2.2', url: 'https://github.com/Wan-Video/Wan2.2', group: 'media',
    summary: 'Apache-2.0으로 풀린 영상 생성 모델, 5B는 RTX 4090급에서 가능',
    description: '알리바바 Wan-AI의 오픈 영상 생성 모델로 T2V·I2V A14B(MoE, 480P·720P)와 TI2V-5B가 있습니다. 5B 모델은 720P 24fps 생성이 가능하며 저장소가 4090 같은 소비자 GPU에서 돌릴 수 있다고 안내합니다. ComfyUI·Diffusers·DiffSynth-Studio 연동이 있습니다.',
    pricing: 'open-source', tags: ['영상 생성', '모델', 'ComfyUI', 'Apache-2.0'],
    specs: [{ label: '모델', value: 'T2V·I2V A14B · TI2V 5B' }, { label: '해상도', value: '480P · 720P (5B는 24fps)' }, { label: 'A14B 단일 GPU', value: 'README 명령은 VRAM 80GB 이상 기준' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['상업 이용 가능한 Apache-2.0 오픈 영상 모델', '5B 모델은 소비자 GPU에서 현실적'],
    catch: ['A14B는 80GB급 GPU나 오프로딩·양자화가 필요함', '영상 생성은 클립 몇 초에 수 분이 걸릴 수 있음'],
    links: [{ label: 'Hugging Face', url: 'https://huggingface.co/Wan-AI' }], checked: '2026-11'
  },
  {
    id: 'swarmui', name: 'SwarmUI', url: 'https://github.com/mcmonkeyprojects/SwarmUI', group: 'media',
    summary: 'ComfyUI를 자동 설치해 초보용 Generate 탭을 얹은 MIT UI',
    description: '쉬운 Generate 탭과 Comfy 워크플로 탭을 함께 제공하는 이미지 생성 UI입니다. 설치 시 ComfyUI를 자동으로 설치해 백엔드로 쓰므로 ComfyUI의 신규 모델 지원을 그대로 누리면서 입문자도 쓸 수 있습니다. 설치 스크립트는 Windows와 Apple Silicon 맥, Linux용이 있습니다.',
    pricing: 'open-source', tags: ['이미지 생성', 'ComfyUI', 'GUI', '웹 UI'],
    specs: [{ label: 'OS', value: 'Windows · Linux · macOS (M 시리즈)' }, { label: '백엔드', value: 'ComfyUI 자동 설치' }, { label: '런타임', value: '.NET 8' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Web'], openSource: true, license: 'MIT',
    pros: ['노드 지식 없이 쓰다가 필요할 때 Comfy 탭으로 확장', '단일 설치 스크립트로 시작'],
    catch: ['내부적으로 GPL-3.0 ComfyUI를 설치하므로 재배포 시 별개 라이선스를 구분해야 함', '맥은 M 시리즈만 지원함'],
    checked: '2026-11'
  }
]);
