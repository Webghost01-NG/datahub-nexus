# 📊 DataHub Nexus AI
> **Autonomous Metadata Context, Data Lineage & PII Security Engine for Production AI Agents, integrated with DataHub.**

Built for the **Build with DataHub Hackathon**.

---

## 🌟 Overview

As enterprise adoption of LLMs and autonomous AI agents explodes, developers face a critical risk: **AI agents operating without real-time metadata context hallucinate, break database schemas, and inadvertently expose PII (Personally Identifiable Information).**

**DataHub Nexus AI** solves this by serving as an autonomous metadata intelligence gateway. It ingests enterprise metadata (PostgreSQL, Snowflake, BigQuery), auto-detects PII compliance risks, renders data lineage graphs, and provides context-aware API endpoints for AI agents.

---

## 🚀 Key Features

1. **📊 Metadata Context Explorer**: Ingests enterprise entities and calculates real-time mathematical health scores $H(S)$ for schemas.
2. **🛡️ Autonomous PII Security Scanner**: Automatically detects sensitive attributes (Emails, SSNs, Credit Cards) and enforces 1-click compliance masking.
3. **🕸️ Cryptographic Data Lineage Graph**: Visualizes data provenance flow from source database engines all the way to consuming AI models.
4. **🤖 Context-Aware AI Copilot Console**: Live AI assistant that resolves schema queries and audits governance rules in real-time.

---

## 🧮 Mathematical Compliance & Health Scoring Model

DataHub Nexus AI computes a real-time **Metadata Health Score** $H(S)$ for any given schema $S$ containing $N$ attributes using the following formula:

$$H(S) = \frac{1}{N} \sum_{i=1}^{N} \left( w_1 \cdot C_i + w_2 \cdot (1 - P_i) + w_3 \cdot L_i \right) \times 100\%$$

Where:
- $C_i \in \{0, 1\}$ represents **Column Metadata Completeness**.
- $P_i \in \{0, 1\}$ represents **PII Exposure Risk**.
- $L_i \in \{0, 1\}$ represents **Lineage Provenance Verification**.
- $w_1 = 0.40, w_2 = 0.40, w_3 = 0.20$ are relative governance weights.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI & Styling**: React, Tailwind CSS, Framer Motion, Lucide Icons
- **Metadata REST & JSON-RPC APIs**: Next.js API Routes (`/api/datahub/schema`, `/api/datahub/lineage`, `/api/datahub/scan`)
- **Deployment**: Vercel Production Edge Network
