const SOURCES = [
  "GitHub", "GitLab", "Codeberg", "Gitee", "SourceHut", "OpenJiuwen", "Skill Atlas"
];

const SOURCE_COLORS = {
  "GitHub": "#f85149",
  "GitLab": "#fc6d26",
  "Codeberg": "#0f80cc",
  "Gitee": "#c7234b",
  "SourceHut": "#644b8b",
  "OpenJiuwen": "#00b8a9",
  "Skill Atlas": "#a06bff"
};

const MODULES = [
  {
    id: "video",
    name: "视频生成",
    icon: "🎬",
    color: "#ff5c8a",
    desc: "文生视频 / 图生视频 / 动作迁移 / 视频编辑",
    subs: ["文生视频", "图生视频", "动作迁移", "视频编辑"]
  },
  {
    id: "image",
    name: "图像生成",
    icon: "🖼️",
    color: "#a06bff",
    desc: "文生图 / 图生图 / 风格控制",
    subs: ["文生图", "图生图"]
  },
  {
    id: "agent",
    name: "AI Agent",
    icon: "🤖",
    color: "#00b8a9",
    desc: "Agent 框架 / 应用 / 多 Agent / MCP / Skill / 插件",
    subs: ["Agent框架", "Agent应用", "多Agent协作", "MCP生态", "Skill", "插件"]
  },
  {
    id: "llm",
    name: "AI 大模型",
    icon: "🧠",
    color: "#4d7cfe",
    desc: "开源模型 / 微调训练 / 推理部署",
    subs: ["开源模型", "微调训练", "推理部署"]
  },
  {
    id: "3d",
    name: "3D 生成",
    icon: "📐",
    color: "#ff9f43",
    desc: "文生 3D / 3D 重建",
    subs: ["文生3D", "3D重建"]
  },
  {
    id: "learn",
    name: "AI 学习",
    icon: "📚",
    color: "#37c978",
    desc: "课程 / 论文 / 实操教程",
    subs: ["课程资源", "论文解读", "实操教程"]
  },
  {
    id: "feature",
    name: "AI 功能",
    icon: "🧩",
    color: "#e05bd6",
    desc: "AI 办公 / AI 助手 / 开发者工具 / 效率工具",
    subs: ["AI办公", "AI助手", "开发者工具", "效率工具"]
  }
];

