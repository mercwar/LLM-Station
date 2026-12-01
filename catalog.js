const LLM_CATALOG = [
      { id: "1", rank: 1, group: "llm_ui_and_interface", category: "Curated Directories & Master Lists", title: "PromptQuorum Local LLM Directory", url: "https://www.promptquorum.com/directory", summary: "Comparison database of 425 local LLM apps, licences, and links." },
      { id: "2", rank: 2, group: "llm_ui_and_interface", category: "Curated Directories & Master Lists", title: "Local-LLM.net Tools Directory", url: "https://www.local-llm.net/tools/", summary: "Curated list of 50 desktop apps and web interfaces for local inference." },
      { id: "3", rank: 3, group: "llm_ui_and_interface", category: "Curated Directories & Master Lists", title: "Awesome LLM Web UI (GitHub)", url: "https://github.com/JShollaj/awesome-llm-web-ui", summary: "Community-maintained index of open-source browser frontends." },
      { id: "4", rank: 4, group: "llm_ui_and_interface", category: "Curated Directories & Master Lists", title: "LLM Clients List (GitHub)", url: "https://github.com/sanjaybip/llm-clients", summary: "Direct table of GUI and CLI clients for open and proprietary models." },
      { id: "5", rank: 5, group: "llm_ui_and_interface", category: "Curated Directories & Master Lists", title: "Awesome LLM Services (GitHub)", url: "https://github.com/av/awesome-llm-services", summary: "Self-hosted AI stacks and web UI repositories." },
      { id: "6", rank: 6, group: "llm_ui_and_interface", category: "Curated Directories & Master Lists", title: "GitHub Topic: chat-ui", url: "https://github.com/topics/chat-ui", summary: "Hundreds of open-source chat frontend repositories." },
      { id: "7", rank: 7, group: "llm_ui_and_interface", category: "Curated Directories & Master Lists", title: "GitHub Topic: llm-ui", url: "https://github.com/topics/llm-ui", summary: "Repositories focused specifically on LLM user interfaces and components." },
      { id: "8", rank: 8, group: "llm_ui_and_interface", category: "Curated Directories & Master Lists", title: "GitHub Topic: ai-chat-interface", url: "https://github.com/topics/ai-chat-interface", summary: "Multi-model self-hosted web chat projects." },
      { id: "9", rank: 9, group: "llm_ui_and_interface", category: "Curated Directories & Master Lists", title: "a16z Top 100 Gen AI Consumer Apps", url: "https://a16z.com/100-gen-ai-apps-6/", summary: "Ranked industry report of the most-used consumer AI interfaces." },
      { id: "10", rank: 10, group: "llm_ui_and_interface", category: "Curated Directories & Master Lists", title: "Onyx Open LLM Leaderboard", url: "https://onyx.app/open-llm-leaderboard", summary: "Rankings of the underlying open-weight models you can load into these UIs." },
      { id: "11", rank: 11, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "LM Studio", url: "https://lmstudio.ai/", summary: "All-in-one desktop client with built-in GGUF search, hardware telemetry, and local server." },
      { id: "12", rank: 12, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "Jan AI", url: "https://jan.ai/", summary: "Open-source, offline-first ChatGPT alternative with a clean desktop UI." },
      { id: "13", rank: 13, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "GPT4All", url: "https://gpt4all.io/", summary: "Nomic AI's desktop client featuring 'LocalDocs' for chatting with local folders." },
      { id: "14", rank: 14, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "Msty", url: "https://msty.app", summary: "Fast, lightweight desktop client supporting local models and online APIs." },
      { id: "15", rank: 15, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "Cherry Studio", url: "https://cherry-ai.com", summary: "Multi-provider desktop interface with custom assistants and clean markdown rendering." },
      { id: "16", rank: 16, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "AnythingLLM", url: "https://anythingllm.com", summary: "Full-stack desktop and server app built around workspaces and document RAG." },
      { id: "17", rank: 17, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "Faraday (Backyard AI)", url: "https://faraday.dev/", summary: "Desktop interface tailored for local character chat and model management." },
      { id: "18", rank: 18, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "HammerAI Desktop", url: "https://hammerai.com/desktop", summary: "Local desktop chat interface with built-in model downloading." },
      { id: "19", rank: 19, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "Chatbox AI", url: "https://chatboxai.app", summary: "Cross-platform desktop client for local Ollama/API endpoints and cloud keys." },
      { id: "20", rank: 20, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "Sanctum", url: "https://sanctum.ai", summary: "Minimalist, privacy-focused desktop app for running open-source models locally." },
      { id: "21", rank: 21, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "LoLLMs WebUI", url: "https://github.com/ParisNeo/lollms-webui", summary: "Feature-rich desktop/web interface with personality mounts and multi-backend support." },
      { id: "22", rank: 22, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "Pinokio", url: "https://pinokio.computer", summary: "Virtual computer/browser interface that installs and launches local AI UIs with one click." },
      { id: "23", rank: 23, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "Amica", url: "https://github.com/semperai/amica", summary: "Desktop/web interface featuring interactive 3D VRM avatars and voice chat." },
      { id: "24", rank: 24, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "Witsy", url: "https://github.com/nbonamy/witsy", summary: "Open-source BYOK (Bring Your Own Key) and Ollama desktop assistant with quick-prompt shortcuts." },
      { id: "25", rank: 25, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "MindMac", url: "https://mindmac.app", summary: "Native macOS desktop client supporting local and cloud models." },
      { id: "26", rank: 26, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "BoltAI", url: "https://boltai.com", summary: "Native macOS client with inline system-wide AI shortcuts." },
      { id: "27", rank: 27, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "MacGPT", url: "https://macgpt.com", summary: "Menu-bar and native desktop wrapper for quick LLM access." },
      { id: "28", rank: 28, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "Kerlig", url: "https://kerlig.com", summary: "Native desktop AI overlay for writing and local model workflows." },
      { id: "29", rank: 29, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "RecurseChat", url: "https://recurse.chat", summary: "Fast, local-first macOS chat client designed for GGUF and Ollama models." },
      { id: "30", rank: 30, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "Private LLM", url: "https://privatellm.app", summary: "Native Apple silicon interface for offline GGUF inference." },
      { id: "31", rank: 31, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "Enchanted", url: "https://github.com/gluonfield/enchanted", summary: "Sleek open-source mobile and desktop frontend for Ollama." },
      { id: "32", rank: 32, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "PocketPal AI", url: "https://github.com/a-ghorbani/pocketpal-ai", summary: "Clean mobile UI for running small GGUF models directly on phones." },
      { id: "33", rank: 33, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "MLC Chat", url: "https://mlc.ai", summary: "Cross-platform native UI powered by machine learning compilation." },
      { id: "34", rank: 34, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "Chatalia", url: "https://github.com/chatalia/chatalia", summary: "Lightweight Tauri/Rust local-first desktop chat interface." },
      { id: "35", rank: 35, group: "llm_ui_and_interface", category: "Local Desktop Clients (Windows, macOS & Linux)", title: "Lumi", url: "https://github.com/lumi-ai/lumi", summary: "Native Rust desktop UI built for multi-agent coding and MCP tools." },
      { id: "36", rank: 36, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "Open WebUI", url: "https://openwebui.com", summary: "The leading ChatGPT-style web UI with RAG, voice, and multi-user support." },
      { id: "37", rank: 37, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "LobeChat (LobeHub)", url: "https://lobechat.com", summary: "High-polish web UI with smooth animations, plugins, and agent marketplace." },
      { id: "38", rank: 38, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "LibreChat", url: "https://librechat.ai", summary: "Open-source clone of the ChatGPT interface supporting dozens of local and cloud APIs." },
      { id: "39", rank: 39, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "Text Generation WebUI (oobabooga)", url: "https://github.com/oobabooga/text-generation-webui", summary: "Power-user Gradio interface supporting llama.cpp, ExLlamaV2, and Transformers." },
      { id: "40", rank: 40, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "Big-AGI", url: "https://big-agi.com", summary: "Responsive web UI with side-by-side model beams, personas, and code execution." },
      { id: "41", rank: 41, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "SillyTavern", url: "https://sillytavern.app", summary: "Deeply customizable frontend popular for roleplay, branching chats, and local backends." },
      { id: "42", rank: 42, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "KoboldCpp", url: "https://github.com/LostRuins/koboldcpp", summary: "Single-file executable combining llama.cpp with a built-in story/chat web UI." },
      { id: "43", rank: 43, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "Chatbot UI", url: "https://github.com/mckaywrigley/chatbot-ui", summary: "Clean, minimalist open-source web interface for OpenAI-compatible endpoints." },
      { id: "44", rank: 44, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "ChatGPT-Next-Web (NextChat)", url: "https://github.com/ChatGPTNextWeb/NextChat", summary: "Fast, responsive cross-platform web and desktop UI with prompt templates." },
      { id: "45", rank: 45, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "BionicGPT", url: "https://bionic-gpt.com", summary: "On-premise, privacy-first web interface with team management and RAG." },
      { id: "46", rank: 46, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "Dify", url: "https://dify.ai", summary: "Visual workflow builder and clean chat web UI for local and cloud models." },
      { id: "47", rank: 47, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "Flowise", url: "https://flowiseai.com", summary: "Drag-and-drop node UI for building and chatting with LLM pipelines." },
      { id: "48", rank: 48, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "Langflow", url: "https://langflow.org", summary: "Visual node-based interface for prototyping and testing LLM agents." },
      { id: "49", rank: 49, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "Khoj", url: "https://khoj.dev", summary: "Self-hosted AI assistant UI that indexes your local notes, PDFs, and web searches." },
      { id: "50", rank: 50, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "Quivr", url: "https://quivr.com", summary: "Opinionated web interface built for chatting with personal document repositories." },
      { id: "51", rank: 51, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "PrivateGPT", url: "https://github.com/zylon-ai/private-gpt", summary: "Gradio-based web UI engineered for 100% offline document Q&A." },
      { id: "52", rank: 52, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "LocalGPT", url: "https://github.com/PromtEngineer/localGPT", summary: "Self-hosted web interface focused on private, local document retrieval." },
      { id: "53", rank: 53, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "H2O GPT", url: "https://github.com/h2oai/h2ogpt", summary: "Open-source web UI with document Q&A and side-by-side model comparison." },
      { id: "54", rank: 54, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "Verba (Weaviate)", url: "https://github.com/weaviate/Verba", summary: "Modern, clean web interface designed specifically for Retrieval-Augmented Generation." },
      { id: "55", rank: 55, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "Kotaemon", url: "https://github.com/Cinnamon/kotaemon", summary: "Clean, open-source RAG web UI with inline PDF citation highlighting." },
      { id: "56", rank: 56, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "SurfSense", url: "https://surfsense.net", summary: "Open-source research and web-clipping interface modeled after NotebookLM." },
      { id: "57", rank: 57, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "ChatWiki", url: "https://github.com/zhimaAi/chatwiki", summary: "Open-source knowledge base and customer-facing chat widget UI." },
      { id: "58", rank: 58, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "FastGPT", url: "https://github.com/labring/FastGPT", summary: "Knowledge-base Q&A system with a visual workflow editor and chat UI." },
      { id: "59", rank: 59, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "MaxKB", url: "https://github.com/1Panel-dev/MaxKB", summary: "Ready-to-use open-source knowledge base and enterprise chat frontend." },
      { id: "60", rank: 60, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "Casibase", url: "https://github.com/casibase/casibase", summary: "Open-source AI knowledge base and chat web UI." },
      { id: "61", rank: 61, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "ChainFury", url: "https://github.com/NimbleBoxAI/ChainFury", summary: "Chained prompt flow builder and web chat interface." },
      { id: "62", rank: 62, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "ChatWizard", url: "https://github.com/lisiur/ChatWizard", summary: "Lightweight web interface for interacting with local and remote APIs." },
      { id: "63", rank: 63, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "TypingMind", url: "https://typingmind.com", summary: "Feature-packed commercial/self-hostable frontend with folders, agents, and TTS." },
      { id: "64", rank: 64, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "ChatSync", url: "https://github.com/chatsync/chatsync", summary: "SvelteKit web UI for comparing responses across Ollama, LM Studio, and cloud models side by side." },
      { id: "65", rank: 65, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "4chat", url: "https://github.com/4chat/4chat", summary: "Minimalist Next.js and shadcn/ui chat frontend." },
      { id: "66", rank: 66, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "Ry-Chat", url: "https://github.com/ry-chat/ry-chat", summary: "Clean Streamlit UI with live token-per-second and latency telemetry." },
      { id: "67", rank: 67, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "Hugging Face Chat UI", url: "https://github.com/huggingface/chat-ui", summary: "The open-source SvelteKit frontend that powers HuggingChat." },
      { id: "68", rank: 68, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "llama.cpp Built-in Web UI", url: "https://github.com/ggml-org/llama.cpp", summary: "The lightweight, zero-dependency HTML/JS chat UI bundled directly inside llama-server." },
      { id: "69", rank: 69, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "LocalAI WebUI", url: "https://localai.io", summary: "Built-in web dashboard for managing local text, audio, and image models." },
      { id: "70", rank: 70, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "Chainlit", url: "https://chainlit.io", summary: "Python framework for spinning up clean, ChatGPT-like web interfaces in minutes." },
      { id: "71", rank: 71, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "Gradio", url: "https://gradio.app", summary: "The standard Python web UI toolkit powering thousands of Hugging Face Spaces." },
      { id: "72", rank: 72, group: "llm_ui_and_interface", category: "Self-Hosted Web UIs & Frontends", title: "Streamlit", url: "https://streamlit.io", summary: "Fast Python web app framework widely used for custom LLM dashboards." },
      { id: "73", rank: 73, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "ChatGPT", url: "https://chatgpt.com", summary: "Features Canvas split-screen editing, voice mode, and clean thread organization." },
      { id: "74", rank: 74, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "Claude", url: "https://claude.ai", summary: "Known for warm typography and Artifacts live code/UI previews." },
      { id: "75", rank: 75, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "Google Gemini", url: "https://gemini.google.com", summary: "Clean Material interface with Canvas, Deep Research, and Workspace integration." },
      { id: "76", rank: 76, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "Perplexity", url: "https://perplexity.ai", summary: "Sleek, citation-driven search and answer interface with clean source cards." },
      { id: "77", rank: 77, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "Microsoft Copilot", url: "https://copilot.microsoft.com", summary: "Card-based conversational UI integrated with Windows and Microsoft 365." },
      { id: "78", rank: 78, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "DeepSeek Chat", url: "https://chat.deepseek.com", summary: "Clean, fast interface featuring collapsible 'chain-of-thought' reasoning blocks." },
      { id: "79", rank: 79, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "Qwen Chat", url: "https://chat.qwen.ai", summary: "Official web UI for Alibaba's Qwen models with Artifacts and code execution." },
      { id: "80", rank: 80, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "HuggingChat", url: "https://huggingface.co/chat", summary: "Free, open-source web interface for testing Qwen, Llama, and DeepSeek models." },
      { id: "81", rank: 81, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "Kimi (Moonshot AI)", url: "https://kimi.ai", summary: "Minimalist interface designed for long-context document uploads and web search." },
      { id: "82", rank: 82, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "Le Chat (Mistral AI)", url: "https://chat.mistral.ai", summary: "Fast, clean European web UI with Canvas and code interpreter tools." },
      { id: "83", rank: 83, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "Grok", url: "https://grok.com", summary: "High-contrast dark-mode interface with real-time web and social data." },
      { id: "84", rank: 84, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "Meta AI", url: "https://meta.ai", summary: "Clean chat and real-time image generation interface." },
      { id: "85", rank: 85, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "Poe", url: "https://poe.com", summary: "Unified web and desktop UI for switching between dozens of models in one thread." },
      { id: "86", rank: 86, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "OpenRouter Chat", url: "https://openrouter.ai/chat", summary: "Multi-model playground allowing side-by-side comparison of hundreds of APIs." },
      { id: "87", rank: 87, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "LMSYS Chatbot Arena", url: "https://lmarena.ai", summary: "Side-by-side blind model comparison UI for testing top LLMs head-to-head." },
      { id: "88", rank: 88, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "You.com", url: "https://you.com", summary: "Customizable AI research interface with selectable model modes." },
      { id: "89", rank: 89, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "Phind", url: "https://phind.com", summary: "Developer-focused UI pairing code answers with live web citations." },
      { id: "90", rank: 90, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "Google AI Studio", url: "https://aistudio.google.com", summary: "Clean developer workbench with system prompt controls, token counters, and live streaming." },
      { id: "91", rank: 91, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "GroqCloud Playground", url: "https://console.groq.com/playground", summary: "Ultra-minimalist, instant-streaming web UI for open-weight models." },
      { id: "92", rank: 92, group: "llm_ui_and_interface", category: "Hosted Cloud Chatbots & Multi-Model Aggregators", title: "Together AI Playground", url: "https://api.together.ai/playground", summary: "Clean web interface for testing open-source models via API." },
      { id: "93", rank: 93, group: "llm_ui_and_interface", category: "Coding IDEs & UI Component Libraries", title: "Cursor", url: "https://cursor.com", summary: "AI-native code editor with inline diffs and multi-file agent composer." },
      { id: "94", rank: 94, group: "llm_ui_and_interface", category: "Coding IDEs & UI Component Libraries", title: "Windsurf", url: "https://codeium.com/windsurf", summary: "Agentic IDE featuring the Cascade flow UI." },
      { id: "95", rank: 95, group: "llm_ui_and_interface", category: "Coding IDEs & UI Component Libraries", title: "Cline", url: "https://cline.bot", summary: "Autonomous coding agent UI inside VS Code supporting local and cloud models." },
      { id: "96", rank: 96, group: "llm_ui_and_interface", category: "Coding IDEs & UI Component Libraries", title: "Continue.dev", url: "https://continue.dev", summary: "Open-source IDE sidebar and autocomplete UI for local Ollama/llama.cpp models." },
      { id: "97", rank: 97, group: "llm_ui_and_interface", category: "Coding IDEs & UI Component Libraries", title: "Zed", url: "https://zed.dev", summary: "Hardware-accelerated, ultra-fast native code editor with a clean built-in AI assistant panel." },
      { id: "98", rank: 98, group: "llm_ui_and_interface", category: "Coding IDEs & UI Component Libraries", title: "assistant-ui", url: "https://assistant-ui.com", summary: "Open-source React/TypeScript component kit for building ChatGPT-grade interfaces." },
      { id: "99", rank: 99, group: "llm_ui_and_interface", category: "Coding IDEs & UI Component Libraries", title: "llm-ui", url: "https://llm-ui.com", summary: "React library engineered to smooth out token streaming and markdown rendering." },
      { id: "100", rank: 100, group: "llm_ui_and_interface", category: "Coding IDEs & UI Component Libraries", title: "Halaska UI", url: "https://github.com/halaska-ui/halaska-ui", summary: "Single-file React UI kit with 90+ components for chat, agents, and generative UI." },
      { id: "101", rank: 1, group: "llm_model_directory_and_feed", category: "LLM Directories, Model Lists & Live Feeds", title: "LLM Releases Tracker", url: "https://www.llm-releases.com/", summary: "Tracks frontier and open-weight LLM releases across providers, parameter counts (dense and MoE), context windows, licenses, deprecations, and release history." },
      { id: "102", rank: 2, group: "llm_model_directory_and_feed", category: "LLM Directories, Model Lists & Live Feeds", title: "AI Business Weekly — List of LLMs", url: "https://aibusinessweekly.net/p/list-of-llms", summary: "Catalogs major proprietary and open-weight LLMs with release dates, weight availability, context windows, and API pricing across major vendors." },
      { id: "103", rank: 3, group: "llm_model_directory_and_feed", category: "LLM Directories, Model Lists & Live Feeds", title: "GitHub: xigh/open-weight-models", url: "https://github.com/xigh/open-weight-models", summary: "Curated index of commercially usable open-weight LLMs and VLMs with active and total parameters, architecture notes, context windows, licenses, and benchmark scores." },
      { id: "104", rank: 4, group: "llm_model_directory_and_feed", category: "LLM Directories, Model Lists & Live Feeds", title: "LLM Stats — AI Updates & Model Catalog", url: "https://llm-stats.com/llm-updates", summary: "Tracks daily LLM version releases and active model counts across organizations and API inference providers." },
      { id: "105", rank: 5, group: "llm_model_directory_and_feed", category: "LLM Directories, Model Lists & Live Feeds", title: "TechieHub — Best Open Source LLM Guide", url: "https://techiehub.blog/best-open-source-llm/", summary: "Compares open-weight LLM families and rankings by use case including coding/agentic, reasoning/math, multilingual, long-context/RAG, and local/edge deployment." },
      { id: "106", rank: 6, group: "llm_model_directory_and_feed", category: "LLM Directories, Model Lists & Live Feeds", title: "MorphLLM — LLM Context Window Comparison", url: "https://www.morphllm.com/llm-context-window-comparison", summary: "Compares LLMs by context window size, max output limits, per-window request costs, and long-context behavior." },
      { id: "107", rank: 7, group: "llm_model_directory_and_feed", category: "LLM Directories, Model Lists & Live Feeds", title: "GitHub: eugeneyan/open-llms", url: "https://github.com/eugeneyan/open-llms", summary: "Maintained repository indexing open-weight LLMs with release dates, parameter counts, context lengths, and licensing details." },
      { id: "108", rank: 8, group: "llm_model_directory_and_feed", category: "LLM Directories, Model Lists & Live Feeds", title: "GitHub: hannibal046/awesome-llm", url: "https://github.com/hannibal046/awesome-llm", summary: "Broad community index of large language model projects, research papers, benchmarks, and ecosystem tooling." },
      { id: "109", rank: 9, group: "llm_model_directory_and_feed", category: "LLM Directories, Model Lists & Live Feeds", title: "GitHub: uhub/awesome-llm", url: "https://github.com/uhub/awesome-llm", summary: "Curated directory of LLM inference engines, API gateways, agent frameworks, and model development utilities." },
      { id: "110", rank: 10, group: "llm_model_directory_and_feed", category: "LLM Directories, Model Lists & Live Feeds", title: "Hugging Face Models API — Text Generation LLMs", url: "https://huggingface.co/api/models?pipeline_tag=text-generation&sort=downloads&direction=-1&limit=100", summary: "Live machine-readable JSON feed of top-downloaded text-generation language models and open-weight checkpoints on Hugging Face Hub." },
      { id: "111", rank: 11, group: "llm_model_directory_and_feed", category: "LLM Directories, Model Lists & Live Feeds", title: "OpenRouter Models API — Live LLM Catalog", url: "https://openrouter.ai/api/v1/models", summary: "Live JSON catalog of hosted proprietary and open-weight LLMs with context lengths, token pricing, and endpoint metadata." },
      { id: "112", rank: 12, group: "llm_model_directory_and_feed", category: "LLM Directories, Model Lists & Live Feeds", title: "GitHub Search API — Top LLM Repositories", url: "https://api.github.com/search/repositories?q=topic:llm&sort=stars&order=desc&per_page=100", summary: "Live JSON search feed of GitHub repositories tagged with the 'llm' topic, ordered by star count." },
      { id: "113", rank: 101, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "Ollama", url: "https://ollama.com", summary: "Single-binary local LLM runner with built-in model registry and OpenAI-compatible API." },
      { id: "114", rank: 102, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "vLLM", url: "https://github.com/vllm-project/vllm", summary: "High-throughput LLM serving engine with PagedAttention and continuous batching." },
      { id: "115", rank: 103, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "SGLang", url: "https://github.com/sgl-project/sglang", summary: "Fast serving framework for large language models and vision-language models." },
      { id: "116", rank: 104, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "Llamafile", url: "https://github.com/Mozilla-Ocho/llamafile", summary: "Single-file portable LLM executable created by Mozilla." },
      { id: "117", rank: 105, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "TensorRT-LLM", url: "https://github.com/NVIDIA/TensorRT-LLM", summary: "NVIDIA library for optimizing and accelerating LLM inference on GPUs." },
      { id: "118", rank: 106, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "OpenLLM", url: "https://github.com/bentoml/OpenLLM", summary: "Self-hostable inference server for running open-source LLMs behind an OpenAI API." },
      { id: "119", rank: 107, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "LMDeploy", url: "https://github.com/InternLM/lmdeploy", summary: "Toolkit for compressing, deploying, and serving LLMs with high throughput." },
      { id: "120", rank: 108, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "Shimmy", url: "https://github.com/Michael-A-Kuykendall/shimmy", summary: "Pure-Rust single-binary OpenAI-compatible server for GGUF and SafeTensors." },
      { id: "121", rank: 109, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "ExLlamaV2", url: "https://github.com/turboderp-org/exllamav2", summary: "Fast quantized inference library optimized for consumer NVIDIA GPUs." },
      { id: "122", rank: 110, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "LoRAX", url: "https://github.com/predibase/lorax", summary: "Inference server built to serve thousands of fine-tuned LoRA adapters on one GPU." },
      { id: "123", rank: 111, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "candle-vllm", url: "https://github.com/EricLBuehler/candle-vllm", summary: "Rust-based vLLM-style inference platform supporting CUDA and Metal." },
      { id: "124", rank: 112, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "MLX", url: "https://github.com/ml-explore/mlx", summary: "Apple's array framework for efficient machine learning on Apple Silicon." },
      { id: "125", rank: 113, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "MLX-LM", url: "https://github.com/ml-explore/mlx-lm", summary: "Command-line and Python tools for running and fine-tuning LLMs on Mac." },
      { id: "126", rank: 114, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "llama-cpp-python", url: "https://github.com/abetlen/llama-cpp-python", summary: "Python bindings and OpenAI-compatible web server for llama.cpp." },
      { id: "127", rank: 115, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "Text Generation Inference (TGI)", url: "https://github.com/huggingface/text-generation-inference", summary: "Hugging Face's production LLM serving stack." },
      { id: "128", rank: 116, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "Foundry Local", url: "https://github.com/microsoft/Foundry-Local", summary: "Microsoft's on-device AI runtime with SDKs for C#, JS, Rust, and Python." },
      { id: "129", rank: 117, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "llmfit", url: "https://github.com/AlexsJones/llmfit", summary: "Terminal utility that detects hardware specs and ranks compatible local LLMs." },
      { id: "130", rank: 118, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "Mistral.rs", url: "https://github.com/EricLBuehler/mistral.rs", summary: "Blazingly fast LLM inference engine written in Rust with GGUF and ISQ support." },
      { id: "131", rank: 119, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "Candle", url: "https://github.com/huggingface/candle", summary: "Minimalist ML framework for Rust focused on serverless and local GPU inference." },
      { id: "132", rank: 120, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "Triton Inference Server", url: "https://github.com/triton-inference-server/server", summary: "NVIDIA's open-source multi-framework AI model serving software." },
      { id: "133", rank: 121, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "DeepSpeed-MII", url: "https://github.com/deepspeedai/DeepSpeed-MII", summary: "Microsoft inference library for low-latency, high-throughput LLM serving." },
      { id: "134", rank: 122, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "CTranslate2", url: "https://github.com/OpenNMT/CTranslate2", summary: "Fast C++ inference engine for Transformer models with quantization." },
      { id: "135", rank: 123, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "ONNX Runtime GenAI", url: "https://github.com/microsoft/onnxruntime-genai", summary: "Generative AI extensions for running local LLMs via ONNX Runtime." },
      { id: "136", rank: 124, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "OpenVINO GenAI", url: "https://github.com/openvinotoolkit/openvino.genai", summary: "Intel's toolkit for running optimized LLMs on Intel CPUs and GPUs." },
      { id: "137", rank: 125, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "ik_llama.cpp", url: "https://github.com/ikawrakow/ik_llama.cpp", summary: "Performance-focused fork of llama.cpp with custom quantization kernels." },
      { id: "138", rank: 126, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "TabbyAPI", url: "https://github.com/theroyallab/tabbyAPI", summary: "Open-AI-compatible API server wrapper for ExLlamaV2." },
      { id: "139", rank: 127, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "Aphrodite Engine", url: "https://github.com/PygmalionAI/aphrodite-engine", summary: "High-throughput inference backend tailored for open-source roleplay and chat models." },
      { id: "140", rank: 128, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "PowerInfer", url: "https://github.com/SJTU-IPADS/PowerInfer", summary: "High-speed local LLM inference engine exploiting neuron activation locality." },
      { id: "141", rank: 129, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "KTransformers", url: "https://github.com/kvcache-ai/ktransformers", summary: "Flexible framework for running massive MoE models locally on consumer hardware." },
      { id: "142", rank: 130, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "FastChat", url: "https://github.com/lm-sys/FastChat", summary: "Open platform for training, serving, and evaluating LLM chatbots." },
      { id: "143", rank: 131, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "LightLLM", url: "https://github.com/ModelTC/lightllm", summary: "Python-based LLM inference and serving framework known for lightweight design." },
      { id: "144", rank: 132, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "RTP-LLM", url: "https://github.com/alibaba/rtp-llm", summary: "Alibaba's high-performance LLM inference acceleration engine." },
      { id: "145", rank: 133, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "TurboMind", url: "https://github.com/InternLM/lmdeploy", summary: "High-efficiency C++/CUDA inference engine inside LMDeploy." },
      { id: "146", rank: 134, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "InfermaticAI", url: "https://infermatic.ai", summary: "Hosted inference platform specializing in open-source LLMs with simple APIs." },
      { id: "147", rank: 135, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "llama2.c", url: "https://github.com/karpathy/llama2.c", summary: "Pure C single-file inference implementation for Llama 2 architecture models." },
      { id: "148", rank: 136, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "chatglm.cpp", url: "https://github.com/li-plus/chatglm.cpp", summary: "C++ implementation of ChatGLM models for fast local CPU/GPU inference." },
      { id: "149", rank: 137, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "rwkv.cpp", url: "https://github.com/saharNooby/rwkv.cpp", summary: "Pure C/C++ inference engine for linear-attention RWKV language models." },
      { id: "150", rank: 138, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "AirLLM", url: "https://github.com/lyogavin/AirLLM", summary: "Library that enables running 70B+ LLMs on a single 4GB GPU via layer-wise loading." },
      { id: "151", rank: 139, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "Petals", url: "https://github.com/bigscience-workshop/petals", summary: "BitTorrent-style decentralized network for running large LLMs collaboratively." },
      { id: "152", rank: 140, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "Exo", url: "https://github.com/exo-explore/exo", summary: "Peer-to-peer distributed AI cluster software that pools everyday devices together." },
      { id: "153", rank: 141, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "Distributed Llama", url: "https://github.com/b4rtaz/distributed-llama", summary: "Run LLMs across multiple home devices over local TCP sockets." },
      { id: "154", rank: 142, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "llama-box", url: "https://github.com/gpustack/llama-box", summary: "Standalone server wrapping llama.cpp and stable-diffusion.cpp." },
      { id: "155", rank: 143, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "GPUStack", url: "https://github.com/gpustack/gpustack", summary: "Open-source GPU cluster manager for running local LLM models." },
      { id: "156", rank: 144, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "Xinference", url: "https://github.com/xorbitsai/inference", summary: "Distributed inference framework supporting LLMs, speech, and multimodal models." },
      { id: "157", rank: 145, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "Max", url: "https://www.modular.com/max", summary: "Modular's high-performance AI inference engine built on Mojo." },
      { id: "158", rank: 146, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "WebLLM", url: "https://github.com/mlc-ai/web-llm", summary: "High-performance in-browser LLM inference engine powered by WebGPU." },
      { id: "159", rank: 147, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "Transformers.js", url: "https://github.com/huggingface/transformers.js", summary: "Run Hugging Face models directly in the browser via ONNX Runtime Web." },
      { id: "160", rank: 148, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "Wllama", url: "https://github.com/ngxson/wllama", summary: "WebAssembly binding for llama.cpp enabling in-browser GGUF inference without a server." },
      { id: "161", rank: 149, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "Ratchet", url: "https://github.com/FL03/ratchet", summary: "Cross-platform ML framework written in Rust targeting WebGPU and browsers." },
      { id: "162", rank: 150, group: "llm_ecosystem_expanded", category: "Inference Engines & Runtimes", title: "Burn", url: "https://github.com/tracel-ai/burn", summary: "Comprehensive deep learning and inference framework written in Rust." },
      { id: "163", rank: 151, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Layla", url: "https://layla-network.ai", summary: "Mobile-first offline AI assistant running GGUF models directly on Android and iOS." },
      { id: "164", rank: 152, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Locally AI", url: "https://locallyai.app", summary: "Private, offline iOS and macOS chat app powered by Apple Silicon and MLX." },
      { id: "165", rank: 153, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "ChatterUI", url: "https://github.com/ChatterUI/ChatterUI", summary: "Open-source Android frontend for local GGUF models and remote APIs." },
      { id: "166", rank: 154, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Maid", url: "https://github.com/Maid-Dev/Maid", summary: "Cross-platform Flutter UI for interfacing with llama.cpp and Ollama locally." },
      { id: "167", rank: 155, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "OLlama App", url: "https://github.com/ollama-interface/OllamaApp", summary: "Clean Material Design mobile and desktop client for Ollama servers." },
      { id: "168", rank: 156, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Conduit", url: "https://github.com/Conduit-App/Conduit", summary: "Open-source mobile client connecting iOS and Android devices to Open WebUI." },
      { id: "169", rank: 157, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Ollamac", url: "https://github.com/kevinhermawan/Ollamac", summary: "Native macOS SwiftUI client built specifically for Ollama models." },
      { id: "170", rank: 158, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Alpaca", url: "https://github.com/JeffrySamuel/Alpaca", summary: "Native GTK4/Libadwaita desktop client for Ollama on Linux." },
      { id: "171", rank: 159, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Bavarder", url: "https://github.com/Bavarder/Bavarder", summary: "Simple GNOME desktop client for chatting with local and online AI providers." },
      { id: "172", rank: 160, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Newelle", url: "https://github.com/qwersyk/Newelle", summary: "Linux desktop virtual assistant with custom extensions and local LLM support." },
      { id: "173", rank: 161, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Elia", url: "https://github.com/dgnsrekt/elia", summary: "Keyboard-centric terminal UI (TUI) for chatting with LLMs in the command line." },
      { id: "174", rank: 162, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "ParLlama", url: "https://github.com/paulrobello/parllama", summary: "Feature-rich terminal user interface for managing and chatting with Ollama models." },
      { id: "175", rank: 163, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "oterm", url: "https://github.com/ggozad/oterm", summary: "Text-based terminal client for Ollama with persistent sessions and tool support." },
      { id: "176", rank: 164, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "aichat", url: "https://github.com/sigoden/aichat", summary: "All-in-one CLI LLM tool featuring interactive REPL, RAG, and shell assistant modes." },
      { id: "177", rank: 165, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "ShellGPT (sgpt)", url: "https://github.com/TheR1D/shell_gpt", summary: "Command-line productivity tool powered by LLMs for shell commands and code." },
      { id: "178", rank: 166, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Mods", url: "https://github.com/charmbracelet/mods", summary: "AI on the command line built for Unix pipelines by Charmbracelet." },
      { id: "179", rank: 167, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "llm (Simon Willison)", url: "https://github.com/simonw/llm", summary: "CLI utility and Python library for interacting with local and remote LLMs." },
      { id: "180", rank: 168, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "ChatHub", url: "https://chathub.gg", summary: "Browser extension and web app for comparing multiple LLMs side-by-side." },
      { id: "181", rank: 169, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Page Assist", url: "https://github.com/n4ze3m/page-assist", summary: "Open-source Chrome/Edge extension providing a sidebar UI for local Ollama models." },
      { id: "182", rank: 170, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Lumos", url: "https://github.com/lula-ai/lumos", summary: "RAG-powered Chrome extension for local LLMs using Ollama." },
      { id: "183", rank: 171, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Sider", url: "https://sider.ai", summary: "Multi-model browser sidebar assistant for reading, writing, and chatting on any webpage." },
      { id: "184", rank: 172, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Monica", url: "https://monica.im", summary: "All-in-one AI browser extension and desktop assistant aggregating top models." },
      { id: "185", rank: 173, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Merlin", url: "https://www.getmerlin.in", summary: "Browser extension bringing multi-model AI chat and summaries to web workflows." },
      { id: "186", rank: 174, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Harpa AI", url: "https://harpa.ai", summary: "Hybrid browser automation agent and AI chat extension." },
      { id: "187", rank: 175, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "MaxAI", url: "https://www.maxai.me", summary: "Browser extension sidebar for instant AI text processing and multi-model chat." },
      { id: "188", rank: 176, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "voiceliner / MacWhisper", url: "https://goodsnooze.gumroad.com/l/macwhisper", summary: "Native desktop interface for Whisper transcription and LLM prompting." },
      { id: "189", rank: 177, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Raycast AI", url: "https://www.raycast.com/core-features/ai", summary: "macOS launcher with built-in AI chat, quick commands, and local Ollama support." },
      { id: "190", rank: 178, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Elephas", url: "https://elephas.app", summary: "Personal AI writing assistant for Mac that integrates across desktop apps." },
      { id: "191", rank: 179, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "FridayGPT", url: "https://fridaygpt.app", summary: "Native macOS desktop app for quick voice-to-text and LLM chat shortcuts." },
      { id: "192", rank: 180, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Beam", url: "https://beam.so", summary: "Desktop AI assistant focused on fast multitasking and note-taking." },
      { id: "193", rank: 181, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Pieces for Developers", url: "https://pieces.app", summary: "On-device AI developer companion that captures context and runs local LLMs." },
      { id: "194", rank: 182, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Rewind / Limitless", url: "https://www.limitless.ai", summary: "Desktop AI memory app that records and indexes screen and audio context." },
      { id: "195", rank: 183, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Screenpipe", url: "https://github.com/mediar-ai/screenpipe", summary: "Open-source 24/7 local screen and audio capture tool for personal AI." },
      { id: "196", rank: 184, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Mem.ai", url: "https://mem.ai", summary: "AI-powered self-organizing workspace and personal note assistant." },
      { id: "197", rank: 185, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Reflect", url: "https://reflect.app", summary: "Networked note-taking app with built-in GPT-4 and audio transcription workflows." },
      { id: "198", rank: 186, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Craft", url: "https://www.craft.do", summary: "Document and note-taking workspace with integrated AI writing and organization tools." },
      { id: "199", rank: 187, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Notion", url: "https://www.notion.so", summary: "Connected workspace featuring Notion AI for drafting, Q&A, and database automation." },
      { id: "200", rank: 188, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Obsidian Copilot", url: "https://github.com/logancyang/obsidian-copilot", summary: "Open-source AI chat and RAG plugin inside Obsidian supporting local models." },
      { id: "201", rank: 189, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Smart Connections", url: "https://github.com/brianpetro/obsidian-smart-connections", summary: "Obsidian plugin for semantic note search and local LLM chat." },
      { id: "202", rank: 190, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Text Generator Plugin", url: "https://github.com/nhhr/obsidian-textgenerator-plugin", summary: "Open-source AI assistant plugin for Obsidian supporting Ollama and OpenAI." },
      { id: "203", rank: 191, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Logseq Copilot", url: "https://github.com/gh-peng/logseq-copilot", summary: "AI assistant integration for the Logseq outliner knowledge base." },
      { id: "204", rank: 192, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "SiYuan", url: "https://github.com/siyuan-note/siyuan", summary: "Privacy-first personal knowledge management system with built-in AI chat support." },
      { id: "205", rank: 193, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "AppFlowy", url: "https://github.com/AppFlowy-IO/AppFlowy", summary: "Open-source Notion alternative with local AI and Ollama integration." },
      { id: "206", rank: 194, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "AFFiNE", url: "https://github.com/toeverything/AFFiNE", summary: "Open-source collaborative workspace blending docs, whiteboards, and AI." },
      { id: "207", rank: 195, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Outline", url: "https://www.getoutline.com", summary: "Team knowledge base and wiki with AI-assisted search and editing." },
      { id: "208", rank: 196, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Tana", url: "https://tana.inc", summary: "AI-native outliner and workspace that turns voice notes into structured tasks." },
      { id: "209", rank: 197, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Capacities", url: "https://capacities.io", summary: "Object-based note-taking studio with integrated AI context assistant." },
      { id: "210", rank: 198, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Heptabase", url: "https://heptabase.com", summary: "Visual note-taking tool for learning complex topics with AI chat cards." },
      { id: "211", rank: 199, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Fabric", url: "https://github.com/danielmiessler/fabric", summary: "Open-source framework for augmenting humans using crowdsourced AI prompt patterns." },
      { id: "212", rank: 200, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Promptfoo", url: "https://github.com/promptfoo/promptfoo", summary: "Local web UI and CLI for testing, evaluating, and red-teaming LLM prompts." },
      { id: "213", rank: 201, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Agenta", url: "https://github.com/Agenta-AI/agenta", summary: "Open-source LLMOps platform with a visual prompt playground and evaluation UI." },
      { id: "214", rank: 202, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Langfuse", url: "https://github.com/langfuse/langfuse", summary: "Open-source LLM engineering platform for tracing, prompt management, and metrics." },
      { id: "215", rank: 203, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Phoenix (Arize)", url: "https://github.com/Arize-ai/phoenix", summary: "Open-source AI observability and evaluation web UI for local and cloud apps." },
      { id: "216", rank: 204, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Helicone", url: "https://www.helicone.ai", summary: "Open-source LLM observability gateway and dashboard for logging requests." },
      { id: "217", rank: 205, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Lunary", url: "https://github.com/lunary-ai/lunary", summary: "Open-source developer platform for LLM monitoring, prompt templates, and analytics." },
      { id: "218", rank: 206, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "PromptLayer", url: "https://www.promptlayer.com", summary: "Prompt management and visual workbench for tracking LLM performance." },
      { id: "219", rank: 207, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Pezzo", url: "https://github.com/pezzolabs/pezzo", summary: "Open-source developer-first LLMOps toolkit and prompt management UI." },
      { id: "220", rank: 208, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Braintrust", url: "https://www.braintrust.dev", summary: "End-to-end evaluation and playground interface for AI engineering teams." },
      { id: "221", rank: 209, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Maxim AI", url: "https://www.getmaxim.ai", summary: "Enterprise simulation, evaluation, and observability platform for AI agents." },
      { id: "222", rank: 210, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Giskard", url: "https://github.com/Giskard-AI/giskard", summary: "Open-source testing and vulnerability scanning framework for LLM applications." },
      { id: "223", rank: 211, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "DeepEval", url: "https://github.com/confident-ai/deepeval", summary: "Open-source LLM evaluation framework with unit-testing style metrics." },
      { id: "224", rank: 212, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Ragas", url: "https://github.com/explodinggradients/ragas", summary: "Evaluation framework specifically designed for Retrieval-Augmented Generation pipelines." },
      { id: "225", rank: 213, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "TruLens", url: "https://github.com/truera/trulens", summary: "Open-source library and dashboard for evaluating and tracking LLM applications." },
      { id: "226", rank: 214, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "Inspect AI", url: "https://github.com/UKGovernmentBEIS/inspect_ai", summary: "Open-source framework for large language model evaluations by the UK AI Safety Institute." },
      { id: "227", rank: 215, group: "llm_ecosystem_expanded", category: "Desktop & Mobile Chat UIs", title: "LM Evaluation Harness", url: "https://github.com/EleutherAI/lm-evaluation-harness", summary: "Standard framework for few-shot evaluation of language models across benchmarks." },
      { id: "228", rank: 216, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "RAGFlow", url: "https://github.com/infiniflow/ragflow", summary: "Open-source RAG engine based on deep document understanding with a visual UI." },
      { id: "229", rank: 217, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "onyx (Danswer)", url: "https://github.com/onyx-dot-app/onyx", summary: "Open-source enterprise AI assistant and workplace search platform." },
      { id: "230", rank: 218, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Bisheng", url: "https://github.com/dataelement/bisheng", summary: "Open-source LLM devops platform for enterprise document processing and workflows." },
      { id: "231", rank: 219, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "QAnything", url: "https://github.com/netease-youdao/QAnything", summary: "Local question-answering system supporting massive local file formats." },
      { id: "232", rank: 220, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "DB-GPT", url: "https://github.com/eosphoros-ai/DB-GPT", summary: "Open-source AI-native data app development framework with Text-to-SQL web UI." },
      { id: "233", rank: 221, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Chatchat (Langchain-Chatchat)", url: "https://github.com/chatchat-space/Langchain-Chatchat", summary: "Popular local knowledge-base Q&A web UI built on LangChain." },
      { id: "234", rank: 222, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "PandaGPT / DocsGPT", url: "https://github.com/arc53/DocsGPT", summary: "Open-source solution for chatting with project documentation using local models." },
      { id: "235", rank: 223, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Serge", url: "https://github.com/serge-chat/serge", summary: "Self-hosted chat interface built on llama.cpp with a clean SvelteKit frontend." },
      { id: "236", rank: 224, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Claudius", url: "https://github.com/radicazz/claudius", summary: "Minimalist open-source web interface inspired by Anthropic's Claude UI." },
      { id: "237", rank: 225, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Reflex Chat", url: "https://github.com/reflex-dev/reflex-chat", summary: "Full-stack Python web chat application built with the Reflex framework." },
      { id: "238", rank: 226, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "AI Messenger", url: "https://github.com/ai-messenger/ai-messenger", summary: "Clean messaging-style web UI for interacting with local and cloud models." },
      { id: "239", rank: 227, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Exui", url: "https://github.com/ael-code/exui", summary: "Lightweight web frontend designed for ExLlama and local inference APIs." },
      { id: "240", rank: 228, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "NoLLMChat", url: "https://github.com/nollmchat/nollmchat", summary: "Minimalist browser-based chat interface storing all history in local storage." },
      { id: "241", rank: 229, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Atlas UI 3", url: "https://github.com/lhenault/Atlas-UI-3", summary: "Modern web interface for local LLM inference servers." },
      { id: "242", rank: 230, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "next-vibe", url: "https://unbottled.ai", summary: "Web interface focused on uncensored open-weight model experimentation." },
      { id: "243", rank: 231, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Whizi", url: "https://whizi.io", summary: "Multi-platform chat UI supporting 280+ models, file chat, and media generation." },
      { id: "244", rank: 232, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Mikupad", url: "https://github.com/lmg-anon/mikupad", summary: "Single-file HTML/JS notebook interface for text completion with llama.cpp and KoboldCpp." },
      { id: "245", rank: 233, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "AgnosticUI / BetterChatGPT", url: "https://github.com/ztjhz/BetterChatGPT", summary: "Enhanced open-source ChatGPT web UI with prompt libraries and folder organization." },
      { id: "246", rank: 234, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "ChatGPT-Web", url: "https://github.com/Chanzhaoyu/chatgpt-web", summary: "Express and Vue3 powered open-source web interface for LLM APIs." },
      { id: "247", rank: 235, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Binjie / ChatGPT-Mirai", url: "https://github.com/ddiu8081/chatgpt-demo", summary: "Multi-platform chatbot bridge connecting LLMs to web and messaging apps." },
      { id: "248", rank: 236, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Botpress", url: "https://botpress.com", summary: "Visual studio for building and deploying custom AI chatbots and agents." },
      { id: "249", rank: 237, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Rasa", url: "https://rasa.com", summary: "Open-source conversational AI framework for building custom assistants." },
      { id: "250", rank: 238, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Chaindesk", url: "https://www.chaindesk.ai", summary: "No-code platform for building custom AI chatbots trained on your documents." },
      { id: "251", rank: 239, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Chatbase", url: "https://www.chatbase.co", summary: "Custom GPT builder for embedding document-trained chat widgets on websites." },
      { id: "252", rank: 240, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "CustomGPT.ai", url: "https://customgpt.ai", summary: "Business-focused RAG chatbot platform with anti-hallucination citations." },
      { id: "253", rank: 241, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Mendable", url: "https://www.mendable.ai", summary: "AI search and chat interface tailored for technical documentation." },
      { id: "254", rank: 242, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Markprompt", url: "https://markprompt.com", summary: "Enterprise AI customer support and documentation chat UI." },
      { id: "255", rank: 243, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Inkeep", url: "https://inkeep.com", summary: "AI-powered search and assistant widget for developer documentation sites." },
      { id: "256", rank: 244, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Kapa.ai", url: "https://www.kapa.ai", summary: "AI assistant trained on technical docs, GitHub issues, and Discord logs." },
      { id: "257", rank: 245, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Glean", url: "https://www.glean.com", summary: "Enterprise AI work assistant searching across all company SaaS apps." },
      { id: "258", rank: 246, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Dust", url: "https://dust.tt", summary: "Platform for building custom team AI assistants connected to internal company data." },
      { id: "259", rank: 247, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Hebbia", url: "https://www.hebbia.ai", summary: "Matrix-style AI interface designed for deep financial and legal document analysis." },
      { id: "260", rank: 248, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Harvey", url: "https://www.harvey.ai", summary: "Domain-specific generative AI interface built for legal professionals." },
      { id: "261", rank: 249, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Casetext (CoCounsel)", url: "https://casetext.com", summary: "Legal AI assistant for document review, research, and contract analysis." },
      { id: "262", rank: 250, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Elicit", url: "https://elicit.com", summary: "AI research assistant that automates literature reviews across academic papers." },
      { id: "263", rank: 251, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Consensus", url: "https://consensus.app", summary: "AI-powered academic search engine that synthesizes findings from peer-reviewed papers." },
      { id: "264", rank: 252, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Scite", url: "https://scite.ai", summary: "Smart citation platform with an AI assistant for scientific research." },
      { id: "265", rank: 253, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Semantic Scholar", url: "https://www.semanticscholar.org", summary: "AI-driven academic literature discovery and paper summarization tool." },
      { id: "266", rank: 254, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Connected Papers", url: "https://www.connectedpapers.com", summary: "Visual graph UI for exploring related academic research papers." },
      { id: "267", rank: 255, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "ResearchRabbit", url: "https://www.researchrabbit.ai", summary: "Interactive citation-based mapping tool for academic literature discovery." },
      { id: "268", rank: 256, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "NotebookLM", url: "https://notebooklm.google.com", summary: "Google's AI research notebook that grounds answers in your uploaded sources and generates Audio Overviews." },
      { id: "269", rank: 257, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "SciSpace", url: "https://typeset.io", summary: "AI copilot for reading, explaining, and extracting data from scientific PDFs." },
      { id: "270", rank: 258, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "ChatPDF", url: "https://www.chatpdf.com", summary: "Dedicated web UI for uploading and conversing with PDF documents." },
      { id: "271", rank: 259, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Humata", url: "https://www.humata.ai", summary: "AI document analysis tool that summarizes and answers questions across long files." },
      { id: "272", rank: 260, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "PDF.ai", url: "https://pdf.ai", summary: "Interactive document chat interface with inline source citations." },
      { id: "273", rank: 261, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Sharly", url: "https://sharly.ai", summary: "Workspace for summarizing and cross-examining multiple documents with AI." },
      { id: "274", rank: 262, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Unriddle", url: "https://www.unriddle.ai", summary: "AI research workspace that links concepts across uploaded documents and notes." },
      { id: "275", rank: 263, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Coral AI", url: "https://www.getcoralai.com", summary: "Multi-document study and research assistant with multilingual summaries." },
      { id: "276", rank: 264, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "AskYourPDF", url: "https://askyourpdf.com", summary: "Document chat platform with browser extension and API access." },
      { id: "277", rank: 265, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "LightRAG", url: "https://github.com/HKUDS/LightRAG", summary: "Fast, graph-enhanced Retrieval-Augmented Generation framework with a web UI." },
      { id: "278", rank: 266, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "GraphRAG (Microsoft)", url: "https://github.com/microsoft/graphrag", summary: "Modular graph-based RAG system for extracting structured knowledge from text." },
      { id: "279", rank: 267, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Paperless-AI", url: "https://github.com/clusterzx/paperless-ai", summary: "Automated document analyzer and chat UI for Paperless-ngx using Ollama." },
      { id: "280", rank: 268, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Morphik", url: "https://github.com/morphik-org/morphik", summary: "Multimodal RAG engine built for visual documents, diagrams, and PDFs." },
      { id: "281", rank: 269, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "R2R (SciPhi)", url: "https://github.com/SciPhi-AI/R2R", summary: "Production-ready open-source RAG engine with hybrid search and dashboard UI." },
      { id: "282", rank: 270, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Cognita", url: "https://github.com/truefoundry/cognita", summary: "Modular open-source RAG framework with a clean React frontend." },
      { id: "283", rank: 271, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Canopy (Pinecone)", url: "https://github.com/pinecone-io/canopy", summary: "Open-source RAG framework and chat CLI/UI powered by Pinecone." },
      { id: "284", rank: 272, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Embedchain", url: "https://github.com/mem0ai/embedchain", summary: "Framework for easily creating RAG bots over any dataset." },
      { id: "285", rank: 273, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Mem0", url: "https://github.com/mem0ai/mem0", summary: "Universal memory layer for AI assistants and personalized agents." },
      { id: "286", rank: 274, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Letta (MemGPT)", url: "https://github.com/letta-ai/letta", summary: "Framework for building stateful LLM agents with long-term self-editing memory." },
      { id: "287", rank: 275, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Zep", url: "https://github.com/getzep/zep", summary: "Long-term memory service and knowledge graph builder for AI assistants." },
      { id: "288", rank: 276, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Motorhead", url: "https://github.com/getmetal/motorhead", summary: "Memory and information retrieval server for stateful LLM applications." },
      { id: "289", rank: 277, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Supermemory", url: "https://github.com/supermemoryai/supermemory", summary: "Open-source personal knowledge engine and bookmark chat UI." },
      { id: "290", rank: 278, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Reor", url: "https://github.com/reorproject/reor", summary: "Self-organizing local AI note-taking app running Ollama and embeddings on-device." },
      { id: "291", rank: 279, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Sanctum File Chat", url: "https://sanctum.ai", summary: "Encrypted local document workspace for querying sensitive files offline." },
      { id: "292", rank: 280, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "GPT Researcher", url: "https://github.com/assafelovic/gpt-researcher", summary: "Autonomous agent that conducts deep web and local research to produce cited reports." },
      { id: "293", rank: 281, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Storm (Stanford)", url: "https://github.com/stanford-oval/storm", summary: "Open-source system that researches topics and writes Wikipedia-style articles with citations." },
      { id: "294", rank: 282, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Perplexica", url: "https://github.com/ItzCrazyKns/Perplexica", summary: "Open-source, self-hosted Perplexity AI alternative powered by SearxNG and Ollama." },
      { id: "295", rank: 283, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Farfalle", url: "https://github.com/rashadphz/farfalle", summary: "Open-source AI search engine supporting local Ollama and cloud models." },
      { id: "296", rank: 284, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Morphic", url: "https://github.com/miurla/morphic", summary: "Open-source AI-powered answer engine with a generative UI." },
      { id: "297", rank: 285, group: "llm_ecosystem_expanded", category: "Self-Hosted Web Frontends & RAG Systems", title: "Sensei", url: "https://github.com/search-sensei/sensei", summary: "Open-source AI search assistant with clean citation cards." },
      { id: "298", rank: 286, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Aider", url: "https://aider.chat", summary: "Terminal AI pair-programming assistant that edits code directly in your local git repo." },
      { id: "299", rank: 287, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "OpenHands (OpenDevin)", url: "https://github.com/All-Hands-AI/OpenHands", summary: "Open-source autonomous AI software developer with a full web workspace UI." },
      { id: "300", rank: 288, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Roo Code", url: "https://github.com/RooVetGit/Roo-Code", summary: "Autonomous AI coding agent extension for VS Code forked from Cline." },
      { id: "301", rank: 289, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Kilo Code", url: "https://kilocode.ai", summary: "Open-source AI coding agent in VS Code combining planning, architecture, and code execution." },
      { id: "302", rank: 290, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "PearAI", url: "https://trypear.ai", summary: "Open-source AI code editor integrating chat, inline diffs, and curated developer tools." },
      { id: "303", rank: 291, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Void", url: "https://github.com/voideditor/void", summary: "Open-source Cursor alternative with full support for local Ollama and custom endpoints." },
      { id: "304", rank: 292, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Melty", url: "https://github.com/meltylabs/melty", summary: "Open-source AI code editor that tracks every terminal command and edit." },
      { id: "305", rank: 293, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Tabby", url: "https://github.com/TabbyML/tabby", summary: "Self-hosted AI coding assistant and GitHub Copilot alternative with an admin web UI." },
      { id: "306", rank: 294, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Twinny", url: "https://github.com/rjmacarthy/twinny", summary: "Privacy-first, no-nonsense local AI code completion and chat extension for VS Code." },
      { id: "307", rank: 295, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "CodeGPT", url: "https://codegpt.co", summary: "VS Code extension supporting dozens of local and cloud LLM providers." },
      { id: "308", rank: 296, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Sourcegraph Cody", url: "https://sourcegraph.com/cody", summary: "AI coding assistant with deep multi-repository codebase context." },
      { id: "309", rank: 297, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Supermaven", url: "https://supermaven.com", summary: "Ultra-fast code autocomplete extension featuring a 1-million-token context window." },
      { id: "310", rank: 298, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Tabnine", url: "https://www.tabnine.com", summary: "Enterprise-focused AI code completion tool with private deployment options." },
      { id: "311", rank: 299, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Amazon Q Developer", url: "https://aws.amazon.com/q/developer/", summary: "AWS's AI coding companion and IDE assistant." },
      { id: "312", rank: 300, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "GitHub Copilot", url: "https://github.com/features/copilot", summary: "AI pair programmer integrated across VS Code, JetBrains, and GitHub." },
      { id: "313", rank: 301, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Augment Code", url: "https://www.augmentcode.com", summary: "Developer AI platform built for large enterprise codebases." },
      { id: "314", rank: 302, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Qodo (CodiumAI)", url: "https://www.qodo.ai", summary: "AI coding integrity tool focused on automated test generation and code review." },
      { id: "315", rank: 303, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Sweep", url: "https://github.com/sweepai/sweep", summary: "AI junior developer agent that turns GitHub issues into pull requests." },
      { id: "316", rank: 304, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "PR-Agent", url: "https://github.com/qodo-ai/pr-agent", summary: "Open-source AI tool for automated pull request analysis, review, and feedback." },
      { id: "317", rank: 305, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "CodeRabbit", url: "https://www.coderabbit.ai", summary: "Automated AI code review platform integrated directly into GitHub and GitLab PRs." },
      { id: "318", rank: 306, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Greptile", url: "https://www.greptile.com", summary: "AI codebase indexing and PR review assistant for complex repositories." },
      { id: "319", rank: 307, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Devin (Cognition)", url: "https://cognition.ai", summary: "Autonomous AI software engineer with its own browser, editor, and shell UI." },
      { id: "320", rank: 308, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Claude Code", url: "https://www.anthropic.com/claude-code", summary: "Anthropic's agentic command-line coding tool." },
      { id: "321", rank: 309, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "OpenAI Codex CLI", url: "https://github.com/openai/codex", summary: "Lightweight open-source coding agent that runs in your terminal." },
      { id: "322", rank: 310, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Goose (Block)", url: "https://github.com/block/goose", summary: "Open-source, extensible on-machine AI developer agent supporting MCP tools." },
      { id: "323", rank: 311, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Plandex", url: "https://github.com/plandex-ai/plandex", summary: "Open-source terminal-based AI coding engine designed for large multi-file tasks." },
      { id: "324", rank: 312, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Mentat", url: "https://github.com/AbanteAI/mentat", summary: "Command-line AI coding assistant that coordinates edits across multiple files." },
      { id: "325", rank: 313, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "GPT Engineer", url: "https://github.com/AntonOsika/gpt-engineer", summary: "CLI tool that generates entire codebases from natural language specifications." },
      { id: "326", rank: 314, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Smol Developer", url: "https://github.com/smol-ai/developer", summary: "Lightweight personal junior developer script that scaffolds full applications." },
      { id: "327", rank: 315, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Bolt.new", url: "https://bolt.new", summary: "Browser-based full-stack AI web development environment powered by WebContainers." },
      { id: "328", rank: 316, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Lovable", url: "https://lovable.dev", summary: "AI full-stack app builder that turns natural language prompts into React/Supabase apps." },
      { id: "329", rank: 317, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "v0 (Vercel)", url: "https://v0.dev", summary: "Generative UI system by Vercel that creates copy-pasteable React and Tailwind components." },
      { id: "330", rank: 318, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Replit Agent", url: "https://replit.com", summary: "Cloud IDE with an autonomous agent that builds, debugs, and deploys apps." },
      { id: "331", rank: 319, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Firebase Studio (Project IDX)", url: "https://idx.dev", summary: "Google's cloud-based AI workspace for full-stack web and mobile apps." },
      { id: "332", rank: 320, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Crea8 / Pythagora (GPT Pilot)", url: "https://github.com/Pythagora-io/gpt-pilot", summary: "Interactive AI developer tool that builds scalable apps step-by-step with human oversight." },
      { id: "333", rank: 321, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "MetaGPT", url: "https://github.com/FoundationAgents/MetaGPT", summary: "Multi-agent framework simulating a software company with PMs, architects, and engineers." },
      { id: "334", rank: 322, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "ChatDev", url: "https://github.com/OpenBMB/ChatDev", summary: "Visual multi-agent collaborative software development environment." },
      { id: "335", rank: 323, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "AutoGen (Microsoft)", url: "https://github.com/microsoft/autogen", summary: "Framework for building multi-agent conversational AI workflows." },
      { id: "336", rank: 324, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "AutoGen Studio", url: "https://microsoft.github.io/autogen/", summary: "Low-code web UI for prototyping and managing Microsoft AutoGen agent teams." },
      { id: "337", rank: 325, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "CrewAI", url: "https://github.com/crewAIInc/crewAI", summary: "Framework for orchestrating role-playing autonomous AI agents." },
      { id: "338", rank: 326, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "LangGraph", url: "https://github.com/langchain-ai/langgraph", summary: "Library for building stateful, multi-actor agentic workflows with graphs." },
      { id: "339", rank: 327, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "LangGraph Studio", url: "https://github.com/langchain-ai/langgraph-studio", summary: "Desktop visual IDE for debugging and visualizing LangGraph agent execution." },
      { id: "340", rank: 328, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "LlamaIndex Workflows", url: "https://www.llamaindex.ai", summary: "Event-driven agentic workflow orchestration framework." },
      { id: "341", rank: 329, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "PydanticAI", url: "https://github.com/pydantic/pydantic-ai", summary: "Type-safe Python agent framework built by the creators of Pydantic." },
      { id: "342", rank: 330, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Smolagents", url: "https://github.com/huggingface/smolagents", summary: "Hugging Face's minimalist library for building code-writing AI agents." },
      { id: "343", rank: 331, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Agno (Phidata)", url: "https://github.com/agno-agi/agno", summary: "Lightweight framework for building multimodal agents with memory and knowledge." },
      { id: "344", rank: 332, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Mastra", url: "https://github.com/mastra-ai/mastra", summary: "TypeScript framework for building AI agents, workflows, and RAG pipelines." },
      { id: "345", rank: 333, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "VoltAgent", url: "https://github.com/VoltAgent/voltagent", summary: "Open-source TypeScript AI agent framework with a visual observability console." },
      { id: "346", rank: 334, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "n8n", url: "https://n8n.io", summary: "Fair-code visual workflow automation tool with extensive AI agent and Ollama nodes." },
      { id: "347", rank: 335, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Activepieces", url: "https://github.com/activepieces/activepieces", summary: "Open-source no-code automation builder with AI agent workflows." },
      { id: "348", rank: 336, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Make", url: "https://www.make.com", summary: "Visual drag-and-drop automation platform for chaining LLM APIs and apps." },
      { id: "349", rank: 337, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Zapier Central", url: "https://zapier.com/central", summary: "AI workspace for teaching bots to automate tasks across thousands of web apps." },
      { id: "350", rank: 338, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Lindy", url: "https://www.lindy.ai", summary: "No-code platform for creating autonomous AI employees for email, scheduling, and CRM." },
      { id: "351", rank: 339, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Relevance AI", url: "https://relevanceai.com", summary: "Low-code platform for building and deploying multi-agent AI workforces." },
      { id: "352", rank: 340, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Stack AI", url: "https://www.stack-ai.com", summary: "Visual no-code builder for enterprise AI workflows and chatbots." },
      { id: "353", rank: 341, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "VectorShift", url: "https://www.vectorshift.ai", summary: "No-code generative AI pipeline and interface builder." },
      { id: "354", rank: 342, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Rivet", url: "https://github.com/Ironclad/rivet", summary: "Open-source visual AI programming environment and node-based prompt IDE." },
      { id: "355", rank: 343, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "PromptFlow (Microsoft)", url: "https://github.com/microsoft/promptflow", summary: "Suite of development tools and visual designer for building LLM applications." },
      { id: "356", rank: 344, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Open Interpreter", url: "https://github.com/OpenInterpreter/open-interpreter", summary: "Natural-language interface that lets LLMs run Python, shell, and AppleScript locally." },
      { id: "357", rank: 345, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Browser Use", url: "https://github.com/browser-use/browser-use", summary: "Open-source library enabling AI agents to control and navigate web browsers." },
      { id: "358", rank: 346, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Skyvern", url: "https://github.com/Skyvern-AI/skyvern", summary: "Vision-LLM powered browser automation agent for complex web workflows." },
      { id: "359", rank: 347, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "LaVague", url: "https://github.com/lavague-ai/LaVague", summary: "Open-source Large Action Model framework for automating web browser tasks." },
      { id: "360", rank: 348, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Stagehand", url: "https://github.com/browserbase/stagehand", summary: "AI web browsing framework combining Playwright with natural-language actions." },
      { id: "361", rank: 349, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "OpenClaw", url: "https://github.com/openclaw/openclaw", summary: "Local autonomous AI agent connecting to messaging platforms to execute multi-step tasks." },
      { id: "362", rank: 350, group: "llm_ecosystem_expanded", category: "AI Coding Assistants, IDEs & Agents", title: "Manus", url: "https://manus.im", summary: "General-purpose autonomous AI agent platform for end-to-end research and task execution." },
      { id: "363", rank: 351, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Character.ai", url: "https://character.ai", summary: "Conversational platform for creating and chatting with custom AI personas." },
      { id: "364", rank: 352, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Janitor AI", url: "https://janitorai.com", summary: "Character chat web interface supporting custom APIs and open-weight models." },
      { id: "365", rank: 353, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Chub.ai", url: "https://chub.ai", summary: "Character card repository and web chat frontend for local and hosted LLMs." },
      { id: "366", rank: 354, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Agnai", url: "https://agnai.chat", summary: "Self-hostable and cloud web UI for character roleplay and multi-model chat." },
      { id: "367", rank: 355, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "RisuAI", url: "https://github.com/kwaroran/RisuAI", summary: "Feature-rich open-source web and desktop frontend for AI roleplay and local backends." },
      { id: "368", rank: 356, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "SpicyChat", url: "https://spicychat.ai", summary: "Hosted character chat platform powered by open-source language models." },
      { id: "369", rank: 357, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "CrushOn.AI", url: "https://crushon.ai", summary: "Web interface for unfiltered character-based AI conversations." },
      { id: "370", rank: 358, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "PolyBuzz", url: "https://www.polybuzz.ai", summary: "Mobile and web AI character chat platform with voice features." },
      { id: "371", rank: 359, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Replika", url: "https://replika.com", summary: "Personalized AI companion app with 3D avatars and voice calls." },
      { id: "372", rank: 360, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Kindroid", url: "https://kindroid.ai", summary: "Custom AI companion interface with long-term memory, voice, and image generation." },
      { id: "373", rank: 361, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Nomi.ai", url: "https://nomi.ai", summary: "AI companion platform emphasizing emotional memory and visual selfies." },
      { id: "374", rank: 362, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Pi (Inflection AI)", url: "https://pi.ai", summary: "Warm, conversational personal AI interface designed for supportive voice and text chat." },
      { id: "375", rank: 363, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Doubao (ByteDance)", url: "https://www.doubao.com", summary: "ByteDance's flagship consumer AI assistant web and mobile interface." },
      { id: "376", rank: 364, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "ERNIE Bot (Baidu)", url: "https://yiyan.baidu.com", summary: "Baidu's conversational AI web platform powered by ERNIE models." },
      { id: "377", rank: 365, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Tongyi Qianwen", url: "https://tongyi.aliyun.com", summary: "Alibaba's consumer web suite for Qwen chat, document reading, and media tools." },
      { id: "378", rank: 366, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Zhipu Qingyan (ChatGLM)", url: "https://chatglm.cn", summary: "Web and mobile interface for Zhipu AI's GLM foundation models." },
      { id: "379", rank: 367, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "MiniMax Hailuo Chat", url: "https://hailuoai.com", summary: "Consumer AI interface by MiniMax featuring chat, audio, and video generation." },
      { id: "380", rank: 368, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "StepChat (StepFun)", url: "https://yuewen.cn", summary: "Multimodal web chat interface powered by StepFun's Step series models." },
      { id: "381", rank: 369, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Baichuan Baixiaoying", url: "https://ying.baichuan-ai.com", summary: "Web search and conversational AI assistant built by Baichuan." },
      { id: "382", rank: 370, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Tencent Yuanbao", url: "https://yuanbao.tencent.com", summary: "Tencent's consumer AI assistant powered by the Hunyuan model family." },
      { id: "383", rank: 371, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "GigaChat (Sber)", url: "https://giga.chat", summary: "Multimodal conversational AI web service developed by Sber." },
      { id: "384", rank: 372, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "YandexGPT / Alice", url: "https://ya.ru", summary: "Yandex's AI assistant integrated into search and browser interfaces." },
      { id: "385", rank: 373, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Clova X (Naver)", url: "https://clova-x.naver.com", summary: "Naver's Korean-focused conversational AI web platform." },
      { id: "386", rank: 374, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Krutrim", url: "https://www.olakrutrim.com", summary: "India-focused multilingual AI assistant web interface." },
      { id: "387", rank: 375, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Sarvam AI", url: "https://www.sarvam.ai", summary: "Indic-language generative AI platform and voice/chat tools." },
      { id: "388", rank: 376, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Reka Playground", url: "https://chat.reka.ai", summary: "Multimodal AI chat interface supporting text, images, video, and audio inputs." },
      { id: "389", rank: 377, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Cohere Coral", url: "https://cohere.com", summary: "Enterprise-grade conversational workspace powered by Cohere Command models." },
      { id: "390", rank: 378, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "AI21 Studio", url: "https://studio.ai21.com", summary: "Web playground and workbench for Jamba long-context models." },
      { id: "391", rank: 379, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "NVIDIA NIM / Build", url: "https://build.nvidia.com", summary: "Interactive web playground for testing NVIDIA-hosted open models." },
      { id: "392", rank: 380, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Fireworks AI Playground", url: "https://fireworks.ai", summary: "Ultra-fast hosted inference web UI for open-weight models." },
      { id: "393", rank: 381, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Cerebras Inference", url: "https://cerebras.ai", summary: "Wafer-scale AI playground delivering extreme token-per-second speeds." },
      { id: "394", rank: 382, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "SambaNova Cloud", url: "https://cloud.sambanova.ai", summary: "Fast web playground for running Llama and DeepSeek models on RDU hardware." },
      { id: "395", rank: 383, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "DeepInfra", url: "https://deepinfra.com", summary: "Hosted API and web chat interface for popular open-source text and image models." },
      { id: "396", rank: 384, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Replicate", url: "https://replicate.com", summary: "Cloud platform with instant web UIs for thousands of open-source models." },
      { id: "397", rank: 385, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Fal.ai", url: "https://fal.ai", summary: "Fast generative media and LLM playground for developers." },
      { id: "398", rank: 386, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Baseten", url: "https://www.baseten.co", summary: "Model deployment platform with interactive demo UIs for open-source models." },
      { id: "399", rank: 387, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Modal", url: "https://modal.com", summary: "Serverless cloud infrastructure for spinning up custom LLM APIs and web endpoints." },
      { id: "400", rank: 388, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "RunPod", url: "https://www.runpod.io", summary: "Cloud GPU platform with one-click templates for Ollama, Open WebUI, and vLLM." },
      { id: "401", rank: 389, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Vast.ai", url: "https://vast.ai", summary: "Peer-to-peer GPU rental marketplace for running heavy local LLM stacks." },
      { id: "402", rank: 390, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Lambda Cloud", url: "https://lambdalabs.com", summary: "On-demand NVIDIA GPU cloud instances for training and serving LLMs." },
      { id: "403", rank: 391, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Genspark", url: "https://www.genspark.ai", summary: "AI agent workspace generating custom Sparkpages, slides, and research reports." },
      { id: "404", rank: 392, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Felo AI", url: "https://felo.ai", summary: "Multilingual AI search engine that turns web queries into structured mind maps and slides." },
      { id: "405", rank: 393, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Devv.ai", url: "https://devv.ai", summary: "AI-powered search engine built specifically for programmers." },
      { id: "406", rank: 394, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Andi Search", url: "https://andisearch.com", summary: "Conversational, ad-free AI search interface with clean visual answer cards." },
      { id: "407", rank: 395, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Exa (Metaphor)", url: "https://exa.ai", summary: "Neural search engine and web UI designed for AI research and RAG." },
      { id: "408", rank: 396, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Tavily", url: "https://tavily.com", summary: "Search engine API and playground tailored specifically for LLM agents." },
      { id: "409", rank: 397, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Kagi FastGPT / Assistant", url: "https://kagi.com", summary: "Privacy-focused multi-model AI assistant integrated with Kagi Search." },
      { id: "410", rank: 398, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Duck.ai (DuckDuckGo)", url: "https://duck.ai", summary: "Free, anonymized web chat interface offering access to Claude, Llama, and GPT models." },
      { id: "411", rank: 399, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Brave Leo", url: "https://brave.com/leo/", summary: "Privacy-preserving AI assistant built directly into the Brave browser." },
      { id: "412", rank: 400, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Opera Aria", url: "https://www.opera.com/features/aria", summary: "Built-in browser sidebar AI powered by Opera's Composer engine." },
      { id: "413", rank: 401, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Raycast Cloud / Zed AI", url: "https://glama.ai", summary: "Unified AI workspace and MCP server directory (Glama) for multi-model chat." },
      { id: "414", rank: 402, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Nat.dev", url: "https://nat.dev", summary: "Classic side-by-side LLM prompt comparison playground." },
      { id: "415", rank: 403, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "Merlin / ChatAll", url: "https://github.com/sunner/ChatALL", summary: "Desktop client that sends prompts concurrently to dozens of AI bots at once." },
      { id: "416", rank: 404, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "ChatHub App", url: "https://chathub.gg", summary: "All-in-one web dashboard for simultaneous multi-LLM querying." },
      { id: "417", rank: 405, group: "llm_ecosystem_expanded", category: "Hosted Chatbots, Character UIs & Aggregators", title: "TypingMind Custom", url: "https://www.typingmind.com", summary: "Customizable white-label chat frontend for teams and API keys." },
      { id: "418", rank: 406, group: "llm_ecosystem_expanded", category: "Voice, Audio, Image & Video UIs", title: "Whisper.cpp", url: "https://github.com/ggml-org/whisper.cpp", summary: "Pure C/C++ port of OpenAI's Whisper speech-to-text model for local CPU/GPU use." },
      { id: "419", rank: 407, group: "llm_ecosystem_expanded", category: "Voice, Audio, Image & Video UIs", title: "Faster-Whisper", url: "https://github.com/SYSTRAN/faster-whisper", summary: "High-speed CTranslate2 reimplementation of Whisper transcription." },
      { id: "420", rank: 408, group: "llm_ecosystem_expanded", category: "Voice, Audio, Image & Video UIs", title: "WhisperX", url: "https://github.com/m-bain/whisperX", summary: "Speech recognition tool adding word-level timestamps and speaker diarization." },
      { id: "421", rank: 409, group: "llm_ecosystem_expanded", category: "Voice, Audio, Image & Video UIs", title: "Insanely Fast Whisper", url: "https://github.com/Vaibhavs10/insanely-fast-whisper", summary: "CLI tool for ultra-rapid local audio transcription on GPUs." },
      { id: "422", rank: 410, group: "llm_ecosystem_expanded", category: "Voice, Audio, Image & Video UIs", title: "Buzz", url: "https://github.com/chidiwilliams/buzz", summary: "Clean desktop GUI for transcribing and translating audio offline via Whisper." }
    ];


    // =========================================================================
    // Cookie + LocalStorage Persistence Engine
    // Stores most-recent favorites order/timestamps and per-LLM session notes.
    // Automatically chunks large payloads across cookies (llm_hub_c_0..N)
    // and mirrors to localStorage so long notes never truncate or fail.
    // =========================================================================
    const COOKIE_PREFIX = "llm_hub_c_";
    const COOKIE_META_NAME = "llm_hub_chunks";
    const LOCAL_BACKUP_KEY = "llm_session_hub_state_v1";
    const MAX_AGE_SECONDS = 60 * 60 * 24 * 365; // 1 year
    const CHUNK_SIZE = 3200; // Safe per-cookie size under ~4KB limit

    function createDefaultState() {
      return {
        // Array of { id: string, favoritedAt: number, lastOpenedAt: number | null }
        recentFavorites: [],
        // Map of id -> { task: string, note: string, status: 'Active'|'Tested'|'Bookmark', updatedAt: number, lastOpenedAt: number | null }
        notes: {}
      };
    }

    function setCookieRaw(name, value, maxAge = MAX_AGE_SECONDS) {
      document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; SameSite=Lax; max-age=${maxAge}`;
    }

    function getCookieRaw(name) {
      const target = `${name}=`;
      const parts = document.cookie ? document.cookie.split(";") : [];
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i].trim();
        if (part.indexOf(target) === 0) {
          return decodeURIComponent(part.substring(target.length));
        }
      }
      return null;
    }

    function clearChunkedCookies(existingCount) {
      for (let i = 0; i < existingCount; i++) {
        setCookieRaw(`${COOKIE_PREFIX}${i}`, "", 0);
      }
      setCookieRaw(COOKIE_META_NAME, "", 0);
    }

    function writeChunkedCookie(serialized) {
      const prevCountStr = getCookieRaw(COOKIE_META_NAME);
      const prevCount = prevCountStr ? parseInt(prevCountStr, 10) || 0 : 0;
      clearChunkedCookies(prevCount);

      if (!serialized) return 0;

      const chunks = [];
      for (let i = 0; i < serialized.length; i += CHUNK_SIZE) {
        chunks.push(serialized.slice(i, i + CHUNK_SIZE));
      }

      // Guard against excessive cookie header bloat on some servers/browsers
      if (chunks.length > 45) {
        return -1;
      }

      for (let idx = 0; idx < chunks.length; idx++) {
        setCookieRaw(`${COOKIE_PREFIX}${idx}`, chunks[idx]);
      }
      setCookieRaw(COOKIE_META_NAME, String(chunks.length));
      return chunks.length;
    }

    function readChunkedCookie() {
      const countStr = getCookieRaw(COOKIE_META_NAME);
      const count = countStr ? parseInt(countStr, 10) || 0 : 0;
      if (count <= 0) return null;

      let combined = "";
      for (let i = 0; i < count; i++) {
        const part = getCookieRaw(`${COOKIE_PREFIX}${i}`);
        if (part === null) return null;
        combined += part;
      }
      return combined;
    }

    function loadPersistedState() {
      let parsedFromCookie = null;
      let parsedFromLocal = null;

      try {
        const cookieJson = readChunkedCookie();
        if (cookieJson) {
          parsedFromCookie = JSON.parse(cookieJson);
        }
      } catch (err) {
        console.warn("Cookie state parse failed:", err);
      }

      try {
        const localJson = localStorage.getItem(LOCAL_BACKUP_KEY);
        if (localJson) {
          parsedFromLocal = JSON.parse(localJson);
        }
      } catch (err) {
        console.warn("localStorage read failed:", err);
      }

      const candidate = parsedFromCookie || parsedFromLocal || createDefaultState();
      return {
        recentFavorites: Array.isArray(candidate.recentFavorites) ? candidate.recentFavorites : [],
        notes: candidate.notes && typeof candidate.notes === "object" ? candidate.notes : {}
      };
    }

    function savePersistedState(state) {
      const normalized = {
        recentFavorites: Array.isArray(state.recentFavorites) ? state.recentFavorites : [],
        notes: state.notes && typeof state.notes === "object" ? state.notes : {}
      };
      const serialized = JSON.stringify(normalized);

      try {
        localStorage.setItem(LOCAL_BACKUP_KEY, serialized);
      } catch (err) {
        console.warn("localStorage write failed:", err);
      }

      let chunkCount = 0;
      try {
        chunkCount = writeChunkedCookie(serialized);
      } catch (err) {
        console.warn("Cookie write failed:", err);
        chunkCount = -1;
      }

      updateStorageStatusUI(serialized.length, chunkCount);
    }

    function updateStorageStatusUI(byteLength, chunkCount) {
      const statusEl = document.getElementById("storage-status-text");
      const footerEl = document.getElementById("footer-cookie-stats");
      const favCount = appState.recentFavorites.length;
      const notesCount = Object.values(appState.notes).filter(
        n => (n && ((n.note && n.note.trim()) || (n.task && n.task.trim())))
      ).length;

      if (chunkCount < 0) {
        statusEl.textContent = `localStorage active (${favCount} favs, ${notesCount} notes) • Note payload large, mirrored to localStorage`;
        footerEl.textContent = `State size: ${byteLength.toLocaleString()} B (localStorage mirror)`;
      } else {
        const chunksLabel = chunkCount > 0 ? `${chunkCount} cookie chunk${chunkCount === 1 ? "" : "s"}` : "cookies ready";
        statusEl.textContent = `Cookies active (${chunksLabel}) • ${favCount} recent fav${favCount === 1 ? "" : "s"} • ${notesCount} note${notesCount === 1 ? "" : "s"}`;
        footerEl.textContent = `Cookie payload: ${byteLength.toLocaleString()} B (${chunksLabel})`;
      }
    }

    // =========================================================================
    // Application State & View Controls
    // =========================================================================
    let appState = loadPersistedState();
    const viewState = {
      search: "",
      category: "ALL",
      pill: "all",
      sort: "default",
      hubOpen: false,
      hubStatus: "ALL",
      recentStripCollapsed: false,
      activeModalId: null,
      autoSaveTimer: null
    };

    const byId = new Map(LLM_CATALOG.map(item => [item.id, item]));

    function showToast(msg) {
      const banner = document.getElementById("toast-banner");
      const text = document.getElementById("toast-message");
      text.textContent = msg;
      banner.classList.remove("hidden");
      clearTimeout(showToast._timer);
      showToast._timer = setTimeout(() => {
        banner.classList.add("hidden");
      }, 2400);
    }

    function formatRelativeOrDate(ts) {
      if (!ts) return "";
      const d = new Date(ts);
      if (Number.isNaN(d.getTime())) return "";
      return d.toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
    }
function isFavorited(id) {
  const sid = String(id);
  return appState.recentFavorites.some(entry => String(entry.id) === sid);
}

function getFavoriteRankMap() {
  const sorted = [...appState.recentFavorites].sort((a, b) => (b.favoritedAt || 0) - (a.favoritedAt || 0));
  const map = new Map();
  sorted.forEach((entry, index) => {
    map.set(String(entry.id), { index, favoritedAt: entry.favoritedAt, lastOpenedAt: entry.lastOpenedAt });
  });
  return { sorted, map };
}

function toggleFavorite(id) {
  const sid = String(id);
  const item = byId.get(id) || byId.get(sid) || byId.get(Number(sid));
  if (!item) return;

  const existingLen = appState.recentFavorites.length;
  appState.recentFavorites = appState.recentFavorites.filter(e => String(e.id) !== sid);

  if (appState.recentFavorites.length < existingLen) {
    showToast(`Removed "${item.title}" from favorites`);
  } else {
    const existingNote = appState.notes[sid] || appState.notes[item.id];
    appState.recentFavorites.unshift({
      id: sid,
      favoritedAt: Date.now(),
      lastOpenedAt: existingNote && existingNote.lastOpenedAt ? existingNote.lastOpenedAt : null
    });
    if (appState.recentFavorites.length > 50) {
      appState.recentFavorites.length = 50;
    }
    showToast(`Favorited "${item.title}" (saved to cookies)`);
  }

  savePersistedState(appState);
  renderAll();
  if (String(viewState.activeModalId) === sid) {
    syncModalFavoriteButton(sid);
  }
}

function updateCountersAndPills() {
  const favCount = appState.recentFavorites.length;
  const notesCount = Object.values(appState.notes).filter(hasMeaningfulNote).length;
  const totalSaved = new Set([
    ...appState.recentFavorites.map(f => String(f.id)),
    ...Object.entries(appState.notes).filter(([, v]) => hasMeaningfulNote(v)).map(([k]) => String(k))
  ]).size;

  document.getElementById("pill-fav-count").textContent = `(${favCount})`;
  document.getElementById("pill-notes-count").textContent = `(${notesCount})`;
  document.getElementById("desktop-notes-badge").textContent = String(totalSaved);
  document.getElementById("mobile-notes-badge").textContent = String(totalSaved);

  document.querySelectorAll(".pill-btn").forEach(btn => {
    const isActive = btn.dataset.pill === viewState.pill;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  const hasFilters = Boolean(viewState.search.trim()) || viewState.category !== "ALL" || viewState.pill !== "all" || viewState.sort !== "default";
  document.getElementById("reset-filters-btn").classList.toggle("hidden", !hasFilters);

  const parts = [];
  if (viewState.pill !== "all") parts.push(`View: ${viewState.pill}`);
  if (viewState.category !== "ALL") parts.push(`Category: ${viewState.category}`);
  if (viewState.search.trim()) parts.push(`Query: "${viewState.search.trim()}"`);
  document.getElementById("active-filter-summary").textContent = parts.length ? `• ${parts.join(" • ")}` : "";
}

    function touchLastOpened(id) {
      const now = Date.now();
      const favEntry = appState.recentFavorites.find(e => e.id === id);
      if (favEntry) {
        favEntry.lastOpenedAt = now;
        favEntry.favoritedAt = now; // Bump recent activity order
      }
      const existingNote = appState.notes[id] || {
        task: "",
        note: "",
        status: "Active",
        updatedAt: now,
        lastOpenedAt: now
      };
      existingNote.lastOpenedAt = now;
      appState.notes[id] = existingNote;
      savePersistedState(appState);
      renderRecentFavorites();
      if (viewState.hubOpen) renderSessionHub();
      if (viewState.activeModalId === id) {
        document.getElementById("modal-last-opened").textContent = `Opened ${formatRelativeOrDate(now)}`;
      }
    }

    function openInPopupWindow(item) {
      touchLastOpened(item.id);
      const winName = `llm_popup_${item.id}`;
      const features = "popup=yes,width=1200,height=820,resizable=yes,scrollbars=yes";
      let popup = null;
      try {
        popup = window.open(item.url, winName, features);
      } catch (err) {
        popup = null;
      }
      if (!popup || popup.closed || typeof popup.closed === "undefined") {
        showToast("Popup may be blocked—check browser popup icon or use New Tab.");
      } else {
        try { popup.focus(); } catch (_) {}
        showToast(`Opened ${item.title} in popup window`);
      }
    }

    function hasMeaningfulNote(noteObj) {
      if (!noteObj) return false;
      return Boolean((noteObj.task && noteObj.task.trim()) || (noteObj.note && noteObj.note.trim()));
    }

    // =========================================================================
    // Filtering & Sorting
    // =========================================================================
    function getFilteredAndSortedItems() {
      const q = viewState.search.trim().toLowerCase();
      const { map: favMap } = getFavoriteRankMap();

      const filtered = LLM_CATALOG.filter(item => {
        if (viewState.category !== "ALL" && item.category !== viewState.category) {
          return false;
        }
        if (viewState.pill === "favorites" && !favMap.has(item.id)) {
          return false;
        }
        if (viewState.pill === "notes" && !hasMeaningfulNote(appState.notes[item.id])) {
          return false;
        }
        if (
          (viewState.pill === "llm_ui_and_interface" ||
           viewState.pill === "llm_model_directory_and_feed" ||
           viewState.pill === "llm_ecosystem_expanded") &&
          item.group !== viewState.pill
        ) {
          return false;
        }

        if (q) {
          const noteObj = appState.notes[item.id];
          const haystack = [
            item.title,
            item.category,
            item.group,
            item.summary,
            item.url,
            noteObj ? noteObj.task : "",
            noteObj ? noteObj.note : "",
            noteObj ? noteObj.status : ""
          ].join(" ").toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      });

      const sorted = [...filtered];
      if (viewState.sort === "recent_fav") {
        sorted.sort((a, b) => {
          const fa = favMap.get(a.id);
          const fb = favMap.get(b.id);
          if (fa && fb) return fa.index - fb.index;
          if (fa) return -1;
          if (fb) return 1;
          return parseInt(a.id, 10) - parseInt(b.id, 10);
        });
      } else if (viewState.sort === "has_notes") {
        sorted.sort((a, b) => {
          const na = appState.notes[a.id];
          const nb = appState.notes[b.id];
          const ha = hasMeaningfulNote(na) ? 1 : 0;
          const hb = hasMeaningfulNote(nb) ? 1 : 0;
          if (ha !== hb) return hb - ha;
          return ((nb && nb.updatedAt) || 0) - ((na && na.updatedAt) || 0);
        });
      } else if (viewState.sort === "alpha") {
        sorted.sort((a, b) => a.title.localeCompare(b.title));
      } else {
        sorted.sort((a, b) => parseInt(a.id, 10) - parseInt(b.id, 10));
      }

      return sorted;
    }

    // =========================================================================
    // Rendering Functions
    // =========================================================================
    function populateCategories() {
      const select = document.getElementById("category-select");
      const counts = new Map();
      LLM_CATALOG.forEach(item => {
        counts.set(item.category, (counts.get(item.category) || 0) + 1);
      });

      const categories = Array.from(counts.entries());
      categories.forEach(([cat, count]) => {
        const opt = document.createElement("option");
        opt.value = cat;
        opt.textContent = `${cat} (${count})`;
        select.appendChild(opt);
      });
    }

    function updateCountersAndPills() {
      const favCount = appState.recentFavorites.length;
      const notesCount = Object.values(appState.notes).filter(hasMeaningfulNote).length;
      const totalSaved = new Set([
        ...appState.recentFavorites.map(f => f.id),
        ...Object.entries(appState.notes).filter(([, v]) => hasMeaningfulNote(v)).map(([k]) => k)
      ]).size;

      document.getElementById("pill-fav-count").textContent = `(${favCount})`;
      document.getElementById("pill-notes-count").textContent = `(${notesCount})`;
      document.getElementById("desktop-notes-badge").textContent = String(totalSaved);
      document.getElementById("mobile-notes-badge").textContent = String(totalSaved);

      document.querySelectorAll(".pill-btn").forEach(btn => {
        const isActive = btn.dataset.pill === viewState.pill;
        if (isActive) {
          btn.className = "pill-btn px-3 py-1 rounded-full text-xs font-semibold bg-[#00F2FF] text-slate-950 transition shrink-0";
        } else {
          btn.className = "pill-btn px-3 py-1 rounded-full text-xs font-medium bg-slate-900/90 text-slate-300 border border-slate-700/70 hover:border-[#00F2FF]/50 hover:text-[#00F2FF] transition shrink-0";
        }
      });

      const hasFilters = Boolean(viewState.search.trim()) || viewState.category !== "ALL" || viewState.pill !== "all" || viewState.sort !== "default";
      document.getElementById("reset-filters-btn").classList.toggle("hidden", !hasFilters);

      const parts = [];
      if (viewState.pill !== "all") parts.push(`View: ${viewState.pill}`);
      if (viewState.category !== "ALL") parts.push(`Category: ${viewState.category}`);
      if (viewState.search.trim()) parts.push(`Query: "${viewState.search.trim()}"`);
      document.getElementById("active-filter-summary").textContent = parts.length ? `• ${parts.join(" • ")}` : "";
    }

    function renderRecentFavorites() {
      const container = document.getElementById("recent-favorites-container");
      const section = document.getElementById("recent-favorites-section");
      const toggleBtn = document.getElementById("toggle-recent-strip-btn");

      if (viewState.recentStripCollapsed) {
        container.classList.add("hidden");
        toggleBtn.textContent = "Expand";
      } else {
        container.classList.remove("hidden");
        toggleBtn.textContent = "Collapse";
      }

      const { sorted } = getFavoriteRankMap();
      const recentItems = sorted
        .map(entry => ({ entry, item: byId.get(entry.id) }))
        .filter(x => Boolean(x.item))
        .slice(0, 12);

      if (recentItems.length === 0) {
        container.innerHTML = `
          <div class="w-full py-3 px-4 rounded-xl bg-slate-950/65 border border-dashed border-slate-700/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-400">
            <span>No recent favorites yet. Star any LLM card below to pin it here in your cookies.</span>
            <button type="button" onclick="openInspector('11')" class="text-[#00F2FF] font-semibold hover:underline self-start sm:self-auto">
              Try opening LM Studio (#11) →
            </button>
          </div>
        `;
        section.classList.remove("opacity-75");
        return;
      }

      container.innerHTML = recentItems.map(({ entry, item }) => {
        const noteObj = appState.notes[item.id];
        const taskLabel = noteObj && noteObj.task ? noteObj.task : (noteObj && noteObj.note ? noteObj.note : "Click to inspect or add notes");
        const timeStr = formatRelativeOrDate(entry.favoritedAt);
        return `
          <div class="min-w-[255px] max-w-[290px] shrink-0 rounded-xl bg-slate-950/90 border border-[#FFD700]/30 hover:border-[#FFD700] p-3 flex flex-col justify-between gap-2 transition">
            <div>
              <div class="flex items-center justify-between gap-2">
                <button type="button" onclick="openInspector('${item.id}')" class="text-left font-bold text-sm text-white hover:text-[#FFD700] truncate transition">
                  ★ ${escapeHtml(item.title)}
                </button>
                <button type="button" onclick="toggleFavorite('${item.id}')" title="Unfavorite" class="text-xs text-[#FFD700] hover:text-rose-400 shrink-0">
                  ★
                </button>
              </div>
              <div class="text-[11px] font-mono text-slate-400 mt-0.5 truncate">${escapeHtml(timeStr)}</div>
              <p class="text-xs text-slate-300 line-clamp-2 mt-1.5">${escapeHtml(taskLabel)}</p>
            </div>
            <div class="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-800/80">
              <button type="button" onclick="openInPopupWindow(byId.get('${item.id}'))" class="px-2.5 py-1 rounded-lg bg-[#00F2FF]/15 hover:bg-[#00F2FF]/25 text-[#00F2FF] border border-[#00F2FF]/35 text-[11px] font-semibold transition">
                Popup
              </button>
              <button type="button" onclick="openInspector('${item.id}')" class="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-[11px] font-medium transition">
                Notes
              </button>
            </div>
          </div>
        `;
      }).join("");
    }

    function renderCatalogGrid() {
      const grid = document.getElementById("catalog-grid");
      const emptyState = document.getElementById("empty-state");
      const items = getFilteredAndSortedItems();

      document.getElementById("results-count-label").innerHTML =
        `Showing <span class="text-[#00F2FF] font-mono">${items.length}</span> of <span class="font-mono">${LLM_CATALOG.length}</span> entries`;

      if (items.length === 0) {
        grid.innerHTML = "";
        emptyState.classList.remove("hidden");
        return;
      }

      emptyState.classList.add("hidden");
      const { map: favMap } = getFavoriteRankMap();

      grid.innerHTML = items.map(item => {
        const favInfo = favMap.get(item.id);
        const isFav = Boolean(favInfo);
        const noteObj = appState.notes[item.id];
        const hasNote = hasMeaningfulNote(noteObj);

        const statusBadge = hasNote && noteObj.status
          ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#FFD700]/15 text-[#FFD700] border border-[#FFD700]/35">${escapeHtml(noteObj.status)}</span>`
          : "";

        const recentBadge = isFav
          ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#FFD700]/10 text-[#FFD700] border border-[#FFD700]/30">★ #${favInfo.index + 1} Recent</span>`
          : "";

        const notePreview = hasNote
          ? `<div class="mt-2.5 p-2.5 rounded-xl bg-slate-950/90 border border-[#00F2FF]/25 text-xs">
               ${noteObj.task ? `<div class="font-semibold text-[#00F2FF] truncate mb-0.5">Task: ${escapeHtml(noteObj.task)}</div>` : ""}
               ${noteObj.note ? `<div class="text-slate-300 line-clamp-2">${escapeHtml(noteObj.note)}</div>` : ""}
             </div>`
          : "";

        return `
          <article onclick="openInspector('${item.id}')" class="llm-card ${isFav ? "is-fav" : ""} rounded-2xl p-4 flex flex-col justify-between gap-3 cursor-pointer">
            <div>
              <div class="flex items-start justify-between gap-2">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="font-mono text-[11px] font-semibold text-slate-400">#${escapeHtml(item.id)}</span>
                  <span class="px-2 py-0.5 rounded-md bg-slate-900 text-slate-300 border border-slate-800 text-[11px] truncate max-w-[210px]">
                    ${escapeHtml(item.category)}
                  </span>
                  ${recentBadge}
                  ${statusBadge}
                </div>

                <button
                  type="button"
                  onclick="event.stopPropagation(); toggleFavorite('${item.id}');"
                  title="${isFav ? "Remove from Favorites" : "Add to Favorites"}"
                  class="p-1.5 rounded-lg border transition shrink-0 ${
                    isFav
                      ? "bg-[#FFD700]/15 border-[#FFD700]/50 text-[#FFD700]"
                      : "bg-slate-900/80 border-slate-800 text-slate-400 hover:text-[#FFD700] hover:border-[#FFD700]/40"
                  }"
                >
                  ${isFav ? "★" : "☆"}
                </button>
              </div>

              <h3 class="mt-2 text-base font-bold text-white leading-snug hover:text-[#00F2FF] transition">
                ${escapeHtml(item.title)}
              </h3>
              <p class="mt-1 text-xs sm:text-[13px] text-slate-300/90 leading-relaxed line-clamp-3">
                ${escapeHtml(item.summary)}
              </p>

              ${notePreview}
            </div>

            <div class="pt-2.5 border-t border-slate-800/80 flex items-center justify-between gap-2">
              <span class="text-[11px] font-mono text-slate-400 truncate max-w-[160px]" title="${escapeHtml(item.url)}">
                ${escapeHtml(item.url.replace(/^https?:\/\//, ""))}
              </span>

              <div class="flex items-center gap-1.5 shrink-0" onclick="event.stopPropagation();">
                <button
                  type="button"
                  onclick="openInspector('${item.id}')"
                  class="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700/80 text-xs font-medium transition"
                >
                  ${hasNote ? "Edit Note" : "+ Note"}
                </button>
                <button
                  type="button"
                  onclick="openInPopupWindow(byId.get('${item.id}'))"
                  class="px-2.5 py-1 rounded-lg bg-[#00F2FF]/15 hover:bg-[#00F2FF]/25 text-[#00F2FF] border border-[#00F2FF]/40 text-xs font-semibold transition"
                >
                  Popup ↗
                </button>
              </div>
            </div>
          </article>
        `;
      }).join("");
    }

    function renderSessionHub() {
      const panel = document.getElementById("session-hub-panel");
      if (!viewState.hubOpen) {
        panel.classList.add("hidden");
        return;
      }
      panel.classList.remove("hidden");

      const statusFilter = document.getElementById("hub-status-filter").value;
      const { map: favMap } = getFavoriteRankMap();

      const ids = new Set([
        ...appState.recentFavorites.map(f => f.id),
        ...Object.keys(appState.notes)
      ]);

      const entries = Array.from(ids)
        .map(id => {
          const item = byId.get(id);
          const noteObj = appState.notes[id] || { task: "", note: "", status: "Active", updatedAt: 0, lastOpenedAt: null };
          const favInfo = favMap.get(id);
          const activityTs = Math.max(
            noteObj.updatedAt || 0,
            noteObj.lastOpenedAt || 0,
            (favInfo && favInfo.favoritedAt) || 0
          );
          return { id, item, noteObj, isFav: Boolean(favInfo), activityTs };
        })
        .filter(x => {
          if (!x.item) return false;
          if (statusFilter !== "ALL" && x.noteObj.status !== statusFilter) return false;
          return true;
        })
        .sort((a, b) => b.activityTs - a.activityTs);

      const hubList = document.getElementById("session-hub-list");
      if (entries.length === 0) {
        hubList.innerHTML = `
          <div class="col-span-full p-6 rounded-xl bg-slate-950/70 border border-slate-800 text-center text-sm text-slate-400">
            No saved favorites or session notes match this filter yet. Open any LLM card to add notes or star it.
          </div>
        `;
        return;
      }

      hubList.innerHTML = entries.map(({ item, noteObj, isFav, activityTs }) => `
        <div class="rounded-xl bg-slate-950/90 border border-slate-800 hover:border-[#00F2FF]/40 p-3.5 flex flex-col justify-between gap-2.5 transition">
          <div>
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <button type="button" onclick="openInspector('${item.id}')" class="font-bold text-sm text-white hover:text-[#00F2FF] truncate">
                  ${escapeHtml(item.title)}
                </button>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-mono bg-slate-900 text-[#FFD700] border border-[#FFD700]/30 shrink-0">
                  ${escapeHtml(noteObj.status || "Active")}
                </span>
              </div>
              <span class="text-[11px] font-mono text-slate-400 shrink-0">${escapeHtml(formatRelativeOrDate(activityTs))}</span>
            </div>
            ${noteObj.task ? `<div class="text-xs font-semibold text-[#00F2FF] mt-1.5">Task: ${escapeHtml(noteObj.task)}</div>` : ""}
            <p class="text-xs text-slate-300 mt-1 whitespace-pre-line">${escapeHtml(noteObj.note || item.summary)}</p>
          </div>
          <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
            <button type="button" onclick="toggleFavorite('${item.id}')" class="text-xs font-semibold ${isFav ? "text-[#FFD700]" : "text-slate-400 hover:text-[#FFD700]"}">
              ${isFav ? "★ Favorited" : "☆ Favorite"}
            </button>
            <div class="flex items-center gap-2">
              <button type="button" onclick="openInspector('${item.id}')" class="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs text-slate-200 border border-slate-700">
                Edit Notes
              </button>
              <button type="button" onclick="openInPopupWindow(byId.get('${item.id}'))" class="px-2.5 py-1 rounded-lg bg-[#00F2FF]/15 hover:bg-[#00F2FF]/25 text-xs font-semibold text-[#00F2FF] border border-[#00F2FF]/40">
                Popup ↗
              </button>
            </div>
          </div>
        </div>
      `).join("");
    }

    function renderAll() {
      updateCountersAndPills();
      renderRecentFavorites();
      renderCatalogGrid();
      if (viewState.hubOpen) renderSessionHub();
    }

    // =========================================================================
    // Inspector Modal & Note Persistence
    // =========================================================================
    function syncModalFavoriteButton(id) {
      const fav = isFavorited(id);
      const btn = document.getElementById("modal-fav-btn");
      const star = document.getElementById("modal-fav-star");
      const label = document.getElementById("modal-fav-label");
      if (fav) {
        btn.className = "px-4 py-2.5 rounded-xl font-semibold text-sm border transition flex items-center gap-2 ml-auto bg-[#FFD700]/15 border-[#FFD700]/55 text-[#FFD700]";
        star.textContent = "★";
        label.textContent = "Favorited";
      } else {
        btn.className = "px-4 py-2.5 rounded-xl font-semibold text-sm border transition flex items-center gap-2 ml-auto bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200";
        star.textContent = "☆";
        label.textContent = "Favorite";
      }
    }

    function openInspector(id) {
      const item = byId.get(id);
      if (!item) return;

      viewState.activeModalId = id;
      const noteObj = appState.notes[id] || { task: "", note: "", status: "Active", updatedAt: null, lastOpenedAt: null };

      document.getElementById("modal-id-badge").textContent = `#${item.id}`;
      document.getElementById("modal-category-badge").textContent = item.category;
      document.getElementById("modal-last-opened").textContent = noteObj.lastOpenedAt
        ? `Last opened: ${formatRelativeOrDate(noteObj.lastOpenedAt)}`
        : "";
      document.getElementById("modal-title").textContent = item.title;
      document.getElementById("modal-url-display").textContent = item.url;
      document.getElementById("modal-summary").textContent = item.summary;

      const newTabLink = document.getElementById("modal-newtab-link");
      newTabLink.href = item.url;
      newTabLink.onclick = () => touchLastOpened(item.id);

      document.getElementById("modal-popup-btn").onclick = () => openInPopupWindow(item);

      document.getElementById("modal-task-input").value = noteObj.task || "";
      document.getElementById("modal-note-textarea").value = noteObj.note || "";
      document.getElementById("modal-status-select").value = noteObj.status || "Active";
      document.getElementById("modal-save-feedback").textContent = noteObj.updatedAt
        ? `Saved ${formatRelativeOrDate(noteObj.updatedAt)}`
        : "Auto-saves to cookies as you type";

      syncModalFavoriteButton(id);
      document.getElementById("inspector-modal").classList.remove("hidden");
    }

    function closeInspector() {
      if (viewState.activeModalId) {
        persistModalNoteFields(viewState.activeModalId, false);
      }
      viewState.activeModalId = null;
      document.getElementById("inspector-modal").classList.add("hidden");
    }

    function persistModalNoteFields(id, notify = true) {
      const item = byId.get(id);
      if (!item) return;

      const task = document.getElementById("modal-task-input").value;
      const note = document.getElementById("modal-note-textarea").value;
      const status = document.getElementById("modal-status-select").value;
      const existing = appState.notes[id] || {};
      const now = Date.now();

      const hasContent = Boolean((task && task.trim()) || (note && note.trim()));
      if (!hasContent && !existing.lastOpenedAt) {
        delete appState.notes[id];
      } else {
        appState.notes[id] = {
          task,
          note,
          status,
          updatedAt: now,
          lastOpenedAt: existing.lastOpenedAt || null
        };
      }

      savePersistedState(appState);
      document.getElementById("modal-save-feedback").textContent = `Saved ${formatRelativeOrDate(now)}`;
      renderCatalogGrid();
      renderRecentFavorites();
      updateCountersAndPills();
      if (viewState.hubOpen) renderSessionHub();
      if (notify) {
        showToast(`Saved session notes for "${item.title}"`);
      }
    }

    function scheduleAutoSave() {
      const id = viewState.activeModalId;
      if (!id) return;
      document.getElementById("modal-save-feedback").textContent = "Saving to cookies...";
      clearTimeout(viewState.autoSaveTimer);
      viewState.autoSaveTimer = setTimeout(() => {
        persistModalNoteFields(id, false);
      }, 350);
    }

    // =========================================================================
    // Backup Export / Import (JSON)
    // =========================================================================
    function exportBackupJson() {
      const payload = {
        exportedAt: new Date().toISOString(),
        totalCatalogItems: LLM_CATALOG.length,
        state: appState
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "llm_session_notes_backup.json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("Exported favorites & session notes backup");
    }

    function importBackupJson(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || "{}"));
          const importedState = parsed.state || parsed;
          if (!importedState || typeof importedState !== "object") {
            throw new Error("Invalid backup structure");
          }
          appState = {
            recentFavorites: Array.isArray(importedState.recentFavorites) ? importedState.recentFavorites : [],
            notes: importedState.notes && typeof importedState.notes === "object" ? importedState.notes : {}
          };
          savePersistedState(appState);
          renderAll();
          showToast("Restored favorites & notes from backup");
        } catch (err) {
          showToast("Could not import backup: invalid JSON file");
        }
      };
      reader.readAsText(file);
    }

    function escapeHtml(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    // =========================================================================
    // Event Wiring & Initialization
    // =========================================================================
    document.addEventListener("DOMContentLoaded", () => {
      populateCategories();

      const searchInput = document.getElementById("search-input");
      const clearSearchBtn = document.getElementById("clear-search-btn");

      searchInput.addEventListener("input", () => {
        viewState.search = searchInput.value;
        clearSearchBtn.classList.toggle("hidden", !searchInput.value);
        renderCatalogGrid();
        updateCountersAndPills();
      });

      clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        viewState.search = "";
        clearSearchBtn.classList.add("hidden");
        renderCatalogGrid();
        updateCountersAndPills();
      });

      document.getElementById("category-select").addEventListener("change", e => {
        viewState.category = e.target.value;
        renderCatalogGrid();
        updateCountersAndPills();
      });

      document.getElementById("sort-select").addEventListener("change", e => {
        viewState.sort = e.target.value;
        renderCatalogGrid();
      });

      document.querySelectorAll(".pill-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          viewState.pill = btn.dataset.pill;
          renderCatalogGrid();
          updateCountersAndPills();
        });
      });

      const toggleHub = () => {
        viewState.hubOpen = !viewState.hubOpen;
        renderSessionHub();
        if (viewState.hubOpen) {
          document.getElementById("session-hub-panel").scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      };

      document.getElementById("desktop-notes-view-btn").addEventListener("click", toggleHub);
      document.getElementById("toggle-notes-view-btn").addEventListener("click", toggleHub);
      document.getElementById("close-hub-panel-btn").addEventListener("click", () => {
        viewState.hubOpen = false;
        renderSessionHub();
      });
      document.getElementById("hub-status-filter").addEventListener("change", renderSessionHub);

      document.getElementById("toggle-recent-strip-btn").addEventListener("click", () => {
        viewState.recentStripCollapsed = !viewState.recentStripCollapsed;
        renderRecentFavorites();
      });

      const resetAllFilters = () => {
        viewState.search = "";
        viewState.category = "ALL";
        viewState.pill = "all";
        viewState.sort = "default";
        searchInput.value = "";
        clearSearchBtn.classList.add("hidden");
        document.getElementById("category-select").value = "ALL";
        document.getElementById("sort-select").value = "default";
        renderCatalogGrid();
        updateCountersAndPills();
      };

      document.getElementById("reset-filters-btn").addEventListener("click", resetAllFilters);
      document.getElementById("empty-reset-btn").addEventListener("click", resetAllFilters);

      // Modal events
      document.getElementById("modal-close-btn").addEventListener("click", closeInspector);
      document.getElementById("inspector-modal").addEventListener("click", e => {
        if (e.target.id === "inspector-modal") closeInspector();
      });
      document.addEventListener("keydown", e => {
        if (e.key === "Escape" && viewState.activeModalId) closeInspector();
      });

      document.getElementById("modal-fav-btn").addEventListener("click", () => {
        if (viewState.activeModalId) toggleFavorite(viewState.activeModalId);
      });

      document.getElementById("modal-save-note-btn").addEventListener("click", () => {
        if (viewState.activeModalId) persistModalNoteFields(viewState.activeModalId, true);
      });

      document.getElementById("modal-clear-note-btn").addEventListener("click", () => {
        if (!viewState.activeModalId) return;
        document.getElementById("modal-task-input").value = "";
        document.getElementById("modal-note-textarea").value = "";
        persistModalNoteFields(viewState.activeModalId, true);
      });

      document.getElementById("modal-task-input").addEventListener("input", scheduleAutoSave);
      document.getElementById("modal-note-textarea").addEventListener("input", scheduleAutoSave);
      document.getElementById("modal-status-select").addEventListener("change", () => {
        if (viewState.activeModalId) persistModalNoteFields(viewState.activeModalId, true);
      });

      // Backup / Restore
      document.getElementById("export-backup-btn").addEventListener("click", exportBackupJson);
      document.getElementById("import-backup-input").addEventListener("change", e => {
        const file = e.target.files && e.target.files[0];
        if (file) importBackupJson(file);
        e.target.value = "";
      });

      // Initialize status & render
      savePersistedState(appState);
      renderAll();
    });