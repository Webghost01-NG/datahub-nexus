import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const body = await req.json();
    const inputQuery = body.query || body.inputQuery || "";

    if (!inputQuery.trim()) {
      return NextResponse.json({
        success: false,
        error: "Query payload cannot be empty."
      }, { status: 400 });
    }

    // Syntax validation check
    const singleQuotes = (inputQuery.match(/'/g) || []).length;
    const doubleQuotes = (inputQuery.match(/"/g) || []).length;
    const isSyntaxMalformed = singleQuotes % 2 !== 0 || doubleQuotes % 2 !== 0;

    const piiPatterns = [
      { type: "EMAIL", regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, replacement: "[REDACTED_EMAIL]", maskType: "SHA256_HASH" },
      { type: "CREDIT_CARD", regex: /\b(?:\d[ -]*?){13,16}\b/g, replacement: "[REDACTED_CARD_NUMBER]", maskType: "TOKENIZED" },
      { type: "SSN", regex: /\b\d{3}-\d{2}-\d{4}\b/g, replacement: "[REDACTED_SSN]", maskType: "FULL_MASK" },
      { type: "IP_ADDRESS", regex: /\b(?:[0-9]{1,3}\.){3}[0-9]{1,3}\b/g, replacement: "[REDACTED_IP_ORIGIN]", maskType: "SUBNET_REDACT" }
    ];

    let sanitizedQuery = inputQuery;
    let detectedAttributes = [];

    piiPatterns.forEach(pattern => {
      const matches = inputQuery.match(pattern.regex);
      if (matches && matches.length > 0) {
        detectedAttributes.push({
          type: pattern.type,
          count: matches.length,
          maskType: pattern.maskType
        });
        sanitizedQuery = sanitizedQuery.replace(pattern.regex, pattern.replacement);
      }
    });

    // Also check for column name keywords if raw values aren't formatted as emails/cards
    const sensitiveColumns = [
      { type: "CREDIT_CARD_HASH", regex: /\b(credit_card_hash|card_number|card_hash)\s*=\s*'([^']+)'/gi },
      { type: "EMAIL_ATTRIBUTE", regex: /\b(email|user_email|customer_email)\s*=\s*'([^']+)'/gi }
    ];

    sensitiveColumns.forEach(col => {
      if (col.regex.test(inputQuery) && !detectedAttributes.some(a => a.type.includes(col.type))) {
        detectedAttributes.push({
          type: col.type,
          count: 1,
          maskType: "SHA256_HASH"
        });
      }
    });

    const piiDetected = detectedAttributes.length > 0 || isSyntaxMalformed;
    const healthScore = isSyntaxMalformed ? 40 : Math.max(50, 100 - (detectedAttributes.length * 20));

    return NextResponse.json({
      success: true,
      piiDetected: piiDetected,
      isSyntaxMalformed: isSyntaxMalformed,
      syntaxErrorMsg: isSyntaxMalformed ? "Malformed query: Unclosed string quote encountered in payload." : null,
      detectedAttributes: detectedAttributes,
      sanitizedQuery: sanitizedQuery,
      healthScore: healthScore,
      governanceStatus: isSyntaxMalformed ? "SYNTAX_REJECTED" : (piiDetected ? "PII_MASKED_AND_CLEARED" : "COMPLIANT")
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