const NEWS = [
  // ============ 视频生成 ============
  { module: "video", sub: "文生视频", title: "Wan2.1 多模态视频生成模型开源", desc: "阿里开源 Wan2.1，支持文本、图片、音频到视频的一体化生成，刷新开源视频生成水位。", url: "https://github.com/Wan-Video/Wan2.1", source: "GitHub" },
  { module: "video", sub: "文生视频", title: "混元视频 HunyuanVideo 开源发布", desc: "腾讯混元团队开源视频生成大模型 HunyuanVideo，多模态理解到生成全链路突破。", url: "https://github.com/TencentARC/HunyuanVideo", source: "GitHub" },
  { module: "video", sub: "图生视频", title: "EasyAnimate 图生视频框架开源", desc: "腾讯 ARC 开源 EasyAnimate，让图生视频从实验项目走向可用工具。", url: "https://github.com/TencentARC/EasyAnimate", source: "GitHub" },
  { module: "video", sub: "动作迁移", title: "AnimateDiff 动画迁移模型开源", desc: "Stability AI 开源 AnimateDiff，为任意图像注入自然、流畅的动作。", url: "https://github.com/stabilityai/animatediff", source: "GitHub" },
  { module: "video", sub: "视频编辑", title: "AutoClip 开源 AI 视频剪辑工具", desc: "本地优先的 AI 长视频自动剪成短视频，生成字幕、封面和发布文案。", url: "https://github.com/zhouxiaoka/autoclip", source: "GitHub" },

  // ============ 图像生成 ============
  { module: "image", sub: "文生图", title: "Flux.1 [schnell] 开源文生图发布", desc: "黑森林实验室发布 Flux.1 开源文生图模型，质量与效率全面提升。", url: "https://github.com/black-forest-labs/flux1-schnell", source: "GitHub" },
  { module: "image", sub: "文生图", title: "SDXL 发布", desc: "Stability AI 发布 SDXL，性能最强的开源图像生成模型。", url: "https://github.com/stabilityai/stable-diffusion-xl-base-1.0", source: "GitHub" },
  { module: "image", sub: "图生图", title: "ControlNet 控制生成开源", desc: "lllyasviel 开源 ControlNet，精准控制图像生成过程与结构。", url: "https://github.com/lllyasviel/ControlNet", source: "GitHub" },
  { module: "image", sub: "文生图", title: "Fooocus 开源即时绘图工具", desc: "lllyasviel 开源 Fooocus，本地快速体验文生图。", url: "https://github.com/lllyasviel/fooocus", source: "GitHub" },

  // ============ AI Agent ============
  { module: "agent", sub: "Agent框架", title: "OpenHands 开源 Agent 开发框架", desc: "All Hands AI 开源 OpenHands，支撑开发者构建自主 AI Agent。", url: "https://github.com/All-Hands-AI/OpenHands", source: "GitHub" },
  { module: "agent", sub: "Agent框架", title: "LangChain LangGraph Agent 编排", desc: "LangChain 发布 LangGraph，提供 Agent 状态化编排与可观测性。", url: "https://github.com/langchain-ai/langchain", source: "GitHub" },
  { module: "agent", sub: "Agent框架", title: "HKUDS CLI-Anything 开源", desc: "让所有软件变成 Agent Native 的 CLI 智能体开源项目。", url: "https://github.com/HKUDS/CLI-Anything", source: "GitHub" },
  { module: "agent", sub: "Agent框架", title: "OpenAI Agents SDK 发布", desc: "OpenAI 开源 Agents SDK，面向生产级多 Agent 协作。", url: "https://github.com/openai/agents", source: "GitHub" },
  { module: "agent", sub: "Agent应用", title: "Dify 低代码 Agent 平台", desc: "Dify 开源，拖拽式构建 AI Agent 与复杂工作流。", url: "https://github.com/langgenius/dify", source: "GitHub" },
  { module: "agent", sub: "Agent应用", title: "Firecrawl 智能体知识库", desc: "Firecrawl 为 AI Agent 提供网页接入与知识库能力。", url: "https://github.com/firecrawl/firecrawl", source: "GitHub" },
  { module: "agent", sub: "多Agent协作", title: "Microsoft AutoGen 多 Agent 框架", desc: "微软开源 AutoGen，多 Agent 对话与协作框架。", url: "https://github.com/microsoft/autogen", source: "GitHub" },
  { module: "agent", sub: "MCP生态", title: "Model Context Protocol 服务器生态", desc: "MCP 官方服务器开源，连接 LLM 与外部工具 / 数据源。", url: "https://github.com/modelcontextprotocol/servers", source: "GitHub" },
  { module: "agent", sub: "Skill", title: "Superpowers Agentic Skills 框架", desc: "Agent 技能框架与软件开发方法论，Slash Command 驱动。", url: "https://github.com/obra/superpowers", source: "Skill Atlas" },
  { module: "agent", sub: "插件", title: "Cursor Plugins 插件规范", desc: "Cursor 官方插件规范，让编辑器 AI 能力可扩展。", url: "https://github.com/cursor/plugins", source: "Skill Atlas" },

  // ============ AI 大模型 ============
  { module: "llm", sub: "开源模型", title: "DeepSeek-V3 开源大模型", desc: "DeepSeek 开源 DeepSeek-V3，强化学习与 MoE 架构引爆开源社区。", url: "https://github.com/deepseek-ai/DeepSeek-V3", source: "GitHub" },
  { module: "llm", sub: "开源模型", title: "Qwen2.5 开源大模型", desc: "阿里 Qwen2.5 系列开源，多语言能力持续领先。", url: "https://github.com/Qwen/Qwen2.5", source: "GitHub" },
  { module: "llm", sub: "开源模型", title: "Meta Llama 3.1 开源", desc: "Meta 开源 Llama 3.1，多模态大模型开放。", url: "https://github.com/meta-llama/LLaMA", source: "GitHub" },
  { module: "llm", sub: "微调训练", title: "LLaMA-Factory 开源微调框架", desc: "开源大模型高效微调框架 LLaMA-Factory。", url: "https://github.com/hiyouga/LLaMA-Factory", source: "GitHub" },
  { module: "llm", sub: "推理部署", title: "vLLM 高性能推理引擎", desc: "vLLM 开源，生产级 LLM 高性能推理。", url: "https://github.com/vllm-project/vllm", source: "GitHub" },
  { module: "llm", sub: "推理部署", title: "Ollama 本地大模型运行", desc: "Ollama 让本地运行大模型变得简单。", url: "https://github.com/ollama/ollama", source: "GitHub" },
  { module: "llm", sub: "推理部署", title: "OpenVINO 推理工具包", desc: "OpenVINO 开源，AI 模型跨平台推理部署。", url: "https://github.com/openvinotoolkit/openvino", source: "GitHub" },
  { module: "llm", sub: "微调训练", title: "MiniMind 两小时训小模型", desc: "MiniMind 开源项目，让 64M 大模型两小时从 0 训出。", url: "https://github.com/jingyaogong/minimind", source: "GitHub" },

  // ============ 3D 生成 ============
  { module: "3d", sub: "文生3D", title: "DreamFusion 文本生成 3D", desc: "Stability AI DreamFusion 用扩散模型从文本生成 3D 资产。", url: "https://github.com/stabilityai/dreamfusion", source: "GitHub" },
  { module: "3d", sub: "文生3D", title: "Point-E 文本生成 3D", desc: "OpenAI Point-E 用文本直接生成 3D 点云 / 网格。", url: "https://github.com/point-e/point-e", source: "GitHub" },
  { module: "3d", sub: "3D重建", title: "COLMAP 结构光学重建", desc: "COLMAP 开源，从多视角图片重建 3D 场景。", url: "https://github.com/colmap/colmap", source: "GitHub" },

  // ============ AI 学习 ============
  { module: "learn", sub: "课程资源", title: "fast.ai Practical Deep Learning", desc: "fast.ai 免费实战课程，面向程序员的深度学习入门。", url: "https://github.com/fastai/fastai", source: "GitHub" },
  { module: "learn", sub: "论文解读", title: "DeepSeek-V3 技术报告精读", desc: "DeepSeek-V3 技术报告：强化学习结合 MoE 架构。", url: "https://github.com/deepseek-ai/DeepSeek-V3", source: "GitHub" },
  { module: "learn", sub: "实操教程", title: "OpenAI Agents SDK 实操", desc: "OpenAI Agents SDK 入门与生产实践教程。", url: "https://github.com/openai/agents", source: "GitHub" },

  // ============ AI 功能 ============
  { module: "feature", sub: "AI办公", title: "Whisper 开源语音识别", desc: "Mozilla Whisper 开源语音识别模型，多语言支持。", url: "https://github.com/mozilla/whisper", source: "GitHub" },
  { module: "feature", sub: "AI助手", title: "Open WebUI 自托管 AI 助手", desc: "Open WebUI 开源，运行你自己的 ChatGPT 风格 AI 助手。", url: "https://github.com/open-webui/open-webui", source: "GitHub" },
  { module: "feature", sub: "AI助手", title: "GPT4All 本地对话", desc: "GPT4All 开源，离线本地大模型对话。", url: "https://github.com/nomic-ai/gpt4all", source: "GitHub" },
  { module: "feature", sub: "开发者工具", title: "LiteLLM LLM 网关", desc: "LiteLLM 开源，统一各 LLM API 的接入。", url: "https://github.com/BerriAI/litellm", source: "GitHub" },
  { module: "feature", sub: "AI办公", title: "GitLab Duo AI 智能编码", desc: "GitLab 发布 Duo AI，AI 辅助编码助手。", url: "https://gitlab.com/gitlab-org/gitlab", source: "GitLab" },

  // ============ 新增资讯：更多 AI 咨询 ============
  { module: "video", sub: "文生视频", title: "Lightricks 开源 LTX-Video", desc: "Lightricks 开源 LTX-Video，长视频生成质量持续突破。", url: "https://github.com/Lightricks/LTX-Video", source: "GitHub" },
  { module: "agent", sub: "Agent应用", title: "Flowise 低代码 AI 工作流", desc: "Flowise 开源，可视化拖拽构建 AI Agent 与 RAG 工作流。", url: "https://github.com/FlowiseAI/Flowise", source: "GitHub" },
  { module: "agent", sub: "Agent框架", title: "OpenAI GPTSwarm", desc: "OpenAI 开源 GPTSwarm，让多个 Agent 互相思考、协作优化。", url: "https://github.com/openai/gptswarm", source: "GitHub" },
  { module: "llm", sub: "开源模型", title: "Qwen3 开源发布", desc: "阿里 Qwen3 系列开源大模型发布，多语言能力更强。", url: "https://github.com/Qwen/Qwen3", source: "GitHub" },
  { module: "llm", sub: "开源模型", title: "DeepSeek-R1 开源推理", desc: "DeepSeek 开源 DeepSeek-R1，强化学习推理模型引发关注。", url: "https://github.com/deepseek-ai/DeepSeek-R1", source: "GitHub" },
  { module: "llm", sub: "推理部署", title: "NVIDIA TensorRT-LLM", desc: "NVIDIA TensorRT-LLM 开源，LLM 推理加速与部署优化。", url: "https://github.com/NVIDIA/TensorRT-LLM", source: "GitHub" },
  { module: "feature", sub: "AI助手", title: "LibreChat 开源 AI 聊天", desc: "LibreChat 开源，基于开源模型构建多模型 AI 聊天平台。", url: "https://github.com/danny-avila/LibreChat", source: "GitHub" },
  { module: "learn", sub: "论文解读", title: "DeepSeek-R1 技术报告解读", desc: "DeepSeek-R1 开源推理模型的技术报告深度解读。", url: "https://github.com/deepseek-ai/DeepSeek-R1", source: "GitHub" }
];
