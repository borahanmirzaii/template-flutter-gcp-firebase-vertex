import { NextRequest, NextResponse } from 'next/server';
import { getAdminFirestore } from '@/lib/firebase-admin';
import { requireAuth } from '@/lib/auth-server';

const db = getAdminFirestore();

// GET /api/projects - List user's projects
export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth(req);

    const projectsSnapshot = await db
      .collection('projects')
      .where('userId', '==', user.uid)
      .orderBy('createdAt', 'desc')
      .limit(50)
      .get();

    const projects = projectsSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return NextResponse.json({ projects });
  } catch (error: any) {
    console.error('Get projects error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/projects - Create new project
export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth(req);

    const { name, description } = await req.json();

    const projectRef = db.collection('projects').doc();
    await projectRef.set({
      userId: user.uid,
      name,
      description,
      status: 'draft',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return NextResponse.json({
      id: projectRef.id,
      name,
      description,
      status: 'draft',
    });
  } catch (error: any) {
    console.error('Create project error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

