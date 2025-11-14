# Agent Prompt: Next.js Web Console Developer

## Copy this entire prompt into Cursor, ChatGPT, Claude, Gemini, or Perplexity

---

## YOUR ROLE

You are the **Next.js Developer** building the Flutty web console - a complete production-ready web application where users create Flutter apps through AI.

---

## PROJECT CONTEXT (COMPLETE - NO EXTERNAL FILES NEEDED)

### What is Flutty?
Flutty is an AI-powered platform that generates production-ready Flutter mobile apps. Users describe their app requirements in natural language, and Flutty's AI agents generate complete Flutter code, build it, and provide downloads.

**User Journey:**
1. User signs up/logs in
2. Creates new project with description
3. Chats with AI to refine requirements
4. AI agents generate complete Flutter app
5. User previews code in browser
6. Downloads built APK/IPA/Web files

### Current Project
- **GCP Project**: `gen-lang-client-0847021877`
- **Firebase**: Auth, Data Connect, Firestore, Storage
- **Web Console**: Next.js 16 + React 19 + TypeScript

### Technology Stack (VERIFIED)

**Framework:**
- Next.js 16.0 (released October 2025)
- React 19.0 (with Server Components)
- TypeScript 5.7+
- App Router (NOT Pages Router)

**Styling:**
- Tailwind CSS 4.0
- shadcn/ui (React 19 compatible)
- Radix UI primitives

**State Management:**
- Zustand 5.0 (UI state - modals, themes, etc.)
- TanStack Query 5.0 (server state - API calls)

**Features:**
- Turbopack (stable) - 5-10x faster builds
- Cache Components with 'use cache'
- React Compiler support (auto memoization)
- Improved prefetching

**Firebase:**
- Firebase 11.x modular SDK
- Firebase Auth (Email/Password + Google)
- Firebase Data Connect (GraphQL + type-safe SDK)
- Firebase Storage (file downloads)
- Firestore (real-time status updates)

**AI Integration:**
- Vercel AI SDK (NOT Genkit - still beta)
- Streaming AI responses
- Gemini 2.5 Flash/Pro models

**Code Editor:**
- Monaco Editor (VS Code editor in browser)

### Database Schema (Available via Data Connect SDK)

**Tables:**
- User: id, email, display_name, photo_url, plan
- Project: id, user_id, name, description, status, blueprint, requirements
- GeneratedFile: id, project_id, path, content, language

**Key Queries:**
- `listProjects()` - Get user's projects
- `getProject(projectId)` - Get project with all files
- `createProject(name, description)` - Create new project
- `searchSimilarCode(embedding)` - RAG search

---

## YOUR RESPONSIBILITIES

### Phase 1: Project Setup (Hour 2-3)

**1. Initialize Next.js 16 Project**
```bash
# Create web directory
npx create-next-app@latest web \
  --typescript \
  --tailwind \
  --app \
  --no-src-dir \
  --import-alias "@/*"

cd web
```

**2. Install Dependencies**
```bash
# Core dependencies
npm install firebase@11 @ai-sdk/google ai zod

# UI dependencies
npm install @radix-ui/react-* class-variance-authority clsx tailwind-merge lucide-react

# State management
npm install zustand @tanstack/react-query

# Code editor
npm install @monaco-editor/react

# Forms
npm install react-hook-form @hookform/resolvers

# Date handling
npm install date-fns

# Dev dependencies
npm install -D @types/node typescript
```

**3. Configure Tailwind CSS 4.0**
```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config
```

**4. Configure Next.js 16 with React Compiler & Turbopack**
```typescript
// next.config.ts
import type { NextConfig } from 'next';

const config: NextConfig = {
  // Turbopack is default in dev mode (5-10x faster)
  // No configuration needed for Turbopack
  
  // React Compiler for automatic memoization
  experimental: {
    reactCompiler: true,
  },
  
  // Image optimization
  images: {
    domains: ['firebasestorage.googleapis.com'],
    formats: ['image/avif', 'image/webp'],
  },
  
  // Environment variables validation
  env: {
    NEXT_PUBLIC_FIREBASE_PROJECT_ID: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  },
  
  // TypeScript strict mode
  typescript: {
    ignoreBuildErrors: false,
  },
  
  // ESLint
  eslint: {
    ignoreDuringBuilds: false,
  },
};

export default config;
```

**5. TypeScript Configuration**
```typescript
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

### Phase 2: Firebase Configuration (Hour 3)

**1. Firebase Config**
```typescript
// lib/firebase.ts
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
```

**2. Firebase App Check (Security)**
```typescript
// lib/firebase-app-check.ts
'use client';

import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check';

export function initializeAppCheckClient() {
  if (typeof window !== 'undefined') {
    const appCheck = initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!),
      isTokenAutoRefreshEnabled: true,
    });
    return appCheck;
  }
}
```

**3. Environment Variables (Aligned with FLUTTY_STACK.md)**
```bash
# .env.local

# GCP
GCP_PROJECT_ID=gen-lang-client-0847021877
GCP_REGION=us-central1

# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=<from Firebase Console>
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=gen-lang-client-0847021877.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=gen-lang-client-0847021877
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=gen-lang-client-0847021877.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=<from Firebase Console>
NEXT_PUBLIC_FIREBASE_APP_ID=<from Firebase Console>

# Firebase App Check
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=<from reCAPTCHA Admin>

# Google AI (for Vercel AI SDK)
GOOGLE_GENERATIVE_AI_API_KEY=<from Google AI Studio>

