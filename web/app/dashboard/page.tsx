// Dashboard Page
// Purpose: Display user's projects and allow project creation
// Effect: Main entry point for authenticated users
// Decision: Use client-side data fetching with real-time updates

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { doc, onSnapshot, collection, query, where, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { getUserProjects } from '@/lib/dataconnect';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/loading';
import Link from 'next/link';
import type { Project } from '@/lib/types';

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
      return;
    }

    if (user) {
      loadProjects();
      setupRealtimeListener();
    }
  }, [user, authLoading, router]);

  async function loadProjects() {
    if (!user) return;
    
    try {
      const userProjects = await getUserProjects(20, 0);
      // Filter by user_id for now (until Data Connect filters are set up)
      const filteredProjects = userProjects.filter(p => p.user_id === user.uid);
      setProjects(filteredProjects);
      setLoading(false);
    } catch (error) {
      console.error('Failed to load projects:', error);
      setLoading(false);
    }
  }

  function setupRealtimeListener() {
    if (!user) return;

    // Listen to real-time project status updates from Firestore
    const projectsRef = collection(db, 'projects');
    const q = query(
      projectsRef,
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        snapshot.docChanges().forEach((change) => {
          if (change.type === 'added' || change.type === 'modified') {
            const projectData = { id: change.doc.id, ...change.doc.data() } as Project;
            setProjects((prev) => {
              const existing = prev.findIndex((p) => p.id === projectData.id);
              if (existing >= 0) {
                // Update existing project
                const updated = [...prev];
                updated[existing] = projectData;
                return updated;
              } else {
                // Add new project
                return [projectData, ...prev];
              }
            });
          } else if (change.type === 'removed') {
            setProjects((prev) => prev.filter((p) => p.id !== change.doc.id));
          }
        });
      },
      (error) => {
        console.error('Realtime listener error:', error);
      }
    );

    return () => unsubscribe();
  }

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'COMPLETED':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'GENERATING':
      case 'BUILDING':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'FAILED':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Projects</h1>
          <p className="text-muted-foreground mt-1">
            Create and manage your Flutter apps
          </p>
        </div>
        <Link href="/projects/new">
          <Button>Create New Project</Button>
        </Link>
      </div>

      {projects.length === 0 ? (
        <Card className="p-12 text-center">
          <h2 className="text-xl font-semibold mb-2">No projects yet</h2>
          <p className="text-muted-foreground mb-4">
            Get started by creating your first Flutter app
          </p>
          <Link href="/projects/new">
            <Button>Create Your First Project</Button>
          </Link>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`}>
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer h-full">
                <h3 className="font-semibold text-lg mb-2">{project.name}</h3>
                {project.description && (
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {project.description}
                  </p>
                )}
                <div className="flex items-center justify-between mt-4">
                  <span
                    className={`inline-block px-2 py-1 text-xs rounded ${getStatusColor(
                      project.status
                    )}`}
                  >
                    {project.status.replace('_', ' ')}
                  </span>
                  {(project.status === 'GENERATING' || project.status === 'BUILDING') && (
                    <div className="animate-pulse h-2 w-2 bg-blue-500 rounded-full"></div>
                  )}
                  <span className="text-xs text-muted-foreground">
                    {new Date(project.created_at).toLocaleDateString()}
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

