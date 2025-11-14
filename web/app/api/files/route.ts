import { NextRequest, NextResponse } from 'next/server';
import { getFirestore } from 'firebase-admin/firestore';
import { initializeApp, getApps } from 'firebase-admin/app';

if (!getApps().length) {
  initializeApp();
}

const db = getFirestore();

// GET /api/files?projectId=xxx - List files for a project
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

    // Verify project belongs to user
    const projectDoc = await db.collection('projects').doc(projectId).get();
    if (!projectDoc.exists) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    const projectData = projectDoc.data()!;
    if (projectData.userId !== userId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Get files for project
    const filesSnapshot = await db
      .collection('generated_files')
      .where('projectId', '==', projectId)
      .orderBy('path')
      .get();

    const files = filesSnapshot.docs.map((doc) => ({
      id: doc.id,
      path: doc.data().path,
      language: doc.data().language,
      createdAt: doc.data().createdAt?.toDate(),
    }));

    return NextResponse.json({ files });
  } catch (error: any) {
    console.error('Get files error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// GET /api/files/[fileId] - Get specific file content
export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id');
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { fileId } = await req.json();

    if (!fileId) {
      return NextResponse.json({ error: 'Missing fileId' }, { status: 400 });
    }

    const fileDoc = await db.collection('generated_files').doc(fileId).get();

    if (!fileDoc.exists) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 });
    }

    const fileData = fileDoc.data()!;

    // Verify file belongs to user's project
    const projectDoc = await db.collection('projects').doc(fileData.projectId).get();
    if (!projectDoc.exists || projectDoc.data()!.userId !== userId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    return NextResponse.json({
      id: fileDoc.id,
      path: fileData.path,
      content: fileData.content,
      language: fileData.language,
      createdAt: fileData.createdAt?.toDate(),
    });
  } catch (error: any) {
    console.error('Get file error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