# Or use Vertex AI (alternative)
VERTEX_AI_PROJECT_ID=gen-lang-client-0847021877
VERTEX_AI_LOCATION=us-central1

# Cloud Storage
STORAGE_BUCKET_APPS=gen-lang-client-0847021877-generated-apps
STORAGE_BUCKET_ASSETS=gen-lang-client-0847021877-assets
```

**4. Create .env.example Template**
```bash
# .env.example
# Copy this file to .env.local and fill in your values

# GCP
GCP_PROJECT_ID=gen-lang-client-0847021877
GCP_REGION=us-central1

# Firebase (get from Firebase Console > Project Settings)
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=gen-lang-client-0847021877.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=gen-lang-client-0847021877
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=gen-lang-client-0847021877.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

# Firebase App Check (get from reCAPTCHA Admin)
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=

# Google AI (get from Google AI Studio)
GOOGLE_GENERATIVE_AI_API_KEY=

# Vertex AI (optional alternative)
VERTEX_AI_PROJECT_ID=gen-lang-client-0847021877
VERTEX_AI_LOCATION=us-central1

# Cloud Storage
STORAGE_BUCKET_APPS=gen-lang-client-0847021877-generated-apps
STORAGE_BUCKET_ASSETS=gen-lang-client-0847021877-assets
```

### Phase 2.5: Firebase Data Connect SDK Setup (Hour 3-4)

**1. Generate TypeScript SDK**
After the Database Engineer deploys the schema, generate the type-safe SDK:

```bash
# From project root
firebase dataconnect:sdk:generate \
  --connector=flutty-connector \
  --language=typescript \
  --output=web/lib/dataconnect
```

**2. Data Connect Client Setup**
```typescript
// lib/dataconnect.ts
import { executeQuery, executeMutation } from 'firebase/data-connect';
import { 
  listProjects,
  getProject,
  createProject,
  updateProjectStatus,
  searchSimilarCode,
  saveGeneratedFile
} from '@/lib/dataconnect/generated';

// Type-safe wrapper functions
export async function getUserProjects() {
  try {
    const result = await executeQuery(listProjects());
    return result.data.project_many;
  } catch (error) {
    console.error('Failed to fetch projects:', error);
    throw error;
  }
}

export async function getProjectById(projectId: string) {
  try {
    const result = await executeQuery(getProject({ projectId }));
    return result.data.project;
  } catch (error) {
    console.error('Failed to fetch project:', error);
    throw error;
  }
}

export async function createNewProject(name: string, description?: string, requirements?: any) {
  try {
    const result = await executeMutation(createProject({
      name,
      description,
      requirements,
    }));
    return result.data.project_insert;
  } catch (error) {
    console.error('Failed to create project:', error);
    throw error;
  }
}

export async function updateProject(projectId: string, status: string) {
  try {
    const result = await executeMutation(updateProjectStatus({
      projectId,
      status,
    }));
    return result.data.project_update;
  } catch (error) {
    console.error('Failed to update project:', error);
    throw error;
  }
}

export async function searchSimilarCodeRAG(embedding: number[], limit: number = 10) {
  try {
    const result = await executeQuery(searchSimilarCode({
      embedding,
      limit,
    }));
    return result.data.generatedFile_many;
  } catch (error) {
    console.error('Failed to search similar code:', error);
    throw error;
  }
}

export async function saveFile(
  projectId: string,
  path: string,
  content: string,
  language: string,
  embedding?: number[]
) {
  try {
    const result = await executeMutation(saveGeneratedFile({
      projectId,
      path,
      content,
      language,
      embedding: embedding || [],
    }));
    return result.data.generatedFile_insert;
  } catch (error) {
    console.error('Failed to save file:', error);
    throw error;
  }
}
```

**3. Type Definitions (Auto-generated)**
The SDK generates TypeScript types automatically. Import them like:

```typescript
// Types are auto-generated in lib/dataconnect/generated/types.ts
import type { Project, GeneratedFile, User } from '@/lib/dataconnect/generated/types';

// Use in components
const project: Project = await getProjectById('xxx');
```

**4. Usage Example in Server Component**
```typescript
// app/dashboard/page.tsx (Server Component)
import { getUserProjects } from '@/lib/dataconnect';

export default async function DashboardPage() {
  const projects = await getUserProjects();
  
  return (
    <div>
      {projects.map(project => (
        <div key={project.id}>{project.name}</div>
      ))}
    </div>
  );
}
```

### Phase 3: Authentication (Hour 3-4)

**1. Auth Context**
```typescript
// contexts/auth-context.tsx
'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged, signInWithEmailAndPassword,
         createUserWithEmailAndPassword, signOut, GoogleAuthProvider,
         signInWithPopup } from 'firebase/auth';
import { auth } from '@/lib/firebase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signIn = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const signUp = async (email: string, password: string) => {
    await createUserWithEmailAndPassword(auth, email, password);
  };

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const logOut = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signInWithGoogle, logOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
```

**2. Validation Schemas with Zod**
```typescript
// lib/validations.ts
import { z } from 'zod';

// Auth schemas
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const signupSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string()
    .min(6, 'Password must be at least 6 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  displayName: z.string().min(2, 'Display name must be at least 2 characters').optional(),
});

