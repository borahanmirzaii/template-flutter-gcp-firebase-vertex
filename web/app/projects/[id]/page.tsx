// Project Detail Page
// Purpose: Display project details with chat, code editor, and preview tabs
// Effect: Main interface for users to interact with their projects
// Decision: Use tabs for different views (Chat, Code, Preview)

'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { getProjectById } from '@/lib/dataconnect';
import { ChatInterface } from '@/components/chat-interface';
import { CodeEditor } from '@/components/code-editor';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LoadingSpinner } from '@/components/loading';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Project } from '@/lib/types';

export default function ProjectPage() {
  const params = useParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const projectId = params.id as string;

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
      return;
    }

    if (user && projectId) {
      loadProject();
      setupRealtimeListener();
    }
  }, [user, authLoading, projectId, router]);

  async function loadProject() {
    try {
      const projectData = await getProjectById(projectId);
      setProject(projectData);
      setLoading(false);
    } catch (error: any) {
      console.error('Failed to load project:', error);
      setError(error.message || 'Failed to load project');
      setLoading(false);
    }
  }

  function setupRealtimeListener() {
    if (!user || !projectId) return;

    // Listen to real-time project updates
    const projectRef = doc(db, 'projects', projectId);
    const unsubscribe = onSnapshot(
      projectRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const projectData = { id: snapshot.id, ...snapshot.data() } as Project;
          setProject(projectData);
        }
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

  if (error || !project) {
    return (
      <div className="container mx-auto p-6">
        <Card className="p-12 text-center">
          <h2 className="text-xl font-semibold mb-2">Project not found</h2>
          <p className="text-muted-foreground mb-4">
            {error || 'The project you are looking for does not exist'}
          </p>
          <Button onClick={() => router.push('/dashboard')}>
            Back to Dashboard
          </Button>
        </Card>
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
    <div className="flex flex-col h-full">
      {/* Project Header */}
      <div className="border-b bg-background p-6">
        <div className="container mx-auto">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{project.name}</h1>
              {project.description && (
                <p className="text-muted-foreground mb-4">{project.description}</p>
              )}
              <div className="flex items-center gap-4">
                <span
                  className={`inline-block px-3 py-1 text-xs rounded-full font-medium ${getStatusColor(
                    project.status
                  )}`}
                >
                  {project.status.replace('_', ' ')}
                </span>
                {(project.status === 'GENERATING' || project.status === 'BUILDING') && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <LoadingSpinner size="sm" />
                    <span>Processing...</span>
                  </div>
                )}
              </div>
            </div>
            <Button variant="outline" onClick={() => router.push('/dashboard')}>
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex-1 overflow-hidden">
        <Tabs defaultValue="chat" className="h-full flex flex-col">
          <div className="border-b bg-background">
            <div className="container mx-auto">
              <TabsList>
                <TabsTrigger value="chat">Chat</TabsTrigger>
                <TabsTrigger value="code">Code</TabsTrigger>
                <TabsTrigger value="preview">Preview</TabsTrigger>
              </TabsList>
            </div>
          </div>

          <div className="flex-1 overflow-auto">
            <div className="container mx-auto p-6 h-full">
              <TabsContent value="chat" className="h-full mt-0">
                <div className="h-full">
                  <ChatInterface projectId={projectId} />
                </div>
              </TabsContent>

              <TabsContent value="code" className="h-full mt-0">
                <div className="h-full min-h-[600px]">
                  {project.files && project.files.length > 0 ? (
                    <CodeEditor
                      files={project.files.map((file) => ({
                        path: file.path,
                        content: file.content,
                        language: file.language || 'dart',
                      }))}
                    />
                  ) : (
                    <Card className="p-12 text-center">
                      <p className="text-muted-foreground">No code files generated yet</p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Start chatting to generate your Flutter app!
                      </p>
                    </Card>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="preview" className="h-full mt-0">
                <Card className="p-12 text-center">
                  <h3 className="text-lg font-semibold mb-2">Preview</h3>
                  <p className="text-muted-foreground">
                    App preview will be available once code generation is complete
                  </p>
                </Card>
              </TabsContent>
            </div>
          </div>
        </Tabs>
      </div>
    </div>
  );
}

