// Projects API Route with Auth & Validation
// Purpose: CRUD operations for projects with proper authentication and validation
// Effect: Secure API endpoints for project management
// Decision: Use Firebase Admin for auth verification, zod for validation

import { NextRequest, NextResponse } from 'next/server';
import { verifyIdToken } from '@/lib/firebase-admin';
import { getUserProjects, createNewProject } from '@/lib/dataconnect';
import { projectSchema } from '@/lib/validations';
import { handleApiError } from '@/lib/error-handler';

// GET /api/projects - List user's projects
export async function GET(req: NextRequest) {
  try {
    // Verify auth token
    const authHeader = req.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.replace('Bearer ', '');
    const decodedToken = await verifyIdToken(token);
    if (!decodedToken) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    // Fetch user's projects
    const projects = await getUserProjects(50, 0);
    const userProjects = projects.filter(p => p.user_id === decodedToken.uid);

    return NextResponse.json({ projects: userProjects });
  } catch (error: any) {
    const appError = handleApiError(error);
    return NextResponse.json(
      { error: appError.message },
      { status: appError.statusCode || 500 }
    );
  }
}

// POST /api/projects - Create new project
export async function POST(req: NextRequest) {
  try {
    // Verify auth token
    const authHeader = req.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.replace('Bearer ', '');
    const decodedToken = await verifyIdToken(token);
    if (!decodedToken) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    // Validate request body
    const body = await req.json();
    const validated = projectSchema.parse(body);

    // Create project
    const project = await createNewProject(
      validated.name,
      validated.description,
      validated.requirements,
      decodedToken.uid
    );

    return NextResponse.json({ project }, { status: 201 });
  } catch (error: any) {
    // Handle validation errors
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      );
    }

    const appError = handleApiError(error);
    return NextResponse.json(
      { error: appError.message },
      { status: appError.statusCode || 500 }
    );
  }
}
