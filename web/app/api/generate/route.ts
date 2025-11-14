import { NextRequest, NextResponse } from 'next/server';
import { getFunctions } from 'firebase-admin/functions';
import { initializeApp, getApps } from 'firebase-admin/app';

if (!getApps().length) {
  initializeApp();
}

export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { projectId, userInput } = await req.json();

    if (!projectId || !userInput) {
      return NextResponse.json(
        { error: 'Missing required fields: projectId, userInput' },
        { status: 400 }
      );
    }

    // Call Cloud Function to start generation
    const functions = getFunctions();
    const generateApp = functions.httpsCallable('generateApp');

    const result = await generateApp({
      projectId,
      userInput,
      userId,
    });

    return NextResponse.json(result.data);
  } catch (error: any) {
    console.error('Generate API error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

