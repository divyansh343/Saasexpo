// app/api/generate/route.ts
export const dynamic = 'force-dynamic';
const WORKER_URL = process.env.NEXT_PUBLIC_WORKER_URL || 'https://text-gen.divyanshpal300.workers.dev/';

export async function POST(request) {
  try {
    const body = await request.json();

    const response = await fetch(WORKER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return Response.json(data);
  } catch (error) {
    return Response.json({ error: 'Failed to generate text' }, { status: 500 });
  }
}