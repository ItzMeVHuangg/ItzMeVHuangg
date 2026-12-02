<p align="center">
  <img src="assets/header.svg" width="100%" alt="Vũ Việt Hoàng · AI Engineer · Model Card" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-open_to_AI_Engineer_internships-85CED1?style=flat-square&labelColor=0B1A1C" />
  <img src="https://img.shields.io/badge/focus-agents_·_RAG_·_AI_safety-85CED1?style=flat-square&labelColor=0B1A1C" />
  <img src="https://komarev.com/ghpvc/?username=ItzMeVHuangg&label=profile%20views&color=85CED1&style=flat-square" />
</p>

<br>

## <img src="assets/icons/model.svg" width="24" height="24" /> Model Details

<table>
<tr><td><b>Name</b></td><td>Vũ Việt Hoàng · <code>ItzMeVHuangg</code></td></tr>
<tr><td><b>Type</b></td><td>AI Engineer · researcher in training</td></tr>
<tr><td><b>Base model</b></td><td>B.Sc. Computer Science, University of Information Technology (UIT), VNU-HCM</td></tr>
<tr><td><b>Fine-tuned on</b></td><td>VinUni AICB Talent Program, Cohort 4 · AI Engineer track</td></tr>
<tr><td><b>Specialization</b></td><td>LLM agents · RAG · AI safety &amp; evaluation · computer vision</td></tr>
<tr><td><b>Languages</b></td><td>Vietnamese, English · Python, C++, TypeScript</td></tr>
<tr><td><b>Design principle</b></td><td><i>Grounded or silent.</i> If the evidence isn't there, the model shouldn't pretend it is.</td></tr>
</table>

## <img src="assets/icons/use.svg" width="24" height="24" /> Intended Use

**In scope**
- **Agents that act safely:** tool-call policies, human-in-the-loop confirmation, audit trails
- **RAG you can measure:** public benchmarks and retrieval metrics, not cherry-picked demos
- **Evaluation:** hallucination detection, benchmark design, regression gates
- **Vision research:** continuous sign language translation, medical imaging
- **Now applying it to:** medical AI, including real-time speech translation and clinical documentation

**Out of scope**
- Shipping an AI demo nobody has evaluated

## <img src="assets/icons/data.svg" width="24" height="24" /> Training Data

<table>
<tr>
<td width="50%" valign="top">

**University of Information Technology, VNU-HCM**<br>
<sub>B.Sc. Computer Science</sub>

- Thesis: *Continuous Sign Language Recognition and Translation from Video to Text using Deep Learning*
- Coursework projects in ML, computer vision, NLP, data science, computer graphics and software engineering

</td>
<td width="50%" valign="top">

**VinUni AICB Talent Program, Cohort 4**<br>
<sub>AI Engineer track</sub>

An intensive, lab-based program on building **production LLM systems** end to end, from foundations to deployment.

</td>
</tr>
</table>

<details>
<summary><b>What the AICB fine-tuning covered</b></summary>
<br>

| Area | Practiced |
|---|---|
| LLM foundations | LLM APIs, prompt engineering, structured outputs |
| RAG | Ingestion pipelines, vector indexing (ChromaDB), data-quality gates (Great Expectations), production RAG |
| Agents | Multi-agent systems, MCP &amp; A2A protocols, deep agents, agent competitions |
| Responsible AI | Guardrails, human-in-the-loop, red-team / blue-team exercises |
| Evaluation | Evaluation pipelines, regression gates, benchmark design |
| LLMOps | Structured logging, tracing, dashboards, SLOs, incident investigation |
| Deployment | Cloud services, containerized deployment |
| Model adaptation | LoRA fine-tuning, DPO / ORPO preference alignment |
| AI product | Hackathon: spec → prototype → demo |

</details>

## <img src="assets/icons/eval.svg" width="24" height="24" /> Evaluation Results

Each project below is tested against a public benchmark or its own test suite.

