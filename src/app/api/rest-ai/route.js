// app/api/generate/route.ts
const WORKER_URL = process.env.NEXT_PUBLIC_WORKER_URL || 'https://text-gen.divyanshpal300.workers.dev/';

// Replace the existing POST function with the new one
export async function POST(request, env) {
    // Only allow POST requests
    if (request.method !== 'POST') {
      return new Response('Method not allowed', { status: 405 });
    }

    try {
      // Parse the incoming request body
      const body = await request.json();
      const { prompt, params = {} } = body;

      if (!prompt) {
        return new Response('Prompt is required', { status: 400 });
      }

      // Function to format params into a string
      const formatParams = (params) => {
        return Object.entries(params)
          .map(([key, value]) => `${key}: ${value}`)
          .join('\n');
      };

      // Combine prompt with formatted parameters
      const formattedPrompt = `${prompt}\n\nParameters:\n${formatParams(params)}`;

      // Process the text using the AI model
      const response = await env.AI.run('@cf/meta/llama-3-8b-instruct', {
        prompt: formattedPrompt
      });

      // Return the processed result
      return new Response(JSON.stringify({
        originalPrompt: prompt,
        params,
        formattedPrompt,
        result: response
      }), {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        }
      });

    } catch (error) {
      return new Response(JSON.stringify({
        error: 'Failed to process prompt',
        details: error.message
      }), { 
        status: 500,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        }
      });
    }
  }