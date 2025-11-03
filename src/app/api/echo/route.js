import { NextResponse } from 'next/server';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export function GET() {
  return NextResponse.json({
    message: 'POST JSON to this endpoint and it will echo the payload.',
    exampleCurl: "curl -X POST https://<your-app>.vercel.app/api/echo -H 'Content-Type: application/json' -d '{\"hello\":\"world\"}'"
  }, { headers: CORS_HEADERS });
}

export async function POST(request) {
  try {
    const body = await request.json(); // Web Request API JSON parsing
    return NextResponse.json({
      receivedAt: new Date().toISOString(),
      payload: body
    }, { headers: CORS_HEADERS });
  } catch (err) {
    return NextResponse.json({ error: 'Invalid JSON', details: String(err) }, { status: 400, headers: CORS_HEADERS });
  }
}
