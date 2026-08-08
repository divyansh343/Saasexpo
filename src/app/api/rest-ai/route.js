export const dynamic = 'force-dynamic';

export async function POST(request) {
  const { prompt } = await request.json();

  // Your Cloudflare API details
  const ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID;
  const API_TOKEN = process.env.CLOUDFLARE_API_TOKEN;

  try {
    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/ai/run/@cf/meta/llama-3.1-8b-instruct`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${API_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          // frequency_penalty: 0,
          // lora: "string",
          // max_tokens: 256,
          // presence_penalty: 0,
          // raw: false,
          // repetition_penalty: 0,
          // seed: 1,
          // stream: false,
          // temperature: 0.6,
          // top_k: 1,
          // top_p: 0
        }),
      }
    );

    const data = await response.json();
    if (!data.success) {
      return new Response(JSON.stringify({ error: data.errors }), { status: 400 });
    }

    return new Response(JSON.stringify({ result: data.result.response }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to connect to Cloudflare AI' }), { status: 500 });
  }
}

export function GET(request) {
  return new Response(JSON.stringify({ error: 'GET requests are not allowed' }), { status: 405 });
}

export function PUT(request) {
  return new Response(JSON.stringify({ error: 'PUT requests are not allowed' }), { status: 405 });
}

export function DELETE(request) {
  return new Response(JSON.stringify({ error: 'DELETE requests are not allowed' }), { status: 405 });
}
