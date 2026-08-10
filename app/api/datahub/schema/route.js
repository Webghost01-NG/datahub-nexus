import { NextResponse } from 'next/server';

const mockSchemas = [
  {
    id: "table-users",
    name: "public.users",
    database: "PostgreSQL Production Core",
    owner: "urn:li:corpuser:data-eng",
    entityType: "DATASET",
    healthScore: 92,
    rowCount: 1420500,
    piiRiskLevel: "MEDIUM_RISK",
    urn: "urn:li:dataset:(urn:li:dataPlatform:postgres,public.users,PROD)",
    columns: [
      { name: "id", type: "UUID", isPrimary: true, pii: false, description: "Unique identifier for account" },
      { name: "email", type: "VARCHAR(255)", isPrimary: false, pii: true, mask: "HASH_SHA256", description: "User email address" },
      { name: "created_at", type: "TIMESTAMP", isPrimary: false, pii: false, description: "Account creation timestamp" },
      { name: "credit_card_hash", type: "VARCHAR(64)", isPrimary: false, pii: true, mask: "REDACT_FULL", description: "Encrypted payment token" }
    ]
  },
  {
    id: "table-orders",
    name: "analytics.orders_fact",
    database: "Snowflake Enterprise Warehouse",
    owner: "urn:li:corpuser:analytics-team",
    entityType: "DATASET",
    healthScore: 98,
    rowCount: 8940000,
    piiRiskLevel: "SAFE",
    urn: "urn:li:dataset:(urn:li:dataPlatform:snowflake,analytics.orders_fact,PROD)",
    columns: [
      { name: "order_id", type: "BIGINT", isPrimary: true, pii: false, description: "Order transaction ID" },
      { name: "user_id", type: "UUID", isPrimary: false, pii: false, description: "Foreign key referencing users table" },
      { name: "amount_usd", type: "DECIMAL(18,2)", isPrimary: false, pii: false, description: "Total order value in USD" },
      { name: "status", type: "VARCHAR(32)", isPrimary: false, pii: false, description: "Order processing status" }
    ]
  },
  {
    id: "table-agent-logs",
    name: "ai_ops.agent_execution_traces",
    database: "BigQuery AI Intelligence",
    owner: "urn:li:corpuser:ai-governance",
    entityType: "AI_MODEL",
    healthScore: 88,
    rowCount: 345000,
    piiRiskLevel: "GOVERNANCE_AUDITED",
    urn: "urn:li:dataset:(urn:li:dataPlatform:bigquery,ai_ops.agent_execution_traces,PROD)",
    columns: [
      { name: "trace_id", type: "STRING", isPrimary: true, pii: false, description: "Unique LLM execution trace ID" },
      { name: "prompt_hash", type: "STRING", isPrimary: false, pii: false, description: "SHA-256 hash of input prompt" },
      { name: "response_tokens", type: "INTEGER", isPrimary: false, pii: false, description: "Output token count" },
      { name: "datahub_lineage_verified", type: "BOOLEAN", isPrimary: false, pii: false, description: "DataHub metadata context verified flag" }
    ]
  }
];

export async function GET() {
  return NextResponse.json({
    success: true,
    platform: "DataHub Generalized Metadata Service (GMS) v0.12.0",
    totalDatasets: mockSchemas.length,
    schemas: mockSchemas
  });
}
