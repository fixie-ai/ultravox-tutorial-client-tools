import { NextResponse, NextRequest } from 'next/server';
import demoConfig from '@/app/demo-config';
import { CallConfig } from '@/lib/types';
import { checkCaller } from './check-caller';

// Models that the page's "model" query parameter can choose.
const allowedModels = ['ultravox-v0.7', 'ultravox-v0.6', 'ultravox-v0.6-gemma3-27b'];

// Starts a call with the settings in demo-config.ts. Take only the choices you want to offer
// from the request, never the whole call config.
export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const refusal = await checkCaller(body?.password);
  if (refusal) {
    return NextResponse.json({ error: refusal.error }, { status: refusal.status });
  }

  // Calls end after 10 minutes, unless demo-config.ts sets another limit.
  const callConfig: CallConfig = {
    ...demoConfig.callConfig,
    maxDuration: demoConfig.callConfig.maxDuration || '600s',
  };
  const model = body?.model;
  if (model !== undefined) {
    if (!allowedModels.includes(model)) {
      return NextResponse.json({ error: 'Unknown model.' }, { status: 400 });
    }
    callConfig.model = model;
  }

  try {
    const response = await fetch('https://api.ultravox.ai/api/calls', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': `${process.env.ULTRAVOX_API_KEY}`,
      },
      redirect: 'error', // A redirect would send the API key to another address.
      body: JSON.stringify(callConfig),
    });

    if (!response.ok) {
      throw new Error(`Ultravox API error: ${response.status}, ${await response.text()}`);
    }

    // The rest of the call, such as its system prompt, stays on the server.
    const { joinUrl } = await response.json();
    return NextResponse.json({ joinUrl });
  } catch (error) {
    console.error('Error creating call:', error);
    return NextResponse.json({ error: 'Could not start the call.' }, { status: 502 });
  }
}
