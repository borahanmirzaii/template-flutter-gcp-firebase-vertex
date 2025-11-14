import { NextRequest, NextResponse } from 'next/server';
import { getAdminFirestore } from '@/lib/firebase-admin';
import { requireAuth, verifyResourceOwnership } from '@/lib/auth-server';
import { z } from 'zod';

const db = getAdminFirestore();

const UpdateProjectSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  description: z.string().max(500).optional(),
  userInput: z.string().min(10).optional(),
});

/**
 * GET /api/projects/[id]
 * Get project details
 */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: projectId } = await params;
  try {
    const user = await requireAuth(req);

    const projectDoc = await db.collection('projects').doc(projectId).get();

    if (!projectDoc.exists) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    const projectData = projectDoc.data()!;

    // Verify ownership
    if (projectData.userId !== user.uid) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    return NextResponse.json({
      success: true,
      project: {
        id: projectDoc.id,
        ...projectData,
        createdAt: projectData.createdAt?.toDate(),
        updatedAt: projectData.updatedAt?.toDate(),
        startedAt: projectData.startedAt?.toDate(),
        completedAt: projectData.completedAt?.toDate(),
      },
    });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.error('Get project error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/projects/[id]
 * Update project
 */
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: projectId } = await params;
  try {
    const user = await requireAuth(req);

    // Verify project exists and user owns it
    const projectDoc = await db.collection('projects').doc(projectId).get();

    if (!projectDoc.exists) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    const projectData = projectDoc.data()!;

    if (projectData.userId !== user.uid) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Only allow updates to draft projects
    if (projectData.status !== 'draft') {
      return NextResponse.json(
        { error: 'Cannot update project that is not in draft status' },
        { status: 400 }
      );
    }

    // Validate and parse request body
    const body = await req.json();
    const validated = UpdateProjectSchema.parse(body);

    // Update project
    const updates: any = {
      updatedAt: new Date(),
    };

    if (validated.name !== undefined) updates.name = validated.name;
    if (validated.description !== undefined) updates.description = validated.description;
    if (validated.userInput !== undefined) updates.userInput = validated.userInput;

    await db.collection('projects').doc(projectId).update(updates);

    // Fetch updated project
    const updatedDoc = await db.collection('projects').doc(projectId).get();

    return NextResponse.json({
      success: true,
      project: {
        id: updatedDoc.id,
        ...updatedDoc.data(),
        createdAt: updatedDoc.data()?.createdAt?.toDate(),
        updatedAt: updatedDoc.data()?.updatedAt?.toDate(),
      },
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

    console.error('Update project error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/projects/[id]
 * Delete project
 */
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: projectId } = await params;
  try {
    const user = await requireAuth(req);

    // Verify project exists and user owns it
    const projectDoc = await db.collection('projects').doc(projectId).get();

    if (!projectDoc.exists) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    const projectData = projectDoc.data()!;

    if (projectData.userId !== user.uid) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Only allow deletion of draft or failed projects
    if (projectData.status !== 'draft' && projectData.status !== 'failed') {
      return NextResponse.json(
        { error: 'Cannot delete project that is in progress or completed' },
        { status: 400 }
      );
    }

    // Delete project
    await db.collection('projects').doc(projectId).delete();

    // Optionally delete associated files
    const filesSnapshot = await db
      .collection('generated_files')
      .where('projectId', '==', projectId)
      .get();

    const batch = db.batch();
    filesSnapshot.docs.forEach((doc) => {
      batch.delete(doc.ref);
    });
    await batch.commit();

    return NextResponse.json({
      success: true,
      message: 'Project deleted successfully',
    });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.error('Delete project error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
