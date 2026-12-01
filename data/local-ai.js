OpenAtlas.add('local-ai', [
  /* ===== 엔진·서버 ===== */
  {
    id: 'ollama', name: 'Ollama', url: 'https://ollama.com/', group: 'engine',
    summary: '명령어 한 줄로 모델을 받아 바로 돌리는 로컬 LLM 런타임',
    description: '모델 다운로드부터 실행, REST API 서버까지 한 번에 해 주는 로컬 LLM 런타임이에요. 2026년부터 Apple Silicon에서는 MLX 기반 엔진을 써서 맥에서 훨씬 빨라졌어요. 웹 UI나 앱 대부분이 Ollama를 기본 연동 대상으로 넣어 둬서, 처음 시작할 때 가장 무난해요.',
    pricing: 'open-source', tags: ['LLM', 'CLI', 'OpenAI 호환', 'API'],
    specs: [
      { label: 'OS', value: 'Windows · macOS · Linux' },
      { label: 'GPU 백엔드', value: 'CUDA · ROCm · Metal(MLX) · Vulkan' },
      { label: 'API', value: 'REST + OpenAI 호환 /v1' },
      { label: '라이선스', value: 'MIT' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Docker', 'CLI'], openSource: true, license: 'MIT',
    pros: ['`ollama run 모델명` 한 줄이면 시작해요', '새 모델이 라이브러리에 빨리 올라와요', '거의 모든 로컬 AI 도구가 연동해 줘요'],
    catch: ['일부 최신 대형 모델은 `:cloud` 태그뿐이고, 이건 로컬 실행이 아니에요', '양자화나 샘플링 세부 조절은 llama.cpp보다 제한적이에요'],
    setup: [{ text: '리눅스에서 설치 (Windows·macOS는 설치 파일)', code: 'curl -fsSL https://ollama.com/install.sh | sh' }, { text: '모델 실행', code: 'ollama run gpt-oss:20b' }],
    links: [{ label: '모델 라이브러리', url: 'https://ollama.com/library' }], featured: true, checked: '2026-11'
  },
  {
    id: 'llama-cpp', name: 'llama.cpp', url: 'https://github.com/ggml-org/llama.cpp', group: 'engine',
    summary: 'GGUF 표준 구현, CPU만으로도 돌아가는 추론 엔진',
    description: 'Ollama와 LM Studio가 속에서 쓰는 C/C++ 추론 라이브러리예요. `llama-server`로 OpenAI 호환 API 서버를 띄울 수 있고, CPU와 GPU를 섞어 쓰면 VRAM보다 큰 모델도 돌려요. 옵션을 직접 만지고 싶은 사람한테 맞아요.',
    pricing: 'open-source', tags: ['LLM', 'GGUF', 'CLI', 'OpenAI 호환'],
    specs: [
      { label: 'OS', value: 'Windows · macOS · Linux' },
      { label: 'GPU 백엔드', value: 'CUDA · ROCm · Metal · Vulkan · SYCL' },
      { label: '모델 포맷', value: 'GGUF (2~8비트 양자화)' },
      { label: '라이선스', value: 'MIT' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Docker', 'CLI'], openSource: true, license: 'MIT',
    pros: ['CPU, 구형 GPU, Apple Silicon까지 지원 범위가 넓어요', '새 모델 구조 지원이 빠른 편이에요', '양자화와 서버 옵션을 세밀하게 조절해요'],
    catch: ['옵션이 많아 초보자는 CLI 설정이 번거로워요', '동시 요청이 많으면 vLLM 같은 서빙 엔진보다 약해요'],
    setup: [{ text: '릴리스 바이너리를 받거나 직접 빌드' }, { text: 'Hugging Face의 GGUF를 바로 받아 서버 실행', code: 'llama-server -hf ggml-org/gpt-oss-20b-GGUF' }],
    checked: '2026-11'
  },
  {
    id: 'vllm', name: 'vLLM', url: 'https://github.com/vllm-project/vllm', group: 'engine',
    summary: '여러 명이 동시에 써도 빠른 고처리량 서빙 엔진',
    description: 'PagedAttention과 연속 배칭으로 GPU 처리량을 끌어올리는 서빙 엔진이에요. 사내나 홈랩에서 여러 명이 같이 쓰거나 에이전트를 돌릴 때 알맞고, OpenAI 호환 API 서버가 기본으로 들어 있어요.',
    pricing: 'open-source', tags: ['LLM', '서빙', 'OpenAI 호환', 'GPU'],
    specs: [
      { label: 'OS', value: 'Linux (Docker 권장)' },
      { label: 'GPU 백엔드', value: 'CUDA · ROCm · TPU 등' },
      { label: 'API', value: 'OpenAI 호환 서버' },
      { label: '라이선스', value: 'Apache-2.0' }
    ],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Docker', 'CLI'], openSource: true, license: 'Apache-2.0',
    pros: ['동시 요청이 많아도 처리량이 높아요', '여러 GPU에 대형 모델을 나눠 올릴 수 있어요'],
    catch: ['Linux와 서버급 GPU가 전제라 개인 PC나 맥에는 안 맞아요', 'GGUF보다 원본 가중치나 FP8, AWQ 포맷을 주로 써요'],
    setup: [{ text: '설치', code: 'pip install vllm' }, { text: '서버 실행', code: 'vllm serve openai/gpt-oss-20b' }],
    checked: '2026-11'
  },
  {
    id: 'sglang', name: 'SGLang', url: 'https://github.com/sgl-project/sglang', group: 'engine',
    summary: 'DeepSeek, Qwen 같은 대형 MoE 서빙에 강한 엔진',
    description: 'RadixAttention 기반 프리픽스 캐시와 구조화 출력이 강점인 서빙 프레임워크예요. DeepSeek 계열 같은 대형 MoE를 멀티 GPU로 서빙할 때 많이 쓰고, OpenAI 호환 API도 줘요.',
    pricing: 'open-source', tags: ['LLM', '서빙', 'OpenAI 호환', 'GPU'],
    specs: [{ label: 'OS', value: 'Linux (Docker 권장)' }, { label: 'GPU 백엔드', value: 'CUDA · ROCm 등' }, { label: 'API', value: 'OpenAI 호환 서버' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Docker', 'CLI'], openSource: true, license: 'Apache-2.0',
    pros: ['프리픽스 캐시 덕에 같은 프롬프트를 반복할 때 빨라요', '대형 MoE 서빙 최적화가 활발해요'], catch: ['서버급 GPU가 전제라 개인용으로는 설정이 무거워요'],
    setup: [{ text: '설치', code: 'pip install "sglang[all]"' }, { text: '서버 실행', code: 'python -m sglang.launch_server --model-path Qwen/Qwen3.8-27B' }],
    checked: '2026-11'
  },
  {
    id: 'mlx-lm', name: 'MLX / mlx-lm', url: 'https://github.com/ml-explore/mlx-lm', group: 'engine',
    summary: 'Apple Silicon 맥에 맞춘 Apple 공식 LLM 도구',
    description: 'Apple의 MLX 프레임워크 위에서 LLM을 돌리고 양자화하고 파인튜닝하는 Python 패키지예요. 맥에서 빠른 축에 들고, LoRA 파인튜닝과 OpenAI 호환 서버도 지원해요.',
    pricing: 'open-source', tags: ['LLM', 'Apple Silicon', '파인튜닝', 'CLI'],
    specs: [{ label: 'OS', value: 'macOS (Apple Silicon)' }, { label: 'GPU 백엔드', value: 'Metal (MLX)' }, { label: '기능', value: '추론 · 양자화 · LoRA' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['macOS', 'CLI'], openSource: true, license: 'MIT',
    pros: ['M 시리즈의 통합 메모리를 효율적으로 써요', '맥에서 바로 LoRA 파인튜닝을 해요'], catch: ['Apple Silicon 전용이라 Windows나 NVIDIA에서는 못 써요'],
    setup: [{ text: '설치', code: 'pip install mlx-lm' }, { text: '생성 실행', code: 'mlx_lm.generate --model mlx-community/<모델명> --prompt "안녕"' }],
    checked: '2026-11'
  },
  {
    id: 'localai', name: 'LocalAI', url: 'https://localai.io/', group: 'engine',
    summary: 'LLM, 이미지, 음성을 한 서버로 묶는 OpenAI 대체',
    description: '텍스트 생성과 이미지, 음성 인식과 합성, 임베딩을 OpenAI 호환 API 하나로 내주는 셀프호스팅 서버예요. llama.cpp와 whisper 같은 백엔드를 모델별로 붙여 쓰고, GPU 없이 CPU만으로도 돌아가요.',
    pricing: 'open-source', tags: ['LLM', '서빙', 'OpenAI 호환', 'Docker'],
    specs: [{ label: 'OS', value: 'Linux · macOS · Docker' }, { label: 'GPU 백엔드', value: 'CUDA · ROCm · Metal · Vulkan' }, { label: 'API', value: 'OpenAI 호환 (텍스트·이미지·음성)' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'macOS', 'Docker'], openSource: true, license: 'MIT',
    pros: ['기존 OpenAI SDK 코드를 주소만 바꿔 그대로 써요', '여러 종류의 모델을 한 서버에서 처리해요'], catch: ['백엔드 조합이 많아서 처음에는 모델 설정 파일부터 익혀야 해요'],
    setup: [{ text: 'Docker로 실행', code: 'docker run -p 8080:8080 localai/localai:latest' }],
    checked: '2026-11'
  },
  {
    id: 'koboldcpp', name: 'KoboldCpp', url: 'https://github.com/LostRuins/koboldcpp', group: 'engine',
    summary: '설치 없이 실행 파일 하나로 쓰는 llama.cpp 서버',
    description: 'llama.cpp 기반의 실행 파일 하나에 웹 UI, 스토리와 롤플레이 기능, 이미지 생성, 음성 기능까지 들어 있어요. SillyTavern의 백엔드로 특히 많이 써요.',
    pricing: 'open-source', tags: ['LLM', 'GGUF', '롤플레이', 'CLI'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: 'GPU 백엔드', value: 'CUDA · ROCm · Vulkan · Metal' }, { label: '모델 포맷', value: 'GGUF' }, { label: '라이선스', value: 'AGPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'AGPL-3.0',
    pros: ['실행 파일 하나로 설치 없이 시작해요', 'Vulkan 덕에 AMD나 구형 GPU도 쉽게 가속해요'], catch: ['UI가 투박해서 일반 채팅은 다른 앱이 더 편해요'],
    checked: '2026-11'
  },
  {
    id: 'llamafile', name: 'llamafile', url: 'https://github.com/mozilla-ai/llamafile', group: 'engine',
    summary: '모델과 런타임을 파일 하나로 묶는 Mozilla.ai 프로젝트',
    description: '모델 가중치와 llama.cpp 런타임을 파일 하나로 묶어서, 받아서 실행만 하면 되게 해 주는 도구예요. 설치가 어려운 환경이나 오프라인 배포에 알맞아요.',
    pricing: 'open-source', tags: ['LLM', 'GGUF', '오프라인', 'CLI'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: '형태', value: '단일 실행 파일' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'CLI'], openSource: true, license: 'Apache-2.0',
    pros: ['USB로 옮겨 오프라인 PC에서도 바로 돌려요', '의존성을 따로 설치하지 않아요'], catch: ['Windows는 실행 파일 4GB 제한 때문에 큰 모델은 가중치를 따로 지정해야 해요', '새 모델 지원이 llama.cpp 본가보다 늦을 수 있어요'],
    checked: '2026-11'
  },
  {
    id: 'exllamav3-tabbyapi', name: 'ExLlamaV3 + TabbyAPI', url: 'https://github.com/turboderp-org/exllamav3', group: 'engine',
    summary: 'NVIDIA GPU 한 장에서 EXL3 저비트 양자화로 큰 모델 돌리기',
    description: 'ExLlamaV3는 소비자용 GPU에서 LLM을 돌리는 추론 라이브러리로, QTIP 기반 EXL3 양자화와 텐서·전문가 병렬, MoE용 CPU 오프로딩을 지원해요. OpenAI 호환 API 서버는 공식 백엔드인 TabbyAPI가 맡아요.',
    pricing: 'open-source', tags: ['LLM', '양자화', 'NVIDIA', 'OpenAI 호환'],
    specs: [{ label: 'GPU 백엔드', value: 'CUDA (PyTorch CUDA 12.4 이상)' }, { label: '양자화', value: 'EXL3 (2~8비트) + 캐시 양자화' }, { label: 'API 서버', value: 'TabbyAPI (OpenAI 호환)' }, { label: '라이선스', value: 'ExLlamaV3 MIT · TabbyAPI AGPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'Linux', 'Docker', 'CLI'], openSource: true, license: 'MIT / AGPL-3.0',
    pros: ['같은 VRAM에서 저비트로도 품질 손실이 적어요', '연속 배칭, 추측 디코딩, 멀티모달을 지원해요'],
    catch: ['NVIDIA CUDA 전용이라 AMD나 맥에서는 못 써요', 'TabbyAPI는 저장소에서 취미 프로젝트라고 밝히고, 롤링 릴리스라 설정이 바뀔 수 있어요'],
    setup: [{ text: 'PyTorch를 먼저 깔고 ExLlamaV3 설치', code: 'pip install exllamav3' }, { text: 'TabbyAPI 설치와 모델 로드는 TabbyAPI 위키의 Getting Started를 따라 해요' }],
    links: [{ label: 'TabbyAPI', url: 'https://github.com/theroyallab/tabbyAPI' }], checked: '2026-11'
  },
  {
    id: 'lemonade', name: 'Lemonade', url: 'https://github.com/lemonade-sdk/lemonade', group: 'engine',
    summary: 'AMD Ryzen AI NPU와 Radeon을 쓰는 OpenAI 호환 서버',
    description: 'AMD 엔지니어가 최적화에 참여한 커뮤니티 프로젝트로, 채팅, 코딩, 음성, 이미지 생성을 한 서버에서 처리해요. GGUF, FLM, ONNX 모델을 CPU, GPU, NPU에서 돌리고 OpenAI, Anthropic, Ollama 호환 API를 줘요. iOS와 Android 클라이언트 앱도 있어요.',
    pricing: 'open-source', tags: ['LLM', 'AMD', 'NPU', 'OpenAI 호환'],
    specs: [{ label: 'OS', value: 'Windows 11 · Linux · macOS · Docker' }, { label: '하드웨어', value: 'Ryzen AI NPU · Radeon · CPU' }, { label: '모델 포맷', value: 'GGUF · FLM · ONNX' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Docker', 'CLI'], openSource: true, license: 'Apache-2.0',
    pros: ['Ryzen AI NPU와 Radeon에 맞춘 최적화가 들어 있어요', 'LLM, Whisper, 이미지 생성을 한 곳에서 관리해요'],
    catch: ['NPU 가속은 Ryzen AI 계열에서만 의미가 있어요', '지원 모델과 백엔드가 빨리 바뀌어서 문서의 모델명이 달라질 수 있어요'],
    setup: [{ text: '설치 후 모델 실행 (README 예시)', code: 'lemonade run Gemma-4-E2B-it-GGUF' }],
    checked: '2026-11'
  },
  {
    id: 'mistral-rs', name: 'mistral.rs', url: 'https://github.com/EricLBuehler/mistral.rs', group: 'engine',
    summary: 'Rust로 만든 멀티모달 엔진, OpenAI와 Anthropic API 동시 제공',
    description: 'Rust 기반 추론 엔진으로 텍스트, 이미지, 영상, 음성 모델을 돌리고 ISQ(실행 시 양자화)와 페이지드 어텐션을 지원해요. `mistralrs serve` 하나로 OpenAI 호환 API와 Anthropic Messages 호환 엔드포인트를 같이 띄우고, Python과 Rust SDK도 있어요.',
    pricing: 'open-source', tags: ['LLM', 'Rust', '멀티모달', 'OpenAI 호환'],
    specs: [{ label: 'GPU 백엔드', value: 'CUDA · Metal · CPU' }, { label: 'API', value: 'OpenAI 호환 + Anthropic Messages' }, { label: '기능', value: 'ISQ · 페이지드 어텐션 · GGUF' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'CLI'], openSource: true, license: 'MIT',
    pros: ['이미지, 영상, 음성 입력 모델을 한 엔진에서 처리해요', '에이전트용 웹 검색과 코드 실행이 들어 있어요'],
    catch: ['llama.cpp나 Ollama보다 사용자와 자료가 적어요', '릴리스마다 메모리 옵션이 바뀌기도 해서 업그레이드 가이드를 읽어야 해요'],
    links: [{ label: '문서', url: 'https://docs.mistralrs.dev/' }], checked: '2026-11'
  },
  {
    id: 'unsloth', name: 'Unsloth', url: 'https://unsloth.ai/', group: 'engine',
    summary: '적은 VRAM으로 파인튜닝하고 GGUF로 내보내는 앱',
    description: '모델 실행과 학습을 한 앱에서 하는 Unsloth Studio(Windows, macOS, Linux)와 파인튜닝 라이브러리예요. LoRA, QLoRA, 강화학습을 지원하고, 학습한 모델을 GGUF 등으로 내보내 Ollama나 llama.cpp에서 바로 써요. 이 목록의 모델 상당수가 Unsloth가 양자화한 GGUF로 배포돼요.',
    pricing: 'open-source', tags: ['파인튜닝', 'LoRA', 'GGUF', 'GUI'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: '학습 성능', value: '2배 빠르고 VRAM 70% 절감 (개발사 주장)' }, { label: '내보내기', value: 'GGUF · FP8 등' }, { label: '라이선스', value: 'Apache-2.0 + Studio AGPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'CLI'], openSource: true, license: 'Apache-2.0 / AGPL-3.0',
    pros: ['무료 Colab 노트북으로 소형 모델 파인튜닝을 해 볼 수 있어요', '학습부터 GGUF 변환까지 한 흐름이에요'],
    catch: ['속도와 VRAM 절감 수치는 개발사 벤치마크 기준이에요', '저장소에 Apache-2.0과 Studio용 AGPL-3.0이 같이 있어서 사내 배포 전에 적용 범위를 읽어야 해요'],
    setup: [{ text: 'macOS, Linux, WSL에서 설치 스크립트 실행', code: 'curl -fsSL https://unsloth.ai/install.sh | sh' }],
    links: [{ label: 'GitHub', url: 'https://github.com/unslothai/unsloth' }], checked: '2026-11'
  },
  {
    id: 'privategpt', name: 'PrivateGPT', url: 'https://github.com/zylon-ai/private-gpt', group: 'engine',
    summary: '로컬 모델 위에 문서 검색 API를 얹는 Apache-2.0 백엔드',
    description: '문서 업로드, 인용이 붙는 검색 답변, 메시지 API를 오픈소스 API로 내주는 프로젝트예요. 모델은 직접 돌리지 않고 Ollama, llama.cpp, vLLM 같은 OpenAI 호환 서버에 연결해서 써요. 테스트용 UI는 `/ui`에 들어 있어요.',
    pricing: 'open-source', tags: ['RAG', 'API', '문서 검색', 'Docker'],
    specs: [{ label: '역할', value: 'RAG용 API 계층' }, { label: '연결', value: 'OpenAI 호환 서버 (OPENAI_API_BASE)' }, { label: '내장 UI', value: '/ui (테스트·데모용)' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'macOS', 'Docker'], openSource: true, license: 'Apache-2.0',
    pros: ['내 문서가 밖으로 나가지 않는 로컬 RAG를 짤 수 있어요', '어떤 OpenAI 호환 서버든 붙여요'],
    catch: ['모델을 직접 실행하지 않아서 추론 서버를 따로 띄워야 해요', '내장 UI는 데모 수준이고 실제 제품은 API가 중심이에요', '기업용 제품 Zylon과 같은 회사가 만들어서 문서에 Zylon 안내가 섞여 있어요'],
    links: [{ label: '문서', url: 'https://docs.privategpt.dev/' }], checked: '2026-11'
  },

  /* ===== 데스크톱 앱 ===== */
  {
    id: 'lm-studio', name: 'LM Studio', url: 'https://lmstudio.ai/', group: 'app',
    summary: '모델 찾기부터 채팅, 로컬 API 서버까지 앱 하나로',
    description: 'Hugging Face 모델을 앱 안에서 검색해 받고 바로 채팅하는 데스크톱 앱이에요. OpenAI 호환 로컬 서버도 켤 수 있고, GGUF와 Apple Silicon용 MLX 모델을 둘 다 지원해요. 2025년 7월부터 업무용으로도 무료예요.',
    pricing: 'free', tags: ['GUI', 'OpenAI 호환', 'MLX', '채팅'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: 'GPU 백엔드', value: 'CUDA · Vulkan · Metal(MLX)' }, { label: 'API', value: 'OpenAI 호환 로컬 서버' }, { label: '라이선스', value: '프리웨어 (비공개 소스)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: false,
    pros: ['모델 탐색부터 양자화 선택, 실행까지 GUI로 끝나요', '내 VRAM에 들어가는지 미리 알려 줘요', '업무에 써도 무료예요'], catch: ['앱 자체는 오픈소스가 아니에요', '새 기능은 베타로 먼저 나와서 안정성이 들쭉날쭉할 수 있어요'],
    setup: [{ text: '공식 사이트에서 설치 파일 받기' }, { text: 'Discover 탭에서 모델을 받고 Chat 탭에서 실행' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'jan', name: 'Jan', url: 'https://jan.ai/', group: 'app',
    summary: '앱 전체가 오픈소스인 ChatGPT 대체 데스크톱 앱',
    description: '로컬 모델을 오프라인으로 돌리는 오픈소스 채팅 앱이에요. 원하면 OpenAI나 Anthropic 같은 원격 API 키도 같은 화면에 붙일 수 있고, 로컬 API 서버 기능도 있어요.',
    pricing: 'open-source', tags: ['GUI', '오프라인', 'OpenAI 호환', '채팅'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: 'GPU 백엔드', value: 'CUDA · Vulkan · Metal' }, { label: 'API', value: 'OpenAI 호환 로컬 서버' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['앱 전체가 오픈소스라 직접 확인할 수 있어요', '로컬과 클라우드 모델을 한 화면에서 오가요'], catch: ['모델 관리 기능은 LM Studio보다 단순해요'],
    checked: '2026-11'
  },
  {
    id: 'gpt4all', name: 'GPT4All', url: 'https://www.nomic.ai/gpt4all', group: 'app',
    summary: 'CPU로도 돌아가고 문서 검색(LocalDocs)이 들어 있는 앱',
    description: 'Nomic이 만든 오프라인 채팅 앱이에요. 내 문서 폴더를 색인해서 답변에 쓰는 LocalDocs가 특징이고, GPU 없는 노트북에서도 작은 모델을 쉽게 돌려요.',
    pricing: 'open-source', tags: ['GUI', '오프라인', 'RAG', '채팅'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: 'GPU 백엔드', value: 'Vulkan · Metal · CUDA' }, { label: '기능', value: 'LocalDocs 문서 검색' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'MIT',
    pros: ['설치가 쉽고 저사양 PC에서도 돌아가요', '문서 기반 질의응답이 기본으로 들어 있어요'], catch: ['최근 새 모델과 기능 지원이 LM Studio나 Ollama보다 느려요'],
    checked: '2026-11'
  },
  {
    id: 'msty', name: 'Msty', url: 'https://msty.ai/', group: 'app',
    summary: '여러 모델 답변을 나란히 비교하는 로컬 AI 앱',
    description: '로컬 모델과 원격 API를 한 앱에서 쓰고, 같은 질문을 여러 모델에 동시에 보내 비교하는 분할 채팅이 특징이에요. Ollama 엔진이 내장돼 있어서 따로 설치하지 않아도 시작할 수 있어요.',
    pricing: 'free', tags: ['GUI', '모델 비교', 'RAG', '채팅'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: '내장 엔진', value: 'Ollama 기반' }, { label: '라이선스', value: '프리웨어 (비공개 소스)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: false,
    pros: ['여러 모델의 답변을 나란히 비교해요', '엔진이 내장돼 있어 설치가 간단해요'], catch: ['오픈소스가 아니고, 일부 고급 기능은 유료 플랜 전용이에요'],
    checked: '2026-11'
  },
  {
    id: 'anythingllm', name: 'AnythingLLM', url: 'https://anythingllm.com/', group: 'app',
    summary: '문서를 올리면 바로 RAG 챗봇이 되는 올인원 앱',
    description: 'PDF, 문서, 웹페이지를 워크스페이스에 올려 질문하는 RAG 중심 앱이에요. 벡터 DB가 내장돼 있어 따로 설정하지 않아도 되고, Ollama나 LM Studio 같은 로컬 백엔드와 연결돼요. 데스크톱 앱과 Docker 서버판이 있어요.',
    pricing: 'open-source', tags: ['GUI', 'RAG', '에이전트', 'Docker'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux · Docker' }, { label: '기능', value: 'RAG · 에이전트 · MCP' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Docker'], openSource: true, license: 'MIT',
    pros: ['설정 없이 문서 기반 챗봇을 만들어요', 'LLM과 임베딩 백엔드를 골라 쓸 수 있어요'], catch: ['호스팅형 클라우드판은 유료고, 데스크톱과 셀프호스트판만 무료예요'],
    checked: '2026-11'
  },
  {
    id: 'chatbox', name: 'Chatbox', url: 'https://chatboxai.app/', group: 'app',
    summary: 'Ollama와 클라우드 API를 한 창에서 쓰는 GPLv3 클라이언트',
    description: 'ChatGPT, Claude 같은 클라우드 모델과 Ollama 로컬 모델을 한 앱에서 쓰는 데스크톱 클라이언트예요. 저장소는 Community Edition이고 GPLv3로 공개돼 있어요. Windows, macOS, Linux용이 있어요.',
    pricing: 'open-source', tags: ['GUI', '채팅', 'Ollama', '클라이언트'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: '로컬 연동', value: 'Ollama' }, { label: '에디션', value: 'Community (GPLv3)' }, { label: '라이선스', value: 'GPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['설치하고 Ollama 주소만 넣으면 바로 써요', '클라우드 모델과 로컬 모델을 한 앱에서 전환해요'],
    catch: ['저장소는 Community Edition이고 공식 사이트의 Pro 기능은 따로 있어요', '앱은 모델을 실행하지 않아서 Ollama 같은 백엔드를 따로 설치해야 해요'],
    checked: '2026-11'
  },
  {
    id: 'page-assist', name: 'Page Assist', url: 'https://github.com/n4ze3m/page-assist', group: 'app',
    summary: '보던 웹페이지를 사이드바에서 로컬 모델에게 묻는 확장',
    description: 'Chrome, Brave, Edge, Firefox용 오픈소스 확장이에요. 어떤 페이지에서든 사이드바나 웹 UI로 로컬 모델과 대화해요. Ollama와 OpenAI 호환 엔드포인트(LM Studio, llamafile 등)를 연결할 수 있어요.',
    pricing: 'open-source', tags: ['브라우저 확장', 'Ollama', '채팅', '사이드바'],
    specs: [{ label: '브라우저', value: 'Chrome · Brave · Edge · Firefox' }, { label: '백엔드', value: 'Ollama · OpenAI 호환' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Windows', 'macOS', 'Linux'], openSource: true, license: 'MIT',
    pros: ['보던 페이지 위에서 바로 질문해요', '웹스토어에서 한 번에 설치해요'],
    catch: ['모델은 Ollama 같은 백엔드가 따로 필요해요', '사이드바 중심이고 여러 명이 쓰는 서버 기능은 없어요'],
    checked: '2026-11'
  },
  {
    id: 'cherry-studio', name: 'Cherry Studio', url: 'https://github.com/CherryHQ/cherry-studio', group: 'app',
    summary: '여러 모델, 에이전트, 지식베이스를 묶은 AGPL 작업대',
    description: 'OpenAI, Anthropic, Gemini 같은 클라우드 모델과 Ollama, LM Studio 로컬 모델을 한 앱에서 쓰는 데스크톱 클라이언트예요. 에이전트, 지식베이스, MCP와 Skills 확장, 예약 작업을 지원하고 iOS와 Android 앱도 있어요.',
    pricing: 'open-source', tags: ['GUI', '에이전트', 'MCP', 'RAG'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux (+ iOS · Android)' }, { label: '로컬 연동', value: 'Ollama · LM Studio' }, { label: '기능', value: '에이전트 · 지식베이스 · MCP' }, { label: '라이선스', value: 'AGPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'], openSource: true, license: 'AGPL-3.0',
    pros: ['클라우드와 로컬 모델을 한 화면에서 비교하고 전환해요', '에이전트, 지식베이스, MCP를 한 앱에서 설정해요'],
    catch: ['AGPL-3.0이라 제품에 넣어 배포하면 소스 공개 의무가 생겨요. 예외는 개발사와 상업 라이선스를 따로 협의해야 해요', '앱이 모델을 실행하지는 않아서 로컬 백엔드를 따로 깔아야 해요'],
    checked: '2026-11'
  },
  {
    id: 'pocketpal-ai', name: 'PocketPal AI', url: 'https://github.com/a-ghorbani/pocketpal-ai', group: 'app',
    summary: '스마트폰 안에서 GGUF 모델을 오프라인으로 돌리는 앱',
    description: 'iOS와 Android에서 GGUF 모델을 기기 안에서 돌리는 오픈소스 앱이에요. Hugging Face에서 모델을 검색해 받고, whisper.cpp 기반 음성 입력도 지원해요. CPU와 GPU(iOS Metal, Android OpenCL), Qualcomm Hexagon NPU 경로를 쓰고 계정은 필요 없어요.',
    pricing: 'freemium', tags: ['모바일', '오프라인', 'GGUF', '온디바이스'],
    specs: [{ label: 'OS', value: 'iOS · Android' }, { label: '모델', value: 'GGUF (Hugging Face에서 검색)' }, { label: '가속', value: 'Metal · OpenCL · Hexagon NPU' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['iOS', 'Android'], openSource: true, license: 'MIT',
    pros: ['계정도 클라우드도 없이 폰에서 오프라인으로 돌아가요', '앱 안에서 모델을 검색하고 받아요'],
    catch: ['스토어 빌드에는 핸즈프리 음성과 로컬 API 서버를 여는 일회성 유료 PocketPal Plus가 있어요(소스 빌드에는 포함)', '폰 메모리 때문에 쓸 만한 모델은 수 B 이하고, 발열과 배터리 소모가 커요'],
    checked: '2026-11'
  },
  {
    id: 'opencode', name: 'OpenCode', url: 'https://opencode.ai/', group: 'app',
    summary: '터미널과 데스크톱에서 쓰는 MIT 오픈소스 코딩 에이전트',
    description: '터미널과 데스크톱 앱에서 돌아가는 오픈소스 코딩 에이전트예요. 전체 권한의 build 에이전트와 읽기 전용 plan 에이전트를 Tab 키로 오가요. 모델 제공자를 여러 개 설정할 수 있고, Unsloth 문서도 로컬 모델 연결용으로 `unsloth start opencode`를 안내해요.',
    pricing: 'open-source', tags: ['코딩 에이전트', 'CLI', '터미널', 'MIT'],
    specs: [{ label: 'OS', value: 'macOS · Linux · Windows' }, { label: '형태', value: '터미널(TUI) · 데스크톱 앱' }, { label: '설치', value: 'curl 스크립트 · Homebrew · npm' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['macOS', 'Linux', 'Windows', 'CLI'], openSource: true, license: 'MIT',
    pros: ['특정 제공자에 묶이지 않아 로컬 모델로도 써요', '읽기 전용 plan 모드로 수정 전에 계획부터 검토해요'],
    catch: ['도구 호출이 많아서 작은 로컬 모델에서는 품질이 크게 떨어질 수 있어요', '저장소가 sst에서 anomalyco 조직으로 옮겨졌고 설치 안내가 자주 바뀌어요'],
    setup: [{ text: '설치 (README 기준)', code: 'curl -fsSL https://opencode.ai/v2/install | bash' }],
    checked: '2026-11'
  },
  {
    id: 'cline', name: 'Cline', url: 'https://github.com/cline/cline', group: 'app',
    summary: 'VS Code와 터미널 코딩 에이전트, 로컬 모델도 연결',
    description: 'IDE, 터미널(CLI), 데스크톱에서 쓰는 Apache-2.0 오픈소스 코딩 에이전트예요. README가 Ollama와 LM Studio를 로컬 모델 연결 대상으로 안내하고, CLI는 CI/CD용 헤드리스 실행도 지원해요.',
    pricing: 'open-source', tags: ['코딩 에이전트', 'VS Code', 'CLI', 'Ollama'],
    specs: [{ label: '형태', value: 'VS Code 확장 · CLI · 데스크톱' }, { label: '로컬 연동', value: 'Ollama · LM Studio' }, { label: 'CLI 설치', value: 'npm i -g cline' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'CLI'], openSource: true, license: 'Apache-2.0',
    pros: ['IDE 안에서 파일 수정과 명령 실행을 승인하며 진행해요', '로컬과 클라우드 모델을 같은 UI에서 골라요'],
    catch: ['작은 로컬 모델은 긴 도구 호출 흐름에서 자주 실패해서 컨텍스트가 큰 모델이 필요해요', '개발사의 유료 제공자 연동도 같이 홍보하니 로컬 모델은 직접 골라 설정해야 해요'],
    checked: '2026-11'
  },

  /* ===== 웹 UI ===== */
  {
    id: 'open-webui', name: 'Open WebUI', url: 'https://openwebui.com/', group: 'webui',
    summary: 'Ollama와 OpenAI 호환 서버에 붙이는 ChatGPT 스타일 UI',
    description: '여러 명이 쓰는 계정, RAG, 웹 검색, 도구와 함수 확장을 갖춘 셀프호스트 채팅 UI예요. Ollama와 OpenAI 호환 엔드포인트를 연결하고 Docker 한 줄로 띄워요. 가족이나 팀이 같이 쓰는 로컬 AI 서비스를 만들기에 알맞아요.',
    pricing: 'open-source', tags: ['웹 UI', 'RAG', '다중 사용자', 'Docker'],
    specs: [{ label: '설치', value: 'Docker · pip' }, { label: '백엔드', value: 'Ollama · OpenAI 호환' }, { label: '기능', value: 'RAG · 웹 검색 · 사용자 관리' }, { label: '라이선스', value: 'BSD-3 기반 + 브랜딩 보존 조항' }],
    requirements: { card: false, phone: false, account: true }, platforms: ['Docker', 'Linux', 'macOS', 'Windows', 'Web'], openSource: false, license: 'BSD-3 기반 + 브랜딩 보존 조항',
    pros: ['기능이 풍부하고 업데이트가 빨라요', '가족이나 팀이 같이 쓰기 좋아요'], catch: ['LICENSE 4조가 "Open WebUI" 이름과 로고의 변경, 제거를 막아요. 최근 30일 사용자 50명 이하이거나 서면 허가가 있으면 예외고, 그 외에는 OSI 오픈소스가 아니에요', '첫 실행 때 관리자 계정을 만들어야 해요(로컬에만 저장)'],
    setup: [{ text: 'Docker로 실행', code: 'docker run -d -p 3000:8080 -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main' }, { text: 'http://localhost:3000에 접속해 관리자 계정 만들기' }],
    featured: true, checked: '2026-11'
  },
  {
    id: 'hollama', name: 'Hollama', url: 'https://github.com/fmaclen/hollama', group: 'webui',
    summary: '브라우저에서만 돌아가는 미니멀 Ollama 채팅 UI',
    description: 'Ollama와 OpenAI 서버에 붙는 가벼운 채팅 앱으로, 대화는 브라우저에 저장돼요. 웹 데모를 열어도 되고, 데스크톱 앱을 받거나 Docker로 직접 호스팅해도 돼요. 추론 모델과 이미지 입력 모델을 지원하고 Ollama 모델을 UI에서 바로 받아요.',
    pricing: 'open-source', tags: ['웹 UI', 'Ollama', '미니멀', 'Docker'],
    specs: [{ label: '설치', value: '웹 데모 · 데스크톱 · Docker' }, { label: '백엔드', value: 'Ollama · OpenAI 호환' }, { label: '저장', value: '브라우저 로컬 저장' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Windows', 'macOS', 'Linux', 'Docker'], openSource: true, license: 'MIT',
    pros: ['가입 없이 웹에서 열고 바로 써요', '화면이 단순하고 가벼워요'],
    catch: ['다중 사용자 계정 같은 서버 기능은 없어요', '웹 데모에서 내 PC의 Ollama에 붙으려면 Ollama 쪽 접속 허용 설정이 필요해요'],
    checked: '2026-11'
  },
  {
    id: 'big-agi', name: 'Big-AGI', url: 'https://big-agi.com/', group: 'webui',
    summary: '여러 모델에 같은 질문을 보내 비교하는 MIT 웹 UI',
    description: '여러 AI 모델을 한 작업 공간에서 쓰는 로컬 우선 웹 앱이에요. 오픈소스판(Big-AGI Open)은 MIT 라이선스이고 Docker나 Vercel로 직접 호스팅해요. big-agi.com의 무료 호스팅판과 월 $10.99 Pro 구독도 있어요.',
    pricing: 'open-source', tags: ['웹 UI', '모델 비교', 'Docker', '로컬 우선'],
    specs: [{ label: '설치', value: 'Docker · Vercel · 로컬 개발' }, { label: '호스팅판', value: 'big-agi.com 무료 + Pro $10.99/월' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Web', 'Docker'], openSource: true, license: 'MIT',
    pros: ['새 모델 지원이 빨라요', '대화와 설정이 브라우저에 저장되는 로컬 우선 구조예요'],
    catch: ['클라우드 API 중심이라 로컬 모델은 연결 설정을 직접 해야 해요', 'Pro 구독이 개발 비용을 대는 구조라 일부 새 기능은 호스팅판에 먼저 들어와요'],
    checked: '2026-11'
  },
  {
    id: 'text-generation-webui', name: 'text-generation-webui', url: 'https://github.com/oobabooga/text-generation-webui', group: 'webui',
    summary: '로더와 샘플러를 마음껏 만지는 파워 유저용 올인원 UI',
    description: 'oobabooga가 만든 Gradio 기반 UI예요. llama.cpp, ExLlama, Transformers 같은 로더를 바꿔 가며 쓰고, 샘플링 파라미터와 LoRA 학습까지 다뤄요. 실험하는 사람한테 인기가 많아요.',
    pricing: 'open-source', tags: ['웹 UI', '실험', 'LoRA', 'OpenAI 호환'],
    specs: [{ label: '설치', value: '원클릭 설치 스크립트' }, { label: '로더', value: 'llama.cpp · ExLlama · Transformers' }, { label: 'API', value: 'OpenAI 호환' }, { label: '라이선스', value: 'AGPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Web'], openSource: true, license: 'AGPL-3.0',
    pros: ['로더와 샘플러 선택폭이 가장 넓어요', 'LoRA 학습 같은 실험 기능이 있어요'], catch: ['설정 항목이 많아서 입문자에게는 복잡해요', '일반 채팅은 Open WebUI가 더 매끄러워요'],
    checked: '2026-11'
  },
  {
    id: 'sillytavern', name: 'SillyTavern', url: 'https://sillytavern.app/', group: 'webui',
    summary: '캐릭터 롤플레이 채팅에 맞춘 프론트엔드',
    description: '캐릭터 카드, 월드 인포, 그룹 채팅 같은 롤플레이용 기능을 갖춘 로컬 설치형 프론트엔드예요. KoboldCpp, Ollama, OpenAI 호환 API 같은 백엔드에 연결해서 써요.',
    pricing: 'open-source', tags: ['웹 UI', '롤플레이', '캐릭터', 'Node.js'],
    specs: [{ label: '설치', value: 'Node.js · Docker' }, { label: '백엔드', value: 'KoboldCpp · Ollama · OpenAI 호환' }, { label: '기능', value: '캐릭터 카드 · 월드 인포' }, { label: '라이선스', value: 'AGPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Android', 'Docker', 'Web'], openSource: true, license: 'AGPL-3.0',
    pros: ['캐릭터와 세계관 관리 기능이 아주 잘 돼 있어요', '확장 기능이 많아요'], catch: ['항목이 방대해서 처음에는 익히는 데 시간이 걸려요', '모델은 별도 백엔드가 필요해요'],
    checked: '2026-11'
  },
  {
    id: 'librechat', name: 'LibreChat', url: 'https://www.librechat.ai/', group: 'webui',
    summary: '여러 AI 제공자와 로컬 모델을 한 UI로 묶는 ChatGPT 클론',
    description: 'OpenAI, Anthropic, Google, Ollama 같은 여러 엔드포인트를 한 화면에서 오가며 쓰는 오픈소스 채팅 서비스예요. 다중 사용자 로그인과 에이전트, MCP 기능이 있어서 팀이 셀프호스트하기에 알맞아요.',
    pricing: 'open-source', tags: ['웹 UI', '다중 사용자', '에이전트', 'Docker'],
    specs: [{ label: '설치', value: 'Docker Compose' }, { label: '백엔드', value: 'Ollama · OpenAI 호환 · 클라우드 API' }, { label: '기능', value: '에이전트 · MCP · 다중 사용자' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: true }, platforms: ['Docker', 'Web'], openSource: true, license: 'MIT',
    pros: ['MIT라 상업 배포에도 자유로워요', '로컬과 클라우드 모델을 한 대화에서 섞어 써요'], catch: ['MongoDB 같은 구성 요소가 많아 Open WebUI보다 설치가 무거워요'],
    checked: '2026-11'
  },
  {
    id: 'lobechat', name: 'LobeChat', url: 'https://lobehub.com/', group: 'webui',
    summary: '플러그인과 에이전트 마켓이 있는 세련된 채팅 UI',
    description: '디자인이 깔끔하고 PWA를 지원하는 채팅 UI예요. 에이전트와 플러그인 마켓이 있고 Ollama와 여러 클라우드 제공자를 지원해요. Docker나 Vercel로 직접 배포할 수 있어요.',
    pricing: 'open-source', tags: ['웹 UI', '플러그인', 'PWA', 'Docker'],
    specs: [{ label: '설치', value: 'Docker · Vercel' }, { label: '백엔드', value: 'Ollama · 다수 클라우드 API' }, { label: '기능', value: '에이전트 · 플러그인 · PWA' }, { label: '라이선스', value: 'LobeHub 커뮤니티 라이선스 (Apache-2.0 기반 수정판)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Docker', 'Web'], openSource: true, license: 'LobeHub 커뮤니티 라이선스',
    pros: ['모바일에서도 쓰기 좋은 디자인이에요', '에이전트 템플릿이 풍부해요'], catch: ['라이선스에 상업 이용 조건이 붙어 있어서 사업에 쓰기 전에 약관을 읽어야 해요'],
    checked: '2026-11'
  },
  {
    id: 'khoj', name: 'Khoj', url: 'https://khoj.dev/', group: 'webui',
    summary: '내 노트와 문서를 읽고 답하는 셀프호스트 개인 AI',
    description: 'PDF, 마크다운, org-mode, Word, Notion 파일과 인터넷을 훑어 답하는 개인용 AI 앱이에요. 로컬 모델이든 클라우드 모델이든 연결하고, 브라우저, Obsidian, Emacs, 데스크톱, 폰, 왓츠앱에서 쓸 수 있어요. 직접 서버를 띄워 쓰는 방식을 공식 문서가 안내해요.',
    pricing: 'open-source', tags: ['RAG', '개인 AI', 'Obsidian', '셀프호스트'],
    specs: [{ label: '설치', value: 'Docker · pip (khoj)' }, { label: '접근', value: '브라우저 · Obsidian · Emacs · 폰' }, { label: '문서', value: 'PDF · 마크다운 · org · Word · Notion' }, { label: '라이선스', value: 'AGPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Docker', 'Linux', 'macOS', 'Windows', 'Web'], openSource: true, license: 'AGPL-3.0',
    pros: ['노트 앱에서 바로 내 문서에 질문해요', '에이전트와 자동 조사, 예약 알림을 만들어요'],
    catch: ['AGPL-3.0이라 서비스로 공개 배포하면 소스 공개 의무가 생겨요', '클라우드판(app.khoj.dev)을 쓰면 내 문서가 외부 서버로 가요'],
    links: [{ label: '설치 문서', url: 'https://docs.khoj.dev/get-started/setup' }], checked: '2026-11'
  },
  {
    id: 'dify', name: 'Dify', url: 'https://dify.ai/', group: 'webui',
    summary: '챗봇과 RAG, 에이전트 워크플로를 만드는 셀프호스트 플랫폼',
    description: '끌어다 놓는 방식으로 LLM 앱과 RAG 파이프라인, 에이전트 워크플로를 만드는 플랫폼이에요. Docker Compose로 직접 설치하고 Ollama 같은 로컬 모델 서버를 연결해 쓸 수 있어요. 최소 사양은 CPU 2코어, RAM 4GB예요.',
    pricing: 'open-source', tags: ['워크플로', 'RAG', '에이전트', 'Docker'],
    specs: [{ label: '설치', value: 'Docker Compose' }, { label: '최소 사양', value: 'CPU 2코어 · RAM 4 GiB' }, { label: '기능', value: '워크플로 · RAG · 에이전트' }, { label: '라이선스', value: 'Apache-2.0 수정판 (추가 조건)' }],
    requirements: { card: false, phone: false, account: true }, platforms: ['Docker', 'Linux', 'Web'], openSource: false, license: 'Dify Open Source License (Apache-2.0 수정판)',
    pros: ['코드 없이 RAG 챗봇과 워크플로를 만들어요', '자체 서버에서 돌려 데이터가 밖으로 안 나가요'],
    catch: ['멀티 테넌트 서비스 운영은 서면 허가나 상업 라이선스가 있어야 해요', '프런트엔드의 로고와 저작권 표시를 지우거나 바꾸면 안 돼요'],
    setup: [{ text: '저장소의 docker 폴더에서 환경 파일 만들기', code: 'cd docker && cp .env.example .env' }, { text: '.env의 DIFY_AGENT_LOCAL_SANDBOX_AUTH_TOKEN에 넣을 값 만들기', code: 'openssl rand -hex 32' }, { text: '서비스 실행', code: 'docker compose up -d' }, { text: 'http://localhost/install에서 초기 설정' }],
    links: [{ label: '셀프호스트 문서', url: 'https://docs.dify.ai/getting-started/install-self-hosted' }], checked: '2026-11'
  },

  /* ===== 오픈 모델 ===== */
  {
    id: 'qwen3-8', name: 'Qwen3.8 (27B)', url: 'https://huggingface.co/Qwen/Qwen3.8-27B', group: 'model',
    summary: '24GB GPU 한 장에 들어가는 2026년 하반기 범용 모델',
    description: '알리바바 Qwen팀이 2026년 8월 공개한 27B 덴스 멀티모달 모델이에요. 코딩과 에이전트 작업에서 소비자 GPU 한 장 기준 최상위권으로 평가받아요. 같은 세대의 초대형 모델은 라이선스가 따로라서, Apache-2.0은 27B 기준이라는 점만 주의하세요.',
    pricing: 'open-source', tags: ['LLM', '멀티모달', '코딩', '에이전트'],
    specs: [{ label: '파라미터', value: '27B (덴스)' }, { label: '컨텍스트', value: '256K (Ollama 태그 기준)' }, { label: '4비트 용량', value: '약 18 GB (VRAM 24GB 권장)' }, { label: '라이선스', value: 'Apache-2.0' }, { label: '입력', value: '텍스트 · 이미지' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['24GB GPU나 32GB 맥 한 대로 쓸 만한 성능이 나와요', 'Apache-2.0이라 상업 사용도 돼요'], catch: ['VRAM 16GB 이하에서는 CPU로 넘어가 느려져요', '벤치마크는 출처마다 달라서 직접 써 보고 판단하는 게 좋아요'],
    setup: [{ text: 'Ollama로 실행', code: 'ollama run qwen3.8:27b' }],
    links: [{ label: 'Ollama 라이브러리', url: 'https://ollama.com/library/qwen3.8' }], featured: true, checked: '2026-11'
  },
  {
    id: 'gemma-4', name: 'Gemma 4', url: 'https://ai.google.dev/gemma', group: 'model',
    summary: '2B부터 31B까지, 처음으로 Apache-2.0이 된 구글 모델',
    description: '구글 DeepMind가 2026년 4월 공개한 오픈 모델이고, 이전 세대의 커스텀 라이선스 대신 Apache-2.0을 써요. 소형 E2B와 E4B, 12B, 26B MoE(활성 3.8B), 31B 덴스가 있어서 노트북부터 24GB GPU까지 맞는 크기를 고를 수 있고 이미지 입력도 돼요.',
    pricing: 'open-source', tags: ['LLM', '멀티모달', '경량', '다국어'],
    specs: [{ label: '크기', value: 'E2B · E4B · 12B · 26B(MoE) · 31B' }, { label: '컨텍스트', value: '128K(소형) · 256K(12B 이상)' }, { label: '4비트 용량', value: '12B 약 8 GB · 26B 약 16~19 GB · 31B 약 19~20 GB' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['8GB급 GPU와 노트북부터 고를 수 있는 크기가 많아요', '26B MoE는 활성 파라미터가 작아 빨라요'], catch: ['한국어 품질은 크기마다 차이가 커서 소형 모델은 기대를 낮추는 게 좋아요'],
    setup: [{ text: '12B 실행 (VRAM 약 8GB)', code: 'ollama run gemma4:12b' }, { text: '노트북이면 E4B로 시작', code: 'ollama run gemma4:e4b' }],
    links: [{ label: 'Ollama 라이브러리', url: 'https://ollama.com/library/gemma4' }], checked: '2026-11'
  },
  {
    id: 'gpt-oss', name: 'gpt-oss', url: 'https://openai.com/index/introducing-gpt-oss/', group: 'model',
    summary: 'OpenAI 오픈 웨이트, 20B는 16GB 메모리에서 추론형으로 동작',
    description: 'OpenAI가 공개한 Apache-2.0 MoE 추론 모델이에요. MXFP4 양자화 상태로 배포돼서 따로 양자화하지 않고 바로 써요. 20b는 16GB 메모리, 120b는 80GB GPU 한 장에 맞고, 추론 강도를 조절할 수 있어요.',
    pricing: 'open-source', tags: ['LLM', '추론', '에이전트', 'MoE'],
    specs: [{ label: '크기', value: '20B (활성 3.6B) · 120B' }, { label: '컨텍스트', value: '128K' }, { label: '용량', value: '20b 약 14 GB · 120b 약 65 GB' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['16GB 환경에서 추론 모델을 쓸 수 있는 몇 안 되는 선택지예요', '도구 호출과 구조화 출력을 지원해요'], catch: ['텍스트 전용이라 이미지 입력은 안 돼요', '나온 지 시간이 지나서 최신 Qwen이나 Gemma보다 우위가 줄었어요'],
    setup: [{ text: '20b 실행', code: 'ollama run gpt-oss:20b' }],
    links: [{ label: 'Ollama 라이브러리', url: 'https://ollama.com/library/gpt-oss' }], checked: '2026-11'
  },
  {
    id: 'ministral-3', name: 'Ministral 3', url: 'https://mistral.ai/', group: 'model',
    summary: '3B, 8B, 14B 소형 라인, 노트북에서 돌리는 Apache-2.0 비전 모델',
    description: 'Mistral의 소형 오픈 모델로 3B, 8B, 14B가 Ollama에 올라와 있어요. 셋 다 이미지 입력과 256K 컨텍스트를 지원하고 Apache-2.0이에요. 큰 Mistral Large 4는 Ollama에서 클라우드 태그로만 쓸 수 있어요.',
    pricing: 'open-source', tags: ['LLM', '멀티모달', '경량', '다국어'],
    specs: [{ label: '크기', value: '3B · 8B · 14B' }, { label: '컨텍스트', value: '256K' }, { label: '4비트 용량', value: '3B 약 3 GB · 8B 약 6 GB · 14B 약 9 GB' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['8GB 이하에서도 이미지 입력까지 써요', '유럽어 중심으로 균형이 잡힌 소형 모델이에요'], catch: ['Ollama 최신 버전이 필요하고 구버전에서는 안 돌아갈 수 있어요', '한국어는 Qwen이나 Gemma보다 약할 수 있어요'],
    setup: [{ text: '8B 실행', code: 'ollama run ministral-3:8b' }],
    links: [{ label: 'Ollama 라이브러리', url: 'https://ollama.com/library/ministral-3' }], checked: '2026-11'
  },
  {
    id: 'phi4', name: 'Phi-4 / Phi-4-mini', url: 'https://huggingface.co/microsoft/Phi-4-mini-instruct', group: 'model',
    summary: '마이크로소프트의 MIT 소형 모델, 3.8B는 한국어도 지원',
    description: '마이크로소프트의 Phi-4 계열로, Phi-4-mini(3.8B)는 128K 컨텍스트에 함수 호출을 지원하고 한국어를 포함한 20여 개 언어를 다뤄요. 14B Phi-4는 컨텍스트가 16K이고 영어 중심이에요. Phi-4-mini-instruct는 MIT 라이선스예요.',
    pricing: 'open-source', tags: ['LLM', '경량', '추론', 'MIT'],
    specs: [{ label: '크기', value: 'mini 3.8B · 14B (+ reasoning 14B)' }, { label: '컨텍스트', value: 'mini 128K · 14B 16K' }, { label: '용량 (Ollama)', value: 'mini 2.5 GB · 14B 9.1 GB' }, { label: '라이선스', value: 'MIT (mini-instruct)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'MIT',
    pros: ['3.8B가 2.5GB라 8GB 노트북에서도 가볍게 돌아가요', '함수 호출과 긴 컨텍스트를 작은 크기로 써요'],
    catch: ['Ollama 라이브러리 기준으로 올라온 지 1년쯤 돼서 최신 모델보다 성능이 떨어져요', '14B Phi-4는 영어 중심이고 컨텍스트가 16K로 짧아요'],
    setup: [{ text: 'mini 실행', code: 'ollama run phi4-mini' }, { text: '14B 실행', code: 'ollama run phi4' }],
    links: [{ label: 'Ollama 라이브러리', url: 'https://ollama.com/library/phi4-mini' }], checked: '2026-11'
  },
  {
    id: 'granite-4-1', name: 'IBM Granite 4.1', url: 'https://huggingface.co/ibm-granite', group: 'model',
    summary: 'IBM의 Apache-2.0 덴스 모델 3B, 8B, 30B, 한국어 공식 지원',
    description: 'IBM이 2026년 공개한 Granite 4.1은 3B, 8B, 30B 덴스 모델이고 모두 Apache-2.0이에요. 지원 언어에 한국어가 들어 있고 코딩, RAG, 도구 호출, 구조화된 JSON 출력에 맞춰 만들었어요. Ollama 페이지 기준 컨텍스트는 128K예요.',
    pricing: 'open-source', tags: ['LLM', '경량', 'RAG', '다국어'],
    specs: [{ label: '크기', value: '3B · 8B · 30B (덴스)' }, { label: '컨텍스트', value: '128K (Ollama 태그 기준)' }, { label: '용량 (Ollama)', value: '3B 2.1 GB · 8B 5.3 GB · 30B 17 GB' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['3B부터 30B까지 8GB 노트북에서 24GB GPU까지 고를 수 있어요', '기업용 RAG와 도구 호출에 초점을 둬서 업무 자동화에 맞아요'],
    catch: ['텍스트 전용이라 이미지는 못 읽어요', '한국어는 지원 언어에 들지만 한국어 전용 모델만큼 자연스럽지는 않을 수 있어요'],
    setup: [{ text: '8B 실행', code: 'ollama run granite4.1:8b' }],
    links: [{ label: 'Ollama 라이브러리', url: 'https://ollama.com/library/granite4.1' }], checked: '2026-11'
  },
  {
    id: 'deepseek-v4-flash', name: 'DeepSeek V4 Flash', url: 'https://huggingface.co/deepseek-ai', group: 'model',
    summary: '284B MoE에 1M 컨텍스트, 워크스테이션용 MIT 모델',
    description: 'DeepSeek이 2026년 4월 공개한 MoE 모델이에요. 모델 카드 기준 총 284B 중 활성 13B만 쓰고 MIT 라이선스예요. 모델 카드에는 아직 "preview"로 적혀 있어요. Unsloth의 UD-Q4_K_XL GGUF가 약 155GB(파일 5개)라서 램이 큰 맥 스튜디오나 워크스테이션이 있어야 해요. Ollama 공식 페이지에는 로컬 실행 태그가 없어요.',
    pricing: 'open-source', tags: ['LLM', 'MoE', '추론', '장문 컨텍스트'],
    specs: [{ label: '파라미터', value: '284B (활성 13B)' }, { label: '컨텍스트', value: '1M' }, { label: '4비트 용량', value: '약 155 GB (Unsloth UD-Q4_K_XL GGUF)' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'macOS'], openSource: true, license: 'MIT',
    pros: ['활성 파라미터가 작아서 큰 메모리만 있으면 속도는 의외로 나와요', '1M 컨텍스트에 MIT 라이선스예요'], catch: ['일반 PC로는 못 돌리고 155GB 이상의 RAM이나 VRAM이 필요해요', '로컬 실행은 Unsloth 같은 커뮤니티 GGUF에 기대야 하고 Ollama 공식 태그는 없어요'],
    setup: [{ text: 'Unsloth GGUF를 Ollama로 직접 실행 (대용량 메모리 필요)', code: 'ollama run hf.co/unsloth/DeepSeek-V4-Flash-GGUF:UD-Q4_K_XL' }],
    checked: '2026-11'
  },
  {
    id: 'glm-5-3-flash', name: 'GLM-5.3 Flash', url: 'https://huggingface.co/zai-org', group: 'model',
    summary: 'Z.ai의 MIT MoE, 320B에 활성 18B',
    description: 'Z.ai(智谱)의 GLM-5 시리즈 첫 네이티브 멀티모달 MoE 모델이에요. 모델 카드 기준 총 320B에 활성 18B이고 MIT 라이선스예요. config상 최대 컨텍스트는 1M이에요. 코딩과 에이전트용으로 쓰지만 Unsloth UD-Q4_K_XL GGUF가 약 200GB라서 개인 PC보다는 서버급 환경이 전제예요. Ollama에는 `:cloud` 태그만 있어요.',
    pricing: 'open-source', tags: ['LLM', 'MoE', '코딩', '에이전트'],
    specs: [{ label: '파라미터', value: '320B (활성 18B)' }, { label: '컨텍스트', value: '1M' }, { label: '4비트 용량', value: '약 200 GB (Unsloth UD-Q4_K_XL GGUF)' }, { label: '입력', value: '텍스트 · 이미지' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux'], openSource: true, license: 'MIT',
    pros: ['MIT라 상업 이용 제약이 거의 없어요', '큰 MoE 중에서는 활성 파라미터가 작은 편이에요', '이미지 입력까지 지원해요'], catch: ['4비트에서도 약 200GB라 일반 환경에서는 로컬 실행이 어려워요', 'Ollama의 `:cloud` 태그는 로컬이 아니라 Ollama 클라우드에서 돌아요'],
    links: [{ label: 'Ollama 라이브러리', url: 'https://ollama.com/library/glm-5.3-flash' }], checked: '2026-11'
  },
  {
    id: 'solar-open', name: 'Solar Open 100B', url: 'https://huggingface.co/upstage/Solar-Open-100B', group: 'model',
    summary: '업스테이지가 처음부터 학습한 한국어·영어 102B MoE',
    description: '업스테이지가 19.7조 토큰으로 처음부터 학습한 MoE 모델이에요. 총 102.6B에 활성 12B이고 컨텍스트는 128K, 지원 언어는 영어와 한국어예요. 가중치는 Upstage Solar License이고, 코드 파일은 Apache-2.0이에요.',
    pricing: 'open-source', tags: ['LLM', '한국어', 'MoE', '대형'],
    specs: [{ label: '파라미터', value: '102.6B (활성 12B)' }, { label: '컨텍스트', value: '128K' }, { label: '권장 사양', value: 'A100 80GB 4장 이상' }, { label: '언어', value: '영어 · 한국어' }, { label: '라이선스', value: 'Upstage Solar License' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux'], openSource: false,
    pros: ['국내 스타트업이 한국어와 영어로 처음부터 학습한 모델이에요', '라이선스가 Apache-2.0 조항을 대부분 따르고 상업 이용을 허용해요'],
    catch: ['모델 카드가 최소 A100 80GB 4장을 안내해서 개인 PC용이 아니에요', '파생 AI 모델을 배포하면 "Solar" 브랜드를 표기해야 해요(4조 e항)', 'NotaAI가 만든 INT4 양자화판이 있지만 그래도 큰 서버가 필요해요'],
    links: [{ label: 'INT4 양자화판', url: 'https://huggingface.co/nota-ai/Solar-Open-100B-NotaMoEQuant-Int4' }], checked: '2026-11'
  },
  {
    id: 'exaone-4-5', name: 'EXAONE 4.5', url: 'https://huggingface.co/LGAI-EXAONE/EXAONE-4.5-33B', group: 'model',
    summary: 'LG AI연구원의 한국어에 강한 33B 비전 모델, 비상업 라이선스',
    description: 'LG AI연구원이 2026년 4월 공개한 첫 오픈 웨이트 비전 언어 모델이에요. 33B(언어 모델 31.7B에 비전 인코더 1.29B)이고 한국어, 영어, 스페인어, 독일어, 일본어, 베트남어를 지원해요. 한국어 문맥 추론과 문서 이해가 강점이래요. 공식 GGUF가 있어서 llama.cpp로 바로 돌려요. 같은 계열의 K-EXAONE 2.0(750B, 활성 37B)은 Apache-2.0이지만 소비자 PC용은 아니에요.',
    pricing: 'open-source', tags: ['LLM', '한국어', '멀티모달', 'GGUF'],
    specs: [{ label: '파라미터', value: '33B (덴스, 비전 포함)' }, { label: '컨텍스트', value: '262,144 토큰' }, { label: 'Q4_K_M 용량', value: '약 20 GB (공식 GGUF)' }, { label: '라이선스', value: 'EXAONE AI Model License 1.2 NC (비상업)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: false,
    pros: ['국내 대기업이 한국어에 힘을 준 모델이에요', '공식 GGUF(Q4~Q8)가 있고 llama.cpp에서 돌아요'],
    catch: ['비상업(NC) 라이선스라 상업 사용과 외부 배포는 안 되고 연구와 개인용만 돼요', '이미지 입력에는 mmproj 파일이 따로 필요하고 llama.cpp b9453 이상이어야 해요'],
    setup: [{ text: 'llama.cpp로 공식 GGUF 실행 (Q4_K_M)', code: 'llama-server -hf LGAI-EXAONE/EXAONE-4.5-33B-GGUF:Q4_K_M' }],
    links: [{ label: '공식 GGUF', url: 'https://huggingface.co/LGAI-EXAONE/EXAONE-4.5-33B-GGUF' }, { label: 'Ollama의 이전 세대 exaone3.5', url: 'https://ollama.com/library/exaone3.5' }], checked: '2026-11'
  },
  {
    id: 'hyperclova-x-seed', name: 'HyperCLOVA X SEED', url: 'https://huggingface.co/naver-hyperclovax', group: 'model',
    summary: '네이버의 한국어 특화 오픈 모델, 32B Think는 이미지와 영상 입력',
    description: '네이버가 공개한 HyperCLOVA X SEED 시리즈예요. 2025년 12월 나온 SEED 32B Think(덴스 32B, 컨텍스트 128K)는 텍스트, 이미지, 영상을 받는 추론형 비전 언어 모델이에요. 한국어 지식과 수능 수학 풀이를 내세우고, 8B 옴니와 14B Think 같은 작은 모델도 올라와 있어요.',
    pricing: 'open-source', tags: ['LLM', '한국어', '멀티모달', '추론'],
    specs: [{ label: '파라미터', value: '32B Think · 14B Think · 8B Omni 등' }, { label: '컨텍스트', value: '128K (32B Think)' }, { label: '공식 추론 환경', value: 'A100 80GB 4장 (OmniServe)' }, { label: '라이선스', value: 'HyperCLOVA X SEED 라이선스 (비OSI)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Linux', 'Docker'], openSource: false,
    pros: ['한국어와 한국 문화, 시험 문제에 맞춰 만든 모델이에요', '로열티 없는 사용, 수정, 배포를 허용하고 일부 조건에만 별도 허가를 요구해요'],
    catch: ['공식 추론 가이드가 A100 80GB 4장이라 개인 PC용이 아니고 소형 모델이나 커뮤니티 양자화를 써야 해요', '월간 활성 사용자 1,000만 명 초과나 네이버와 경쟁하는 서비스는 별도 라이선스가 필요해요(4조)'],
    links: [{ label: 'SEED 32B Think', url: 'https://huggingface.co/naver-hyperclovax/HyperCLOVAX-SEED-Think-32B' }], checked: '2026-11'
  },
  {
    id: 'kanana-2', name: 'Kanana-2', url: 'https://huggingface.co/kakaocorp', group: 'model',
    summary: '카카오의 한국어 소형·MoE 모델, 1.3B부터 30B-A3B까지',
    description: '카카오가 공개한 Kanana-2 시리즈예요. 2026년 7월에 나온 3B와 1.3B 소형 모델, 2026년 1월에 나온 30B-A3B(총 30B, 활성 3B) MoE 모델이 있어요. 한국어, 영어, 일본어, 중국어, 태국어, 베트남어를 지원하고, 새 토크나이저로 한국어 토큰 효율이 이전 세대보다 30% 이상 좋아졌다고 해요. 사용자 데이터는 학습에 쓰지 않았대요.',
    pricing: 'open-source', tags: ['LLM', '한국어', '경량', 'MoE'],
    specs: [{ label: '크기', value: '1.3B · 3B · 30B-A3B (활성 3B)' }, { label: '컨텍스트', value: '32,768 토큰' }, { label: '30B 모델', value: 'instruct · thinking (2601)' }, { label: '라이선스', value: 'Kanana 라이선스 (비OSI)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: false,
    pros: ['3B와 1.3B는 노트북에서 한국어 챗봇으로 쓸 만한 크기예요', '30B-A3B는 활성 파라미터가 작아 속도 부담이 적어요'],
    catch: ['공식 저장소는 Hugging Face 가중치뿐이고 GGUF는 커뮤니티 변환본을 찾아야 해요', 'API나 클라우드로 재판매하거나 SI, 온디바이스 제품으로 팔려면 카카오와 상업 라이선스를 따로 맺어야 해요'],
    links: [{ label: 'Kanana-2 3B instruct', url: 'https://huggingface.co/kakaocorp/kanana-2-3b-instruct' }, { label: 'Kanana-2 30B-A3B thinking', url: 'https://huggingface.co/kakaocorp/kanana-2-30b-a3b-thinking-2601' }], checked: '2026-11'
  },

  /* ===== 이미지·음성 ===== */
  {
    id: 'comfyui', name: 'ComfyUI', url: 'https://www.comfy.org/', group: 'media',
    summary: '노드로 이미지와 영상 생성 흐름을 짜는 사실상 표준',
    description: '이미지와 영상 생성 모델을 노드 그래프로 이어서 쓰는 로컬 도구예요. 새 오픈 모델이 나오면 가장 먼저 지원되는 경우가 많고 커스텀 노드 생태계가 방대해요. Windows용 데스크톱 앱도 있어요.',
    pricing: 'open-source', tags: ['이미지 생성', '노드', '영상', 'GUI'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: 'GPU 백엔드', value: 'CUDA · ROCm · Metal · Intel' }, { label: '지원', value: 'SDXL · FLUX 계열 · 영상 모델 등' }, { label: '라이선스', value: 'GPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux'], openSource: true, license: 'GPL-3.0',
    pros: ['새 모델 지원이 빠르고 워크플로를 공유하고 재현하기 쉬워요', 'VRAM이 낮아도 오프로딩 옵션이 있어요'], catch: ['노드 UI라서 입문자는 익히는 데 시간이 걸려요', '커스텀 노드는 서드파티라 보안과 호환성을 직접 확인해야 해요'],
    checked: '2026-11'
  },
  {
    id: 'sd-webui-forge', name: 'Stable Diffusion WebUI Forge', url: 'https://github.com/lllyasviel/stable-diffusion-webui-forge', group: 'media',
    summary: 'AUTOMATIC1111과 비슷한 UI에 메모리 효율을 높인 포크',
    description: 'A1111 스타일의 익숙한 탭형 UI는 그대로 두고 VRAM 사용과 속도를 개선한 포크예요. SDXL과 FLUX 계열을 지원하고 확장 기능 호환성이 높아서 A1111 사용자가 옮겨 오기 쉬워요.',
    pricing: 'open-source', tags: ['이미지 생성', 'GUI', 'Stable Diffusion', '웹 UI'],
    specs: [{ label: 'OS', value: 'Windows · Linux' }, { label: 'GPU 백엔드', value: 'CUDA 중심' }, { label: '라이선스', value: 'AGPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'Linux', 'Web'], openSource: true, license: 'AGPL-3.0',
    pros: ['A1111을 써 본 사람에게 익숙한 UI예요', '낮은 VRAM에서 비교적 효율적이에요'], catch: ['업데이트 주기가 들쭉날쭉해서 새 모델 지원은 ComfyUI보다 늦을 수 있어요'],
    checked: '2026-11'
  },
  {
    id: 'fooocus', name: 'Fooocus', url: 'https://github.com/lllyasviel/Fooocus', group: 'media',
    summary: '프롬프트만 쓰면 되는 SDXL 이미지 생성기, 유지보수 모드',
    description: 'Midjourney처럼 프롬프트에만 집중하게 만든 오프라인 이미지 생성 도구예요. 오프라인 GPT-2 기반 프롬프트 보정과 자체 인페인트 알고리즘이 들어 있어요. NVIDIA GPU 최소 4GB로 돌아가고 설치 후 첫 이미지까지 클릭이 몇 번 안 걸려요.',
    pricing: 'open-source', tags: ['이미지 생성', 'SDXL', 'GUI', '입문'],
    specs: [{ label: '모델 기반', value: 'Stable Diffusion XL' }, { label: '최소 GPU', value: 'NVIDIA VRAM 4 GB' }, { label: '프로젝트 상태', value: '제한적 LTS (버그 수정만)' }, { label: '라이선스', value: 'GPL-3.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'Linux', 'Web'], openSource: true, license: 'GPL-3.0',
    pros: ['설정을 거의 안 만져도 결과가 괜찮게 나와요', '4GB VRAM에서도 시작할 수 있어요'],
    catch: ['README에 SDXL 기반이고 버그 수정만 한다고 적혀 있어서 FLUX 같은 새 모델은 안 들어와요', '새 모델을 쓰려면 ComfyUI나 Forge로 가야 해요'],
    checked: '2026-11'
  },
  {
    id: 'invokeai', name: 'InvokeAI', url: 'https://invoke.ai/', group: 'media',
    summary: '캔버스 편집 중심의 깔끔한 이미지 생성 도구',
    description: '인페인팅, 아웃페인팅, 레이어 기반 통합 캔버스가 강점인 이미지 생성 도구예요. 로컬에 설치하는 오픈소스 Community Edition이 있고 노드 워크플로도 지원해요.',
    pricing: 'open-source', tags: ['이미지 생성', '캔버스', 'GUI', '인페인팅'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: 'GPU 백엔드', value: 'CUDA · ROCm · Metal' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Docker'], openSource: true, license: 'Apache-2.0',
    pros: ['캔버스 편집이 직관적이에요', '설치를 관리해 주는 런처가 있어요'], catch: ['새 모델 지원은 ComfyUI보다 늦어요', '공식 사이트가 유료 호스팅도 같이 홍보하니 로컬 Community Edition을 골라 받아야 해요'],
    checked: '2026-11'
  },
  {
    id: 'flux2', name: 'FLUX.2 [klein] / [dev]', url: 'https://bfl.ai/', group: 'media',
    summary: 'ComfyUI와 Forge에서 쓰는 오픈 웨이트 이미지 생성·편집 모델',
    description: 'Black Forest Labs의 FLUX.2 세대 오픈 웨이트 모델이에요. 2025년 11월 32B dev가 나왔고, 2026년 1월 경량 klein(4B, 9B)이 공개됐어요. klein 4B는 Apache-2.0이고 dev와 klein 9B는 비상업 라이선스예요. 한 모델에서 이미지 생성과 참조 이미지 편집을 둘 다 하고, 이전 세대 FLUX.1(schnell은 Apache-2.0, dev는 비상업)도 아직 많이 써요.',
    pricing: 'open-source', tags: ['이미지 생성', '이미지 편집', '모델', 'ComfyUI'],
    specs: [{ label: '크기', value: 'klein 4B · 9B / dev 32B' }, { label: '라이선스', value: 'klein 4B Apache-2.0 · dev·klein 9B 비상업' }, { label: 'klein 4B VRAM', value: '약 8 GB 이상 (공식 안내)' }, { label: '실행', value: 'ComfyUI · Forge 등' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'Linux'], openSource: false,
    pros: ['klein 4B는 Apache-2.0이고 소비자 GPU에서 빨리 돌아요', '생성과 다중 참조 편집을 한 모델로 해요'], catch: ['dev와 klein 9B는 상업 사용이 제한돼서 쓰기 전에 라이선스를 읽어야 해요', 'dev(32B)는 VRAM을 많이 써서 보통 양자화판을 써요'],
    checked: '2026-11'
  },
  {
    id: 'whisper-cpp', name: 'whisper.cpp / faster-whisper', url: 'https://github.com/ggml-org/whisper.cpp', group: 'media',
    summary: 'OpenAI Whisper를 로컬에서 빠르게 돌리는 두 가지 구현',
    description: 'whisper.cpp는 C/C++로 CPU, Metal, CUDA에서 가볍게 돌아가는 구현이고, faster-whisper는 CTranslate2 기반으로 NVIDIA GPU에서 빠른 Python 구현이에요. 한국어 음성 인식이나 자막 만들기를 오프라인으로 해요. 모델은 MIT 라이선스의 large-v3-turbo(약 809M 파라미터, 한국어 포함 다국어)가 속도와 정확도 균형이 좋아서 많이 써요.',
    pricing: 'open-source', tags: ['음성 인식', 'STT', '자막', 'CLI'],
    specs: [{ label: 'OS', value: 'Windows · macOS · Linux' }, { label: 'GPU 백엔드', value: 'CUDA · Metal · Vulkan (whisper.cpp)' }, { label: '추천 모델', value: 'large-v3-turbo (약 809M, MIT)' }, { label: '라이선스', value: 'MIT (두 프로젝트 모두)' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'CLI'], openSource: true, license: 'MIT',
    pros: ['완전 오프라인으로 음성을 글로 바꿔요', '한국어를 포함한 다국어를 지원해요'], catch: ['large 모델은 정확한 대신 느리고, 없는 문장을 지어내는 환각이 나올 수 있어요'],
    setup: [{ text: 'faster-whisper 설치', code: 'pip install faster-whisper' }],
    links: [{ label: 'faster-whisper', url: 'https://github.com/SYSTRAN/faster-whisper' }], checked: '2026-11'
  },
  {
    id: 'kokoro-tts', name: 'Kokoro TTS', url: 'https://huggingface.co/hexgrad/Kokoro-82M', group: 'media',
    summary: '82M 경량 CPU 실시간 TTS, 한국어는 미지원',
    description: '파라미터 82M의 경량 음성 합성 모델이고 Apache-2.0이에요. 노트북 CPU에서도 빨리 돌아가고 영어 품질이 특히 좋아요. v1.0은 영어(미국, 영국), 일본어, 중국어, 스페인어, 프랑스어, 힌디어, 이탈리아어, 브라질 포르투갈어까지 8개 언어, 54개 음성이고 한국어는 없어요.',
    pricing: 'open-source', tags: ['TTS', '음성 합성', '경량', 'CPU'],
    specs: [{ label: '크기', value: '82M 파라미터' }, { label: '실행', value: 'CPU로 충분' }, { label: '지원 언어', value: '8개 (한국어 없음)' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'CLI'], openSource: true, license: 'Apache-2.0',
    pros: ['크기에 비해 음질이 아주 좋아요', 'GPU 없이도 실시간에 가깝게 돌아가요'], catch: ['한국어 음성이 없어서 한국어 낭독에는 못 써요. 한국어는 Piper의 kss 음성 등을 보세요', '영어 외 언어는 음성 수가 적고 품질 차이가 커요'],
    checked: '2026-11'
  },
  {
    id: 'piper-tts', name: 'Piper', url: 'https://github.com/OHF-Voice/piper1-gpl', group: 'media',
    summary: '라즈베리파이에서도 도는 빠른 로컬 TTS, 한국어 음성 1종',
    description: 'Home Assistant 음성 비서 등에서 쓰는 빠른 로컬 신경망 TTS 엔진이에요. 개발이 Open Home Foundation의 piper1-gpl 저장소로 옮겨졌고 `pip install piper-tts`로 설치해요. 공식 음성 목록에는 약 60개 언어 190개 음성이 있고, 한국어는 ko_KR-kss-medium 하나뿐이에요.',
    pricing: 'open-source', tags: ['TTS', '음성 합성', 'CPU', 'CLI'],
    specs: [{ label: '설치', value: 'pip install piper-tts' }, { label: '한국어 음성', value: 'ko_KR-kss-medium 1종' }, { label: '실행', value: 'CPU · 라즈베리파이급' }, { label: '라이선스', value: 'GPL-3.0 (엔진) · 음성별 별도' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'CLI'], openSource: true, license: 'GPL-3.0',
    pros: ['GPU 없이도 빠르고 가벼운 완전 오프라인 TTS예요', '웹 서버, Python, C/C++ API를 줘요'],
    catch: ['예전 MIT 저장소(rhasspy/piper)는 옮겨졌고 지금은 GPL-3.0이라 제품에 넣을 때 조건을 따져야 해요', '음성마다 라이선스가 달라서 상업 이용 전에 해당 음성의 라이선스를 읽어야 해요', '저장소가 메인테이너를 구한다고 공지하고 있어요'],
    links: [{ label: '음성 목록', url: 'https://huggingface.co/rhasspy/piper-voices' }], checked: '2026-11'
  },
  {
    id: 'ace-step', name: 'ACE-Step 1.5', url: 'https://github.com/ace-step/ACE-Step-1.5', group: 'media',
    summary: '8GB VRAM에서 노래 한 곡을 만드는 MIT 음악 생성 모델',
    description: '가사와 스타일 설명을 넣으면 노래를 만들어 주는 오픈소스 음악 생성 모델이에요. 10초에서 최대 10분까지 만들고, 가사는 50개 이상 언어를 지원하며 커버 생성과 리페인팅 같은 편집 기능도 있어요. 2026년 4월에는 4B DiT를 쓴 XL 모델도 나왔어요.',
    pricing: 'open-source', tags: ['음악 생성', 'TTS', '모델', 'Gradio'],
    specs: [{ label: '길이', value: '10초 ~ 10분' }, { label: 'VRAM', value: '6GB 이하도 가능, 8~16GB 권장' }, { label: '모델', value: '2B DiT · XL 4B DiT' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Web'], openSource: true, license: 'MIT',
    pros: ['MIT라 생성한 곡을 쓰는 데 라이선스 부담이 적어요', 'Windows와 macOS용 포터블 패키지가 있어서 설치가 쉬워요'],
    catch: ['XL 모델은 오프로딩과 양자화를 써도 12GB 이상이 필요해요', 'README는 덜 쓰이는 언어는 데이터가 적어 품질이 떨어질 수 있다고 안내해요 (v1 기준)'],
    setup: [{ text: '저장소를 받고 의존성 설치', code: 'uv sync' }, { text: 'Gradio UI 실행', code: 'uv run acestep' }],
    links: [{ label: '웹 체험(acemusic.ai)', url: 'https://acemusic.ai' }], checked: '2026-11'
  },
  {
    id: 'wan-2-2', name: 'Wan2.2', url: 'https://github.com/Wan-Video/Wan2.2', group: 'media',
    summary: 'Apache-2.0 영상 생성 모델, 5B는 RTX 4090급에서 가능',
    description: '알리바바 Wan-AI의 오픈 영상 생성 모델로 T2V와 I2V A14B(MoE, 480P, 720P), TI2V-5B가 있어요. 5B는 720P 24fps 생성이 되고 저장소가 4090 같은 소비자 GPU에서 돌릴 수 있다고 안내해요. ComfyUI, Diffusers, DiffSynth-Studio에서 쓸 수 있어요.',
    pricing: 'open-source', tags: ['영상 생성', '모델', 'ComfyUI', 'Apache-2.0'],
    specs: [{ label: '모델', value: 'T2V·I2V A14B · TI2V 5B' }, { label: '해상도', value: '480P · 720P (5B는 24fps)' }, { label: 'A14B 단일 GPU', value: 'README 명령은 VRAM 80GB 이상 기준' }, { label: '라이선스', value: 'Apache-2.0' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'Linux'], openSource: true, license: 'Apache-2.0',
    pros: ['상업 이용이 되는 Apache-2.0 오픈 영상 모델이에요', '5B는 소비자 GPU에서도 현실적이에요'],
    catch: ['A14B는 80GB급 GPU나 오프로딩, 양자화가 필요해요', '몇 초짜리 클립에도 수 분이 걸릴 수 있어요'],
    links: [{ label: 'Hugging Face', url: 'https://huggingface.co/Wan-AI' }], checked: '2026-11'
  },
  {
    id: 'swarmui', name: 'SwarmUI', url: 'https://github.com/mcmonkeyprojects/SwarmUI', group: 'media',
    summary: 'ComfyUI를 자동 설치해 쉬운 Generate 탭을 얹은 MIT UI',
    description: '쉬운 Generate 탭과 Comfy 워크플로 탭을 같이 주는 이미지 생성 UI예요. 설치할 때 ComfyUI를 백엔드로 자동 설치해서 ComfyUI의 새 모델 지원을 그대로 쓰고, 입문자도 쓸 수 있어요. 설치 스크립트는 Windows, Apple Silicon 맥, Linux용이 있어요.',
    pricing: 'open-source', tags: ['이미지 생성', 'ComfyUI', 'GUI', '웹 UI'],
    specs: [{ label: 'OS', value: 'Windows · Linux · macOS (M 시리즈)' }, { label: '백엔드', value: 'ComfyUI 자동 설치' }, { label: '런타임', value: '.NET 8' }, { label: '라이선스', value: 'MIT' }],
    requirements: { card: false, phone: false, account: false }, platforms: ['Windows', 'macOS', 'Linux', 'Web'], openSource: true, license: 'MIT',
    pros: ['노드를 몰라도 쓰다가 필요할 때 Comfy 탭으로 넘어가요', '설치 스크립트 하나로 시작해요'],
    catch: ['속에서 GPL-3.0 ComfyUI를 설치하니 재배포할 때 라이선스를 따로 구분해야 해요', '맥은 M 시리즈만 지원해요'],
    checked: '2026-11'
  }
]);
