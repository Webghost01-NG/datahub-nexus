# 🌐 DataHub Nexus AI
> **Autonomous Metadata Context Governance, Data Lineage & PII Security Engine for Production AI Agents, integrated with DataHub GMS.**

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-16_App_Router-black.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-blue.svg)
![DataHub](https://img.shields.io/badge/DataHub-GMS_v0.12.0-indigo.svg)
![Build](https://img.shields.io/badge/Build-Passing-emerald.svg)

---

## 🏆 Hackathon Inspiration & Problem Statement

As enterprise adoption of LLMs and autonomous AI agents explodes, developers face a critical risk: **AI agents operating without real-time metadata context hallucinate, write invalid SQL queries against drift-prone schemas, and inadvertently leak PII (Personally Identifiable Information).**

Existing data catalogs are built for human analytics teams—not autonomous AI agents.

**DataHub Nexus AI** bridges this critical gap by acting as an **Autonomous Metadata Intelligence Gateway**. It interfaces directly with **DataHub Generalized Metadata Service (GMS)**, ingesting enterprise metadata, evaluating real-time schema health scores $H(S)$, detecting PII compliance risks, and serving context-aware API endpoints for AI agents.

---

## 📐 System Architecture

```
                                ┌───────────────────────────────────────────────┐
                                │          ENTERPRISE DATA PLATFORMS            │
                                │   PostgreSQL  │  Snowflake  │  BigQuery       │
                                └──────────────────────┬────────────────────────┘
                                                       │
                                                       ▼
                                ┌───────────────────────────────────────────────┐
                                │     DATAHUB GENERALIZED METADATA SERVICE      │
                                │     (URN Entities: DATASET, AI_MODEL)         │
                                └──────────────────────┬────────────────────────┘
                                                       │
                                                       ▼
 ┌─────────────────────────────────────────────────────────────────────────────────────────────────────────┐
 │                                           DATAHUB NEXUS AI                                              │
 │                                                                                                         │
 │   ┌──────────────────────────┐   ┌──────────────────────────┐   ┌───────────────────────────────────┐   │
 │   │  Metadata Health Score   │   │   Autonomous PII Scan    │   │      Data Lineage Provenance      │   │
 │   │   H(S) Formula Engine    │   │  Regex & Entropy Masker  │   │     Source -> Hub -> AI Agent     │   │
 │   └──────────────────────────┘   └──────────────────────────┘   └───────────────────────────────────┘   │
 │                                                                                                         │
 └─────────────────────────────────────────────────────┬───────────────────────────────────────────────────┘
                                                       │
                                                       ▼
                                ┌───────────────────────────────────────────────┐
                                │        AUTONOMOUS PRODUCTION AI AGENTS        │
                                │    LangChain │ AutoGen │ CrewAI │ LlamaIndex   │
                                └───────────────────────────────────────────────┘
```

---

## 🧮 Mathematical Health & Governance Formulation

DataHub Nexus AI computes a real-time **Metadata Health Score** $H(S)$ for any given schema $S$ containing $N$ attributes using the following rigorous formulation:

$$H(S) = \frac{1}{N} \sum_{i=1}^{N} \left( w_1 \cdot C_i + w_2 \cdot (1 - P_i) + w_3 \cdot L_i \right) \times 100\%$$

Where:
- $C_i \in \{0, 1\}$: Column metadata completeness factor (presence of type annotations, primary keys, and description).
- $P_i \in \{0, 1\}$: PII risk flag ($1$ if unmasked sensitive attribute detected, $0$ if sanitized).
- $L_i \in \{0, 1\}$: Cryptographic lineage verification status ($1$ if upstream data provenance verified via DataHub).
- $w_1 = 0.40, w_2 = 0.40, w_3 = 0.20$: Governance weights balancing schema integrity, privacy, and traceability.

---

## 🔥 Key Innovations & Features

### 1. 📊 Enterprise Metadata & Context Explorer
- Real-time indexing of DataHub URNs (`urn:li:dataset:(...)`, `urn:li:corpuser:...`).
- Dynamic search filter & instant JSON schema exporter.
- Live **DataHub MetadataChangeProposal (MCP)** telemetry event stream.
- 1-click synthetic schema ingestion generator.

### 2. 🛡️ Autonomous PII Security Scanner
- Automated regex & entropy scanner detecting sensitive attributes (Emails, Credit Cards, SSNs, IP addresses).
- 1-click compliance masking (`[REDACTED_EMAIL]`, `[HASH_SHA256]`).

### 3. 🕸️ Cryptographic Data Lineage Graph
- End-to-end visual provenance map tracing data lifecycle:
  `PostgreSQL Core` $\rightarrow$ `dbt Transformations` $\rightarrow$ `DataHub GMS Engine` $\rightarrow$ `AI Consumer Agent`.

### 4. 🤖 Context-Aware AI Copilot Console
- Interactive AI chat interface allowing developers and governance teams to audit schema rules, query lineage, and generate compliant SQL prompts.

---

## 🛠️ Tech Stack & Dependencies

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5.6.3 + React 19
- **Styling**: Tailwind CSS + Lucide Icons + Framer Motion
- **APIs**: DataHub REST & JSON-RPC Gateway (`/api/datahub/schema`, `/api/datahub/lineage`, `/api/datahub/scan`)

---

## 💻 Local Development Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Webghost01-NG/datahub-nexus.git
   cd datahub-nexus
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:3000`.

---

## 📜 License

Distributed under the MIT License. Built for the **Build with DataHub Hackathon**.
