import { NextRequest, NextResponse } from 'next/server';
import { getFunctions } from 'firebase-admin/functions';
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

    // Call Cloud Function to get build status
    const functions = getFunctions();
    const getProjectStatus = functions.httpsCallable('getProjectStatus');

    let projectStatusData: any;
    try {
      const statusResult = await getProjectStatus({
        projectId,
        userId: user.uid,
      });
      projectStatusData = statusResult.data;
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
      const getBuildDownloadUrl = functions.httpsCallable('getBuildDownloadUrl');

      try {
        const downloadResult = await getBuildDownloadUrl({
          projectId,
          buildId,
          userId: user.uid,
        });

        return NextResponse.json({
          success: true,
          buildId,
          projectId,
          status: projectStatusData.status,
          buildStatus: projectStatusData.buildStatus,
          downloadUrl: downloadResult.data.downloadUrl,
          expiresAt: downloadResult.data.expiresAt,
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

