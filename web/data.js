window.RADAR = {
 "generated": "2026-12-29",
 "buckets": [
  {
   "key": "d3",
   "title": "最近三天",
   "min_age": 0,
   "max_age": 3,
   "count": 8
  },
  {
   "key": "w1",
   "title": "这周内",
   "min_age": 4,
   "max_age": 7,
   "count": 17
  },
  {
   "key": "m1",
   "title": "这个月",
   "min_age": 8,
   "max_age": 30,
   "count": 86
  },
  {
   "key": "m3",
   "title": "近三个月",
   "min_age": 31,
   "max_age": 90,
   "count": 122
  }
 ],
 "themes": {
  "play": "游戏与玩物",
  "tool": "开发工具",
  "learn": "学习教程",
  "visual": "可视化创意",
  "ai_app": "AI 应用",
  "runtime": "模型与运行时",
  "infra": "基础设施"
 },
 "items": [
  {
   "repo": "janestreet/agent_skills",
   "url": "https://github.com/janestreet/agent_skills",
   "what": "Jane Street 开源的 AI agent 技能合集，目前只有一个苏格拉底式家教技能，用 SKILL.md 提示词实现。",
   "why": "大厂内部 agent 技能首次外流，纯提示词零依赖，正好配你本地的 Ollama 模型玩教学。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.886,
   "stars": 22119,
   "created_at": "2026-11-03",
   "language": "",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "把 socratic-tutor 的 SKILL.md 粘进 Ollama 的 system prompt，让它用苏格拉底法教你一个你正在学的课程主题，并记录它提问的节奏。",
   "hype": [],
   "picked": true
  },
  {
   "repo": "51bodila/quant-trading-math",
   "url": "https://github.com/51bodila/quant-trading-math",
   "what": "把量化交易背后的数学拆成10个等级50个公式，每个公式配一句解释、赚钱算例、面试题和可导入的Python函数。",
   "why": "纯numpy+scipy，无需GPU，pip一条命令装好，还能当MCP服务器让本地AI调用150个测试过的函数。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m1",
   "category": "run_now",
   "total": 0.876,
   "stars": 4199,
   "created_at": "2026-12-09",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "pip"
   },
   "concepts": [
    "函数",
    "模块与子模块",
    "numpy数组",
    "单元测试",
    "CSV读写",
    "命令行参数"
   ],
   "assignment": "用qtmath-check跑一份自己构造的日收益率CSV，解释夏普比率是否显著以及为什么多次回测会造出假赢家。",
   "hype": [],
   "picked": true
  },
  {
   "repo": "luka0x12/Lyra",
   "url": "https://github.com/luka0x12/Lyra",
   "what": "14岁少年用单张RTX 3060 Ti从零训练326M参数Transformer，含预训练、SFT和终端聊天全流程。",
   "why": "8G显存就能跑推理，作者同款硬件，故事性强，适合一小时内部署体验并讲给别人听。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m1",
   "category": "run_now",
   "total": 0.859,
   "stars": 2093,
   "created_at": "2026-12-02",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": 8,
    "install": "pip"
   },
   "concepts": [
    "类",
    "生成器",
    "上下文管理器",
    "文件读写",
    "命令行参数"
   ],
   "assignment": "下载Instruct权重跑通chat.py，然后阅读model.py，画出RMSNorm和SwiGLU在数据流中的位置。",
   "hype": [],
   "picked": true
  },
  {
   "repo": "danielwh2/sprite-stacking",
   "url": "https://github.com/danielwh2/sprite-stacking",
   "what": "把四视图像素画雕刻成体素切片，生成可旋转的伪3D精灵，附带HTML查看器和导出工具。",
   "why": "Agent skill 形态正流行，配合 Claude Code 等工具，一小时就能做出能转的像素小物件。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.827,
   "stars": 2553,
   "created_at": "2026-11-20",
   "language": "HTML",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "pip"
   },
   "concepts": [
    "列表",
    "字典",
    "NumPy 数组",
    "Pillow 图像处理",
    "命令行参数"
   ],
   "assignment": "用四张自绘像素视图跑通 views_to_slices.py，调整 --slices 与 --round，对比切片数与圆角雕刻对旋转效果的影响。",
   "hype": [],
   "picked": true
  },
  {
   "repo": "patch-gg/pixelfx",
   "url": "https://github.com/patch-gg/pixelfx",
   "what": "244 个像素风特效动画，每个都是独立小段 JS 代码，可在浏览器实时播放、换色、导出精灵表，附 Claude Code 生成新特效的技能。",
   "why": "纯前端 canvas 特效库，无需显卡和模型，打开网页就能玩，还能用 Claude Code 自己加特效，一小时足够上手。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.806,
   "stars": 14456,
   "created_at": "2026-10-30",
   "language": "JavaScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": true
  },
  {
   "repo": "n4ze3m/tiny-voca",
   "url": "https://github.com/n4ze3m/tiny-voca",
   "what": "4.5M 参数、18MB 的双音色英文 TTS 模型，从零训练，支持 PyTorch、ONNX 和浏览器运行。",
   "why": "模型极小，CPU 上就能跑到 70 倍实时，8G 显存笔记本毫无压力，一小时就能试听。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.794,
   "stars": 792,
   "created_at": "2026-11-14",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": 0,
    "install": "pip"
   },
   "concepts": [
    "命令行参数",
    "模块导入",
    "文件读写",
    "函数调用"
   ],
   "assignment": "用 tiny_voca.infer.speak_text 写一个脚本，把一段英文文本按句子切分，分别用 F2 和 M2 音色合成并拼成一个 wav 文件。",
   "hype": [],
   "picked": false
  },
  {
   "repo": "RitOnchain/awesome-free-ai-apis",
   "url": "https://github.com/RitOnchain/awesome-free-ai-apis",
   "what": "整理 89 家免费 AI API 服务商与 458 个免费模型，附密钥申请、限额、调用示例和 Claude Code 配置。",
   "why": "本地 8G 显存跑不动大模型，免费云端 API 能补上能力，且 82 家免绑卡。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "run_now",
   "total": 0.784,
   "stars": 3481,
   "created_at": "2026-12-10",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "pip"
   },
   "concepts": [
    "requests",
    "环境变量",
    "异常处理"
   ],
   "assignment": "申请一个免费 API 密钥，写脚本调用并对比本地 Ollama 的响应速度与质量。",
   "hype": [
    "创建与最近更新同为 2026-12-10，3045 star 疑似集中增长",
    "README 含赞助商横幅与关注引导，营销话术较重"
   ],
   "picked": true
  },
  {
   "repo": "hitkeeen/blender-ai-mcp-addon",
   "url": "https://github.com/hitkeeen/blender-ai-mcp-addon",
   "what": "Blender 插件加内置 MCP 服务器，让 AI 通过对话检查场景、建模、改材质并执行多步工作流。",
   "why": "MCP 协议正热，Blender 加本地 Ollama 的组合门槛低，适合一小时内在笔记本上试玩。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.782,
   "stars": 2278,
   "created_at": "2026-11-12",
   "language": "",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [
    "函数",
    "字典",
    "类",
    "异步",
    "HTTP 请求"
   ],
   "assignment": "用 Ollama 本地模型连接插件，让 AI 在 Blender 里生成三个物体并改一次材质，记录工具调用过程。",
   "hype": [],
   "picked": false
  },
  {
   "repo": "iamajmeena/neonclipping",
   "url": "https://github.com/iamajmeena/neonclipping",
   "what": "本地开源视频切片引擎，粘贴链接自动下载音频、用字幕或Whisper转写、按音量与语气挑高光，再用Ollama写标题钩子，输出带字幕的9:16竖屏片段。",
   "why": "OpusClip类云端切片工具要订阅，这个全本地免费，8G显存可跑小模型，两分钟出片，适合当谈资。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.768,
   "stars": 3690,
   "created_at": "2026-11-19",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": 8,
    "install": "installer"
   },
   "concepts": [
    "subprocess",
    "正则表达式",
    "JSON",
    "HTTP请求",
    "文件路径处理"
   ],
   "assignment": "把音频能量打分函数单独抽出来，用一段自己录的音频画出响度曲线并标出前三个峰值时间点。",
   "hype": [
    "创建仅两天即2100+星，增长异常快",
    "README通篇对比营销与求star/关注话术"
   ],
   "picked": false
  },
  {
   "repo": "pithings/unkernel",
   "url": "https://github.com/pithings/unkernel",
   "what": "把真实 Linux 7.x 内核编译成单个 WebAssembly 模块，带 MMU，能在浏览器或 Node 里不到一秒启动到 shell。",
   "why": "最近刚更新，6千多星，浏览器里点开就能玩 Linux，不用装虚拟机，适合一小时内的折腾。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.767,
   "stars": 7928,
   "created_at": "2026-11-12",
   "language": "TypeScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "51bodila/all-uncensored-ai",
   "url": "https://github.com/51bodila/all-uncensored-ai",
   "what": "一条命令检测本机显存与内存，从上百个无审查模型中挑最合适的，自动装进 Ollama 并调好上下文长度。",
   "why": "本地无审查模型选择成本高，Ollama 默认 4K 上下文易失忆，这个工具把选型、安装、调参一次做完。",
   "theme": "runtime",
   "theme_title": "模型与运行时",
   "bucket": "m1",
   "category": "run_now",
   "total": 0.756,
   "stars": 9435,
   "created_at": "2026-12-10",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": 8,
    "install": "installer"
   },
   "concepts": [
    "子进程调用",
    "命令行参数解析",
    "JSON 配置",
    "HTTP 请求"
   ],
   "assignment": "写一个脚本读取本机显存和内存，按参数量筛选能跑得动的 Ollama 模型并打印推荐列表。",
   "hype": [
    "创建与更新同为 2026-12-10，3140 星疑似短期冲榜",
    "README 通篇营销话术与对比表格"
   ],
   "picked": false
  },
  {
   "repo": "ersinkoc/phonebox",
   "url": "https://github.com/ersinkoc/phonebox",
   "what": "把旧安卓手机变成电脑桌面副屏和触控面板，通过 USB 或 Wi-Fi 连接 Windows、Linux、macOS 桌面端，内置 146 个小组件和 30 套模板。",
   "why": "旧手机闲置率高，这个项目无需 root 和云服务，一小时内就能把旧手机变成系统监控和 AI 会话看板。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.755,
   "stars": 20692,
   "created_at": "2026-11-07",
   "language": "JavaScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "gary23w/f-ck_data_brokers",
   "url": "https://github.com/gary23w/f-ck_data_brokers",
   "what": "单文件 Python 脚本，自动向数百家数据经纪商发送退订与删除个人数据的法律请求信。",
   "why": "AI 爬虫让数据经纪商规模暴涨，个人隐私清理需求上升，此项目以零依赖脚本形式提供自助方案。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "save",
   "total": 0.748,
   "stars": 14078,
   "created_at": "2026-11-26",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [
    "文件读写",
    "HTTP 请求",
    "字符串模板",
    "命令行参数"
   ],
   "assignment": "用 Python 读取一份 CSV 中的经纪商名单，为每条记录生成一封带占位符替换的退订邮件草稿并保存到本地。",
   "hype": [],
   "picked": false
  },
  {
   "repo": "krisgfx9/Wireless-Device-Battery-Monitor",
   "url": "https://github.com/krisgfx9/Wireless-Device-Battery-Monitor",
   "what": "Windows 任务栏小工具，直接读取罗技、雷蛇、PS/Xbox 等无线外设电量，无需厂商软件。",
   "why": "4715 星、350KB 纯 C++ 托盘程序，装完即用，正好补上你笔记本外设电量看不见的痛点。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.745,
   "stars": 8948,
   "created_at": "2026-11-16",
   "language": "C++",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "lymvista/DeskDive",
   "url": "https://github.com/lymvista/DeskDive",
   "what": "16MB Rust 桌面代理，毫秒级截屏与点击，可接 Ollama、DeepSeek 或 MCP 控制电脑。",
   "why": "桌面操作 agent 正热，它体积小、支持 Windows 和本地 Ollama，适合尝鲜。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "run_now",
   "total": 0.736,
   "stars": 6924,
   "created_at": "2026-12-15",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "Misakago/banana-live2d-studio",
   "url": "https://github.com/Misakago/banana-live2d-studio",
   "what": "浏览器端 WebGL2 虚拟形象工作室，用摄像头做面部追踪驱动 Live2D 角色，带物理和角色包。",
   "why": "纯前端 WebGL2 加 MediaPipe，打开网页就能玩，无需本地大模型，8G 显存笔记本毫无压力。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m1",
   "category": "run_now",
   "total": 0.732,
   "stars": 3180,
   "created_at": "2026-12-09",
   "language": "TypeScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "livliv-dev/player",
   "url": "https://github.com/livliv-dev/player",
   "what": "浏览器端 2.5D 虚拟形象播放器，支持口型同步、摄像头面部追踪，兼容 LivLiv、VRM、PNGTuber 角色。",
   "why": "纯前端 WebGL2 渲染，无需显卡算力，自带 21 个角色，几分钟就能在网页里跑起来。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.732,
   "stars": 1676,
   "created_at": "2026-11-04",
   "language": "TypeScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "saadkamal/opensky",
   "url": "https://github.com/saadkamal/opensky",
   "what": "开源桌面 AI 代理，用语音或文字控制电脑，可接 ChatGPT、Gemini 或本地 Ollama 与 Whisper。",
   "why": "Windows 有签名安装包，支持 Ollama 离线运行，适合在 8G 显存笔记本上体验桌面代理。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "run_now",
   "total": 0.731,
   "stars": 9523,
   "created_at": "2026-12-14",
   "language": "JavaScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "liebridunin1973/meshmuse",
   "url": "https://github.com/liebridunin1973/meshmuse",
   "what": "Blender 插件，在视口内用本地或云端大模型对话，逐步生成物体、材质和灯光，并内置 MCP 服务供外部 AI 客户端连接。",
   "why": "本地 LLM 加 MCP 正热，把 AI 直接接进 Blender 做场景搭建，8G 显存笔记本也能试。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "run_now",
   "total": 0.721,
   "stars": 1460,
   "created_at": "2026-12-07",
   "language": "",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "FrigadeHQ/yogurt",
   "url": "https://github.com/FrigadeHQ/yogurt",
   "what": "本地优先的 AI 会议记录桌面应用，用 whisper.cpp 转写、llama.cpp 本地模型生成摘要，数据不出本机。",
   "why": "Granola 类会议笔记工具的免费开源替代，Electron 桌面端已提供 Windows 安装包，隐私卖点清晰。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.718,
   "stars": 4524,
   "created_at": "2026-11-10",
   "language": "TypeScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "QwinkleTee/fastsh",
   "url": "https://github.com/QwinkleTee/fastsh",
   "what": "Rust 写的 Windows 单文件命令行执行器，内置 59 个常用命令，兼做网页蒸馏和 MCP 服务器，给 AI 编码代理提速。",
   "why": "AI 编码代理在 Windows 上每条命令都要新开 shell，慢 150ms 以上，还常卡 25-60 秒等管道 EOF，这个工具直接解决。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "run_now",
   "total": 0.715,
   "stars": 2915,
   "created_at": "2026-12-06",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "Noniv/abyssal-garden",
   "url": "https://github.com/Noniv/abyssal-garden",
   "what": "单文件 97KB 的 WebGPU 浏览器水下世界，代码生成海藻林、沉船、蝠鲼与实时合成音效，可自由游动。",
   "why": "零依赖单 HTML 文件，下载即玩，正好用一小时体验 WebGPU 生成式场景的观感。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.708,
   "stars": 3289,
   "created_at": "2026-11-12",
   "language": "JavaScript",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "cihataykas/talktofit-3d-exercises",
   "url": "https://github.com/cihataykas/talktofit-3d-exercises",
   "what": "680个3D健身动作库，用代码生成动作而非视频，含网页、iOS、Android播放器，可切换正确与错误姿势。",
   "why": "纯前端Three.js渲染，无需GPU和模型，浏览器即可体验，适合快速上手演示。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "w1",
   "category": "run_now",
   "total": 0.706,
   "stars": 1496,
   "created_at": "2026-12-23",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": true
  },
  {
   "repo": "siliconjungle/shapeshift-labs-ink-studio",
   "url": "https://github.com/siliconjungle/shapeshift-labs-ink-studio",
   "what": "JavaScript 工具包，用 SDF 雕刻像素风高斯泼溅模型，支持动画、物理与程序化场景，可 CLI 渲染出图。",
   "why": "纯 JS 无运行时依赖，Node 18 即可跑，CPU 渲染不吃显存，适合一小时试玩生成像素 3D 图。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.7,
   "stars": 1712,
   "created_at": "2026-11-16",
   "language": "JavaScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "EddizEge/nobody",
   "url": "https://github.com/EddizEge/nobody",
   "what": "纯 TypeScript+WebGPU 实时程序化人脸：无贴图无扫描，可捏脸、泼水、吹风、调年龄 8-90 岁。",
   "why": "662 星创意编程项目，单 HTML 文件，浏览器里直接玩，适合当谈资。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "d3",
   "category": "run_now",
   "total": 0.699,
   "stars": 662,
   "created_at": "2026-12-27",
   "language": "TypeScript",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": true
  },
  {
   "repo": "Sudhendra/pretrain-index",
   "url": "https://github.com/Sudhendra/pretrain-index",
   "what": "预训练技术知识库：360篇技术规格、1480条关系边、25家前沿实验室档案，带REST/MCP接口。",
   "why": "近期更新频繁，MCP接口可直接接入本地Ollama，适合快速查预训练方法。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m1",
   "category": "save",
   "total": 0.699,
   "stars": 1833,
   "created_at": "2026-12-19",
   "language": "TypeScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "用本地Ollama模型通过MCP接口查询该知识库，整理三条预训练技巧并对比论文与代码差异。",
   "hype": [],
   "picked": false
  },
  {
   "repo": "anefzaoui/misterdownloadmanager",
   "url": "https://github.com/anefzaoui/misterdownloadmanager",
   "what": "纯 Rust 编写的开源下载管理器，支持多线程加速、BT/磁力、m3u8 与 yt-dlp 视频下载，带 egui 界面和浏览器扩展。",
   "why": "star 过万但创建仅三周，更新极快；作为 IDM 免费替代品，普通 Windows 用户可直接装来用。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.699,
   "stars": 27847,
   "created_at": "2026-10-29",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建约三周即获 1.1 万 star，与项目体量不匹配",
    "README 通篇对标 IDM 的营销话术（5× faster、free forever）"
   ],
   "picked": false
  },
  {
   "repo": "Ray-lea/Argus",
   "url": "https://github.com/Ray-lea/Argus",
   "what": "用 Rust 和 GPUI 编写的 Windows 任务管理器，可替代系统自带的任务管理器，实时查看进程与资源占用。",
   "why": "近期热度很高，但它是 Rust 桌面应用，与本地 AI 模型无关，也不涉及 Python。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.693,
   "stars": 42170,
   "created_at": "2026-10-12",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "brocketdesign/cat-cursor",
   "url": "https://github.com/brocketdesign/cat-cursor",
   "what": "把鼠标指针换成会追着鼠标跑的动画猫/狐狸/兔子，带音效、玩具和自定义外观的桌面宠物。",
   "why": "刚发布一天就有 1500 星，Windows 版已提供但作者自称测试较少，适合尝鲜。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "w1",
   "category": "run_now",
   "total": 0.692,
   "stars": 1519,
   "created_at": "2026-12-25",
   "language": "Swift",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": true
  },
  {
   "repo": "JuneYaooo/rea-video",
   "url": "https://github.com/JuneYaooo/rea-video",
   "what": "用 AI agent 逐镜头拆解视频，判断是实拍、AI 生成还是代码制作，并输出 VIDEO.md 复刻方案。",
   "why": "短视频与 AI 生成视频爆发，逆向拆解镜头成为创作者和 agent 的新需求，star 已近万。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "save",
   "total": 0.692,
   "stars": 22618,
   "created_at": "2026-10-29",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "pip"
   },
   "concepts": [
    "命令行调用",
    "JSON 解析",
    "子进程",
    "文件读写"
   ],
   "assignment": "用 Python 调用 ffmpeg 把一段短视频按镜头切分，并输出每个镜头的时长与首帧截图。",
   "hype": [],
   "picked": false
  },
  {
   "repo": "Wangdev0/ebti",
   "url": "https://github.com/Wangdev0/ebti",
   "what": "把 Solana、Robinhood Chain 和 CSV 交易记录统一成带哈希证明的 JSONL 事件日志，提供 CLI 查看与校验。",
   "why": "链上数据与券商记录格式各异，这个轻量 CLI 能一键归一化并验证记录未被篡改，适合快速上手。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "run_now",
   "total": 0.69,
   "stars": 1150,
   "created_at": "2026-11-30",
   "language": "TypeScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "zhinea/tinydroid",
   "url": "https://github.com/zhinea/tinydroid",
   "what": "单进程运行 Android 11 应用的兼容层，无需虚拟机，约 50MB 内存，支持 Windows、Linux 和浏览器。",
   "why": "821 星的新项目，Windows 解压即用，拖入 APK 就能跑，一小时可上手体验。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "d3",
   "category": "run_now",
   "total": 0.682,
   "stars": 821,
   "created_at": "2026-12-28",
   "language": "C",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": true
  },
  {
   "repo": "context-dot-dev/blood-browser",
   "url": "https://github.com/context-dot-dev/blood-browser",
   "what": "用自研语言 Blood 从零写的无头浏览器，单文件 26MB，支持抓取、截图和 Playwright/MCP 接口。",
   "why": "不依赖 Chromium 的轻量浏览器刚发布，Windows 有安装脚本，适合尝鲜自动化抓取。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "w1",
   "category": "run_now",
   "total": 0.677,
   "stars": 4374,
   "created_at": "2026-12-25",
   "language": "JavaScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建仅3天即4374星，增长异常",
    "README 大量营销徽章与推广链接"
   ],
   "picked": true
  },
  {
   "repo": "HKUDS/Game-Anything",
   "url": "https://github.com/HKUDS/Game-Anything",
   "what": "把任意知识点用 AI 生成可交互浏览器小游戏，内置 GameHub 分享与游戏化学习示例。",
   "why": "刚开源两天近三千星，主打 AI 生成游戏学知识，话题新且演示直观。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m1",
   "category": "save",
   "total": 0.677,
   "stars": 9905,
   "created_at": "2026-12-06",
   "language": "JavaScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [
    "异步",
    "类",
    "字典"
   ],
   "assignment": "用 ga init 生成一个讲解排序算法的小游戏，并改一条游戏规则观察效果。",
   "hype": [
    "创建仅一天即近三千星，更新日期与创建日期相邻，疑似集中推广"
   ],
   "picked": false
  },
  {
   "repo": "sai2fast/zword",
   "url": "https://github.com/sai2fast/zword",
   "what": "面向 AI agent 的逆向工程引擎，用 Rust 编写，可把二进制文件反编译成带类型标注的 C 伪代码，并原生提供 MCP 服务。",
   "why": "它把 Ghidra 需要几十分钟的全量反编译压缩到几十秒，还能直接接入本地 agent，适合在笔记本上体验。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "save",
   "total": 0.674,
   "stars": 7153,
   "created_at": "2026-12-07",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "BilibiliSponsorBlock/plugin",
   "url": "https://github.com/BilibiliSponsorBlock/plugin",
   "what": "移植自 SponsorBlock 的 B 站浏览器插件，自动跳过视频中的赞助广告、片头片尾等片段。",
   "why": "近期更新活跃，685 星的小众实用工具，与本地 AI 无关但装完即用。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "run_now",
   "total": 0.673,
   "stars": 2166,
   "created_at": "2026-12-05",
   "language": "TypeScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "haziqahmedqasmi/PeakCut",
   "url": "https://github.com/haziqahmedqasmi/PeakCut",
   "what": "自托管长视频与直播切片工具，自动转录、AI 选高光片段、裁成 9:16 竖屏加逐词字幕并发布。",
   "why": "687 星新项目，支持 Ollama 本地模型，无需 API key 也能按响度切片，适合一小时折腾。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "save",
   "total": 0.672,
   "stars": 2325,
   "created_at": "2026-11-14",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "pip"
   },
   "concepts": [
    "异步",
    "子进程",
    "环境变量",
    "HTTP 服务",
    "JSON"
   ],
   "assignment": "用 Ollama 本地模型跑通一次切片，记录 AI 选段与按响度选段的差异。",
   "hype": [],
   "picked": false
  },
  {
   "repo": "RadianPenguinBewitch/CyberCAT-SimpleGUI-Afterglow",
   "url": "https://github.com/RadianPenguinBewitch/CyberCAT-SimpleGUI-Afterglow",
   "what": "《赛博朋克2077》存档编辑器 Windows 分支，支持分支工作副本、字段级对比和背包改动选择性审查。",
   "why": "纯 Windows 桌面工具，装完即用，能直观演示存档改动的 diff 审查流程，适合一小时上手。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "w1",
   "category": "run_now",
   "total": 0.671,
   "stars": 514,
   "created_at": "2026-12-23",
   "language": "",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "EL4CTEO/fast-anything",
   "url": "https://github.com/EL4CTEO/fast-anything",
   "what": "用 AI 编码代理定位 Python/Node/Ruby 等应用中最慢的少数函数，自动移植成 Rust 并回放真实调用验证等价后热替换。",
   "why": "它把「重写整个项目」缩小成「只重写 5% 热点」，并用录制调用做等价性证明，是当下 agent 工具链里少见的可验证闭环。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "save",
   "total": 0.671,
   "stars": 8410,
   "created_at": "2026-11-21",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [
    "性能分析",
    "函数调用",
    "FFI",
    "边界情况"
   ],
   "assignment": "用 cProfile 找出自己一个小脚本里最耗时的函数，记录它的输入输出样例，再尝试用 Rust 重写并用同样样例对比结果。",
   "hype": [
    "创建两天即 2029 star，增长曲线异常",
    "README 含 Trendshift 徽章与演示 GIF，营销包装较重"
   ],
   "picked": false
  },
  {
   "repo": "microsoft/FreeHand",
   "url": "https://github.com/microsoft/FreeHand",
   "what": "微软开源的极简 agent 框架：只给模型一个 bash 工具和约 200 字提示，让模型自行管理上下文，并计量 token、成本与耗时。",
   "why": "主打“弱模型靠预设流程、强模型靠放手”，在多个基准上比主流 harness 更省更快，适合观察 agent 设计取舍。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "save",
   "total": 0.67,
   "stars": 15011,
   "created_at": "2026-11-17",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "pip"
   },
   "concepts": [
    "子进程",
    "命令行参数",
    "异步",
    "上下文管理"
   ],
   "assignment": "用 Ollama 本地模型跑一次 Freehand，记录它执行一个简单文件整理任务时的 bash 调用序列与 token 消耗。",
   "hype": [],
   "picked": false
  },
  {
   "repo": "fursonek/smooth",
   "url": "https://github.com/fursonek/smooth",
   "what": "用 Rust 写的 Windows 11 桌面外壳，替代任务栏、开始菜单和 Alt+Tab，带玻璃质感悬浮栏与可展开胶囊面板。",
   "why": "刚发布 0.5 早期版，一天内涨到 3000 星，提供 --try 模式可先与原生任务栏并存试用。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "w1",
   "category": "run_now",
   "total": 0.669,
   "stars": 10890,
   "created_at": "2026-12-24",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建次日即 3000 星，增长异常"
   ],
   "picked": false
  },
  {
   "repo": "LewisOrton/tailremote",
   "url": "https://github.com/LewisOrton/tailremote",
   "what": "0.5MB 原生远程桌面主机，通过 Tailscale 或局域网以 WebRTC 传输 HEVC 画面，支持 Windows 和 macOS。",
   "why": "远程桌面工具普遍体积大、依赖云端；这个项目用极小的原生程序实现点对点低延迟串流。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "skip",
   "total": 0.668,
   "stars": 19534,
   "created_at": "2026-12-02",
   "language": "C",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建仅17天即获1.1万+ star，增长异常",
    "README 通篇营销话术与自封的 #1 Benchmark",
    "主推让 AI agent 自动安装，引导性较强"
   ],
   "picked": false
  },
  {
   "repo": "RitOnchain/awesome-claude-trading",
   "url": "https://github.com/RitOnchain/awesome-claude-trading",
   "what": "量化交易学习课程与工具集，含44个策略、13个可运行Python回测和Claude提示词模板。",
   "why": "创建次日即更新，star数异常偏高，内容偏教程而非可直接跑的项目。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m1",
   "category": "save",
   "total": 0.662,
   "stars": 4857,
   "created_at": "2026-12-08",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "pip"
   },
   "concepts": [
    "pandas",
    "回测",
    "函数",
    "类"
   ],
   "assignment": "挑一个策略回测脚本，在本地跑通并解释它为什么可能过拟合。",
   "hype": [
    "创建次日即4284星，增长异常",
    "README通篇引导关注X账号和star",
    "fork比例极低"
   ],
   "picked": false
  },
  {
   "repo": "Gathin23/cleanyourtv",
   "url": "https://github.com/Gathin23/cleanyourtv",
   "what": "通过 Wi-Fi 用 ADB 卸载 Android TV 和 Google TV 的预装臃肿应用，并换成仿 Apple TV 的干净启动器，支持一键恢复。",
   "why": "近期热度极高，登上 GitHub 周榜第一，被多家科技媒体报道；它解决智能电视广告和隐私问题，操作门槛低。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "save",
   "total": 0.66,
   "stars": 67355,
   "created_at": "2026-10-17",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [
    "subprocess",
    "命令行参数解析",
    "网络通信"
   ],
   "assignment": "用 Python 写一个脚本，通过 ADB 连接电视并列出已安装的第三方应用包名。",
   "hype": [
    "创建到更新不足一个月即获 5.6 万星，增长异常迅猛",
    "README 大量引用媒体报道和趋势徽章，营销色彩较重"
   ],
   "picked": false
  },
  {
   "repo": "bookwjitchieni1986/blender-ai-mcp-addon",
   "url": "https://github.com/bookwjitchieni1986/blender-ai-mcp-addon",
   "what": "Blender 插件加内置 MCP 服务器，让 AI 通过对话检查场景、建模、改材质并执行多步任务。",
   "why": "MCP 正成为 AI 连接外部工具的标准，这个项目把本地 Ollama 和 Blender 直接打通，适合动手试。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "save",
   "total": 0.651,
   "stars": 2750,
   "created_at": "2026-11-19",
   "language": "",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [
    "MCP 协议",
    "工具调用",
    "bpy 脚本"
   ],
   "assignment": "用 Ollama 本地模型连接插件，让 AI 在 Blender 里生成一个带材质的立方体并截图验证。",
   "hype": [],
   "picked": false
  },
  {
   "repo": "deepseek-ai/chat-demo",
   "url": "https://github.com/deepseek-ai/chat-demo",
   "what": "DeepSeek 官方静态聊天前端，浏览器直连 API，支持多会话、分支、附件、语音与 Mermaid 渲染。",
   "why": "刚发布一天就 856 星，官方出品，无需后端，双击 index.html 即可体验。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "save",
   "total": 0.649,
   "stars": 5751,
   "created_at": "2026-11-12",
   "language": "TypeScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "forwardartisantell/Polling-Pulse",
   "url": "https://github.com/forwardartisantell/Polling-Pulse",
   "what": "Windows 手柄轮询率测试工具，对比 USB、接收器与蓝牙的摇杆输入延迟，带百分位视图和 CSV 导出。",
   "why": "近期更新到 v1.2.0，提供安装包和便携版，无需显卡，普通 Windows 笔记本即可运行。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "run_now",
   "total": 0.648,
   "stars": 513,
   "created_at": "2026-12-21",
   "language": "",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "ACE-Music/ACE-Music-V1-Flash",
   "url": "https://github.com/ACE-Music/ACE-Music-V1-Flash",
   "what": "ACE Music V1 Flash 是本地文本生成整首歌的开源模型，基于循环 Transformer 加 DiT 与音频解码器，支持流式输出。",
   "why": "2193 星，三天内更新，宣称 8GB 笔记本显卡可跑，正好匹配你的硬件与一小时折腾预算。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "save",
   "total": 0.646,
   "stars": 8514,
   "created_at": "2026-12-11",
   "language": "JavaScript",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": 8,
    "install": "installer"
   },
   "concepts": [
    "推理调用",
    "流式生成",
    "HTTP API"
   ],
   "assignment": "用 acemusic 的 HTTP API 写一个 Python 脚本，输入一段歌词自动生成 30 秒歌曲并保存为 wav。",
   "hype": [
    "创建到更新仅 3 天即 2193 星，增长偏快",
    "标题与文案含 SOTA、Loop Is All You Need 等营销式表述"
   ],
   "picked": false
  },
  {
   "repo": "wrong-nebula/forma",
   "url": "https://github.com/wrong-nebula/forma",
   "what": "纯 Rust 写的无头 3D 建模引擎，用声明式管道语言给 AI agent 生成和布尔运算实体模型，带 CLI 和 MCP 服务。",
   "why": "体积仅 1.7MB、内存十几 MB，比无头 Blender 快几十倍，还能直接接 Ollama 当 agent 工具。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "save",
   "total": 0.636,
   "stars": 11456,
   "created_at": "2026-12-02",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建两天即近 8000 star，增速异常",
    "README 通篇对比营销话术与夸张倍数"
   ],
   "picked": false
  },
  {
   "repo": "hollow-445/windows-keyboard-manager",
   "url": "https://github.com/hollow-445/windows-keyboard-manager",
   "what": "Windows 键盘重映射工具，支持自定义布局、可编程按键、多层键位与 tap-hold 动作，用 Haskell 编写。",
   "why": "免费开源替代商业键盘定制软件，普通 Windows 笔记本即可用，与本地 AI 折腾无关但日常提效明显。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.636,
   "stars": 2037,
   "created_at": "2026-11-27",
   "language": "Haskell",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "DevedevT/FFmpeg-GUI-Editor-Windows",
   "url": "https://github.com/DevedevT/FFmpeg-GUI-Editor-Windows",
   "what": "Windows 上免安装的 FFmpeg 图形界面视频编辑器，支持无损裁剪、压缩、格式转换、字幕和批量处理。",
   "why": "下载 exe 和 libvlc.dll 两个文件即可使用，无需配置环境，适合快速处理视频素材。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.629,
   "stars": 1229,
   "created_at": "2026-11-12",
   "language": "Visual Basic .NET",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "cayden970207/nb3-pixel-character-craft",
   "url": "https://github.com/cayden970207/nb3-pixel-character-craft",
   "what": "Nano Banana 3 的 Agent Skill：用 CC0 二骨 IK 白模和风格模板生成像素角色精灵表，含四足宠物参数化引擎。",
   "why": "像素游戏美术生成正热，V3 新增四足宠物参数化白模与自动镜像拼表，1251 星说明社区关注。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "m1",
   "category": "save",
   "total": 0.627,
   "stars": 1862,
   "created_at": "2026-12-13",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [
    "命令行参数",
    "图像处理",
    "文件读写",
    "JSON"
   ],
   "assignment": "用 build_quad_mannequins.py 的滑块参数生成一只自定义四足宠物白模，并写脚本统计输出帧数与尺寸。",
   "hype": [],
   "picked": false
  },
  {
   "repo": "Radianceunderspade/Converseen-Prism",
   "url": "https://github.com/Radianceunderspade/Converseen-Prism",
   "what": "Windows 上的批量图片处理工具，支持多尺寸导出配方、缩略图校样和文件名冲突检查。",
   "why": "刚发布 v1.7.0，提供安装包和便携版，Windows 用户可直接试用。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "w1",
   "category": "run_now",
   "total": 0.623,
   "stars": 513,
   "created_at": "2026-12-23",
   "language": "",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "anomalyco/tear",
   "url": "https://github.com/anomalyco/tear",
   "what": "TypeScript 写的确定性模拟与基于模型的测试工具，用真实应用跑并发、状态和协议 bug，支持失败缩小与精确回放。",
   "why": "最近一周刚更新，1968 星，主打给 coding agent 用的测试技能，正好赶上 agent 写测试的热潮。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "save",
   "total": 0.62,
   "stars": 2354,
   "created_at": "2026-12-10",
   "language": "TypeScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "rokartur/rscode",
   "url": "https://github.com/rokartur/rscode",
   "what": "用 Rust 重写 VS Code 的开源编辑器，兼容原版设置、快捷键与扩展，覆盖 442 个功能部件。",
   "why": "11 月底才创建，两周内涨到近 1.2 万星，是 Rust 重写大型软件的最新案例。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "save",
   "total": 0.62,
   "stars": 16763,
   "created_at": "2026-11-25",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建仅三周即近 1.2 万星，增长曲线异常陡峭，需留意刷星可能"
   ],
   "picked": false
  },
  {
   "repo": "Umbra9179/clipboard-history-manager-windows",
   "url": "https://github.com/Umbra9179/clipboard-history-manager-windows",
   "what": "Windows 剪贴板历史管理器，支持搜索、图片预览、标签、编辑和备份，基于 WinUI 的 C# 桌面应用。",
   "why": "与 AI 无关，但作为日常效率工具能立刻改善复制粘贴体验，装完即用。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.618,
   "stars": 1796,
   "created_at": "2026-11-23",
   "language": "C#",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "jd-opensource/AnyDive",
   "url": "https://github.com/jd-opensource/AnyDive",
   "what": "京东开源的统一 Anything-Use Agent 框架，支持用语音实时打断并控制电脑、手机和机器人。",
   "why": "刚发布两天就有 654 star，Windows 预览版已放出，语音打断式 agent 是当下热点。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "save",
   "total": 0.611,
   "stars": 632,
   "created_at": "2026-12-17",
   "language": "JavaScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [
    "异步",
    "流式输出",
    "事件循环",
    "状态机"
   ],
   "assignment": "用 Ollama 本地模型替换 AnyDive 的语音指令解析后端，实现一个能打断并续接的桌面操作小 agent。",
   "hype": [],
   "picked": false
  },
  {
   "repo": "zero5122/offline-file-converter-windows",
   "url": "https://github.com/zero5122/offline-file-converter-windows",
   "what": "Windows 离线文件转换桌面应用，用 PySide6 做界面，支持 PDF、文档、图片、音视频批量转换。",
   "why": "隐私焦虑下离线转换有真实需求，但仓库创建与更新同日、star 过千，需警惕刷星。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "save",
   "total": 0.611,
   "stars": 1072,
   "created_at": "2026-11-23",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [
    "类",
    "多线程",
    "文件读写",
    "GUI 事件循环"
   ],
   "assignment": "用 PySide6 写一个批量图片格式转换小工具，支持拖拽选文件并显示进度条。",
   "hype": [
    "创建与最近更新同为 2026-11-23，star 1061 与仓库年龄不匹配",
    "README 通篇营销话术，功能描述含糊未列具体格式"
   ],
   "picked": false
  },
  {
   "repo": "sybil-solutions/inference-optimisation-skill",
   "url": "https://github.com/sybil-solutions/inference-optimisation-skill",
   "what": "一个给 AI agent 用的技能包，按固定流程逐步调优本地 LLM 推理速度，覆盖解码、投机采样、prefill 和 KV 缓存。",
   "why": "本地跑模型的人越来越多，但多数人只会换参数，这个技能把调优过程整理成可复用的方法论。",
   "theme": "runtime",
   "theme_title": "模型与运行时",
   "bucket": "m3",
   "category": "save",
   "total": 0.601,
   "stars": 3410,
   "created_at": "2026-11-16",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": 8,
    "install": "source"
   },
   "concepts": [
    "基准测试",
    "子进程调用",
    "配置文件解析",
    "JSON 日志"
   ],
   "assignment": "用 Ollama 跑一个 7B 模型，测出单用户 decode 速度，再按理论带宽上限算出差距百分比。",
   "hype": [],
   "picked": false
  },
  {
   "repo": "RamCarrierHelix/Lumafly-Lantern",
   "url": "https://github.com/RamCarrierHelix/Lumafly-Lantern",
   "what": "《空洞骑士》Windows 非官方模组管理器分支，主打练习路线、离线依赖检查和模组集回退。",
   "why": "513 星的小众游戏工具，与 AI 无关，但装完就能玩，适合当谈资。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "w1",
   "category": "run_now",
   "total": 0.598,
   "stars": 513,
   "created_at": "2026-12-23",
   "language": "",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "wrong-nebula/sculta",
   "url": "https://github.com/wrong-nebula/sculta",
   "what": "纯 Rust 重写的无头 3D 建模引擎，用声明式管道语言给 AI agent 生成和布尔运算网格，带 CLI、WASM 和 MCP 服务。",
   "why": "体积仅 1.7MB、零 GPU 渲染、MCP 接口让本地 agent 直接建模，最近一周热度很高。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "save",
   "total": 0.595,
   "stars": 41329,
   "created_at": "2026-12-02",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建仅 6 天即 1.3 万 star，增速异常",
    "README 通篇对比营销话术与倍数指标"
   ],
   "picked": false
  },
  {
   "repo": "riveran0226/windows-explorer-blur-mica",
   "url": "https://github.com/riveran0226/windows-explorer-blur-mica",
   "what": "开源 Windows 文件资源管理器外观定制工具，可为 Explorer 添加 Acrylic、Mica、透明与背景模糊效果。",
   "why": "1559 star 的 C++ 桌面美化小工具，与 AI 无关，但能在一小时内装好并看到效果。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.595,
   "stars": 1951,
   "created_at": "2026-11-27",
   "language": "C++",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "Bndrwe/bob",
   "url": "https://github.com/Bndrwe/bob",
   "what": "单文件无依赖的 3D 建模与 CPU 路径追踪引擎，面向 AI agent 生成模型和渲染图。",
   "why": "agent 写脚本建模渲染的新玩法，但 Windows 需 Docker/WSL，且 CPU 渲染吃时间。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "m1",
   "category": "save",
   "total": 0.589,
   "stars": 4643,
   "created_at": "2026-12-18",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "DIYgod/pinky",
   "url": "https://github.com/DIYgod/pinky",
   "what": "开源桌面应用，通过 MCP 让 Claude Code 等 AI agent 远程操控真实 iPhone 或安卓手机，关键操作需用户点击批准。",
   "why": "手机自动化 agent 正热，它把审批权留在人手里，防止 agent 乱点支付和转账。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "save",
   "total": 0.589,
   "stars": 3101,
   "created_at": "2026-11-06",
   "language": "Go",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "facebookresearch/universal-brain",
   "url": "https://github.com/facebookresearch/universal-brain",
   "what": "Meta 开源的大脑信号基础模型，用同一个模型处理 EEG、MEG、iEEG、fMRI、fNIRS 五类神经影像数据，并附带 74 项任务的基准测试。",
   "why": "刚发布就登上 NeuralBench 各设备榜首，权重已上 Hugging Face，最小版本仅 1.6M 参数，适合本地试玩。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "save",
   "total": 0.587,
   "stars": 1861,
   "created_at": "2026-12-09",
   "language": "Jupyter Notebook",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [
    "PyTorch",
    "张量",
    "预训练模型加载",
    "Hugging Face Hub"
   ],
   "assignment": "用 universal-brain-xtiny 对一段公开 EEG 数据提取嵌入，并可视化不同通道的表示差异。",
   "hype": [],
   "picked": false
  },
  {
   "repo": "sol1560/Captae",
   "url": "https://github.com/sol1560/Captae",
   "what": "Rust 写的本地视频下载与素材库工具，带浏览器插件和 MCP 服务，可让 AI 助手下载、检索、转写视频。",
   "why": "MCP 正热，它把 yt-dlp 下载、字幕检索和本地 AI 串成一个桌面应用，最近在趋势榜上曝光。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "save",
   "total": 0.585,
   "stars": 2646,
   "created_at": "2026-11-26",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "nexu-io/opengame",
   "url": "https://github.com/nexu-io/opengame",
   "what": "开源AI游戏工作室，把本地编码Agent变成Unity式引擎，从25个可玩模板一键remix并发布到微信、抖音等平台。",
   "why": "刚上线三天就破3000星，主打本地Agent+一键remix小游戏，正好踩中vibe coding和短视频小游戏的风口。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "save",
   "total": 0.582,
   "stars": 7978,
   "created_at": "2026-11-25",
   "language": "TypeScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅3天即3016星，增速偏快",
    "通篇'首个超级游戏Agent''AAA级3D'等营销话术",
    "README大量订阅/社群引流链接"
   ],
   "picked": false
  },
  {
   "repo": "adaptyteam/paywall-expert",
   "url": "https://github.com/adaptyteam/paywall-expert",
   "what": "Claude Code 的付费墙与定价决策技能，用脚本计算转化率、盈亏平衡和样本量，给出上线、暂缓或回滚建议。",
   "why": "订阅制 App 的定价实验常被转化率误导，这个技能把统计判断和收入计算交给脚本，避免凭直觉改价。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "w1",
   "category": "save",
   "total": 0.58,
   "stars": 1261,
   "created_at": "2026-12-24",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [
    "命令行参数",
    "统计显著性",
    "样本量计算",
    "字典"
   ],
   "assignment": "用仓库里的 pw.py 计算一个定价 A/B 测试的盈亏平衡点和所需样本量，并解释为什么小样本应判为 HOLD。",
   "hype": [],
   "picked": false
  },
  {
   "repo": "antfu/img-auto-parallax",
   "url": "https://github.com/antfu/img-auto-parallax",
   "what": "一个可替代 <img> 的 WebComponent，在浏览器端用 WebGPU 做单图深度估计并生成视差动效。",
   "why": "纯前端、免后端，用手机陀螺仪或鼠标就能让静态照片产生立体感，演示效果直观。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "m1",
   "category": "save",
   "total": 0.58,
   "stars": 932,
   "created_at": "2026-11-30",
   "language": "TypeScript",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "baidu/Unlimited-SVG",
   "url": "https://github.com/baidu/Unlimited-SVG",
   "what": "百度基于 DeepSeek-OCR 的多模态模型，把任意图片重绘成可编辑的结构化 SVG，激活参数仅 0.5B。",
   "why": "刚开源一周，HF 已有在线 Demo，长序列 SVG 生成在消费级显卡上首次变得可行。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "m3",
   "category": "save",
   "total": 0.58,
   "stars": 6094,
   "created_at": "2026-11-25",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": 8,
    "install": "source"
   },
   "concepts": [
    "多模态输入处理",
    "图像预处理与填充",
    "模型推理调用",
    "采样温度控制"
   ],
   "assignment": "用本地 Ollama 之外的方式加载该模型，把一张手绘草图转成 SVG 并调整温度对比输出差异。",
   "hype": [],
   "picked": false
  },
  {
   "repo": "chuanqisun/spaceship",
   "url": "https://github.com/chuanqisun/spaceship",
   "what": "浏览器里的实时文本生成实验台，用旋钮、注意力锁定和未来向量操控 LLM 输出，像开飞船一样驾驭想法。",
   "why": "作者是 MIT Media Lab 研究者，探索 60FPS 交互式 LLM 的新交互范式，社区已有 VSCode 插件等衍生。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "save",
   "total": 0.578,
   "stars": 1048,
   "created_at": "2026-11-16",
   "language": "HTML",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "Quill400/windows-image-viewer",
   "url": "https://github.com/Quill400/windows-image-viewer",
   "what": "基于 Qt 的 Windows 开源图片查看器，支持浏览、裁剪旋转缩放、文件夹缩略图管理和可选视频播放。",
   "why": "和 AI 无关，但作为日常看图工具轻量免费，下载解压即用，适合顺手替换系统看图软件。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "run_now",
   "total": 0.576,
   "stars": 2018,
   "created_at": "2026-11-27",
   "language": "C++",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "storytold/craft-anything",
   "url": "https://github.com/storytold/craft-anything",
   "what": "纯 Rust 开源引擎，用真实检查工具分析任意网站、应用或游戏，再由编码 agent 复刻出你自己的版本并对比原版迭代。",
   "why": "2.7 万星但创建仅 11 天、状态 early alpha，热度与成熟度严重不匹配，值得先观望。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "save",
   "total": 0.575,
   "stars": 56798,
   "created_at": "2026-10-31",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建 11 天即 2.7 万 star，增速异常",
    "README 以品牌营销和 Discord 社区导流为主，技术细节偏少",
    "early alpha 阶段却已有极高关注度"
   ],
   "picked": false
  },
  {
   "repo": "xikhar/pixelcore",
   "url": "https://github.com/xikhar/pixelcore",
   "what": "一个给 AI Agent 用的技能包，用 WebGL2 引擎把文字或图片提示生成分层像素画游戏与循环动画。",
   "why": "1645 星但创建仅一天，热度可疑；纯 JS 无需显卡，可当 Agent 技能试玩。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "m1",
   "category": "save",
   "total": 0.572,
   "stars": 3891,
   "created_at": "2026-12-04",
   "language": "JavaScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建次日即 1645 星，增长异常",
    "README 通篇营销式描述，无实质代码示例"
   ],
   "picked": false
  },
  {
   "repo": "petergpt/cpp-3d-styles",
   "url": "https://github.com/petergpt/cpp-3d-styles",
   "what": "630 个 C++ 程序化 3D 动画风格合集，每个风格附 6 秒短片、配方说明和可改的 C++ 源码。",
   "why": "用 coding agent 把 C++ 场景代码改成自己的短片，8G 显存笔记本不跑渲染也能先看风格。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "m1",
   "category": "save",
   "total": 0.57,
   "stars": 3226,
   "created_at": "2026-12-11",
   "language": "C++",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "qybaihe/skyphone",
   "url": "https://github.com/qybaihe/skyphone",
   "what": "Rust 单文件 CLI，用 WebRTC 把安卓屏幕实时推给 ChatGPT Skydive，语音或文字操控手机。",
   "why": "ChatGPT 付费订阅的实时 computer-use 能力刚开放，手机端语音操控成为可玩的新入口。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "save",
   "total": 0.567,
   "stars": 1229,
   "created_at": "2026-12-20",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "Misakago/langcore-live2d-studio",
   "url": "https://github.com/Misakago/langcore-live2d-studio",
   "what": "浏览器端零SDK的WebGL2 Live2D工作室，用Nano Banana 3把单张角色设定图拆成47层骨骼，支持本地ARKit 52面部追踪。",
   "why": "近期热度高，纯前端可跑，但依赖云端生成与摄像头，本地Ollama帮不上忙。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "m1",
   "category": "save",
   "total": 0.566,
   "stars": 4203,
   "created_at": "2026-12-09",
   "language": "TypeScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建两天即2331星，增长异常快",
    "README通篇徽章与营销话术，含QQ群/Discord引流"
   ],
   "picked": false
  },
  {
   "repo": "web-casa/divemakeup",
   "url": "https://github.com/web-casa/divemakeup",
   "what": "Go 写的跨平台桌面 AI 助手，实时语音加屏幕标注，可接 Ollama 等模型，默认只读。",
   "why": "对标闭源 Skydive 的开源替代，支持 Windows 和本地 Ollama，正好契合你的环境。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "save",
   "total": 0.565,
   "stars": 1397,
   "created_at": "2026-12-17",
   "language": "Go",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建仅两天即 1049 star，增长异常快",
    "README 通篇对标营销话术，含大量徽章与对比表格",
    "自称 100% Go + MyGo Native GPU、13 个签名技能等，宣传密度高"
   ],
   "picked": false
  },
  {
   "repo": "VRonGitHub/RustCord",
   "url": "https://github.com/VRonGitHub/RustCord",
   "what": "用 Rust 和 egui 写的原生 Discord 客户端，不依赖 Electron 或浏览器内核，提供 Windows、Linux、macOS 安装包。",
   "why": "478 星的小众项目，最近刚更新，适合体验原生客户端比 Electron 版轻多少。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "skip",
   "total": 0.564,
   "stars": 737,
   "created_at": "2026-12-02",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "yetone/alma",
   "url": "https://github.com/yetone/alma",
   "what": "跨平台 AI agent 客户端，统一管理 Claude Code、Codex 等会话，并自带浏览器与本地记忆。",
   "why": "刚发布两天就获 5000 星，但仓库创建于 2026-12-24，增长异常，需警惕刷星。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "w1",
   "category": "save",
   "total": 0.559,
   "stars": 7778,
   "created_at": "2026-12-24",
   "language": "Go",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "仓库创建于 2026-12-24，两天内 star 达 5028，增长异常",
    "README 通篇下载引导与营销话术，缺少技术细节"
   ],
   "picked": false
  },
  {
   "repo": "vanwayplus/open_solved_jepa",
   "url": "https://github.com/vanwayplus/open_solved_jepa",
   "what": "第三方复现 X 热帖「已解决 JEPA」的仓库，用 ResNet-18 与 CKA 对齐做视觉-语言-动作实验审计。",
   "why": "原帖宣称解决 JEPA 但官方未开源，社区抢先复现并做压力测试，热度正高。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m1",
   "category": "save",
   "total": 0.556,
   "stars": 876,
   "created_at": "2026-12-14",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": 8,
    "install": "source"
   },
   "concepts": [
    "PyTorch",
    "CKA 相似度",
    "余弦相似度",
    "ResNet 特征提取",
    "MuJoCo 仿真"
   ],
   "assignment": "用仓库的 CKA 对齐脚本，在自选小数据集上复现 val_cos 指标并解释 Δz 位移对齐的作用。",
   "hype": [],
   "picked": false
  },
  {
   "repo": "libracoder/kiri",
   "url": "https://github.com/libracoder/kiri",
   "what": "Rust 写的轻量容器运行时，兼容 Docker CLI，自带本地域名和 K8s 集群，可替代 Docker Desktop。",
   "why": "11 月新项目两周破万星，主打毫秒级启动和低内存，是 Docker Desktop 的轻量替代品。",
   "theme": "infra",
   "theme_title": "基础设施",
   "bucket": "m3",
   "category": "save",
   "total": 0.556,
   "stars": 19604,
   "created_at": "2026-11-02",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建仅 18 天即 11329 star，增速异常",
    "README 通篇营销话术与性能对比数字"
   ],
   "picked": false
  },
  {
   "repo": "Nwflower/Reims-Go",
   "url": "https://github.com/Nwflower/Reims-Go",
   "what": "Windows 桌面应用，用 Vulkan 把 Metal 图形转译到独立显卡，一键下载并运行带 GPU 加速的 macOS 虚拟机。",
   "why": "近期热度上升，把原本需要手动配置的 QEMU 和 vGPU 流程封装成图形界面，普通用户也能尝试。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "save",
   "total": 0.556,
   "stars": 5738,
   "created_at": "2026-11-28",
   "language": "Go",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": 8,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "erkamyaman/rust-anything",
   "url": "https://github.com/erkamyaman/rust-anything",
   "what": "把现有应用逐模块改写成 Rust，用录制原程序行为做逐步对拍验证，支持多语言调用。",
   "why": "Rust 重写潮正热，它把'行为对拍'做成流程，Prettier 移植案例有说服力。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "save",
   "total": 0.555,
   "stars": 18669,
   "created_at": "2026-11-16",
   "language": "Rust",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅3天却已有5364星，增长异常",
    "README 通篇营销式排版与多语言徽章堆砌"
   ],
   "picked": false
  },
  {
   "repo": "azakhary/humanoit",
   "url": "https://github.com/azakhary/humanoit",
   "what": "浏览器端开源3D角色编辑器，支持身体面部雕刻、发丝梳理、服装打版与动画，需配套Companion本地服务。",
   "why": "刚创建一天就有727星，但需Node 22和约440MB下载，且强制安装Companion，上手门槛不低。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "m1",
   "category": "save",
   "total": 0.554,
   "stars": 8616,
   "created_at": "2026-12-15",
   "language": "JavaScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "LiteLoaderCC/LiteloaderCC",
   "url": "https://github.com/LiteLoaderCC/LiteloaderCC",
   "what": "给 Claude Desktop 注入插件的桌面框架，内置反检测插件，可查看并屏蔽其设备检查与遥测上报。",
   "why": "官方 20.3155.2 已移除 umber-finch 检查模块，作者自述插件意义下降，但风控上报仍值得关注。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "w1",
   "category": "save",
   "total": 0.552,
   "stars": 2604,
   "created_at": "2026-12-23",
   "language": "JavaScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "README 含社区代币推广与创作者手续费分成，属营销话术",
    "创建 5 天即 2600+ star，增长异常偏快"
   ],
   "picked": false
  },
  {
   "repo": "paipiange/uncensored-nsfw-ai-zh",
   "url": "https://github.com/paipiange/uncensored-nsfw-ai-zh",
   "what": "简体中文 NSFW AI 工具导航站，收录 54 款图像/视频/大模型工具与 8 款开源模型的显存参数和部署教程。",
   "why": "纯静态 HTML 导航，Fork 后即可上线；但内容偏 18+ 工具索引，与本地跑模型关系不大。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m1",
   "category": "skip",
   "total": 0.552,
   "stars": 1879,
   "created_at": "2026-12-01",
   "language": "HTML",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "DEEIX-AI/cpui",
   "url": "https://github.com/DEEIX-AI/cpui",
   "what": "Rust 编写的纯 CPU 渲染原生桌面 GUI 框架，即时模式，内置 40+ 组件，800×600 窗口仅占 27MB 内存。",
   "why": "0.1 首个版本刚发布，star 已过千，是 Rust 桌面 UI 的新选项，但和本地 AI 模型没有直接关系。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "save",
   "total": 0.55,
   "stars": 2957,
   "created_at": "2026-11-28",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "Lemxy/WinRust",
   "url": "https://github.com/Lemxy/WinRust",
   "what": "用 Rust 重写的 Windows 外壳替代品，包含任务栏、文件管理器、NTFS 搜索、任务管理器和磁盘清理，一个安装器即可完成安装。",
   "why": "443 星的小众项目，最近刚更新；它替换系统外壳，风险高，不适合日常主力机，但适合在虚拟机里体验。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "save",
   "total": 0.547,
   "stars": 5796,
   "created_at": "2026-11-17",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "emberian/swarmholler",
   "url": "https://github.com/emberian/swarmholler",
   "what": "本地离线书籍论文搜索引擎，用 SQLite FTS5 建索引，按 DOI 找开放获取 PDF，或经 BitTorrent 取文件并校验哈希。",
   "why": "创建仅一天就有 1124 star，但需下载数 GB 数据并建索引，Windows 支持未说明，一小时难跑通。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "save",
   "total": 0.543,
   "stars": 3010,
   "created_at": "2026-12-16",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [
    "SQLite FTS5",
    "DuckDB",
    "Parquet",
    "哈希校验",
    "BitTorrent"
   ],
   "assignment": "用 Python 读取一个 Parquet 文件并写入 SQLite FTS5 表，实现按作者和标题的离线全文检索。",
   "hype": [
    "创建次日即 1124 star，增长异常"
   ],
   "picked": false
  },
  {
   "repo": "storytold/photocraft",
   "url": "https://github.com/storytold/photocraft",
   "what": "用纯 Rust 从零重写的开源 Photoshop 替代品，支持图层、蒙版、调整图层、文字、矢量、笔刷和真实 PSD 文件。",
   "why": "早期 alpha 阶段，78640 星热度很高，但和你的 Ollama 本地模型路线无关，更像一个可以讲给别人听的 Rust 桌面应用案例。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "save",
   "total": 0.542,
   "stars": 86592,
   "created_at": "2026-09-30",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建仅约六周即获 7.8 万星，增速异常",
    "README 通篇品牌与社区营销话术"
   ],
   "picked": false
  },
  {
   "repo": "51bodila/awesome-chatgpt-trading",
   "url": "https://github.com/51bodila/awesome-chatgpt-trading",
   "what": "量化交易学习与AI交易代理合集：44个策略、13个可跑回测、100条ChatGPT提示词，外加多代理交易台。",
   "why": "仓库创建仅一天就破千星，但内容偏营销，且依赖GPT-6.3 Astra等可疑模型名，需警惕。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m1",
   "category": "save",
   "total": 0.54,
   "stars": 1166,
   "created_at": "2026-12-11",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [
    "类",
    "字典",
    "异步",
    "回测循环"
   ],
   "assignment": "用仓库里的13个回测之一，在本地跑通并画出资金曲线，解释策略为何有效或失效。",
   "hype": [
    "创建一天即1018星，增长异常",
    "通篇GPT-6.3 Astra等不存在模型名，营销话术浓",
    "README大量徽章与引导star/follow"
   ],
   "picked": false
  },
  {
   "repo": "vunokfertoas/codex-jailbreak",
   "url": "https://github.com/vunokfertoas/codex-jailbreak",
   "what": "一个本地 CLI，用开关切换 Codex CLI 的审批策略、沙箱模式、模型指令与执行覆盖四项配置。",
   "why": "近期 Codex CLI 配置类小工具热度上升，但项目自测数据缺乏第三方验证，且仓库创建仅数天。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "skip",
   "total": 0.54,
   "stars": 1931,
   "created_at": "2026-12-21",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "pip"
   },
   "concepts": [
    "命令行参数解析",
    "JSON 读写",
    "状态文件"
   ],
   "assignment": "写一个 CLI，用 enable/disable/status 三个子命令读写本地 JSON 状态文件，并打印当前四项配置。",
   "hype": [
    "仓库创建仅数天即 1581 star，增长异常",
    "通篇“最强/全绿/100%”营销话术，自测口径无第三方验证",
    "README 堆砌大量关键词与 Telegram 引流"
   ],
   "picked": false
  },
  {
   "repo": "nexu-io/opentv",
   "url": "https://github.com/nexu-io/opentv",
   "what": "本地优先的 AI 短视频/动态漫制作工作台，含 210+ 模板、无限画布与 MCP 工具链，可一键改编并导出成片。",
   "why": "短剧出海与 AI 视频生成正热，它把脚本、分镜、配音、FFmpeg 合成串成一条本地流水线。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "save",
   "total": 0.532,
   "stars": 2799,
   "created_at": "2026-12-14",
   "language": "TypeScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "README 通篇营销话术（1M 播放、$100K 短剧、10 倍降本）",
    "创建仅 5 天即 1625 star，增长异常",
    "引用 GPT-6.3、Seedance 2.6 等未发布模型名，疑似夸大"
   ],
   "picked": false
  },
  {
   "repo": "icodehq/icode-dive",
   "url": "https://github.com/icodehq/icode-dive",
   "what": "语音优先的桌面电脑操作代理，用一句话驱动点击、输入并调用 Claude Code 等编码代理。",
   "why": "OpenAI Skydive 的开源替代品，主打本地优先和语音控制桌面，近期刚发布 v0.3.0。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "save",
   "total": 0.529,
   "stars": 590,
   "created_at": "2026-12-15",
   "language": "Go",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "linknimiball1974/ai-texture-forge",
   "url": "https://github.com/linknimiball1974/ai-texture-forge",
   "what": "Blender 插件，在视口内用本地或云端扩散模型把文字提示生成无缝 PBR 材质、概念图并做深度投影贴图。",
   "why": "381 星的小众 Blender 插件，更新仅一天，本地跑需 8G 显存以上，对一小时折腾党门槛偏高。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "save",
   "total": 0.525,
   "stars": 685,
   "created_at": "2026-11-11",
   "language": "",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": 8,
    "install": "installer"
   },
   "concepts": [
    "Blender Python API",
    "插件生命周期",
    "HTTP 请求"
   ],
   "assignment": "写一个最小 Blender 插件，在 N 面板加按钮调用本地 Ollama 生成一段文字并写入物体自定义属性。",
   "hype": [
    "topics 堆砌 20 个 dream-textures 变体关键词",
    "README 下载按钮指向 releases 但安装包名与仓库名不一致"
   ],
   "picked": false
  },
  {
   "repo": "heydamir/unslop",
   "url": "https://github.com/heydamir/unslop",
   "what": "一个 Claude Code/Codex 技能包，先审计出 AI 味 UI 的紫色渐变、发光、emoji 标签等问题，再按设计师红线的节奏逐轮改造成有性格的界面。",
   "why": "AI 生成的界面千篇一律，这个技能把“去 AI 味”变成可复用的提示词流程，还能生成 10 秒改造视频方便分享。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "save",
   "total": 0.522,
   "stars": 34906,
   "created_at": "2026-10-29",
   "language": "JavaScript",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到最近更新仅 10 天即 1.4 万星，增速异常",
    "README 含“Hire the unslopper”付费服务导流"
   ],
   "picked": false
  },
  {
   "repo": "bothaggsigym1988/frameglide",
   "url": "https://github.com/bothaggsigym1988/frameglide",
   "what": "把主机 30fps 串流在 Windows 上用 RIFE 实时插帧到 60–120fps，并用 FSR 1 或 RTX VSR 放大画面。",
   "why": "主机画质模式锁 30fps，用现有显卡免费补帧，无需换主机或显示器。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "save",
   "total": 0.521,
   "stars": 967,
   "created_at": "2026-11-18",
   "language": "",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": 8,
    "install": "installer"
   },
   "concepts": [
    "异步",
    "多线程",
    "队列"
   ],
   "assignment": "用 Python 读取一段 30fps 视频，调用 RIFE 模型对相邻帧插一帧，输出 60fps 视频并对比文件大小与耗时。",
   "hype": [
    "创建与更新同日，star 数偏高，疑似刷星",
    "README 通篇营销话术，强调免费、无需账号"
   ],
   "picked": false
  },
  {
   "repo": "jamesondh/chimera-vocal-synth",
   "url": "https://github.com/jamesondh/chimera-vocal-synth",
   "what": "浏览器里的物理建模人声合成器，用 Rust 编译成 WebAssembly，模拟声道发声，可唱、说、打拍子。",
   "why": "近期热度上升，浏览器即可体验，无需显卡，适合快速上手玩一玩。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "save",
   "total": 0.519,
   "stars": 3830,
   "created_at": "2026-11-05",
   "language": "Rust",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "CzzzzzzJ/mdldm-maitian",
   "url": "https://github.com/CzzzzzzJ/mdldm-maitian",
   "what": "面向多平台博主的自媒体发布中控台，用 Chrome 插件批量填写 B站、抖音、小红书等平台，并采集数据、生成大屏和飞书通知。",
   "why": "作者自用工具开源，492 星，Windows 有社区安装脚本，但核心依赖 macOS 常开机器和浏览器登录态。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "save",
   "total": 0.514,
   "stars": 3056,
   "created_at": "2026-11-14",
   "language": "C",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "mxhm11cr/WSM",
   "url": "https://github.com/mxhm11cr/WSM",
   "what": "在 Windows 上通过虚拟化后台运行 macOS 应用，让 Safari、Finder 等以独立窗口与 Windows 程序并排使用。",
   "why": "0.2.4 刚发布，仍不稳定，需要开启硬件虚拟化和 Windows Hypervisor Platform，对普通笔记本门槛较高。",
   "theme": "runtime",
   "theme_title": "模型与运行时",
   "bucket": "m1",
   "category": "save",
   "total": 0.504,
   "stars": 8768,
   "created_at": "2026-12-02",
   "language": "C++",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "future-agi/omega",
   "url": "https://github.com/future-agi/omega",
   "what": "TypeScript 编写的长时运行自主智能体框架，支持多智能体团队、持久化记忆与定时唤醒。",
   "why": "刚发布一周就冲到近1500星，主打“永不停止的智能体团队”，概念很新但生态未稳。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "save",
   "total": 0.502,
   "stars": 7289,
   "created_at": "2026-12-10",
   "language": "TypeScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建仅6天即1479星，增长异常快",
    "README通篇营销话术（next-generation、ever-running、frontier benchmarks）",
    "宣称400连接器/33模型提供商/30存储等大而全数字，缺乏可验证细节"
   ],
   "picked": false
  },
  {
   "repo": "vercel-labs/tui",
   "url": "https://github.com/vercel-labs/tui",
   "what": "Vercel Labs 实验性 TypeScript 终端 UI 库，用状态驱动的 view 函数绘制全屏 TUI，可编译成原生可执行文件。",
   "why": "刚开源几天、631 星，API 未稳定但示例丰富，适合花一小时体验终端界面编程的新玩法。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "save",
   "total": 0.494,
   "stars": 816,
   "created_at": "2026-12-05",
   "language": "TypeScript",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "flint63-code/gitdesk-windows",
   "url": "https://github.com/flint63-code/gitdesk-windows",
   "what": "面向 Windows 的免费开源 Git 图形客户端，支持可视化提交历史、分支管理、SSH、Git LFS 和 AI 提交信息建议。",
   "why": "仓库刚创建且更新同日，star 数异常偏高，需警惕刷星；功能本身与日常 Git 操作相关。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.491,
   "stars": 1490,
   "created_at": "2026-11-27",
   "language": "C#",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建与更新同日却已有1425星，fork比例可能异常",
    "README含AI提交信息等营销式功能列表"
   ],
   "picked": false
  },
  {
   "repo": "canaone-ca/canada-one",
   "url": "https://github.com/canaone-ca/canada-one",
   "what": "面向加拿大新移民的九个 PWA 小程序，涵盖租房、求职、交通、天气与本地服务，提供英俄双语指南。",
   "why": "仓库创建于 2026-12-24，四天内获得近两千星，属于近期热门的新移民生活工具合集。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "w1",
   "category": "skip",
   "total": 0.488,
   "stars": 1958,
   "created_at": "2026-12-24",
   "language": "JavaScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建仅 4 天即获 1958 star，增长异常"
   ],
   "picked": false
  },
  {
   "repo": "sourmitocand1987/VividFrame-GPU",
   "url": "https://github.com/sourmitocand1987/VividFrame-GPU",
   "what": "Windows 上的实时视频增强播放器，用 D3D12 管线对本地视频、采集卡和串流画面做超分、降噪、HDR 与插帧。",
   "why": "1017 星但创建当天就更新，C++ 项目无源码语言标注，下载即用型发布包，需先验证真实性。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "save",
   "total": 0.482,
   "stars": 1017,
   "created_at": "2026-11-18",
   "language": "",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": 8,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建与更新同日，star 数偏高",
    "README 通篇营销对比话术",
    "无源码语言信息，仅提供二进制发布包"
   ],
   "picked": false
  },
  {
   "repo": "apex-compute/ANR",
   "url": "https://github.com/apex-compute/ANR",
   "what": "Apex Compute 的神经渲染套件，含帧生成 ANR FG 的 Beta 安装包，以及录制对比 DLSS-G/FSR/XeSS 的 nr-record 工具。",
   "why": "刚发布 Beta，源码未开放，只有安装包和录制工具，适合尝鲜但还谈不上研究。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "save",
   "total": 0.478,
   "stars": 3353,
   "created_at": "2026-11-11",
   "language": "C++",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": 8,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建次日即更新，1501 star 与无源码 Beta 状态不匹配，疑似营销造势"
   ],
   "picked": false
  },
  {
   "repo": "sarvarbekabdupattoyev/dictator-win",
   "url": "https://github.com/sarvarbekabdupattoyev/dictator-win",
   "what": "Windows 版语音听写 AI 代理，把说的话输入任意应用，并可通过 Telegram 机器人代为收发消息、控制电脑。",
   "why": "刚发布一天就 751 星，是 Telegram macOS 版 Dictator 的 Windows 移植，安装器自动拉取 Ollama 和 Whisper 模型。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "save",
   "total": 0.477,
   "stars": 821,
   "created_at": "2026-12-03",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": 8,
    "install": "installer"
   },
   "concepts": [
    "子进程",
    "HTTP 请求",
    "异步",
    "配置文件"
   ],
   "assignment": "阅读 installer 与主程序代码，画出从麦克风录音到 Whisper 转写再到注入目标窗口的完整数据流。",
   "hype": [
    "创建与更新仅相隔一天即获 751 星，增长偏快",
    "README 以官网下载和营销式功能列表为主"
   ],
   "picked": false
  },
  {
   "repo": "walidboulanouar/freefall",
   "url": "https://github.com/walidboulanouar/freefall",
   "what": "macOS 语音+屏幕代理，能看屏幕听语音并自动点击操作，支持任意模型，Windows 仅预览版",
   "why": "桌面代理正热，但主推 macOS 14+ 苹果芯片，Windows 版未签名且功能不全",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "save",
   "total": 0.477,
   "stars": 46406,
   "created_at": "2026-12-15",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [
    "异步",
    "类",
    "HTTP 请求"
   ],
   "assignment": "用 Python 写一个最小脚本：截屏并调用本地 Ollama 模型描述屏幕内容，理解屏幕代理的基本流程",
   "hype": [
    "创建于 2026-12-15、次日即 1.9 万 star，增长异常",
    "描述自称 #1 替代品，通篇营销话术",
    "topics 堆砌 swift/swiftui 与 windows/linux 混杂，与主推 macOS 定位不符"
   ],
   "picked": false
  },
  {
   "repo": "jonathanmuller/NoModem",
   "url": "https://github.com/jonathanmuller/NoModem",
   "what": "用 ESP32-S3 的 Wi-Fi 射频做软件定义 LTE 手机，无调制解调器无 SIM 卡，含只收不发的小区扫描器。",
   "why": "5 千星的新奇嵌入式项目，但需 ESP32-S3 硬件和 ESP-IDF 工具链，Windows 笔记本一小时难跑通。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m1",
   "category": "save",
   "total": 0.477,
   "stars": 12260,
   "created_at": "2026-12-17",
   "language": "C",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "google-research/harness2",
   "url": "https://github.com/google-research/harness2",
   "what": "谷歌研究的递归式 Agent Harness 框架，通过任务级与 Harness 级双层递归自动优化提示词、工具与记忆等组件。",
   "why": "2026 年 10 月新发布，3.4 万星热度高，但依赖 GLM-5、Gemini 3.5 等云端大模型，本地 8G 显卡跑不动。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "skip",
   "total": 0.477,
   "stars": 33938,
   "created_at": "2026-10-06",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "pip"
   },
   "concepts": [
    "异步",
    "类",
    "配置管理"
   ],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "boringmarketer/boring-marketing-skills",
   "url": "https://github.com/boringmarketer/boring-marketing-skills",
   "what": "面向 AI agent 的 32 个免费营销技能包，覆盖调研、定位、文案、SEO、广告和本地商家营销。",
   "why": "agent skills 生态刚起步，这类提示词与工作流合集正被 Claude Code、Codex 用户快速采用。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "save",
   "total": 0.474,
   "stars": 796,
   "created_at": "2026-11-16",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "andrewtdiz/anime-pilot",
   "url": "https://github.com/andrewtdiz/anime-pilot",
   "what": "用 TypeScript 代码在 Clay Engine 里从零生成动漫角色：身体、头发、衣服、眼睛着色器和步态动画，无需建模文件。",
   "why": "纯代码生成 3D 角色，改一个数字就能改衣服长度，适合当谈资；但依赖 Clay Engine 和 Claude Code 技能。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "d3",
   "category": "save",
   "total": 0.472,
   "stars": 930,
   "created_at": "2026-12-26",
   "language": "TypeScript",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": true
  },
  {
   "repo": "Futureppo/fuck_baidunetdisk",
   "url": "https://github.com/Futureppo/fuck_baidunetdisk",
   "what": "用本地代理和 HTTPS 中间人证书绕过百度网盘限速的 Go 客户端加速工具。",
   "why": "近期更新活跃、近千星，但需装根证书并改代理，风险与合规问题明显。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "skip",
   "total": 0.467,
   "stars": 1921,
   "created_at": "2026-11-30",
   "language": "Go",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅数天即近千星，增速偏快",
    "标题与文案带强情绪化营销色彩"
   ],
   "picked": false
  },
  {
   "repo": "Indigo-0167/universal-game-mod-manager",
   "url": "https://github.com/Indigo-0167/universal-game-mod-manager",
   "what": "面向 Windows 的开源游戏 Mod 管理器，用 Rust 和 Tauri 编写，能自动发现 Steam、GOG、Epic 等平台的游戏，",
   "why": "它和 AI 无关，但如果你玩游戏，就能一键安装 Mod；不过它刚创建，发布包和实际可用性都还没验证。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "save",
   "total": 0.467,
   "stars": 1371,
   "created_at": "2026-11-23",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "仓库创建与最近更新为同一天，star 数已达 1298，增长异常",
    "README 强调免费开源，但发布包与功能成熟度尚未验证"
   ],
   "picked": false
  },
  {
   "repo": "JenkinWoo/sheeridVerify",
   "url": "https://github.com/JenkinWoo/sheeridVerify",
   "what": "Node.js 编写的本地 Web 工作台，用任务队列和浏览器自动化走学生身份验证表单流程。",
   "why": "与本地 AI 无关，且用途涉及身份验证流程，对普通学生没有可玩性或学习价值。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.465,
   "stars": 4972,
   "created_at": "2026-11-06",
   "language": "JavaScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建与更新同日、无描述无 topics 却有两千星，疑似刷星或短期推广",
    "README 含社区推广草稿与 AI 生成介绍图，营销痕迹明显"
   ],
   "picked": false
  },
  {
   "repo": "wheresryan22/anatomy",
   "url": "https://github.com/wheresryan22/anatomy",
   "what": "一个 Claude Code 技能，把技术概念画成可交互的等距 SVG 机械图，可选 WebGL 着色器与 3D 效果。",
   "why": "近期热度很高，但它是给 Claude 等 agent 用的技能包，不是本地模型，8G 显存笔记本用不上。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "m3",
   "category": "skip",
   "total": 0.465,
   "stars": 33389,
   "created_at": "2026-10-08",
   "language": "JavaScript",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅 10 天即 2.7 万 star，增长异常"
   ],
   "picked": false
  },
  {
   "repo": "joshpuckett/allo",
   "url": "https://github.com/joshpuckett/allo",
   "what": "开源可变字体 Allo，含光学尺寸、字重、圆度三个轴，附 Python 构建脚本与网页字体包。",
   "why": "刚发布 1.0.3 版本，star 过千，适合顺手装到系统里体验可变字体轴调节。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "m3",
   "category": "save",
   "total": 0.465,
   "stars": 2099,
   "created_at": "2026-11-15",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "zeeekh35k/deepseek-pojia",
   "url": "https://github.com/zeeekh35k/deepseek-pojia",
   "what": "DeepSeek 越狱提示词预设包，含首轮手选、多轮重锚、冷启动预热与宿主清场规则。",
   "why": "近期更新频繁且 star 增长快，但本质是提示词规则集，与本地 Ollama 显卡无关。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "w1",
   "category": "skip",
   "total": 0.463,
   "stars": 961,
   "created_at": "2026-12-23",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "README 通篇使用“最强”“100% 通过”“实时最新版”等营销话术",
    "关键词堆砌大量越狱/破甲搜索词",
    "创建到更新仅两天即 668 star，增长异常"
   ],
   "picked": false
  },
  {
   "repo": "quartzdev666/windows-pdf-editor",
   "url": "https://github.com/quartzdev666/windows-pdf-editor",
   "what": "Windows 平台的免费开源 PDF 编辑器，支持合并、拆分、旋转、裁剪和拖拽重排页面，带可视化预览。",
   "why": "1772 星但创建和更新同日，疑似刷星；且 README 写 Windows 却标 gtk/linux，需警惕。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.452,
   "stars": 2117,
   "created_at": "2026-11-27",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [
    "GUI 编程",
    "文件读写"
   ],
   "assignment": "",
   "hype": [
    "创建与更新同日",
    "topics 含 gtk/linux 与 Windows 定位矛盾",
    "star 数与项目成熟度不匹配"
   ],
   "picked": false
  },
  {
   "repo": "RitOnchain/opentick",
   "url": "https://github.com/RitOnchain/opentick",
   "what": "用 Anthropic 的 Rattle 语言写的单文件开源 TradingView 替代品，130KB 界面、约 8MB 内存、零依赖。",
   "why": "Rattle 是 Anthropic 新出的系统语言，这个项目是它少见的完整应用案例，值得围观。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "m1",
   "category": "save",
   "total": 0.446,
   "stars": 1782,
   "created_at": "2026-12-19",
   "language": "HTML",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建于 2026-12-19、次日即 1643 star，增长异常快",
    "README 通篇营销式对比话术（10× faster than Rust、0 dependencies 反复强调）",
    "语言标注为 HTML 但实际是 Rattle 编译产物，仓库元信息可疑"
   ],
   "picked": false
  },
  {
   "repo": "agentes-chat/agentes-chat",
   "url": "https://github.com/agentes-chat/agentes-chat",
   "what": "开源自托管 Slack 替代品，人和 AI agent 在同一频道协作，agent 可调用 MCP 工具、操作浏览器并需人工审批。",
   "why": "多 agent 协作聊天正热，但需 Linux 服务器和 Docker 部署，Windows 笔记本一小时难搞定。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "save",
   "total": 0.444,
   "stars": 2268,
   "created_at": "2026-11-09",
   "language": "TypeScript",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "docker"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "Minireel/HGhub",
   "url": "https://github.com/Minireel/HGhub",
   "what": "Rust+Tauri 2 写的跨平台视频播放器，靠导入 JavaScript 插件接入第三方内容源，自带片库与追更。",
   "why": "万星但创建仅半个月、更新极新，插件版仍处早期，Windows 需从源码构建，且不内置任何内容源。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.443,
   "stars": 15470,
   "created_at": "2026-11-03",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建仅约两周即破万星，与独立维护者、早期开发阶段的描述不匹配",
    "不内置内容源、依赖第三方插件，star 增长可能来自内容获取需求而非技术价值"
   ],
   "picked": false
  },
  {
   "repo": "solv4626/steam-achievement-manager-windows",
   "url": "https://github.com/solv4626/steam-achievement-manager-windows",
   "what": "Windows 桌面版 Steam 成就管理器，可解锁/重置成就、修改游戏统计数据，Rust 编写带 GUI。",
   "why": "与 AI 无关，但作为游戏工具对 Steam 玩家有直接吸引力，且当天创建即破千星需留意。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.442,
   "stars": 1705,
   "created_at": "2026-11-23",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建与更新同日且 star 破千，疑似刷星",
    "README 通篇营销话术，含下载 exe 引导"
   ],
   "picked": false
  },
  {
   "repo": "atomsprout/vphone-windows",
   "url": "https://github.com/atomsprout/vphone-windows",
   "what": "在 x86-64 Windows 上通过 QEMU 模拟 arm64 并借助 Vulkan 渲染，把完整 iOS 27 跑成桌面窗口应用。",
   "why": "刚发布 0.5.2 早期可行性版本，两天内获得上千 star，但镜像仍需在 WSL2 中自行制作。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m1",
   "category": "save",
   "total": 0.439,
   "stars": 2746,
   "created_at": "2026-12-06",
   "language": "Swift",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建两天即 1107 star，增长偏快",
    "README 自述仅在一台 RTX 4080 机器上测试数小时"
   ],
   "picked": false
  },
  {
   "repo": "ds-kimi/keytremor",
   "url": "https://github.com/ds-kimi/keytremor",
   "what": "利用 MacBook 内置加速度计和陀螺仪，从键盘敲击振动中还原输入字符的侧信道攻击与防御演示。",
   "why": "macOS 26/27 允许任意应用无提示读取运动传感器，隐私风险刚被公开验证。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m1",
   "category": "skip",
   "total": 0.438,
   "stars": 781,
   "created_at": "2026-12-14",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [
    "PyTorch",
    "神经网络训练",
    "信号处理",
    "语言模型解码"
   ],
   "assignment": "用公开的加速度计数据集复现按键分类流程，并讨论为何该攻击无法在 Windows 笔记本上复现。",
   "hype": [],
   "picked": false
  },
  {
   "repo": "Leaf82770/windows-mica-backdrop-customizer",
   "url": "https://github.com/Leaf82770/windows-mica-backdrop-customizer",
   "what": "免费开源的 Windows 11 桌面工具，用图形界面给传统 Win32 窗口套上 Mica、亚克力等系统背景材质。",
   "why": "1800 星但创建和更新都在同一天，且发布包夹带 libvlc.dll，来源可疑，建议先观望。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.435,
   "stars": 2138,
   "created_at": "2026-11-27",
   "language": "C#",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建与最近更新为同一天",
    "1800 星与单日建仓不匹配，疑似刷星",
    "发布包附带 libvlc.dll 与功能无关，来源存疑"
   ],
   "picked": false
  },
  {
   "repo": "BaaRai/ARTEX",
   "url": "https://github.com/BaaRai/ARTEX",
   "what": "自托管多智能体自动化渗透测试平台，规划器拆解目标、worker 调用真实工具，发现均绑定请求响应证据。",
   "why": "AI 红队自动化是当下热点，但需 Docker 多容器与 PostgreSQL，8G 显存笔记本一小时难跑通。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "skip",
   "total": 0.432,
   "stars": 56670,
   "created_at": "2026-10-08",
   "language": "Go",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "docker"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建于 2026-10-08 却已积累 3.7 万 star，两个月内增长异常",
    "README 含大量 Discord/X 引流与徽章营销话术"
   ],
   "picked": false
  },
  {
   "repo": "mist-8659/windows-mouse-keyboard-sharing-kvm",
   "url": "https://github.com/mist-8659/windows-mouse-keyboard-sharing-kvm",
   "what": "开源软件KVM，用一套键鼠通过局域网控制多台Windows/macOS/Linux电脑，支持剪贴板共享与屏幕布局配置。",
   "why": "多设备桌面党可免硬件切换键鼠，但它是C++桌面应用，与本地AI模型无关，且仓库创建即更新、星数存疑。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.421,
   "stars": 1986,
   "created_at": "2026-11-27",
   "language": "C++",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建时间与最近更新同为2026-11-27，疑似新仓库集中刷星",
    "README通篇营销话术，强调Free/Open Source但无技术细节"
   ],
   "picked": false
  },
  {
   "repo": "21ar/open-ui",
   "url": "https://github.com/21ar/open-ui",
   "what": "收录 500+ 应用、2500+ 条 UI 交互录屏与 DESIGN.md 设计指南的素材库，供设计师和 AI agent 参考。",
   "why": "两天内涨到 2768 star，但仓库是 Swift 写的素材集，不是可运行程序，Windows 上跑不起来。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m1",
   "category": "save",
   "total": 0.415,
   "stars": 6131,
   "created_at": "2026-12-21",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建仅两天即 2768 star，增长异常",
    "README 通篇营销话术与引流链接"
   ],
   "picked": false
  },
  {
   "repo": "xcl-dev/xcl",
   "url": "https://github.com/xcl-dev/xcl",
   "what": "用 Rust 写的 Xbox Series X|S 兼容层，在 Windows 上原生运行已购主机游戏，把 RDNA2 着色器重编译为 DXIL。",
   "why": "近期热度很高，已有几款游戏可玩，但需要自备已解包的游戏文件，门槛不低。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.415,
   "stars": 9030,
   "created_at": "2026-11-20",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅6天即8348星，增速异常"
   ],
   "picked": false
  },
  {
   "repo": "zortos293/Lichii",
   "url": "https://github.com/zortos293/Lichii",
   "what": "基于 yuzu/Eden 分支的 Nintendo Switch 与 Switch 2 实验性模拟器，C++ 编写，含兼容性网站。",
   "why": "Switch 2 模拟器极早期，兼容性差且需自备游戏与固件，法律风险高，更像话题而非可玩工具。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.41,
   "stars": 11104,
   "created_at": "2026-10-31",
   "language": "C++",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "描述自称 VERY experimental 却已有上万星",
    "创建不足一月 star 破万，fork 比例与热度不匹配"
   ],
   "picked": false
  },
  {
   "repo": "HolyArrs/HolyArrs",
   "url": "https://github.com/HolyArrs/HolyArrs",
   "what": "Go 编写的自托管媒体中心，整合影视音乐下载、整理与 Jellyfin/Plex 式播放，Docker 一键部署。",
   "why": "刚上 Show HN 榜首、更新频繁，但它是家庭影音服务器，跟本地 AI 模型没有关系。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.407,
   "stars": 3529,
   "created_at": "2026-11-09",
   "language": "Go",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "docker"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅两天、star 已 700+，且 README 大量多语言与营销徽章，增长节奏偏快"
   ],
   "picked": false
  },
  {
   "repo": "rysana-os/ftlc",
   "url": "https://github.com/rysana-os/ftlc",
   "what": "FTLC 是自带运行时和标准库的 C23/C++23 编译器，零依赖、多核编译、支持插件，可生成静态可执行文件。",
   "why": "刚发布数日，star 数增长异常快，但 Windows 支持仍属实验性，且与本地 AI 无关。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "w1",
   "category": "skip",
   "total": 0.405,
   "stars": 1950,
   "created_at": "2026-12-25",
   "language": "C++",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建仅4天即1950星，增长异常",
    "README 宣称对数千万程序测试，缺乏可验证细节",
    "安装方式为 curl | bash 管道脚本"
   ],
   "picked": false
  },
  {
   "repo": "WindGatorRise37/Gemini-Config-Checker-",
   "url": "https://github.com/WindGatorRise37/Gemini-Config-Checker-",
   "what": "一个扫描代理配置的工具，用登录态浏览器实测哪些配置能进 Google AI Studio 和 Gemini，支持链式代理与反 DPI。",
   "why": "近期 AI 服务对出口 IP 审查变严，很多人手里的代理配置失效，这类实测工具因此受关注。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.403,
   "stars": 469,
   "created_at": "2026-11-15",
   "language": "Makefile",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "仓库名与 README 中的作者名不一致（WindGatorRise37 vs MatinSenPai），疑似搬运或改名",
    "创建与更新同日，473 star 但 topics 堆砌大量无关关键词（seo、nextjs、mcp-server）",
    "README 主下载链接指向 Dropbox 的 rar 压缩包，而非 Release 产物",
    "描述与 topics 严重不符，有刷关键词嫌疑"
   ],
   "picked": false
  },
  {
   "repo": "Hut-hzf/ung220z-tool",
   "url": "https://github.com/Hut-hzf/ung220z-tool",
   "what": "针对九联 UNG220Z 中国移动光猫的 Python 脚本，通过 telnet.gch 开 Telnet 后解密配置库，提取 Web、PPPoE、WiFi 和 root 凭据。",
   "why": "与 AI 无关，且依赖特定型号光猫和自家宽带环境，对没有该设备的用户没有可玩性。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.403,
   "stars": 9263,
   "created_at": "2026-11-15",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [
    "标准库",
    "socket",
    "telnetlib",
    "argparse",
    "正则表达式",
    "子进程"
   ],
   "assignment": "用 Python 标准库实现一个 telnet 客户端，连接本地模拟服务并解析返回的 XML 配置。",
   "hype": [
    "创建与更新同日，1790 star 与零 topics、无社区痕迹不匹配，疑似刷星"
   ],
   "picked": false
  },
  {
   "repo": "Codelab781/windows-clipboard-sync-manager",
   "url": "https://github.com/Codelab781/windows-clipboard-sync-manager",
   "what": "Windows 剪贴板管理器，支持历史记录、文本/图片/文件跨设备同步，C# + Avalonia 桌面应用。",
   "why": "1725 星但创建与更新同日，无实质迭代痕迹；功能与 Windows 自带剪贴板历史重叠，跨设备同步需自建服务端。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.401,
   "stars": 1785,
   "created_at": "2026-11-27",
   "language": "C#",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建与最近更新为同一天且已有 1725 星，疑似刷星",
    "README 通篇营销话术，功能描述空泛无技术细节",
    "跨设备同步未说明服务端实现，实际可用性存疑"
   ],
   "picked": false
  },
  {
   "repo": "R0Y00/Xbox2Windows",
   "url": "https://github.com/R0Y00/Xbox2Windows",
   "what": "研究把 Xbox Series X|S 的 x64 机器码和 gfx1013 着色器静态重编译到 Windows x64 与 DXIL，公开测试自建输入，无需游戏本体。",
   "why": "GTA VI 相关话题热度高，但项目仅验证了少量着色器和自建测试程序，完整游戏启动尚未验证。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m3",
   "category": "skip",
   "total": 0.399,
   "stars": 2089,
   "created_at": "2026-11-20",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅3天即1328星，与项目实际完成度不符，疑似蹭GTA VI热度刷星"
   ],
   "picked": false
  },
  {
   "repo": "alesha-pro/llm.asm",
   "url": "https://github.com/alesha-pro/llm.asm",
   "what": "用纯 x86-64 NASM 汇编从零实现 Qwen3-0.6B 推理、可启动裸机 OS 和 Mini-GPT 训练器，零依赖。",
   "why": "3055 星、三天内创建并更新，纯汇编跑 LLM 的极端工程展示，话题性强但门槛极高。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m3",
   "category": "skip",
   "total": 0.399,
   "stars": 9827,
   "created_at": "2026-11-25",
   "language": "Assembly",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅 3 天即获 3055 星，增速异常",
    "README 通篇堆砌精确到小数点的性能对比与营销式表述"
   ],
   "picked": false
  },
  {
   "repo": "tangerineturtle1/NX2navi",
   "url": "https://github.com/tangerineturtle1/NX2navi",
   "what": "把 Switch 2 版《塞尔达传说：时之笛》静态重编译成 Windows 原生 x86-64 程序，用 Vulkan 渲染，支持高帧率、宽屏和 DLSS/FSR。",
   "why": "项目刚开源几天就获得三千多星，已可游玩前几个场景，但需要自备游戏文件，且用 C 语言编写。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.395,
   "stars": 4347,
   "created_at": "2026-11-07",
   "language": "C",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅4天即3074星，增速异常",
    "无描述无topics但星数极高"
   ],
   "picked": false
  },
  {
   "repo": "pengchujin/aerial-tv",
   "url": "https://github.com/pengchujin/aerial-tv",
   "what": "给国产 Android TV 用的 tvOS 风格开源桌面，无广告，可开机自动接管，支持小米、TCL 等品牌。",
   "why": "电视广告桌面太烦，这个项目能一键换掉系统桌面，安装简单，还能讲给家人听。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.395,
   "stars": 15629,
   "created_at": "2026-10-20",
   "language": "Kotlin",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "ashhart/HKV",
   "url": "https://github.com/ashhart/HKV",
   "what": "给冻结的预训练模型加分层 KV 缓存卸载，把长上下文显存压到 O(1)，支持 NVMe 冷存储与 2/3/4-bit 量化。",
   "why": "长上下文推理显存吃紧，KV 缓存卸载是当下热点；但项目偏研究向，8G 显卡难直接跑。",
   "theme": "runtime",
   "theme_title": "模型与运行时",
   "bucket": "d3",
   "category": "skip",
   "total": 0.391,
   "stars": 781,
   "created_at": "2026-12-26",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": 8,
    "install": "source"
   },
   "concepts": [
    "量化",
    "缓存",
    "张量运算",
    "异步预取"
   ],
   "assignment": "用 Python 实现一个简单的分层 KV 缓存，把超出显存的部分卸载到磁盘并按需回读。",
   "hype": [
    "README 通篇堆砌大量未验证的倍数与术语，营销话术明显",
    "创建到最近更新仅 3 天即 781 star，增长异常"
   ],
   "picked": false
  },
  {
   "repo": "deepseek-ai/DeepInfer",
   "url": "https://github.com/deepseek-ai/DeepInfer",
   "what": "DeepSeek 官方开源的大规模推理框架，支持 V4.1-Flash 模型，含优化内核、并行调度与投机解码。",
   "why": "官方生产级推理栈开源，但仅支持 SM100 与昇腾 950，普通显卡无法运行。",
   "theme": "runtime",
   "theme_title": "模型与运行时",
   "bucket": "m3",
   "category": "skip",
   "total": 0.39,
   "stars": 28283,
   "created_at": "2026-10-16",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "PycKamil/skyfall",
   "url": "https://github.com/PycKamil/skyfall",
   "what": "macOS 菜单栏本地电脑操作代理，用 Gemma 读屏并提议点击输入，需人工确认。",
   "why": "本地 agent 正热，但仅限 Apple 芯片与 macOS 27，Windows 无法体验。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "skip",
   "total": 0.388,
   "stars": 3278,
   "created_at": "2026-12-19",
   "language": "Swift",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "deepseek-ai/dsh-superagent-prototype",
   "url": "https://github.com/deepseek-ai/dsh-superagent-prototype",
   "what": "DeepSeek 开源的主动式编码 Agent 原型，监听 GitHub/飞书任务，自动开分支干活并提 PR，带 Web 面板。",
   "why": "两万星但创建仅三天、更新两天，热度异常；且需 DeepSeek Harness 与多服务配置，非开箱即用。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "skip",
   "total": 0.388,
   "stars": 25851,
   "created_at": "2026-10-31",
   "language": "TypeScript",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建三天即 2.2 万星，star 增速异常",
    "无 topics、无正式发布，README 自称研究原型",
    "依赖内部 Harness 与飞书等外部服务，普通用户难以复现"
   ],
   "picked": false
  },
  {
   "repo": "google-deepmind/formal-papers",
   "url": "https://github.com/google-deepmind/formal-papers",
   "what": "DeepMind 开源的 Lean 4 形式化论文合集，AI 生成、内核校验，配套可复用 PaperLib 与 megatheorem 机制。",
   "why": "AI 自动形式化数学论文的新范式，近期开源，适合了解 AI 与形式化证明结合的前沿。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m1",
   "category": "skip",
   "total": 0.387,
   "stars": 1729,
   "created_at": "2026-12-04",
   "language": "Lean",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "QwenLM/Qwen-SVG",
   "url": "https://github.com/QwenLM/Qwen-SVG",
   "what": "Qwen-SVG 用统一 SVG 代码表示图像、视频、文字和音频，浏览器渲染画面、JS 解码声音。",
   "why": "刚开源两天就 2200 星，多模态统一代码表示的新思路，但模型本身不在仓库里。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "m1",
   "category": "skip",
   "total": 0.382,
   "stars": 3956,
   "created_at": "2026-12-08",
   "language": "",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅 3 天即 2220 星，增速异常",
    "README 以宣传图与博客链接为主，无安装与权重说明"
   ],
   "picked": false
  },
  {
   "repo": "AIRzZ90/study-materials-fork",
   "url": "https://github.com/AIRzZ90/study-materials-fork",
   "what": "基于 Rust 与 Tauri 2 的跨平台桌面应用实践项目，前端用 React 和 TypeScript，含 HLS 播放组件。",
   "why": "仓库是转载的 fork，README 通篇在讲维护边界和免责声明，技术内容很少，不值得现在花时间。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m3",
   "category": "skip",
   "total": 0.382,
   "stars": 751,
   "created_at": "2026-11-12",
   "language": "TypeScript",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "转载 fork 却标 499 star，与源库关系不明",
    "README 大量篇幅讲免责与版权，技术信息极少"
   ],
   "picked": false
  },
  {
   "repo": "duwqijlk/muse-protocol",
   "url": "https://github.com/duwqijlk/muse-protocol",
   "what": "用纯 HTTP 复刻 muse.ai 注册与邀请码兑换流程的协议分析客户端，含批量调度与验证码轮询。",
   "why": "项目刚建一天就有一千多星，但本质是批量注册薅邀请码，风险与合规问题明显。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.382,
   "stars": 1875,
   "created_at": "2026-11-14",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "pip"
   },
   "concepts": [
    "requests 会话",
    "正则表达式",
    "JSON 解析",
    "多线程调度",
    "代理池"
   ],
   "assignment": "用 requests 复现一次 OTP 登录流程，并画出各接口的调用顺序图。",
   "hype": [
    "创建次日即 1491 star，增长异常",
    "无 topics、无社区沉淀，疑似刷星",
    "README 含代理节点与批量注册话术"
   ],
   "picked": false
  },
  {
   "repo": "whstudio123/ChipCell",
   "url": "https://github.com/whstudio123/ChipCell",
   "what": "用单颗 ESP32-S31 在屏蔽室内实现 LTE 基站，让手机通过 4G 加载本地网页。",
   "why": "单芯片跑通 LTE 协议栈的演示很罕见，但需要射频屏蔽环境，普通笔记本无法复现。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m1",
   "category": "skip",
   "total": 0.38,
   "stars": 1286,
   "created_at": "2026-12-21",
   "language": "C",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "openai/mcpfs",
   "url": "https://github.com/openai/mcpfs",
   "what": "把 MCP 服务器挂载成只读文件系统，用 ls/cat 浏览资源，把工具当命令行程序调用。",
   "why": "MCP 生态正热，但项目仅支持 Linux FUSE 和 virtio-fs，Windows 无法直接运行。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "skip",
   "total": 0.379,
   "stars": 4299,
   "created_at": "2026-12-01",
   "language": "Rust",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建与更新时间同为 2026-12-01，疑似刚建仓即获 3068 star"
   ],
   "picked": false
  },
  {
   "repo": "IdentityCop/car-negotiation-skill",
   "url": "https://github.com/IdentityCop/car-negotiation-skill",
   "what": "一个 Claude Skill，把买车谈判改成同时向十几家经销商发邮件比价、解码 VIN、追踪报价的流程。",
   "why": "它本质是提示词工作流，不依赖本地模型，但需要 Claude 的 Skills 能力，Ollama 用户用不上。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "skip",
   "total": 0.379,
   "stars": 880,
   "created_at": "2026-12-15",
   "language": "",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "seedds/nxnative",
   "url": "https://github.com/seedds/nxnative",
   "what": "把 Switch 游戏包重写成可在 Apple 芯片上原生运行的 Mac 应用或未签名 IPA，用 Metal 重建图形，不是模拟器。",
   "why": "近期热度高，但只支持 Apple 芯片和最新系统，Windows 笔记本完全跑不了。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.379,
   "stars": 18294,
   "created_at": "2026-10-13",
   "language": "Objective-C",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "imetn/homelab-os",
   "url": "https://github.com/imetn/homelab-os",
   "what": "跑在 OpenWrt 软路由上的 Go 控制台，看设备流量、限速、代理、测速和容器，带网页界面。",
   "why": "最近更新，692 星，主打家用网关可视化管控，但只适配作者自己的 x86 软路由。",
   "theme": "infra",
   "theme_title": "基础设施",
   "bucket": "w1",
   "category": "skip",
   "total": 0.378,
   "stars": 1150,
   "created_at": "2026-12-23",
   "language": "Go",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "wespreadjam/openaeo",
   "url": "https://github.com/wespreadjam/openaeo",
   "what": "开源 AEO 审计技能：让编码 agent 用免费工具检查产品在 ChatGPT 等 AI 回答中的推荐与引用情况，输出排名修复清单。",
   "why": "AI 搜索推荐正成为获客入口，创始人开始关心自己在 AI 答案里的可见度，这类审计方法刚被整理成开源技能。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "skip",
   "total": 0.373,
   "stars": 1951,
   "created_at": "2026-11-29",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建两天即 752 star，与仓库体量不匹配",
    "README 通篇引导预约 Jam 商业咨询"
   ],
   "picked": false
  },
  {
   "repo": "anthropics/rattle",
   "url": "https://github.com/anthropics/rattle",
   "what": "Anthropic 的 Rust 风格依赖类型语言，带形式化验证编译器与 x86 模型，研究预览版。",
   "why": "LLM 写代码时代的形式化验证探索，但仓库刚建、未维护，且与本地模型无关。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m1",
   "category": "skip",
   "total": 0.372,
   "stars": 34152,
   "created_at": "2026-12-17",
   "language": "Rust",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建与更新同日、2.1万星但无描述无 topics，疑似刷星或预发布造势"
   ],
   "picked": false
  },
  {
   "repo": "Symbolia-Assurance/hybrid-cls-v2",
   "url": "https://github.com/Symbolia-Assurance/hybrid-cls-v2",
   "what": "面向长上下文的 O(1) 常量显存 KV-Cache 与快权重 prefill 方案，含 PyTorch 实现和可选 Rust 加速。",
   "why": "长上下文推理显存占用是本地部署的主要瓶颈，但该方案依赖 48GB 级显卡，8G 显存笔记本无法运行。",
   "theme": "runtime",
   "theme_title": "模型与运行时",
   "bucket": "w1",
   "category": "skip",
   "total": 0.369,
   "stars": 1117,
   "created_at": "2026-12-25",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": 48,
    "install": "source"
   },
   "concepts": [
    "KV-Cache",
    "LoRA",
    "PyTorch 张量",
    "量化"
   ],
   "assignment": "阅读 paper/PAPER.md 中关于 KV-Cache 显存占用的计算方式，并估算在 8G 显存下能支持的最大上下文长度。",
   "hype": [
    "创建与更新仅隔一天却已 929 star，增长异常",
    "README 通篇堆砌精确到小数点后两位的营销式指标与大量缩写术语"
   ],
   "picked": false
  },
  {
   "repo": "fxceless/victory-fork",
   "url": "https://github.com/fxceless/victory-fork",
   "what": "Xbox Series 游戏在 Windows 上运行的兼容层分支，用 Rust 重写加载器、D3D12 后端与着色器重编译，需自备游戏文件。",
   "why": "刚更新到可玩状态，但 8G 显存笔记本跑不动，且每半小时显卡掉线，暂时只能围观。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.369,
   "stars": 3393,
   "created_at": "2026-11-24",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": 12,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "0xkaka/homeport",
   "url": "https://github.com/0xkaka/homeport",
   "what": "一套 Clash 分流规则与一键配置页，把 Claude、Google、Stripe 等敏感站点单独指向固定住宅代理，其余流量仍走机场。",
   "why": "近期 Claude 等站点风控趋严，机房 IP 频繁跳变易触发验证或封号，固定住宅出口成为刚需。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.366,
   "stars": 641,
   "created_at": "2026-11-17",
   "language": "HTML",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅两天即 445 star，README 内嵌住宅 IP 购买推广链接"
   ],
   "picked": false
  },
  {
   "repo": "Marvisak/VIctory",
   "url": "https://github.com/Marvisak/VIctory",
   "what": "用 Rust 写的 GTA VI PC 兼容层，在 Windows 上直接运行主机版游戏代码，目前世界场景约 1 帧每秒。",
   "why": "刚创建两天就有一万两千多星，但项目还完全不能玩，属于话题性大于实用性的实验。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.366,
   "stars": 14652,
   "created_at": "2026-11-23",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": 12,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建两天即获一万两千多星，与项目实际可用度严重不符",
    "README 自述约 1 帧每秒、尚不可玩，却已高热度传播"
   ],
   "picked": false
  },
  {
   "repo": "anomalyco/blood",
   "url": "https://github.com/anomalyco/blood",
   "what": "一个号称零 unsafe、带类型化效应和值语义的系统编程语言，编译器尚未开源，先放出五个用该语言写的 CLI 工具。",
   "why": "编译器下周才开源，现在只有预编译 CLI 可试；仓库创建仅一天就 1677 星，热度可疑。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "skip",
   "total": 0.364,
   "stars": 20449,
   "created_at": "2026-12-12",
   "language": "C",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "仓库创建次日即 1677 星，编译器源码尚未发布",
    "README 通篇性能倍数宣传与 Star/Watch 引导",
    "核心卖点零 unsafe 无法验证，仅凭自述"
   ],
   "picked": false
  },
  {
   "repo": "51bodila/101-percent-of-astra-6.3",
   "url": "https://github.com/51bodila/101-percent-of-astra-6.3",
   "what": "给 Codex 装 16 个 Agent Skills 和一段 AGENTS.md 规则的一键 PowerShell 脚本，主打 GPT-6.3 Astra 配置。",
   "why": "仓库创建于 2026-12-17，次日即更新，一天内涨到 1283 星，热度异常，需要警惕。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "skip",
   "total": 0.363,
   "stars": 1601,
   "created_at": "2026-12-17",
   "language": "PowerShell",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "仓库创建次日即达 1283 星，增长异常",
    "标题与描述使用“unlock 101%”“OpenAI 工程师推荐”等营销话术",
    "依赖不存在的 GPT-6.3 Astra 模型名，疑似蹭热点或刷星"
   ],
   "picked": false
  },
  {
   "repo": "ProjectLeonida/mandy",
   "url": "https://github.com/ProjectLeonida/mandy",
   "what": "用 Python 重实现 Xbox 系统层并转译着色器，让玩家用自有 GTA VI 副本在 Windows 上原生运行的开源兼容层。",
   "why": "项目刚接续原作者的开发，目前开放世界可玩但只有 12-14 帧，需要 16G 显存显卡，8G 显存笔记本跑不动。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.363,
   "stars": 5037,
   "created_at": "2026-11-23",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": 16,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅 6 天即 3297 star，与项目实际可玩性（12 帧、需 16G 显存）不匹配，疑似刷星"
   ],
   "picked": false
  },
  {
   "repo": "makepad/relax",
   "url": "https://github.com/makepad/relax",
   "what": "用 Rust 编写的 Rust 实时编译器与 JIT 运行时，跳过 rustc 和 LLVM，边运行边编译并热更新函数。",
   "why": "刚开源几天，491 星，演示了保存即热补丁、状态不丢的开发循环，但 Windows 未测试。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.362,
   "stars": 594,
   "created_at": "2026-11-11",
   "language": "Rust",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "ccch1mneyyy/dsh-Go",
   "url": "https://github.com/ccch1mneyyy/dsh-Go",
   "what": "DeepSeek Harness 的 Android 客户端，用 Flutter 编写，可在手机上本地运行，也能远程遥控电脑上的 DSH。",
   "why": "Trendshift 日榜第一，近两万星，但它是安卓 App，Windows 笔记本上跑不了。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "skip",
   "total": 0.36,
   "stars": 83652,
   "created_at": "2026-10-25",
   "language": "Dart",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅约两周即近两万星，增速异常",
    "README 通篇营销话术与宠物 GIF，并含求 Star 换适配的表述"
   ],
   "picked": false
  },
  {
   "repo": "NotRexed/Hookshot",
   "url": "https://github.com/NotRexed/Hookshot",
   "what": "把《塞尔达传说：时之笛》Switch 2 版静态重编译成 Windows/Linux 原生程序，用 Vulkan 重建画面，无需模拟器。",
   "why": "7183 星但创建仅 6 天，更新极频繁；需自备游戏本体，实验阶段，多数场景仍有 bug。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.359,
   "stars": 8856,
   "created_at": "2026-11-05",
   "language": "C++",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建 6 天即 7183 星，增速异常",
    "README 自述发布文件被报为木马",
    "需自备游戏本体与密钥，仓库不含可执行文件"
   ],
   "picked": false
  },
  {
   "repo": "leanprover-community/riemann-hypothesis",
   "url": "https://github.com/leanprover-community/riemann-hypothesis",
   "what": "Lean 社区维护的黎曼猜想形式化证明仓库，含独立 Comparator 校验脚本与缓存构建流程。",
   "why": "2026 年新出现的黎曼猜想形式化证明，社区正在清理代码、提升可读性与构建性能。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m3",
   "category": "skip",
   "total": 0.356,
   "stars": 1799,
   "created_at": "2026-11-20",
   "language": "Lean",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "larpcity/larp",
   "url": "https://github.com/larpcity/larp",
   "what": "Xbox Series 游戏在 Windows 上通过 D3D12 兼容层原生运行的社区项目，基于 VIctory 修改，仓库不含游戏文件。",
   "why": "万星热度但本质是特定游戏的兼容层，需要自备游戏本体，与 AI 学习无关。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m1",
   "category": "skip",
   "total": 0.355,
   "stars": 16842,
   "created_at": "2026-12-05",
   "language": "HLSL",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": 8,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅3天即破万星，增长异常",
    "HLSL 着色器兼容层项目却无对应技术讨论热度"
   ],
   "picked": false
  },
  {
   "repo": "Zagitta/gpu-unlock",
   "url": "https://github.com/Zagitta/gpu-unlock",
   "what": "在 Linux 启动阶段解除 GeForce 显卡张量核心 FP16/BF16/TF32 半速限制的内核级补丁工具。",
   "why": "近期热度高，宣称能让 RTX 20/30/40 系列 AI 吞吐翻倍，但仅限 Linux，Windows 用户无法直接使用。",
   "theme": "runtime",
   "theme_title": "模型与运行时",
   "bucket": "m3",
   "category": "skip",
   "total": 0.354,
   "stars": 25170,
   "created_at": "2026-10-18",
   "language": "C",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "仅支持 Linux 却面向 GeForce 消费级用户宣传",
    "创建到最近更新仅 11 天即获 1.8 万 star，增速异常",
    "标题用“半速”“翻倍”等强营销措辞"
   ],
   "picked": false
  },
  {
   "repo": "SirilLM/siri-llm",
   "url": "https://github.com/SirilLM/siri-llm",
   "what": "通过 Surge/Loon/Stash 等代理工具重写 iOS 千问 App 的请求，把 Siri 问答和画图接到自选大模型。",
   "why": "近期热度高，但它是 iOS 代理脚本，和 Windows 本地 Ollama 场景基本无关。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "skip",
   "total": 0.352,
   "stars": 2913,
   "created_at": "2026-12-16",
   "language": "JavaScript",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "mmdoctor/google-pro-helper",
   "url": "https://github.com/mmdoctor/google-pro-helper",
   "what": "利用浏览器扩展和本地批量控制台，向 Google 账号注入 offer token，以零元开通 Google AI Pro 两年订阅。",
   "why": "仓库创建当天就获得 1701 star，README 明确说明这是批量注册账号来薅取订阅，账号随时可能被封禁。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.352,
   "stars": 2621,
   "created_at": "2026-11-05",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建当天即 1701 star，增长异常",
    "README 通篇是薅羊毛教程和营销话术",
    "涉及批量注册账号、注入 token、绑定支付卡等灰色操作"
   ],
   "picked": false
  },
  {
   "repo": "Eynnzerr/TelemetryCleaner",
   "url": "https://github.com/Eynnzerr/TelemetryCleaner",
   "what": "基于 Shizuku 免 Root 检测并卸载国产安卓预装运营商遥测组件（SystemHelper、RegService 等）的 Kotlin 工具。",
   "why": "国产 ROM 预装遥测组件被论文实测上报应用列表，这个工具让普通用户能自查并卸载，最近刚开源。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.351,
   "stars": 11595,
   "created_at": "2026-11-11",
   "language": "Kotlin",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "HybridRobotics/supermimic",
   "url": "https://github.com/HybridRobotics/supermimic",
   "what": "基于可微世界模型的人形机器人全身动作跟踪训练框架，依赖 mjlab 仿真环境。",
   "why": "仓库刚建一天就 954 星，但需要 GPU 集群级训练，8G 显存笔记本跑不动。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m3",
   "category": "skip",
   "total": 0.35,
   "stars": 2335,
   "created_at": "2026-11-10",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [
    "类",
    "异步"
   ],
   "assignment": "",
   "hype": [
    "创建次日即近千星，fork 比例偏低，疑似刷星"
   ],
   "picked": false
  },
  {
   "repo": "RX-003/g1-multiline-research",
   "url": "https://github.com/RX-003/g1-multiline-research",
   "what": "复现 Google One 多商品订阅链路的操作手册与踩坑清单，附 Windows 控制台工具和 18 个脚本。",
   "why": "近期更新且 star 较高，但内容涉及订阅链路操作，合规风险高，与本地 AI 无关。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "skip",
   "total": 0.347,
   "stars": 1406,
   "created_at": "2026-12-03",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建次日即更新，751 star 与无 topics、纯操作手册内容不匹配，疑似刷星"
   ],
   "picked": false
  },
  {
   "repo": "IainKay/ram-altman",
   "url": "https://github.com/IainKay/ram-altman",
   "what": "一个 bash 脚本，每天把本机闲置内存量写成邮件发给 OpenAI CEO，讽刺他关于 DRAM 分配的言论。",
   "why": "蹭 Sam Altman 内存言论热度的恶搞脚本，纯 Linux 邮件依赖，Windows 上跑不了。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.346,
   "stars": 2467,
   "created_at": "2026-11-05",
   "language": "Shell",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅一天，star 数偏高，疑似蹭热点刷星"
   ],
   "picked": false
  },
  {
   "repo": "anomalyco/bloodshot",
   "url": "https://github.com/anomalyco/bloodshot",
   "what": "用 Blood 语言写代码做电影：建模、路径追踪、特效、剪辑、混音一体，编译成单个原生二进制。",
   "why": "0.1.0 早期版本，Windows 仅实验性源码构建，且依赖 Blood 语言生态，短期难上手。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "w1",
   "category": "skip",
   "total": 0.345,
   "stars": 6076,
   "created_at": "2026-12-25",
   "language": "C",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建仅4天即6076星，增长异常",
    "README 通篇营销式功能罗列，无实际使用证据"
   ],
   "picked": false
  },
  {
   "repo": "EchoStretch/kstuff-ng",
   "url": "https://github.com/EchoStretch/kstuff-ng",
   "what": "C 语言编写的 kstuff-ng 项目，无 README 说明，从名称看疑似与 KStuff 相关的工具或运行时组件。",
   "why": "创建两天即近千星但零文档，信息不足，暂无法判断是否值得投入时间。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "skip",
   "total": 0.343,
   "stars": 2151,
   "created_at": "2026-11-30",
   "language": "C",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建两天即获 949 star，无 README、无 topics，信息与热度严重不匹配"
   ],
   "picked": false
  },
  {
   "repo": "Bodila51/gtavi-claudecode",
   "url": "https://github.com/Bodila51/gtavi-claudecode",
   "what": "Claude Code 插件，自动抓取 GTA6 直播流，定位高光时刻并剪成 9:16 竖屏短视频，附带钩子字幕和署名。",
   "why": "GTA6 首发日（11月19日）刚过，抢首发流量窗口，但依赖 Claude Code 和付费剪辑活动。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m3",
   "category": "skip",
   "total": 0.343,
   "stars": 949,
   "created_at": "2026-11-18",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建次日即949星，增长异常",
    "通篇赚钱话术与首发日营销",
    "依赖Claude Code付费订阅，非本地Ollama可跑"
   ],
   "picked": false
  },
  {
   "repo": "gylive/google-ultra",
   "url": "https://github.com/gylive/google-ultra",
   "what": "借 Google One 进程调用 BillingClient，自动查询并开通 AI Pro 5TB 免费试用订阅的脚本",
   "why": "仓库创建两天即近 2500 星，但本质是薅 Google 订阅漏洞，随时可能失效或封号",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.342,
   "stars": 2602,
   "created_at": "2026-11-17",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "pip"
   },
   "concepts": [
    "subprocess",
    "命令行参数解析",
    "字符串分割"
   ],
   "assignment": "",
   "hype": [
    "创建两天即 2466 星，增长异常",
    "无描述无 topics，通篇围绕免费试用漏洞",
    "涉及账号密码与银行卡明文输入，风险极高"
   ],
   "picked": false
  },
  {
   "repo": "Covex-Code/covex-neuron",
   "url": "https://github.com/Covex-Code/covex-neuron",
   "what": "基于 vLLM 的 AWS Trainium 推理引擎，含自研 NKI MoE 与注意力内核，可在单机服务 1.1T 参数 MoE 模型。",
   "why": "大模型推理优化是当下热点，但它绑定 Trainium 专用硬件，普通笔记本完全无法复现。",
   "theme": "runtime",
   "theme_title": "模型与运行时",
   "bucket": "m1",
   "category": "skip",
   "total": 0.341,
   "stars": 3430,
   "created_at": "2026-12-05",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [
    "异步",
    "类",
    "装饰器"
   ],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "seeARMS/keystone",
   "url": "https://github.com/seeARMS/keystone",
   "what": "为 UniFi Protect 提供虚拟 AI Key/AI Port，用本地模型实现自然语言搜索、事件描述、人脸与车牌识别。",
   "why": "替代 Ubiquiti 799 美元 AI Key 的开源方案，本地推理保护隐私，近期更新活跃。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "skip",
   "total": 0.34,
   "stars": 1763,
   "created_at": "2026-12-01",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "docker"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "Belobug/VIctory-Belobug-AMD",
   "url": "https://github.com/Belobug/VIctory-Belobug-AMD",
   "what": "Xbox Series 游戏在 Windows 上原生运行的兼容层分支，专攻 AMD RDNA3 显卡的帧率优化。",
   "why": "仅单机测试、需自备游戏文件、8G 显存远不够，且项目刚创建一天，尚不成熟。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.338,
   "stars": 3279,
   "created_at": "2026-11-25",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建仅一天即 1671 star，与单机测试、无 README 描述的状态不符"
   ],
   "picked": false
  },
  {
   "repo": "4lwayz/portwatch-vi",
   "url": "https://github.com/4lwayz/portwatch-vi",
   "what": "静态追踪站，汇总社区把 GTA VI 泄露版重编译或模拟到 PC 的进展，按进度条和排行榜打分，每 3 小时自动抓取更新。",
   "why": "GTA VI 热度极高，但项目本身只是数据看板，没有可玩内容，对本地显卡和 Ollama 毫无用处。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.338,
   "stars": 9244,
   "created_at": "2026-11-21",
   "language": "JavaScript",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅 5 天即 4366 star，增速异常",
    "无 topics，内容为蹭 GTA VI 热点的静态页面"
   ],
   "picked": false
  },
  {
   "repo": "everettjf/PocketNT",
   "url": "https://github.com/everettjf/PocketNT",
   "what": "在安卓手机上以用户态 NT 内核直接运行 Windows 程序，ARM64 原生、x64/x86 走 Prism 转译，无需虚拟机。",
   "why": "0.2.9 刚发布，x64 程序与 GPU 支持逐步补齐，但仅在一台 Pixel 10 Pro 上验证过。",
   "theme": "runtime",
   "theme_title": "模型与运行时",
   "bucket": "d3",
   "category": "skip",
   "total": 0.333,
   "stars": 1797,
   "created_at": "2026-12-26",
   "language": "C++",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "skuza-oss/vodka",
   "url": "https://github.com/skuza-oss/vodka",
   "what": "Windows 上的 Xbox Series 游戏兼容层，用 D3D12 和手写 HLSL 着色器替代，附带图形化启动器。",
   "why": "近期热度较高，但只支持 NVIDIA 显卡，且需要自备游戏本体，与你的硬件和需求都不匹配。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m1",
   "category": "skip",
   "total": 0.333,
   "stars": 17337,
   "created_at": "2026-12-06",
   "language": "HLSL",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到最近更新仅5天即获2300+星，增长异常",
    "README通篇强调性能与社区推广，含Ko-fi赞助链接"
   ],
   "picked": false
  },
  {
   "repo": "the-shop/mitnc",
   "url": "https://github.com/the-shop/mitnc",
   "what": "一份自定义许可证文本：MIT 条款对所有人开放，唯独排除 Anthropic 及其爬虫、训练与评估管线。",
   "why": "Anthropic 宣布限制公众做预训练研究后，社区用许可证反制，属于话题性事件而非技术项目。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "skip",
   "total": 0.333,
   "stars": 25874,
   "created_at": "2026-12-19",
   "language": "",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建与最近更新同为 2026-12-19，单日 1853 star，疑似话题性刷星",
    "内容仅为许可证文本与 README 模板，无代码"
   ],
   "picked": false
  },
  {
   "repo": "lostfnm/hotd0g",
   "url": "https://github.com/lostfnm/hotd0g",
   "what": "iOS 15.0-27.3 沙箱逃逸漏洞利用，通过 siriactionsd 的 XPC 接口解析恶意书签越权读写文件。",
   "why": "作者称其为 0day，涉及 iOS 沙箱与 FileProvider 机制，但仅限苹果设备，与 Windows 本地 AI 无关。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m1",
   "category": "skip",
   "total": 0.327,
   "stars": 2594,
   "created_at": "2026-12-11",
   "language": "Objective-C",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "WyrmClimberManacle/Gemini-Config-Checker-",
   "url": "https://github.com/WyrmClimberManacle/Gemini-Config-Checker-",
   "what": "一个桌面工具，用真实登录浏览器逐条测试代理配置能否访问 Google AI Studio 和 Gemini，支持链式代理与反 DPI。",
   "why": "近期 AI Studio 与 Gemini 对出口 IP 审查变严，很多人手里的代理配置突然失效，需要快速筛出可用线路。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.326,
   "stars": 469,
   "created_at": "2026-11-15",
   "language": "Makefile",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "仓库名与 README 中引用的上游项目作者不一致（WyrmClimberManacle vs MatinSenPai），疑似搬运或改名仓库",
    "创建与最近更新同为 2026-11-15，单日 473 star，增长曲线异常",
    "topics 堆砌 chatgpt、nextjs、mcp-server、seo-checker 等与功能无关的关键词",
    "README 主下载链接指向 Dropbox 的 rar 压缩包而非 GitHub Releases，存在分发风险"
   ],
   "picked": false
  },
  {
   "repo": "AFK-surf/xnulinux",
   "url": "https://github.com/AFK-surf/xnulinux",
   "what": "把苹果开源的 XNU 内核编译成 Linux 可加载模块，在 arm64 Linux 上原生运行 macOS 用户态程序。",
   "why": "3992 星但创建仅 6 天，热度异常；且只支持 arm64，Windows x86 笔记本完全无法运行。",
   "theme": "runtime",
   "theme_title": "模型与运行时",
   "bucket": "m3",
   "category": "skip",
   "total": 0.325,
   "stars": 6702,
   "created_at": "2026-11-20",
   "language": "C",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建 6 天即近 4000 星，增速异常",
    "README 宣称在 stock Ubuntu 内核上 insmod 即可跑 macOS 桌面，技术声明远超常规可行性"
   ],
   "picked": false
  },
  {
   "repo": "khanhduytran0/3uFPSync",
   "url": "https://github.com/khanhduytran0/3uFPSync",
   "what": "用 Python 脚本复用 3uTools 的 FairPlay 凭证，给已下架 iOS 应用做永久签名并安装到设备。",
   "why": "项目刚创建就获得 2000+ star，但依赖 macOS 上的 3uTools 和 iOS 真机，与本地 AI 无关。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "skip",
   "total": 0.324,
   "stars": 2258,
   "created_at": "2026-12-19",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "pip"
   },
   "concepts": [
    "子进程调用",
    "二进制数据解析",
    "命令行参数"
   ],
   "assignment": "",
   "hype": [
    "创建当天即 2183 star，疑似刷星"
   ],
   "picked": false
  },
  {
   "repo": "jhaizhou-ops/S2Arm",
   "url": "https://github.com/jhaizhou-ops/S2Arm",
   "what": "把 Switch 游戏代码静态重编译为 ARM64 原生程序，图形直连 Metal，在 iPhone/iPad/Mac 上运行，非模拟器。",
   "why": "项目刚发布数天即获 2500+ 星，主打一键启动器和 AI 代操作，话题性强，但需自备游戏与密钥。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.324,
   "stars": 4710,
   "created_at": "2026-11-08",
   "language": "C#",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅3天即2545星，增长异常快",
    "README通篇营销话术与官网导流",
    "核心功能依赖自备游戏与密钥，可验证性低"
   ],
   "picked": false
  },
  {
   "repo": "readmet3xt-lab/foxhound",
   "url": "https://github.com/readmet3xt-lab/foxhound",
   "what": "用 Rust 写的 Xbox Series GDK 兼容层，把主机 D3D12 与 RDNA2 着色器翻译到 PC 的 D3D12/DXIL，并模拟内存、文件、音频、输入 API。",
   "why": "3192 星但创建仅 6 天，只针对一款游戏测试，需 32GB 内存和 12GB 显存 RTX 卡，普通笔记本跑不动。",
   "theme": "runtime",
   "theme_title": "模型与运行时",
   "bucket": "m3",
   "category": "skip",
   "total": 0.324,
   "stars": 3440,
   "created_at": "2026-11-26",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": 12,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建 6 天即 3192 星，增速异常",
    "无 topics、无社区沉淀，疑似刷星"
   ],
   "picked": false
  },
  {
   "repo": "rivet-dev/open-orange",
   "url": "https://github.com/rivet-dev/open-orange",
   "what": "把现有 Cloudflare Workers 和 Durable Objects 原样跑在 AWS、GCP、Azure 或自建服务器上的开源运行时，",
   "why": "刚发布一天的小项目，主打零改动迁移和更便宜的账单，但需要 Docker 和集群，与本地 Ollama 折腾无关。",
   "theme": "infra",
   "theme_title": "基础设施",
   "bucket": "m3",
   "category": "skip",
   "total": 0.322,
   "stars": 680,
   "created_at": "2026-11-12",
   "language": "TypeScript",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建次日即更新，441 star 与一天内发布节奏偏快，README 通篇成本对比营销话术"
   ],
   "picked": false
  },
  {
   "repo": "Kianuni/Erosion-CN",
   "url": "https://github.com/Kianuni/Erosion-CN",
   "what": "基于 worse_query 的 iOS/iPadOS MobileGestalt 配置研究工具箱，简体中文加固版，可改系统隐藏开关并防白苹果。",
   "why": "iOS 27 越狱圈热门工具，1418 星且刚更新，但只面向 iPhone/iPad，与 Windows 笔记本无关。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.321,
   "stars": 3326,
   "created_at": "2026-11-10",
   "language": "Swift",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "tiann/iDroid",
   "url": "https://github.com/tiann/iDroid",
   "what": "在安卓手机上以普通 App 形式原生运行未修改的 iOS 系统，用自研 ikernel 替代 XNU 内核，无需 root 或刷机。",
   "why": "近期开源并放出演示视频，展示安卓上跑 iOS 桌面与 App，话题性强但仍是早期半成品。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m1",
   "category": "skip",
   "total": 0.32,
   "stars": 22787,
   "created_at": "2026-12-09",
   "language": "C++",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建两天即获 6500+ star，增长异常",
    "README 通篇营销式口号与演示视频引流"
   ],
   "picked": false
  },
  {
   "repo": "trustno1-coder/VIctory-NVIDIA",
   "url": "https://github.com/trustno1-coder/VIctory-NVIDIA",
   "what": "把 Xbox Series 兼容层移植到 NVIDIA RTX 显卡的 Rust 项目，支持 DLSS 帧生成和 F1/F3 调试面板。",
   "why": "需要 Xbox 游戏转储文件和 NVIDIA 闭源 DLL，普通用户无法合法获取，8G 显存笔记本也跑不动。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.32,
   "stars": 11184,
   "created_at": "2026-11-25",
   "language": "Rust",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": 8,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅4天即7167星，增速异常",
    "描述称'Built on many repos combined into one'，来源不透明",
    "依赖用户自备游戏转储，存在版权风险"
   ],
   "picked": false
  },
  {
   "repo": "nvdriver/nvdriver",
   "url": "https://github.com/nvdriver/nvdriver",
   "what": "用 Rust 从零编写的开源 Linux NVIDIA 内核驱动，目标替代官方闭源驱动，兼容 CUDA、Vulkan 和桌面显示。",
   "why": "近期热度很高，但只支持 Linux，Windows 版是另一个仓库，与你的环境不匹配。",
   "theme": "infra",
   "theme_title": "基础设施",
   "bucket": "m3",
   "category": "skip",
   "total": 0.319,
   "stars": 10681,
   "created_at": "2026-11-27",
   "language": "Rust",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建仅 8 天即 6686 star，增速异常",
    "无 topics、无描述，README 通篇营销式功能清单"
   ],
   "picked": false
  },
  {
   "repo": "hejingzhouai/geminidock",
   "url": "https://github.com/hejingzhouai/geminidock",
   "what": "把 macOS 原生 Gemini.app 任务模式封装成零弹窗 CLI 与 MCP 子代理，供 Claude Code、Cursor 等后台调用。",
   "why": "MCP 子代理编排正热，但它强依赖 Apple Silicon 与 Gemini 桌面任务模式，Windows 完全跑不了。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "skip",
   "total": 0.317,
   "stars": 910,
   "created_at": "2026-12-12",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [
    "子进程",
    "文件锁",
    "JSON 配置解析",
    "命令行参数"
   ],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "anshpay/simbox",
   "url": "https://github.com/anshpay/simbox",
   "what": "在 Linux 上直接跑 Apple 各平台模拟器与 macOS KVM 的 Python 编排 CLI，无需 Mac 和 Xcode。",
   "why": "近期开源社区热议的免 Mac 苹果开发方案，但仅支持 Linux，Windows 用户无法直接使用。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "skip",
   "total": 0.314,
   "stars": 3804,
   "created_at": "2026-12-08",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到更新仅3天即1305星，增长异常",
    "宣称零VM跑未修改ARM64模拟器与60fps Metal，技术可信度存疑",
    "README通篇营销话术与大量演示GIF"
   ],
   "picked": false
  },
  {
   "repo": "GuangYiDing/OPPO-Pad-Mini-macOS-Release",
   "url": "https://github.com/GuangYiDing/OPPO-Pad-Mini-macOS-Release",
   "what": "把原生 macOS 27.3 移植到 OPPO Pad Mini 平板，含触控交互、双系统引导与镜像构建脚本。",
   "why": "硬件移植类项目热度高，但需要特定安卓平板和刷机，普通 Windows 笔记本无法体验。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m1",
   "category": "skip",
   "total": 0.314,
   "stars": 4203,
   "created_at": "2026-12-16",
   "language": "C++",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "README 通篇营销话术（“Apple 十年不肯造的终极形态”），强调实机无损直出",
    "创建 7 天即 3336 star，增长异常快"
   ],
   "picked": false
  },
  {
   "repo": "ItsNotRexed/Leonida",
   "url": "https://github.com/ItsNotRexed/Leonida",
   "what": "把 Xbox 版 GTA6 静态重编译到 Windows 的开源项目，含 RDNA2 着色器转 SPIR-V 工具链，游戏本体尚不能启动。",
   "why": "15855 星但创建仅三天、游戏未启动，热度与完成度严重不符，需警惕刷星。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.313,
   "stars": 15855,
   "created_at": "2026-11-20",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建三天即 15855 星，与项目早期状态不符",
    "游戏尚不能启动却已高热度",
    "README 大量重复的着色器统计与验证链接，疑似堆砌可信度"
   ],
   "picked": false
  },
  {
   "repo": "huami1314/GestaltX",
   "url": "https://github.com/huami1314/GestaltX",
   "what": "iOS 27 的 MobileGestalt 编辑器，可改区域码、开 Apple Intelligence 等系统能力开关，并支持备份与字段编辑。",
   "why": "近期热度高，但它是 iOS 越狱或侧载工具，与 Windows 笔记本和 Ollama 完全无关。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.313,
   "stars": 11668,
   "created_at": "2026-11-09",
   "language": "Swift",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建到最近更新仅 8 天即近万星，增速异常",
    "无 topics 但 star 极高，fork 比例偏低"
   ],
   "picked": false
  },
  {
   "repo": "huamidev/GestaltX",
   "url": "https://github.com/huamidev/GestaltX",
   "what": "iOS 27 的 MobileGestalt 编辑器，可改区域码、开 AI 能力标志、编辑系统字段并备份还原。",
   "why": "两天内涨到近六千星，靠改区域码尝试开启 Apple Intelligence，话题性强但仅限 iOS 27 越狱或侧载环境。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.312,
   "stars": 8161,
   "created_at": "2026-11-09",
   "language": "Swift",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建两天即近六千星，增速异常",
    "无 topics 但热度极高，疑似刷星"
   ],
   "picked": false
  },
  {
   "repo": "lobomfz/VIctory-xmem",
   "url": "https://github.com/lobomfz/VIctory-xmem",
   "what": "在 Linux + AMD 显卡上通过打过补丁的 RADV 把游戏内存直接映射进 GPU，省去每帧拷贝，仅含源码。",
   "why": "项目刚更新且仍在维护，但只支持 Linux 和 AMD 显卡，Windows 笔记本无法直接使用。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.312,
   "stars": 2281,
   "created_at": "2026-11-28",
   "language": "Rust",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "faizfahmi77/ScanDot",
   "url": "https://github.com/faizfahmi77/ScanDot",
   "what": "实验性 Android 应用，用 ARCore 深度相机扫描并保存 3D 点云，附带交互查看器；另有工作站端 FFmpeg+COLMAP 视频重建脚本。",
   "why": "手机端 AR 扫描门槛低、演示直观，但需要支持 ARCore Depth 的安卓机，与 Windows 笔记本无关。",
   "theme": "visual",
   "theme_title": "可视化创意",
   "bucket": "m3",
   "category": "skip",
   "total": 0.31,
   "stars": 545,
   "created_at": "2026-11-13",
   "language": "Kotlin",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "omonkeyz/xbox-emulator",
   "url": "https://github.com/omonkeyz/xbox-emulator",
   "what": "Rust 写的 Xbox Series X|S 模拟器运行时，用已解密的游戏转储在 PC 上跑主机游戏，目前只到 Fortnite 启动进大厅。",
   "why": "1350 星但创建仅两天、更新两天，进度表显示 3D 场景、输入、音频、玩法全未达成，更像进度记录而非可用模拟器。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.308,
   "stars": 1808,
   "created_at": "2026-11-21",
   "language": "Rust",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建两天即 1350 星，与项目实际完成度严重不符",
    "README 用大量徽章和进度图营造完成感，但核心功能均未达成"
   ],
   "picked": false
  },
  {
   "repo": "ubiquitarianism/leonida",
   "url": "https://github.com/ubiquitarianism/leonida",
   "what": "把 Xbox 版 GTA VI 静态重编译到 Windows 运行的开源项目，目前只能启动到加载界面，尚不可玩。",
   "why": "刚接手的续作仓库，两天内涨到两千多星，但项目仍处早期，且需要自备正版游戏文件。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.299,
   "stars": 2547,
   "created_at": "2026-11-23",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建仅3天即2360星，与项目实际可玩性严重不符",
    "README通篇强调GTA VI移植，但明确说明尚无可玩内容"
   ],
   "picked": false
  },
  {
   "repo": "huami1314/Facet",
   "url": "https://github.com/huami1314/Facet",
   "what": "iOS 16–27 越狱/侧载定制工具，可改钱包卡面、图标、状态栏、相机开关等系统外观。",
   "why": "纯 Swift iOS 应用，与 Windows 和 Ollama 完全无关，无法在本机运行或体验。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "skip",
   "total": 0.292,
   "stars": 2058,
   "created_at": "2026-12-12",
   "language": "Swift",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "os6/nospeaker",
   "url": "https://github.com/os6/nospeaker",
   "what": "用 macOS 私有框架驱动 MacBook 触控板震动马达，把语音合成变成能听见的触控板声音。",
   "why": "刚发布两天就冲到 1900 星，靠的是触控板发声这个反直觉的玩法，演示视频传播很快。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.292,
   "stars": 2562,
   "created_at": "2026-11-22",
   "language": "Swift",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建两天即 1900 星，增长曲线异常",
    "README 通篇 ASCII 艺术与营销式排版，curl 管道安装"
   ],
   "picked": false
  },
  {
   "repo": "YellowLaborerMarket/Gemini-Config-Checker-",
   "url": "https://github.com/YellowLaborerMarket/Gemini-Config-Checker-",
   "what": "扫描代理配置，用已登录浏览器实测哪些能进入 Google AI Studio 和 Gemini，支持链式代理与反 DPI。",
   "why": "国内访问 Gemini 常被拦，这工具帮你筛出真正可用的代理线路，但依赖代理生态且仅 Windows 实测。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.291,
   "stars": 471,
   "created_at": "2026-11-15",
   "language": "Makefile",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建与更新时间同为 2026-11-15，仓库年龄异常",
    "README 主下载链接指向 Dropbox 的 rar 压缩包而非 Release",
    "topics 含大量 SEO 关键词（lim-seo、seo-checker、ai-search）与项目功能不符",
    "名称与 README 图片链接指向不同作者（YellowLaborerMarket vs MatinSenPai），疑似搬运/刷星"
   ],
   "picked": false
  },
  {
   "repo": "QuixiAI/nvdriver",
   "url": "https://github.com/QuixiAI/nvdriver",
   "what": "用 Rust 写的开源 Linux 内核驱动，替代 NVIDIA 闭源驱动，解锁 P2P、NVENC 和 V100 显存超频。",
   "why": "刚开源就获五千多星，但只支持 Linux 内核，Windows 笔记本完全用不上。",
   "theme": "infra",
   "theme_title": "基础设施",
   "bucket": "m3",
   "category": "skip",
   "total": 0.291,
   "stars": 6265,
   "created_at": "2026-11-27",
   "language": "Rust",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建仅5天即5355星，增长异常",
    "README通篇营销式卖点罗列",
    "无topics、无描述，信息不完整"
   ],
   "picked": false
  },
  {
   "repo": "MiniMax-AI/MFlashKV",
   "url": "https://github.com/MiniMax-AI/MFlashKV",
   "what": "让 GPU 或昇腾加速器直接读写 NVMe SSD 4KiB 块的 C++ 库，需接管 SSD 控制器。",
   "why": "刚开源的高性能存储直通项目，但依赖 Hopper 级 GPU 和 RoCE 网卡，普通笔记本无缘。",
   "theme": "infra",
   "theme_title": "基础设施",
   "bucket": "m1",
   "category": "skip",
   "total": 0.285,
   "stars": 3530,
   "created_at": "2026-12-05",
   "language": "C++",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建与更新仅隔一天，1964 星增长异常",
    "无描述无 topics，README 通篇硬件规格营销式徽章"
   ],
   "picked": false
  },
  {
   "repo": "yetanotherbrowser/yab",
   "url": "https://github.com/yetanotherbrowser/yab",
   "what": "macOS 原生浏览器，用 Swift 编写，默认 WebKit 引擎，Apple 芯片可切 Chromium，带 iPhone 伴侣应用和 AI agent 标签页。",
   "why": "近期更新活跃，主打双引擎和 agent 标签页，但仅限 macOS 15.4+，Windows 用户无法体验。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.285,
   "stars": 763,
   "created_at": "2026-11-14",
   "language": "Swift",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [],
   "picked": false
  },
  {
   "repo": "Kenzamn/lily",
   "url": "https://github.com/Kenzamn/lily",
   "what": "一个 HTML 语言、无 README 的仓库，名称 lily，具体功能无法从现有信息判断。",
   "why": "信息严重不足：无描述、无 README、无 topics，且创建次日即更新，无法评估是否值得投入时间。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m1",
   "category": "skip",
   "total": 0.281,
   "stars": 527,
   "created_at": "2026-12-02",
   "language": "HTML",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "无 README 与描述却已有 462 star，创建次日即更新，信息透明度与热度不匹配"
   ],
   "picked": false
  },
  {
   "repo": "LEXUGE/robotic",
   "url": "https://github.com/LEXUGE/robotic",
   "what": "一个屏蔽 Anthropic 源网络的 hosts/防火墙规则清单，README 已被清空，无代码无文档。",
   "why": "仓库创建当天即更新、README 被移除，861 星但无任何可运行内容，更像一次性话题项目。",
   "theme": "infra",
   "theme_title": "基础设施",
   "bucket": "m1",
   "category": "skip",
   "total": 0.264,
   "stars": 891,
   "created_at": "2026-12-20",
   "language": "",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "README 被清空且无任何代码或文档",
    "创建与最近更新为同一天，861 星来源不明"
   ],
   "picked": false
  },
  {
   "repo": "MiniMax-AI/MiniMax-M4",
   "url": "https://github.com/MiniMax-AI/MiniMax-M4",
   "what": "MiniMax 开源 MoE 大模型 M4 的仓库，2.74T 总参数、66B 激活、1M 上下文，权重尚未发布。",
   "why": "刚建仓一天就 900+ star，但只有技术报告和 API 链接，权重待放，现在只能围观。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "skip",
   "total": 0.259,
   "stars": 1340,
   "created_at": "2026-12-03",
   "language": "",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建次日即近千星且无任何代码或权重",
    "README 以宣传徽章和营销话术为主"
   ],
   "picked": false
  },
  {
   "repo": "Ping-2o/lara-f2",
   "url": "https://github.com/Ping-2o/lara-f2",
   "what": "iOS 27 越狱定制工具箱，用 ANE F2 平面 ID 漏洞实现内核读写，按签名偏移配置适配机型。",
   "why": "仓库仅两天就获 724 星，且自述由 AI 代理生成，属于 iOS 内核漏洞研究热点。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "d3",
   "category": "skip",
   "total": 0.254,
   "stars": 724,
   "created_at": "2026-12-26",
   "language": "Objective-C",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "两天内 724 星且自述由 AI 代理生成",
    "README 通篇强调签名配置与漏洞链，缺少可复现验证细节"
   ],
   "picked": false
  },
  {
   "repo": "Reukix/Reloc",
   "url": "https://github.com/Reukix/Reloc",
   "what": "在 iPhone/iPad 本机通过虚拟外设注入 iAP2/MFi-v3/NMEA 报文，实现外设级 GPS 定位模拟的 Swift 应用。",
   "why": "2735 星但创建仅 3 天、无 topics、需 MFi 凭据，热度与可验证性存疑，且与 Windows 用户无关。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.246,
   "stars": 5771,
   "created_at": "2026-11-25",
   "language": "Swift",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建 3 天即 2735 星，增长异常",
    "无 topics 标签",
    "依赖未公开的 MFi-v3 凭据，普通用户无法复现",
    "README 通篇营销式功能罗列"
   ],
   "picked": false
  },
  {
   "repo": "ShintoKosei/Opusetta",
   "url": "https://github.com/ShintoKosei/Opusetta",
   "what": "Android 上的 LSPosed 模块，伪装设备地区、SIM、GPS、机型等环境信号，面向 Claude 等敏感客户端。",
   "why": "近期因 Claude 地区限制话题获得关注，但核心运行时闭源，公开仓库只是 UI 外壳。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "skip",
   "total": 0.243,
   "stars": 1055,
   "created_at": "2026-12-11",
   "language": "Kotlin",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "核心运行时闭源，公开仓库仅为管理端外壳",
    "创建到最近更新仅 3 天却已有 858 star"
   ],
   "picked": false
  },
  {
   "repo": "julianpatrick73/Anime-AI-Image-Video-Generator",
   "url": "https://github.com/julianpatrick73/Anime-AI-Image-Video-Generator",
   "what": "号称浏览器内生成动漫角色图与视频并可与角色聊天的 Python 项目，README 几乎为空。",
   "why": "仓库创建与更新同日、README 空白、topics 堆满成人引流词，疑似刷星导流，不建议投入时间。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "skip",
   "total": 0.238,
   "stars": 1934,
   "created_at": "2026-12-17",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "README 正文为空，无任何安装或使用说明",
    "创建与最近更新为同一天却已有 2236 star",
    "topics 大量堆砌成人/盗版引流关键词，描述中夹带外部推广链接",
    "描述含 18+ 与 uncensored 营销话术"
   ],
   "picked": false
  },
  {
   "repo": "CocoSgt/riemann-hypothesis-lean",
   "url": "https://github.com/CocoSgt/riemann-hypothesis-lean",
   "what": "数学家 Levent Alpöge 与 Claude 合作声称证明黎曼猜想及 GRH，并给出约 17.4M 行 Lean 形式化代码的镜像仓库。",
   "why": "2026-11-20 刚发布，尚无独立编译验证，是当下数学与 AI 交叉领域最热的话题之一。",
   "theme": "learn",
   "theme_title": "学习教程",
   "bucket": "m3",
   "category": "skip",
   "total": 0.237,
   "stars": 585,
   "created_at": "2026-11-20",
   "language": "Lean",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "source"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "声称证明黎曼猜想但无独立验证",
    "单日创建即获 517 star",
    "175187 个 Lean 文件、17.4M 行代码体量异常"
   ],
   "picked": false
  },
  {
   "repo": "realdody/americas-recomp",
   "url": "https://github.com/realdody/americas-recomp",
   "what": "一个名为 americas-recomp 的仓库，无描述无 README，语言未知，疑似游戏重制或逆向工程类项目。",
   "why": "信息严重不足，无法判断内容与可用性，且创建两天即 520 star，需警惕刷星。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.236,
   "stars": 520,
   "created_at": "2026-11-20",
   "language": "",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "无 README 无描述却两天内 520 star",
    "创建与更新时间仅隔两天，疑似刷星或占位仓库"
   ],
   "picked": false
  },
  {
   "repo": "stonemillkeystone33/nsp-box-emulator-x64",
   "url": "https://github.com/stonemillkeystone33/nsp-box-emulator-x64",
   "what": "名为 NSP Box 的 Windows x64 便携工具包，仓库里只有 README、配置文件和一段 bootstrap 脚本，没有实际功能代码。",
   "why": "创建和更新都在同一天，star 数却异常偏高，README 通篇是下载引导和营销关键词，疑似刷星或引流仓库。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "skip",
   "total": 0.204,
   "stars": 658,
   "created_at": "2026-11-30",
   "language": "Python",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建与更新同日却获 658 star",
    "README 无实质功能说明，全是下载页引导与多语言 SEO 关键词堆砌",
    "topics 大量重复 download/free/portable 营销词",
    "源码树仅含 bootstrap 脚本，与宣称的完整桌面工具不符"
   ],
   "picked": false
  },
  {
   "repo": "User-fpj/-NSFW-AI-Image-Video-Generator",
   "url": "https://github.com/User-fpj/-NSFW-AI-Image-Video-Generator",
   "what": "一份AI伴侣、NSFW聊天与图像视频生成平台的评测对比清单，正文只有外链，无任何代码。",
   "why": "创建与更新同日、2827星却零代码，是典型SEO导流仓库，不值得投入时间。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "d3",
   "category": "skip",
   "total": 0.199,
   "stars": 2827,
   "created_at": "2026-12-26",
   "language": "",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建与最近更新同为2026-12-26，2827星但仓库无代码",
    "README通篇营销话术并导流至外部站点",
    "topics堆砌NSFW/免费生成器等SEO关键词"
   ],
   "picked": false
  },
  {
   "repo": "cvhris144/uncensored-ai-photo-video-generators",
   "url": "https://github.com/cvhris144/uncensored-ai-photo-video-generators",
   "what": "一个成人向AI图像与视频生成器的推广页仓库，README只有一张图和导流链接，没有实际代码。",
   "why": "创建与更新同日、2594星却无代码，是典型的导流刷星仓库，不值得花时间。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "w1",
   "category": "skip",
   "total": 0.19,
   "stars": 2594,
   "created_at": "2026-12-24",
   "language": "",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "README仅为图片和推广链接，无任何代码或文档",
    "创建与最近更新为同一天却已有2594星，疑似刷星",
    "topics堆砌成人向关键词用于SEO导流"
   ],
   "picked": false
  },
  {
   "repo": "0marContreras/gta6recomp",
   "url": "https://github.com/0marContreras/gta6recomp",
   "what": "声称是《GTA VI》PC 版的运行时着色器重编译与性能优化框架，实际是伪造的安装包。",
   "why": "GTA VI 尚未发售，这个仓库创建于 2026 年，内容与事实不符，疑似钓鱼或恶意软件。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m3",
   "category": "skip",
   "total": 0.187,
   "stars": 670,
   "created_at": "2026-11-18",
   "language": "",
   "runnable": {
    "windows": false,
    "gpu_required": true,
    "vram_gb": null,
    "install": "installer"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "游戏尚未发售却声称是 PC 移植",
    "要求运行 Setup.exe 但无源码",
    "README 通篇营销话术与虚构跑分",
    "创建当天即获 670 star"
   ],
   "picked": false
  },
  {
   "repo": "AttilaHuff/roblox-executor-x64",
   "url": "https://github.com/AttilaHuff/roblox-executor-x64",
   "what": "打着 Roblox 执行器旗号的仓库，实际是引导下载外部安装包，内含自动刷本、ESP 透视、传送等作弊模块配置。",
   "why": "创建两天就 622 星，README 通篇下载引导与多语言关键词堆砌，典型刷星引流仓库，无真实代码价值。",
   "theme": "play",
   "theme_title": "游戏与玩物",
   "bucket": "m1",
   "category": "skip",
   "total": 0.185,
   "stars": 622,
   "created_at": "2026-11-30",
   "language": "Lua",
   "runnable": {
    "windows": true,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建两天即 622 星",
    "README 以外部下载门户和安装命令为核心",
    "堆砌多语言 SEO 关键词",
    "仓库结构仅含 loader.lua 与配置文件，无实际实现"
   ],
   "picked": false
  },
  {
   "repo": "stefaniaeth2/uncensored-ai-photo-video-generator",
   "url": "https://github.com/stefaniaeth2/uncensored-ai-photo-video-generator",
   "what": "名为免费AI图像视频生成器的仓库，README仅一句引流话术，无代码无文档，实为导流广告。",
   "why": "创建与更新同日、1442星却零代码，典型刷星引流，不值得花一小时折腾。",
   "theme": "ai_app",
   "theme_title": "AI 应用",
   "bucket": "m1",
   "category": "skip",
   "total": 0.183,
   "stars": 1447,
   "created_at": "2026-12-18",
   "language": "",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "README仅一句引流话术，指向外部商业站点",
    "创建与最近更新同日，1442星但无任何代码或文档",
    "topics堆砌免费/成人/无审查等营销关键词"
   ],
   "picked": false
  },
  {
   "repo": "oatraven/pro-tools-audio-x64",
   "url": "https://github.com/oatraven/pro-tools-audio-x64",
   "what": "名为 Pro Tools 的 Windows x64 便携音频工具包，实际是伪装成音频软件的下载引导页，仓库里只有 README、配置和单个 Python 文件。",
   "why": "创建与更新同日、topics 堆满下载关键词、README 全是安装引导，典型刷星引流仓库，没有可玩内容。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m1",
   "category": "skip",
   "total": 0.176,
   "stars": 653,
   "created_at": "2026-11-30",
   "language": "Python",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建与最近更新为同一天",
    "topics 堆砌多语言下载关键词",
    "README 无实质代码仅引导外部下载",
    "名称冒用商业音频软件 Pro Tools"
   ],
   "picked": false
  },
  {
   "repo": "Lavenderbytreat/Lossless-Scaling-Desktop",
   "url": "https://github.com/Lavenderbytreat/Lossless-Scaling-Desktop",
   "what": "伪装成 Lossless Scaling 的下载页，实为诱导下载可疑安装包的钓鱼仓库，无真实源码。",
   "why": "创建与更新同日、1043 星、README 满是混淆链接与 topics 关键词堆砌，典型刷星投毒。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "d3",
   "category": "skip",
   "total": 0.168,
   "stars": 1043,
   "created_at": "2026-12-28",
   "language": "HTML",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建与最近更新同为 2026-12-28，一天内 1043 星",
    "README 下载链接使用 HTML 实体混淆，指向非官方域名",
    "topics 堆砌 lossless-scaling-patched/dlss4-unl 等关键词",
    "描述与 Lossless Scaling 商业软件雷同，无源码仅要求运行 setup",
    "要求绕过 SmartScreen 运行未签名可执行文件"
   ],
   "picked": false
  },
  {
   "repo": "seizepupatackle/fl-studio",
   "url": "https://github.com/seizepupatackle/fl-studio",
   "what": "打着 Fl Studio 2026 旗号的预激活安装包，实际用 PowerShell 远程脚本下载执行，与音频软件无关。",
   "why": "典型盗版软件投毒仓库，README 诱导关闭杀毒并以管理员权限运行远程脚本，应立即远离。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.166,
   "stars": 982,
   "created_at": "2026-11-08",
   "language": "",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "假冒知名商业软件预激活版",
    "诱导关闭杀毒软件与 SmartScreen",
    "要求管理员权限执行远程 PowerShell 脚本",
    "创建当天即近 750 星，疑似刷星",
    "topics 堆砌 SEO 关键词"
   ],
   "picked": false
  },
  {
   "repo": "l-friedrich64709109/fifa-20",
   "url": "https://github.com/l-friedrich64709109/fifa-20",
   "what": "打着 FIFA 20 旗号的 PowerShell 脚本，诱导用户以管理员权限执行远程代码，与游戏本身无关。",
   "why": "典型供应链投毒样本：README 重复诱导关闭杀毒软件并执行 irm | Invoke-Expression，应立即远离。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.161,
   "stars": 784,
   "created_at": "2026-11-10",
   "language": "",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "README 重复粘贴同一段安装说明",
    "要求管理员权限执行远程脚本",
    "指导关闭杀毒软件实时保护",
    "仓库名与内容不符，伪装成游戏安装包",
    "创建与更新同日，疑似刷星或一次性投放"
   ],
   "picked": false
  },
  {
   "repo": "DensityApothecary/adobe-substance-3d",
   "url": "https://github.com/DensityApothecary/adobe-substance-3d",
   "what": "名为 Adobe Substance 3D 的预配置环境仓库，实为无 README 的 HTML 页面，疑似伪装成创意软件的安装引导。",
   "why": "创建与更新同日、无 README、topics 堆砌 substance 关键词，典型刷星或钓鱼仓库，不值得花时间。",
   "theme": "tool",
   "theme_title": "开发工具",
   "bucket": "m3",
   "category": "skip",
   "total": 0.158,
   "stars": 704,
   "created_at": "2026-11-11",
   "language": "HTML",
   "runnable": {
    "windows": false,
    "gpu_required": false,
    "vram_gb": null,
    "install": "unknown"
   },
   "concepts": [],
   "assignment": "",
   "hype": [
    "创建与最近更新同为 2026-11-11，无任何开发历史",
    "无 README 却堆砌大量 substance 相关 topics 蹭搜索",
    "名称冒用 Adobe Substance 3D 品牌，描述含 secure deployment pipeline 等营销话术",
    "704 star 与零内容、零文档严重不匹配"
   ],
   "picked": false
  }
 ]
};