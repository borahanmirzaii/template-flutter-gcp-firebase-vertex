import { NextRequest, NextResponse } from 'next/server';
import { getAdminFirestore } from '@/lib/firebase-admin';
import { requireAuth } from '@/lib/auth-server';

// GET /api/builds/[id] - Get build status and download URL
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: buildId } = await params;
  try {
    const user = await requireAuth(req);

    // Get projectId from query params
    const { searchParams } = new URL(req.url);
    const projectId = searchParams.get('projectId');

    if (!projectId) {
      return NextResponse.json(
        { error: 'Missing projectId parameter' },
        { status: 400 }
      );
    }

    // Verify project exists and user owns it
    const db = getAdminFirestore();
    const projectDoc = await db.collection('projects').doc(projectId).get();

    if (!projectDoc.exists) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    const projectData = projectDoc.data()!;

    if (projectData.userId !== user.uid) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // TODO: Implement Cloud Build status check directly
    // For now, return mock status to enable build
    let projectStatusData: any;
    try {
      // Temporarily stubbed - implement direct Cloud Build API call
      projectStatusData = {
        status: 'pending',
        message: 'Build status check not yet implemented'
      };
    } catch (error: any) {
      // If Cloud Function fails, use Firestore data
      projectStatusData = {
        status: projectData.status,
        buildStatus: projectData.buildStatus || 'UNKNOWN',
        buildId: projectData.buildId,
      };
    }

    // If build is complete, get download URL
    if (projectStatusData.buildStatus === 'SUCCESS' && projectStatusData.buildId === buildId) {
      // TODO: Implement direct Cloud Build download URL generation
      try {
        // Temporarily stubbed
        const downloadUrl = '';
        const expiresAt = new Date(Date.now() + 3600000).toISOString();

        return NextResponse.json({
          success: true,
          buildId,
          projectId,
          status: projectStatusData.status,
          buildStatus: projectStatusData.buildStatus,
          downloadUrl,
          expiresAt,
          buildLogs: projectStatusData.buildLogs,
        });
      } catch (downloadError: any) {
        // Download URL might not be ready yet
        return NextResponse.json({
          success: true,
          buildId,
          projectId,
          status: projectStatusData.status,
          buildStatus: projectStatusData.buildStatus,
          buildLogs: projectStatusData.buildLogs,
          downloadUrl: null,
          message: 'Download URL not yet available',
        });
      }
    }

    // Build not complete or not found
    return NextResponse.json({
      success: true,
      buildId,
      projectId,
      status: projectStatusData.status,
      buildStatus: projectStatusData.buildStatus || 'UNKNOWN',
      buildLogs: projectStatusData.buildLogs,
      downloadUrl: null,
    });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Get build error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

