import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const body = await req.json();
    const { inputQuery = "" } = body;

    const piiPatterns = [
      { type: "EMAIL", regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, replacement: "[REDACTED_EMAIL]" },
      { type: "CREDIT_CARD", regex: /\b(?:\d[ -]*?){13,16}\b/g, replacement: "[REDACTED_CARD_NUMBER]" },
      { type: "SSN", regex: /\b\d{3}-\d{2}-\d{4}\b/g, replacement: "[REDACTED_SSN]" }
    ];

    let sanitizedQuery = inputQuery;
    let detectedRisks = [];

    piiPatterns.forEach(pattern => {
      const matches = inputQuery.match(pattern.regex);
      if (matches && matches.length > 0) {
        detectedRisks.push({
          riskType: pattern.type,
          matchesCount: matches.length,
          action: "AUTOMATIC_PII_MASKING"
        });
        sanitizedQuery = sanitizedQuery.replace(pattern.regex, pattern.replacement);
      }
    });

    const healthScore = Math.max(50, 100 - (detectedRisks.length * 20));

    return NextResponse.json({
      success: true,
      originalLength: inputQuery.length,
      sanitizedLength: sanitizedQuery.length,
      isPIIDetected: detectedRisks.length > 0,
      detectedRisks: detectedRisks,
      sanitizedQuery: sanitizedQuery,
      healthScore: healthScore,
      governanceStatus: detectedRisks.length > 0 ? "PII_MASKED_AND_CLEARED" : "COMPLIANT"
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