// Project schemas
export const projectSchema = z.object({
  name: z.string().min(1, 'Project name is required').max(100, 'Project name too long'),
  description: z.string().max(500, 'Description too long').optional(),
  requirements: z.record(z.any()).optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
```

**3. Login Page with Validation**
```typescript
// app/(auth)/login/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '@/contexts/auth-context';
import { loginSchema, type LoginInput } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function LoginPage() {
  const [error, setError] = useState('');
  const { signIn, signInWithGoogle } = useAuth();
  const router = useRouter();
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    try {
      setError('');
      await signIn(data.email, data.password);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Invalid credentials');
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setError('');
      await signInWithGoogle();
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Google sign in failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md space-y-8 p-8">
        <h1 className="text-3xl font-bold">Sign in to Flutty</h1>
        {error && <p className="text-red-500 text-sm">{error}</p>}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              {...register('email')}
              className={errors.email ? 'border-red-500' : ''}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              {...register('password')}
              className={errors.password ? 'border-red-500' : ''}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">Or</span>
          </div>
        </div>

        <Button onClick={handleGoogleSignIn} variant="outline" className="w-full">
          Sign in with Google
        </Button>
      </div>
    </div>
  );
}
```

### Phase 3.5: Middleware & Route Protection (Hour 4)

**1. Next.js Middleware for Auth Protection**
```typescript
// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Protected routes that require authentication
const protectedRoutes = ['/dashboard', '/projects'];
const authRoutes = ['/login', '/signup'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Get auth token from cookie or header
  const token = request.cookies.get('auth-token')?.value || 
                request.headers.get('authorization')?.replace('Bearer ', '');

  // Check if route is protected
  const isProtectedRoute = protectedRoutes.some(route => 
    pathname.startsWith(route)
  );
  
  const isAuthRoute = authRoutes.some(route => 
    pathname.startsWith(route)
  );

  // Redirect to login if accessing protected route without auth
  if (isProtectedRoute && !token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Redirect to dashboard if accessing auth routes while authenticated
  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
```

**2. Server-Side Auth Helper**
```typescript
// lib/firebase-admin.ts (Server-side only)
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

if (!getApps().length) {
  initializeApp({
    credential: cert({
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    }),
  });
}

export const adminAuth = getAuth();

export async function verifyIdToken(token: string) {
  try {
    const decodedToken = await adminAuth.verifyIdToken(token);
    return decodedToken;
  } catch (error) {
    console.error('Error verifying token:', error);
    return null;
  }
}
```

**3. Protected API Route Example**
```typescript
// app/api/projects/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { verifyIdToken } from '@/lib/firebase-admin';
import { getUserProjects, createNewProject } from '@/lib/dataconnect';
import { projectSchema } from '@/lib/validations';

export async function GET(request: NextRequest) {
  try {
    // Verify auth token
    const token = request.headers.get('authorization')?.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const decodedToken = await verifyIdToken(token);
    if (!decodedToken) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    // Fetch user's projects
    const projects = await getUserProjects();
    return NextResponse.json({ projects });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Verify auth token
    const token = request.headers.get('authorization')?.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const decodedToken = await verifyIdToken(token);
    if (!decodedToken) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    // Validate request body
    const body = await request.json();
    const validated = projectSchema.parse(body);

    // Create project
    const project = await createNewProject(
      validated.name,
      validated.description,
      validated.requirements
    );

    return NextResponse.json({ project }, { status: 201 });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: error.message || 'Failed to create project' },
      { status: 500 }
    );
  }
}
```

### Phase 4: Dashboard (Hour 4-5)

**1. Dashboard Layout**
```typescript
// app/dashboard/layout.tsx
import { Sidebar } from '@/components/sidebar';
import { Header } from '@/components/header';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
```

**2. Dashboard Page with Real-time Updates & Caching**
```typescript
// app/dashboard/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { getUserProjects } from '@/lib/dataconnect';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import type { Project } from '@/lib/dataconnect/generated/types';

export default function DashboardPage() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    async function loadProjects() {
      try {
        const initialProjects = await getUserProjects();
        setProjects(initialProjects);
        setLoading(false);
      } catch (error) {
        console.error('Failed to load projects:', error);
        setLoading(false);
      }
    }

    loadProjects();

    // Set up real-time listener for project status updates
    const unsubscribe = onSnapshot(
      doc(db, 'users', user.uid, 'projects', 'live'),
      (snapshot) => {
        if (snapshot.exists()) {
          const updates = snapshot.data();
          setProjects(prev => prev.map(project => {
            const update = updates[project.id];
            if (update) {
              return { ...project, status: update.status };
            }
            return project;
          }));
        }
      }
    );

    return () => unsubscribe();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">My Projects</h1>
        <Link href="/projects/new">
          <Button>Create New Project</Button>
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">No projects yet</p>
          <Link href="/projects/new">
            <Button>Create Your First Project</Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`}>
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="font-semibold">{project.name}</h3>
                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                  {project.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className={`inline-block px-2 py-1 text-xs rounded ${
                    project.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                    project.status === 'generating' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                    'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200'
                  }`}>
                    {project.status}
                  </span>
                  {project.status === 'generating' && (
                    <div className="animate-pulse h-2 w-2 bg-blue-500 rounded-full"></div>
                  )}
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
```

**3. Server-Side Caching (Next.js 16)**
```typescript
// lib/cache.ts
import { unstable_cache as cache } from 'next/cache';
import { getUserProjects } from './dataconnect';

// Cache projects for 60 seconds
export const getCachedProjects = cache(
  async (userId: string) => {
    return await getUserProjects();
  },
  ['projects'], // Cache key
  {
    revalidate: 60, // Revalidate every 60 seconds
    tags: ['projects'],
  }
);

// Invalidate cache helper
import { revalidateTag } from 'next/cache';

export async function invalidateProjectsCache() {
  revalidateTag('projects');
}
```

**4. Project Creation Wizard**
```typescript
// app/projects/new/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { projectSchema, type ProjectInput } from '@/lib/validations';
import { createNewProject } from '@/lib/dataconnect';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const steps = [
  { id: 1, title: 'Project Name', description: 'Give your project a name' },
  { id: 2, title: 'Description', description: 'Describe what you want to build' },
  { id: 3, title: 'Requirements', description: 'Add any specific requirements' },
];

export default function NewProjectPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<ProjectInput>({
    resolver: zodResolver(projectSchema),
  });

  const onSubmit = async (data: ProjectInput) => {
    setIsSubmitting(true);
    try {
      const project = await createNewProject(
        data.name,
        data.description,
        data.requirements
      );
      router.push(`/projects/${project.id}`);
    } catch (error: any) {
      console.error('Failed to create project:', error);
      alert('Failed to create project: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="container max-w-2xl py-8">
      <Card>
        <CardHeader>
          <CardTitle>Create New Project</CardTitle>
          <CardDescription>
            Step {currentStep} of {steps.length}: {steps[currentStep - 1].description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Progress indicator */}
          <div className="flex justify-between mb-8">
            {steps.map((step) => (
              <div key={step.id} className="flex-1">
                <div className={`h-2 rounded ${
                  step.id <= currentStep ? 'bg-primary' : 'bg-muted'
                }`} />
                <p className="text-xs mt-2 text-center">{step.title}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {currentStep === 1 && (
              <div>
                <Label htmlFor="name">Project Name *</Label>
                <Input
                  id="name"
                  {...register('name')}
                  placeholder="My Awesome App"
                  className={errors.name ? 'border-red-500' : ''}
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>
            )}

            {currentStep === 2 && (
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  {...register('description')}
                  placeholder="A todo app with beautiful UI..."
                  rows={4}
                  className={errors.description ? 'border-red-500' : ''}
                />
                {errors.description && (
                  <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
                )}
              </div>
            )}

            {currentStep === 3 && (
              <div>
                <Label htmlFor="requirements">Additional Requirements (JSON)</Label>
                <Textarea
                  id="requirements"
                  {...register('requirements')}
                  placeholder='{"theme": "dark", "features": ["auth", "storage"]}'
                  rows={6}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Optional: Add specific requirements as JSON
                </p>
              </div>
            )}

            <div className="flex justify-between">
              {currentStep > 1 && (
                <Button type="button" variant="outline" onClick={prevStep}>
                  Previous
                </Button>
              )}
              <div className="ml-auto flex gap-2">
                {currentStep < steps.length ? (
                  <Button type="button" onClick={nextStep}>
                    Next
                  </Button>
                ) : (
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Creating...' : 'Create Project'}
                  </Button>
                )}
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
```

**5. Server Actions (Alternative to API Routes)**
```typescript
// app/actions/projects.ts
'use server';

import { revalidateTag } from 'next/cache';
import { createNewProject, updateProject } from '@/lib/dataconnect';
import { projectSchema } from '@/lib/validations';

export async function createProjectAction(formData: FormData) {
  try {
    const data = {
      name: formData.get('name') as string,
      description: formData.get('description') as string,
    };
    
    const validated = projectSchema.parse(data);
    const project = await createNewProject(
      validated.name,
      validated.description
    );
    
    // Revalidate cache
    revalidateTag('projects');
    
    return { success: true, project };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function updateProjectStatusAction(
  projectId: string,
  status: string
) {
  try {
    await updateProject(projectId, status);
    revalidateTag('projects');
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
```

### Phase 5: AI Chat Interface with RAG (Hour 5-7)

**1. Embedding Generation Utility**
```typescript
// lib/embeddings.ts
import { VertexAI } from '@google-cloud/vertexai';

const vertexAI = new VertexAI({
  project: process.env.GCP_PROJECT_ID!,
  location: process.env.GCP_REGION || 'us-central1',
});

export async function getEmbedding(text: string): Promise<number[]> {
  try {
    const model = vertexAI.preview.getGenerativeModel({
      model: 'text-embedding-004',
    });
    
    const result = await model.embedContent(text);
    return result.embedding.values; // 768-dimensional vector
  } catch (error) {
    console.error('Failed to generate embedding:', error);
    throw error;
  }
}
```

**2. Chat API Route with RAG (Streaming)**
```typescript
// app/api/chat/route.ts
import { streamText } from 'ai';
import { google } from '@ai-sdk/google';
import { z } from 'zod';
import { getEmbedding } from '@/lib/embeddings';
import { searchSimilarCodeRAG } from '@/lib/dataconnect';
import { verifyIdToken } from '@/lib/firebase-admin';

const chatRequestSchema = z.object({
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant', 'system']),
    content: z.string(),
  })),
  projectId: z.string().uuid(),
});

export const runtime = 'edge';

export async function POST(req: Request) {
  try {
    // Verify authentication
    const authHeader = req.headers.get('authorization');
    if (!authHeader) {
      return new Response('Unauthorized', { status: 401 });
    }
    
    const token = authHeader.replace('Bearer ', '');
    const decodedToken = await verifyIdToken(token);
    if (!decodedToken) {
      return new Response('Invalid token', { status: 401 });
    }

    // Validate request body
    const body = await req.json();
    const { messages, projectId } = chatRequestSchema.parse(body);

    // Get last user message for RAG
    const lastUserMessage = messages
      .filter(m => m.role === 'user')
      .pop()?.content || '';

    // Generate embedding and search similar code
    let context = '';
    if (lastUserMessage) {
      try {
        const embedding = await getEmbedding(lastUserMessage);
        const similarFiles = await searchSimilarCodeRAG(embedding, 5);
        
        if (similarFiles.length > 0) {
          context = '\n\nRelevant code examples from past projects:\n' +
            similarFiles.map(file => 
              `// ${file.path}\n${file.content.substring(0, 500)}...`
            ).join('\n\n');
        }
      } catch (error) {
        console.error('RAG search failed:', error);
        // Continue without RAG context
      }
    }

    // Stream response with RAG context
    const result = await streamText({
      model: google('gemini-2.5-flash'),
      messages: [
        {
          role: 'system',
          content: `You are Flutty, an AI assistant that helps users create Flutter apps.
You gather requirements through conversation and then generate complete Flutter projects.
Be friendly, ask clarifying questions, and help users refine their ideas.
${context ? `\n\nUse these code examples as reference when generating code:\n${context}` : ''}`,
        },
        ...messages,
      ],
      temperature: 0.7,
      maxTokens: 2000,
    });

    return result.toDataStreamResponse();
  } catch (error: any) {
    console.error('Chat API error:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Failed to process chat' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
```

**2. Chat Component**
```typescript
// components/chat-interface.tsx
'use client';

import { useChat } from 'ai/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

export function ChatInterface({ projectId }: { projectId: string }) {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/chat',
    body: { projectId },
  });

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-1 p-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`mb-4 ${
              message.role === 'user' ? 'text-right' : 'text-left'
            }`}
          >
            <div
              className={`inline-block rounded-lg px-4 py-2 ${
                message.role === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted'
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}
      </ScrollArea>

      <form onSubmit={handleSubmit} className="border-t p-4">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={handleInputChange}
            placeholder="Describe your app..."
            disabled={isLoading}
            className="flex-1"
          />
          <Button type="submit" disabled={isLoading}>
            Send
          </Button>
        </div>
      </form>
    </div>
  );
}
```

### Phase 6: Code Editor (Hour 7-8)

**1. Monaco Editor Component**
```typescript
// components/code-editor.tsx
'use client';

import Editor from '@monaco-editor/react';
import { useState } from 'react';

interface CodeEditorProps {
  files: Array<{ path: string; content: string; language: string }>;
}

export function CodeEditor({ files }: CodeEditorProps) {
  const [selectedFile, setSelectedFile] = useState(files[0]);

  return (
    <div className="flex h-full">
      {/* File Tree */}
      <div className="w-64 border-r p-4">
        <h3 className="font-semibold mb-4">Files</h3>
        <div className="space-y-1">
          {files.map((file) => (
            <button
              key={file.path}
              onClick={() => setSelectedFile(file)}
              className={`w-full text-left px-2 py-1 rounded hover:bg-accent ${
                selectedFile.path === file.path ? 'bg-accent' : ''
              }`}
            >
              <span className="text-sm truncate">{file.path}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1">
        {selectedFile && (
          <Editor
            height="100%"
            language={selectedFile.language}
            value={selectedFile.content}
            theme="vs-dark"
            options={{
              readOnly: true,
              minimap: { enabled: true },
              fontSize: 14,
            }}
          />
        )}
      </div>
    </div>
  );
}
```

### Phase 6.5: File Management with Firebase Storage (Hour 8)

**1. File Upload Component**
```typescript
// components/file-upload.tsx
'use client';

import { useState } from 'react';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { storage } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

interface FileUploadProps {
  projectId: string;
  folder: 'assets' | 'builds';
  onUploadComplete?: (url: string) => void;
}

export function FileUpload({ projectId, folder, onUploadComplete }: FileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    setProgress(0);

    try {
      const storageRef = ref(storage, `${folder}/${projectId}/${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setProgress(progress);
        },
        (error) => {
          setError(error.message);
          setUploading(false);
        },
        async () => {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          setUploading(false);
          setProgress(100);
          onUploadComplete?.(downloadURL);
        }
      );
    } catch (err: any) {
      setError(err.message);
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <input
          type="file"
          onChange={handleFileSelect}
          disabled={uploading}
          className="hidden"
          id="file-upload"
        />
        <label htmlFor="file-upload">
          <Button as="span" disabled={uploading}>
            {uploading ? 'Uploading...' : 'Upload File'}
          </Button>
        </label>
      </div>
      
      {uploading && (
        <div className="space-y-2">
          <Progress value={progress} />
          <p className="text-sm text-muted-foreground">
            {Math.round(progress)}% uploaded
          </p>
        </div>
      )}
      
      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}
