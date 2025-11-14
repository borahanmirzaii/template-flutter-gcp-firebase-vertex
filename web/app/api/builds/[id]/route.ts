import { NextRequest, NextResponse } from 'next/server';
import { getFunctions } from 'firebase-admin/functions';
import { initializeApp, getApps } from 'firebase-admin/app';
import { requireAuth } from '@/lib/auth-server';

if (!getApps().length) {
  initializeApp();
}

// GET /api/builds/[id] - Get build status and download URL
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth(req);
    const buildId = params.id;

    // Get projectId from query params
    const { searchParams } = new URL(req.url);
    const projectId = searchParams.get('projectId');

    if (!projectId) {
      return NextResponse.json(
        { error: 'Missing projectId parameter' },
        { status: 400 }
      );
    }

    // Call Cloud Function to get build status
    const functions = getFunctions();
    const getProjectStatus = functions.httpsCallable('getProjectStatus');

    const statusResult = await getProjectStatus({
      projectId,
      userId: user.uid,
    });

    const projectData = statusResult.data;

    // If build is complete, get download URL
    if (projectData.buildStatus === 'SUCCESS' && projectData.buildId === buildId) {
      const getBuildDownloadUrl = functions.httpsCallable('getBuildDownloadUrl');

      try {
        const downloadResult = await getBuildDownloadUrl({
          projectId,
          buildId,
          userId: user.uid,
        });

        return NextResponse.json({
          buildId,
          projectId,
          status: projectData.status,
          buildStatus: projectData.buildStatus,
          downloadUrl: downloadResult.data.downloadUrl,
          expiresAt: downloadResult.data.expiresAt,
          buildLogs: projectData.buildLogs,
        });
      } catch (downloadError: any) {
        // Download URL might not be ready yet
        return NextResponse.json({
          buildId,
          projectId,
          status: projectData.status,
          buildStatus: projectData.buildStatus,
          buildLogs: projectData.buildLogs,
          downloadUrl: null,
          message: 'Download URL not yet available',
        });
      }
    }

    // Build not complete or not found
    return NextResponse.json({
      buildId,
      projectId,
      status: projectData.status,
      buildStatus: projectData.buildStatus || 'UNKNOWN',
      buildLogs: projectData.buildLogs,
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

