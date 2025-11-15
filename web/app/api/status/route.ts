import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth-server';
import { getAdminFirestore } from '@/lib/firebase-admin';

// GET /api/status?projectId=xxx - Get project build status
export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth(req);

    const { searchParams } = new URL(req.url);
    const projectId = searchParams.get('projectId');

    if (!projectId) {
      return NextResponse.json({ error: 'Missing projectId parameter' }, { status: 400 });
    }

    // TODO: Implement direct Cloud Build API status check
    // For now, return mock status
    const db = getAdminFirestore();
    const projectDoc = await db.collection('projects').doc(projectId).get();

    if (!projectDoc.exists || projectDoc.data()?.userId !== user.uid) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json({
      status: projectDoc.data()?.status || 'pending',
      message: 'Status check not yet fully implemented'
    });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.error('Status API error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

