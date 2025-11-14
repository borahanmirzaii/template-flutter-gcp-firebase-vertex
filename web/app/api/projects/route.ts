// Projects API Route with Auth & Validation
// Purpose: CRUD operations for projects with proper authentication and validation
// Effect: Secure API endpoints for project management
// Decision: Use Firebase Admin for auth verification, zod for validation

import { NextRequest, NextResponse } from 'next/server';
import { getAdminFirestore } from '@/lib/firebase-admin';
import { requireAuth } from '@/lib/auth-server';
import { z } from 'zod';

const db = getAdminFirestore();

const CreateProjectSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  userInput: z.string().min(10),
});

// GET /api/projects - List user's projects
export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth(req);

    // Query projects for this user
    const projectsSnapshot = await db
      .collection('projects')
      .where('userId', '==', user.uid)
      .orderBy('createdAt', 'desc')
      .limit(50)
      .get();

    const projects = projectsSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate(),
      updatedAt: doc.data().updatedAt?.toDate(),
    }));

    return NextResponse.json({
      success: true,
      projects,
      count: projects.length,
    });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.error('Get projects error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/projects - Create new project
export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth(req);

    const body = await req.json();
    const validated = CreateProjectSchema.parse(body);

    // Create project in Firestore
    const projectRef = db.collection('projects').doc();
    await projectRef.set({
      userId: user.uid,
      name: validated.name,
      description: validated.description || '',
      userInput: validated.userInput,
      status: 'draft',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      projectId: projectRef.id,
      message: 'Project created successfully',
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      );
    }

    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.error('Create project error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
