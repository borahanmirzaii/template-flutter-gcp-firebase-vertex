// Type Definitions
// Purpose: Shared TypeScript types across the application
// Effect: Type safety and consistency across components
// Decision: Centralize type definitions for easier maintenance

export interface Project {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  status: 'INITIALIZING' | 'GENERATING' | 'BUILDING' | 'COMPLETED' | 'FAILED' | 'DRAFT';
  blueprint?: Record<string, any>;
  requirements?: Record<string, any>;
  created_at: string;
  updated_at: string;
  files?: GeneratedFile[];
}

export interface GeneratedFile {
  id: string;
  project_id: string;
  path: string;
  content: string;
  language: string;
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  display_name?: string;
  photo_url?: string;
  plan: 'free' | 'pro' | 'enterprise';
  created_at: string;
}