| Project | Task | Benchmark | Result |
|---|---|---|---|
| [**Multi-Stream Sign Language Translation**](https://github.com/ItzMeVHuangg/multistream-sign-language-translation) · *thesis* | Video → gloss → text | PHOENIX-2014T | **WER 26.99** (test). Weighted ROVER over 3 CTC streams, then mBART-50 |
| [**AgentGate**](https://github.com/ItzMeVHuangg/PP--AgentGate-Policy-Enforced-Security-Gateway-for-MCP-Agents) | MCP tool-call security | InjecAgent | Allow / confirm / block gateway with a tamper-evident audit log. **31 tests, 89.8% coverage** |
| [**RAGGuard**](https://github.com/ItzMeVHuangg/PP--RAGGuard-Explainable-Multi-Hop-Retrieval-Augmented-Generation) | Multi-hop question answering | HotpotQA | BM25 + vector retrieval with rank fusion, plus a LangGraph second hop |
| [**Local Agent Council**](https://github.com/ItzMeVHuangg/PP--Local-Agent-Council--Resource-Aware-Multi-Agent-Deliberation-with-Local-LLMs) | Multi-agent deliberation | 4 GB VRAM laptop | 5 agent roles on 2 local models (Gemma 3 + Qwen 2.5). **16 tests** |
| [**Hallucination Detection**](https://github.com/ItzMeVHuangg/PP--Hallucination-Detection-in-LLMs-using-Dependency-Graph-Matching) | Summary faithfulness | XSum | Training-free: dependency-graph matching + DeBERTa-v3 NLI |
| [**Dual-Stream PAFM**](https://github.com/ItzMeVHuangg/CS406---Dual-Stream-Parallel-Attention-for-Pneumonia-Detection) | Pneumonia detection | RSNA chest X-ray | Parallel attention fusion, compared with Faster R-CNN, RetinaNet and an anchor-free detector |

<details>
<summary><b>More experiments</b></summary>
<br>

| Project | What it does | Stack |
|---|---|---|
| [CSLR &amp; SLT Dual-Stream](https://github.com/ItzMeVHuangg/CS331--Contiuous-Sign-Language-Recognition-and-Translation) | Benchmarks 9 single-stream setups, then fuses ResNet34-2D and Video Swin-T with cross-attention | `PyTorch` `Video Swin` `BiLSTM` |
| [Reddit Rule-Violation Classifier](https://github.com/ItzMeVHuangg/CS221--Kaggle-Agile-Community-Rules-Classification) | Kaggle Jigsaw. Decides whether a comment breaks a given rule, using DeBERTa-v3 / RoBERTa with prompt-style inputs | `Transformers` `NLP` |
| [Hybrid Item Recommendation](https://github.com/ItzMeVHuangg/CS116--PythonForML) | ALS + frequency candidates, re-ranked by LightGBM / XGBoost / CatBoost | `LightGBM` `Polars` |
| [Driver Alertness Detection](https://github.com/ItzMeVHuangg/CS117--Real-Time-Driver-Alertness-Detection-System-Using-Facial-Video-and-Heart-Rate-Signals) | Real-time drowsiness detection from face video (ViT) plus heart-rate signals | `ViT` `XGBoost` |
| [3D Solar System](https://github.com/ItzMeVHuangg/CS105-SOLAR-SYSTEM-WITH-WEBGL) | Interactive Solar System in the browser, with shaders and a free-flight camera | `Three.js` `WebGL` |
| [Library Management System](https://github.com/ItzMeVHuangg/SE104--NMCNPM) | Team project: books, readers, loans, fines and reports | `Laravel` `MySQL` |

</details>

## <img src="assets/icons/tools.svg" width="24" height="24" /> Toolchain

<p align="center">
  <img src="https://skillicons.dev/icons?i=python,cpp,ts,js,pytorch,sklearn,fastapi,react,vite,threejs,laravel,php,postgres,mysql,supabase,docker,vercel,githubactions,git,linux,bash&theme=dark&perline=11" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Hugging_Face-0B1A1C?style=flat-square&logo=huggingface&logoColor=85CED1" />
  <img src="https://img.shields.io/badge/LangChain-0B1A1C?style=flat-square&logo=langchain&logoColor=85CED1" />
  <img src="https://img.shields.io/badge/LangGraph-0B1A1C?style=flat-square&logo=langgraph&logoColor=85CED1" />
  <img src="https://img.shields.io/badge/LangSmith-0B1A1C?style=flat-square" />
  <img src="https://img.shields.io/badge/MCP-0B1A1C?style=flat-square&logo=modelcontextprotocol&logoColor=85CED1" />
  <img src="https://img.shields.io/badge/Ollama-0B1A1C?style=flat-square&logo=ollama&logoColor=85CED1" />
  <img src="https://img.shields.io/badge/Claude-0B1A1C?style=flat-square&logo=claude&logoColor=85CED1" />
  <img src="https://img.shields.io/badge/OpenAI-0B1A1C?style=flat-square&logo=openai&logoColor=85CED1" />
  <img src="https://img.shields.io/badge/Gemini-0B1A1C?style=flat-square&logo=googlegemini&logoColor=85CED1" />
  <img src="https://img.shields.io/badge/ChromaDB-0B1A1C?style=flat-square" />
  <img src="https://img.shields.io/badge/pgvector-0B1A1C?style=flat-square&logo=postgresql&logoColor=85CED1" />
  <img src="https://img.shields.io/badge/MediaPipe-0B1A1C?style=flat-square&logo=mediapipe&logoColor=85CED1" />
  <img src="https://img.shields.io/badge/XGBoost_·_LightGBM-0B1A1C?style=flat-square" />
  <img src="https://img.shields.io/badge/Streamlit-0B1A1C?style=flat-square&logo=streamlit&logoColor=85CED1" />
  <img src="https://img.shields.io/badge/Slurm_HPC-0B1A1C?style=flat-square&logo=linux&logoColor=85CED1" />
</p>

## <img src="assets/icons/limits.svg" width="24" height="24" /> Known Limitations

- Still training on: speech AI, large-scale fine-tuning, distributed training
- May over-engineer evaluation pipelines (working as intended)
- Performance degrades before deadlines without coffee

## <img src="assets/icons/telemetry.svg" width="24" height="24" /> Telemetry

<p align="center">
  <img height="165" src="https://github-stats-extended.vercel.app/api?username=ItzMeVHuangg&show_icons=true&hide_border=true&bg_color=0B1A1C&title_color=85CED1&icon_color=F49E87&text_color=C9ECEE" />
  <img height="165" src="https://github-stats-extended.vercel.app/api/top-langs?username=ItzMeVHuangg&layout=compact&hide_border=true&bg_color=0B1A1C&title_color=85CED1&text_color=C9ECEE&langs_count=8" />
</p>

<p align="center">
  <img src="https://streak-stats.demolab.com/?user=ItzMeVHuangg&hide_border=true&background=0B1A1C&ring=85CED1&fire=F49E87&currStreakNum=EAF7F8&sideNums=85CED1&currStreakLabel=85CED1&sideLabels=8FB5B8&dates=4C7478&stroke=1F4A50" />
</p>

<p align="center">
  <img src="assets/contributions.svg" width="100%" alt="Contribution chart" />
</p>

## <img src="assets/icons/contact.svg" width="24" height="24" /> Inference Endpoint

<p align="center">
  <a href="https://github.com/ItzMeVHuangg"><img src="https://img.shields.io/badge/GitHub-ItzMeVHuangg-85CED1?style=flat-square&logo=github&logoColor=85CED1&labelColor=0B1A1C" /></a>
  <a href="https://www.linkedin.com/in/itzmehuangg1709/"><img src="https://img.shields.io/badge/LinkedIn-connect-85CED1?style=flat-square&logo=linkedin&logoColor=85CED1&labelColor=0B1A1C" /></a>
  <a href="https://huggingface.co/ItzMeHuangg"><img src="https://img.shields.io/badge/Hugging_Face-ItzMeHuangg-85CED1?style=flat-square&logo=huggingface&logoColor=85CED1&labelColor=0B1A1C" /></a>
  <!-- To add email, fill this in and remove the comment markers:
  <a href="mailto:YOUR_EMAIL"><img src="https://img.shields.io/badge/Email-say_hi-85CED1?style=flat-square&logo=gmail&logoColor=85CED1&labelColor=0B1A1C" /></a>
  -->
</p>

<p align="center">
  <img src="assets/footer.svg" width="100%" />
</p>