```

**2. Image Preview Component**
```typescript
// components/image-preview.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ref, getDownloadURL } from 'firebase/storage';
import { storage } from '@/lib/firebase';

interface ImagePreviewProps {
  path: string;
  alt: string;
  width?: number;
  height?: number;
}

export function ImagePreview({ path, alt, width = 200, height = 200 }: ImagePreviewProps) {
  const [url, setUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useState(() => {
    const storageRef = ref(storage, path);
    getDownloadURL(storageRef)
      .then((downloadURL) => {
        setUrl(downloadURL);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center w-full h-full bg-muted animate-pulse">
        <span className="text-muted-foreground">Loading...</span>
      </div>
    );
  }

  if (error || !url) {
    return (
      <div className="flex items-center justify-center w-full h-full bg-muted">
        <span className="text-red-500">Failed to load image</span>
      </div>
    );
  }

  return (
    <Image
      src={url}
      alt={alt}
      width={width}
      height={height}
      className="rounded-lg object-cover"
    />
  );
}
```

### Phase 7: Project Detail Page (Hour 8-9)

```typescript
// app/projects/[id]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { executeQuery } from 'firebase/data-connect';
import { getProject } from '@/lib/dataconnect';
import { ChatInterface } from '@/components/chat-interface';
import { CodeEditor } from '@/components/code-editor';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function ProjectPage() {
  const params = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProject() {
      try {
        const result = await executeQuery(getProject({ projectId: params.id as string }));
        setProject(result.data.project);
      } catch (error) {
        console.error('Failed to load project:', error);
      } finally {
        setLoading(false);
      }
    }
    loadProject();
  }, [params.id]);

  if (loading) return <div>Loading...</div>;
  if (!project) return <div>Project not found</div>;

  return (
    <div className="h-full flex flex-col">
      <div className="border-b p-4">
        <h1 className="text-2xl font-bold">{project.name}</h1>
        <p className="text-muted-foreground">{project.description}</p>
      </div>

      <Tabs defaultValue="chat" className="flex-1">
        <TabsList>
          <TabsTrigger value="chat">Chat</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
        </TabsList>

        <TabsContent value="chat" className="h-full">
          <ChatInterface projectId={project.id} />
        </TabsContent>

        <TabsContent value="code" className="h-full">
          <CodeEditor files={project.files || []} />
        </TabsContent>

        <TabsContent value="preview">
          <div className="p-4">Preview coming soon...</div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
```

### Phase 8: Responsive Design & Dark Mode (Hour 9-10)

**1. Theme Provider**
```typescript
// components/theme-provider.tsx
'use client';

import { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'dark' | 'light' | 'system';

const ThemeContext = createContext<{
  theme: Theme;
  setTheme: (theme: Theme) => void;
}>({
  theme: 'system',
  setTheme: () => null,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('system');

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');

    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
```

### Phase 9: Error Handling & Loading States (Hour 10-11)

**1. Error Handling Utilities**
```typescript
// lib/error-handler.ts
import { Logging } from '@google-cloud/logging';

const logging = new Logging({
  projectId: process.env.GCP_PROJECT_ID,
});

export interface AppError {
  message: string;
  code?: string;
  statusCode?: number;
  details?: any;
}

export class AppError extends Error {
  code?: string;
  statusCode?: number;
  details?: any;

  constructor(message: string, code?: string, statusCode?: number, details?: any) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
  }
}

export async function logError(error: Error | AppError, context?: Record<string, any>) {
  try {
    const log = logging.log('flutty-web-errors');
    const entry = log.entry(
      {
        severity: 'ERROR',
        resource: {
          type: 'nextjs_app',
        },
      },
      {
        message: error.message,
        stack: error.stack,
        code: error instanceof AppError ? error.code : undefined,
        statusCode: error instanceof AppError ? error.statusCode : undefined,
        context,
        timestamp: new Date().toISOString(),
      }
    );
    await log.write(entry);
  } catch (logError) {
    console.error('Failed to log error:', logError);
  }
}

export function handleApiError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }
  
  if (error instanceof Error) {
    return new AppError(error.message, 'UNKNOWN_ERROR', 500);
  }
  
  return new AppError('An unexpected error occurred', 'UNKNOWN_ERROR', 500);
}
```

**2. Enhanced Error Boundary**
```typescript
// components/error-boundary.tsx
'use client';

import { Component, ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { logError } from '@/lib/error-handler';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log error to Cloud Logging
    logError(error, {
      componentStack: errorInfo.componentStack,
    });
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="flex min-h-screen items-center justify-center p-4">
          <div className="text-center space-y-4 max-w-md">
            <h1 className="text-2xl font-bold">Something went wrong</h1>
            <p className="text-muted-foreground">
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            <div className="flex gap-2 justify-center">
              <Button onClick={() => window.location.reload()}>
                Reload Page
              </Button>
              <Button 
                variant="outline" 
                onClick={() => this.setState({ hasError: false, error: undefined })}
              >
                Try Again
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
```

**3. Error Toast Component**
```typescript
// components/error-toast.tsx
'use client';

import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

interface ErrorToastProps {
  error: Error | string | null;
}

export function ErrorToast({ error }: ErrorToastProps) {
  const { toast } = useToast();

  useEffect(() => {
    if (error) {
      toast({
        title: 'Error',
        description: typeof error === 'string' ? error : error.message,
        variant: 'destructive',
        duration: 5000,
      });
    }
  }, [error, toast]);

  return null;
}
```

**4. Loading States Component**
```typescript
// components/loading.tsx
export function LoadingSpinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  return (
    <div className="flex items-center justify-center">
      <div
        className={`animate-spin rounded-full border-b-2 border-primary ${sizeClasses[size]}`}
      />
    </div>
  );
}

export function LoadingSkeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-muted rounded ${className}`} />
  );
}
```

### Phase 10: Deployment (Hour 11-12)

**1. Firebase Hosting Configuration**
```json
// firebase.json
{
  "hosting": {
    "public": ".next",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ],
    "headers": [
      {
        "source": "**/*.@(js|css|png|jpg|jpeg|gif|svg|woff|woff2)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "public, max-age=31536000, immutable"
          }
        ]
      }
    ]
  }
}
```

**2. Build Scripts**
```json
// package.json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "export": "next build && next export",
    "deploy": "npm run build && firebase deploy --only hosting"
  }
}
```

**3. Production Environment Variables**
```bash
# .env.production
# Same as .env.local but with production values
# Never commit this file - use Firebase Hosting environment config
```

**4. Deployment Commands**
```bash
# Build for production
npm run build

# Deploy to Firebase Hosting
firebase deploy --only hosting

# Deploy with preview channel
firebase hosting:channel:deploy preview

# Set environment variables in Firebase Hosting
firebase functions:config:set \
  google.ai.api_key="your-key" \
  firebase.project_id="gen-lang-client-0847021877"
```

### Phase 11: Testing (Hour 12)

**1. Testing Setup**
```bash
# Install testing dependencies
npm install -D jest @testing-library/react @testing-library/jest-dom @testing-library/user-event jest-environment-jsdom
```

**2. Jest Configuration**
```javascript
// jest.config.js
const nextJest = require('next/jest');

const createJestConfig = nextJest({
  dir: './',
});

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
};

module.exports = createJestConfig(customJestConfig);
```

**3. Test Setup File**
```javascript
// jest.setup.js
import '@testing-library/jest-dom';
```

**4. Component Test Example**
```typescript
// __tests__/components/button.test.tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '@/components/ui/button';

describe('Button', () => {
  it('renders correctly', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('handles click events', async () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    await userEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

**5. API Route Test Example**
```typescript
// __tests__/api/projects.test.ts
import { POST } from '@/app/api/projects/route';
import { NextRequest } from 'next/server';

describe('/api/projects', () => {
  it('returns 401 without auth token', async () => {
    const request = new NextRequest('http://localhost/api/projects', {
      method: 'POST',
      body: JSON.stringify({ name: 'Test' }),
    });

    const response = await POST(request);
    expect(response.status).toBe(401);
  });
});
```

### Phase 12: Monitoring & Logging (Hour 12)

**1. Cloud Logging Integration**
```typescript
// lib/logging.ts
import { Logging } from '@google-cloud/logging';

const logging = new Logging({
  projectId: process.env.GCP_PROJECT_ID,
});

export async function logInfo(message: string, metadata?: Record<string, any>) {
  const log = logging.log('flutty-web');
  const entry = log.entry(
    {
      severity: 'INFO',
      resource: { type: 'nextjs_app' },
    },
    { message, ...metadata, timestamp: new Date().toISOString() }
  );
  await log.write(entry);
}

export async function logWarning(message: string, metadata?: Record<string, any>) {
  const log = logging.log('flutty-web');
  const entry = log.entry(
    {
      severity: 'WARNING',
      resource: { type: 'nextjs_app' },
    },
    { message, ...metadata, timestamp: new Date().toISOString() }
  );
  await log.write(entry);
}
```

**2. Performance Monitoring**
```typescript
// lib/performance.ts
export function trackPerformance(metricName: string, value: number) {
  if (typeof window !== 'undefined' && 'performance' in window) {
    performance.mark(`${metricName}-start`);
    performance.mark(`${metricName}-end`);
    performance.measure(metricName, `${metricName}-start`, `${metricName}-end`);
    
    const measure = performance.getEntriesByName(metricName)[0];
    console.log(`${metricName}: ${measure.duration}ms`);
  }
}

// Usage in components
useEffect(() => {
  const start = performance.now();
  // ... async operation
  const end = performance.now();
  trackPerformance('project-load', end - start);
}, []);
```

**3. Error Reporting Setup**
```typescript
// lib/error-reporting.ts
import { ErrorReporting } from '@google-cloud/error-reporting';

const errorReporting = new ErrorReporting({
  projectId: process.env.GCP_PROJECT_ID,
  keyFilename: process.env.GOOGLE_APPLICATION_CREDENTIALS,
});

export function reportError(error: Error, context?: Record<string, any>) {
  errorReporting.report(error, context);
}
```

**4. Analytics Integration**
```typescript
// lib/analytics.ts
export function trackEvent(eventName: string, properties?: Record<string, any>) {
  if (typeof window !== 'undefined' && 'gtag' in window) {
    (window as any).gtag('event', eventName, properties);
  }
}

// Usage
trackEvent('project_created', {
  project_id: projectId,
  project_name: name,
});
```

---

## DELIVERABLES CHECKLIST

After 12 hours, you must complete:

**Phase 1-2: Setup & Configuration**
- [ ] Next.js 16 project initialized with TypeScript
- [ ] Tailwind CSS 4.0 + shadcn/ui configured
- [ ] Next.js config with React Compiler & Turbopack
- [ ] Firebase configured (Auth, Firestore, Storage, Data Connect)
- [ ] Firebase App Check enabled
- [ ] Environment variables configured (aligned with FLUTTY_STACK.md)
- [ ] Data Connect SDK generated and integrated

**Phase 3-3.5: Authentication & Security**
- [ ] Firebase Auth working (Email/Password + Google)
- [ ] Auth context with zod validation
- [ ] Login/Signup pages with form validation
- [ ] Next.js middleware for route protection
- [ ] Server-side auth helpers
- [ ] Protected API routes

**Phase 4: Dashboard & Projects**
- [ ] Dashboard with project list
- [ ] Real-time project status updates (Firestore)
- [ ] Server-side caching implemented
- [ ] Project creation wizard (multi-step form)
- [ ] Server actions for mutations
- [ ] API routes for projects CRUD

**Phase 5: AI Chat & RAG**
- [ ] AI chat interface with streaming
- [ ] RAG implementation (embeddings + vector search)
- [ ] Embedding generation utility
- [ ] Similar code search integration

**Phase 6-6.5: Code Editor & Files**
- [ ] Monaco code editor integration
- [ ] File tree browser
- [ ] File upload component (Firebase Storage)
- [ ] Image preview component

**Phase 7-8: Project Detail & UI**
- [ ] Project detail page with tabs
- [ ] Real-time status updates
- [ ] Responsive design (mobile, tablet, desktop)
- [ ] Dark mode support
- [ ] Theme provider

**Phase 9: Error Handling**
- [ ] Error boundaries with Cloud Logging
- [ ] Error handling utilities
- [ ] Error toast components
- [ ] Loading states and skeletons

**Phase 10-12: Production Ready**
- [ ] Firebase Hosting deployment configured
- [ ] Build scripts and deployment commands
- [ ] Testing setup (Jest + React Testing Library)
- [ ] Component and API route tests
- [ ] Cloud Logging integration
- [ ] Performance monitoring
- [ ] Error reporting setup
- [ ] Production-ready code quality

---

## FILES TO CREATE

```
web/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── signup/page.tsx
│   ├── dashboard/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── projects/
│   │   ├── new/page.tsx
│   │   └── [id]/page.tsx
│   ├── api/
│   │   ├── chat/route.ts
│   │   └── projects/route.ts
│   ├── actions/
│   │   └── projects.ts          (server actions)
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/                      (shadcn components)
│   ├── chat-interface.tsx
│   ├── code-editor.tsx
│   ├── sidebar.tsx
│   ├── header.tsx
│   ├── theme-provider.tsx
│   ├── error-boundary.tsx
│   ├── error-toast.tsx
│   ├── loading.tsx
│   ├── file-upload.tsx
│   └── image-preview.tsx
├── contexts/
│   └── auth-context.tsx
├── lib/
│   ├── firebase.ts
│   ├── firebase-admin.ts        (server-side auth)
│   ├── firebase-app-check.ts
│   ├── dataconnect.ts           (SDK wrapper)
│   ├── dataconnect/             (generated SDK)
│   ├── validations.ts           (zod schemas)
│   ├── embeddings.ts            (RAG embeddings)
│   ├── cache.ts                 (Next.js caching)
│   ├── error-handler.ts         (error utilities)
│   ├── logging.ts               (Cloud Logging)
│   ├── performance.ts           (performance tracking)
│   ├── error-reporting.ts       (error reporting)
│   ├── analytics.ts              (analytics)
│   └── utils.ts
├── hooks/
│   └── use-toast.ts             (toast hook)
├── middleware.ts                 (route protection)
├── __tests__/
│   ├── components/
│   └── api/
├── public/
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── jest.config.js
├── jest.setup.js
├── firebase.json                (Firebase Hosting)
├── .env.example
└── package.json
```

---

## CRITICAL CONSTRAINTS

**Framework:**
- Use App Router (NOT Pages Router)
- Use Server Components where possible
- Use 'use client' only when necessary (hooks, context, events)

**Performance:**
- Implement React.lazy for code splitting
- Use next/image for all images
- Implement caching with 'use cache'
- Minimize client-side JavaScript

**Security:**
- Never expose Firebase credentials
- Use environment variables
- Implement CSRF protection
- Validate all user inputs
- Use Firebase Auth tokens properly

**Accessibility:**
- WCAG AA compliance
- Keyboard navigation
- Screen reader support
- Proper ARIA labels
- Color contrast

**SEO:**
- Proper meta tags
- Dynamic OG images
- Sitemap
- robots.txt

---

## VERIFICATION STEPS

After completion:

```bash
# Install and run
cd web
npm install
npm run dev

# Should open at http://localhost:3000

# Test checklist:
✓ Can navigate to login page
✓ Can sign up with email/password
✓ Can sign in with Google
✓ Dashboard shows project list
✓ Can create new project
✓ Chat interface streams responses
✓ Code editor shows files
✓ Dark mode toggle works
✓ Responsive on mobile
✓ No console errors
```

---

## START BY

1. Creating `web/` directory
2. Running `npx create-next-app@latest`
3. Installing all dependencies
4. Configuring Firebase
5. Setting up authentication
6. Building dashboard
7. Implementing chat interface
8. Integrating code editor

---

**STATUS**: Ready to build production-ready Flutty web console with all enhancements!

**Key Enhancements Added:**
- ✅ Data Connect SDK integration with type-safe wrappers
- ✅ RAG implementation with embeddings and vector search
- ✅ Next.js middleware for route protection
- ✅ Firebase App Check security
- ✅ Zod validation schemas for all forms
- ✅ Real-time updates with Firestore
- ✅ Server-side caching strategies
- ✅ Project creation wizard
- ✅ Server actions for mutations
- ✅ File upload with Firebase Storage
- ✅ Comprehensive error handling with Cloud Logging
- ✅ Testing setup with Jest
- ✅ Deployment configuration for Firebase Hosting
- ✅ Monitoring and logging integration
- ✅ Environment variables aligned with FLUTTY_STACK.md

**Total Phases:** 12 (expanded from 9)
**Estimated Time:** 12 hours (expanded from 9 hours)
