# deepseek-v4-1-1017-flash

Local desktop chat client and API router for **DeepSeek V4.1 Flash (1017)**—supporting 1M-token context threads, raw vision image turns, local **Ollama** session handoff, and optional **OpenRouter** failover.

<p align="center">
<img width="1200" height="480" alt="images1" src="https://github.com/user-attachments/assets/cb1184a0-ab42-4249-afce-325c48e3fd97" />
<img width="1532" height="1026" alt="images2" src="https://github.com/user-attachments/assets/5f370b64-c532-47ce-9313-6998b4ddcff2" />


## Core Routing Capabilities

- **1M Context Budgeter (`src/context_window.ts`)** — trims tool outputs and preserves pinned system/code blocks across long sessions.
- **Dual Backend Router (`src/router.ts`)** — switches transparently between local Ollama endpoints and OpenRouter API keys.
- **Ollama Health Bridge (`src/ollama_bridge.ts`)** — verifies local daemon availability and loaded quantization tags before dispatch.

<p align="center">
<img width="1795" height="1795" alt="images3" src="https://github.com/user-attachments/assets/4261867b-223d-45b9-b53e-58cdaf698c4f" />
<img width="1600" height="840" alt="images4" src="https://github.com/user-attachments/assets/4a1c6377-8769-4b6c-83a7-ed40dd47e1c3" />


## Local Setup

```bash
npm install
npm run check
```

<p align="center">
<img width="738" height="414" alt="images5" src="https://github.com/user-attachments/assets/932b9325-9676-4eb4-8173-81cf46f2f96d" />
<img width="766" height="400" alt="images6" src="https://github.com/user-attachments/assets/aa89894f-9454-43e1-a191-3b1b520ed584" />
<img width="662" height="463" alt="images7" src="https://github.com/user-attachments/assets/84255153-47ce-424f-96a5-55c5052aaf80" />

  <img width="738" height="414" alt="images8" src="https://github.com/user-attachments/assets/96260833-ae98-4f72-9866-3b8d6f7fedb9" />
