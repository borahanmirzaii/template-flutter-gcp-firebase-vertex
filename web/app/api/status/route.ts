import { NextRequest, NextResponse } from 'next/server';
import { getFunctions } from 'firebase-admin/functions';
import { requireAuth } from '@/lib/auth-server';

// GET /api/status?projectId=xxx - Get project build status
export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth(req);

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
      userId: user.uid,
    });

    return NextResponse.json(result.data);
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.error('Status API error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

