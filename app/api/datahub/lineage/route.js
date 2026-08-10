import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    nodes: [
      { id: "node-1", label: "PostgreSQL Production Core", type: "SOURCE_DB", status: "HEALTHY" },
      { id: "node-2", label: "public.users (Dataset)", type: "ENTITY", status: "PII_FLAGGED" },
      { id: "node-3", label: "analytics.orders_fact (Warehouse)", type: "ENTITY", status: "HEALTHY" },
      { id: "node-4", label: "DataHub Nexus AI Engine", type: "GOVERNANCE_GATEWAY", status: "ACTIVE" },
      { id: "node-5", label: "Production Rebalance AI Agent", type: "CONSUMER_AGENT", status: "COMPLIANT" }
    ],
    edges: [
      { source: "node-1", target: "node-2", label: "CDC Sync" },
      { source: "node-2", target: "node-3", label: "dbt Transformation" },
      { source: "node-3", target: "node-4", label: "Metadata Context Query" },
      { source: "node-4", target: "node-5", label: "Governed Schema Injection" }
    ]
  });
}
