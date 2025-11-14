import { NextRequest, NextResponse } from 'next/server';
import { getFunctions } from 'firebase-admin/functions';
import { initializeApp, getApps } from 'firebase-admin/app';

if (!getApps().length) {
  initializeApp();
}

// GET /api/status?projectId=xxx - Get project build status
export async function GET(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const projectId = searchParams.get('projectId');

    if (!projectId) {
      return NextResponse.json({ error: 'Missing projectId parameter' }, { status: 400 });
    }

    // Call Cloud Function to get status
    const functions = getFunctions();
    const getProjectStatus = functions.httpsCallable('getProjectStatus');

    const result = await getProjectStatus({
      projectId,
      userId,
    });

    return NextResponse.json(result.data);
  } catch (error: any) {
    console.error('Status API error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

