# Implementation Plan: Next.js Web Console

**Date**: 2025-01-XX  
**Status**: ⏳ In Progress  
**Based On**: `03-NEXTJS-WEB-CONSOLE.md` + Enhancement Proposal

---

## Current Status

✅ **Already Implemented**:
- Basic Next.js 16 setup
- Firebase configuration
- Auth context and login/signup pages
- Basic UI components (button, card, input, etc.)
- API routes (chat, files, generate, projects, status)
- Testing setup (Vitest, Playwright)

❌ **Missing Critical Components**:
- Dashboard page
- Projects pages (list, detail, new)
- Data Connect SDK integration
- Middleware for auth protection
- RAG/embeddings functionality
- Monaco code editor
- Theme provider and dark mode
- Real-time updates

---

## Implementation Priority

### 🔴 CRITICAL (Implement First)
1. Data Connect SDK integration
2. Middleware for auth protection
3. Dashboard page
4. Projects pages (list, detail, new)

### 🟡 HIGH (Implement Next)
5. RAG/embeddings functionality
6. Monaco code editor
7. Theme provider and dark mode
8. Real-time status updates

### 🟢 MEDIUM (Can Add Later)
9. File upload component
10. Enhanced error handling
11. Performance monitoring

---

## Implementation Steps

### Step 1: Data Connect SDK Integration
- Create `lib/dataconnect.ts` wrapper
- Add type-safe query/mutation functions
- Connect to generated SDK

### Step 2: Middleware
- Create `middleware.ts` for route protection
- Protect `/dashboard` and `/projects/*` routes

### Step 3: Dashboard Page
- Create `app/dashboard/page.tsx`
- List user's projects
- Real-time updates
- Create project button

### Step 4: Projects Pages
- `app/projects/new/page.tsx` - Create project form
- `app/projects/[id]/page.tsx` - Project detail with tabs

### Step 5: RAG Integration
- Create `lib/embeddings.ts`
- Add embedding generation
- Integrate with chat API

### Step 6: Code Editor
- Create `components/code-editor.tsx`
- Integrate Monaco Editor
- File tree browser

### Step 7: Theme Provider
- Create `components/theme-provider.tsx`
- Add dark mode toggle
- Update layout

---

## Files to Create

```
web/
├── middleware.ts                    # Route protection
├── lib/
│   ├── dataconnect.ts              # Data Connect SDK wrapper
│   └── embeddings.ts                # RAG embeddings
├── app/
│   ├── dashboard/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── projects/
│       ├── new/page.tsx
│       └── [id]/page.tsx
└── components/
    ├── code-editor.tsx
    ├── theme-provider.tsx
    └── project-card.tsx
```

---

## Estimated Time

- Step 1-2: 30 min (SDK + Middleware)
- Step 3-4: 1 hour (Dashboard + Projects)
- Step 5: 30 min (RAG)
- Step 6: 30 min (Code Editor)
- Step 7: 20 min (Theme)

**Total**: ~3 hours

---

**STATUS**: Ready to implement critical components!

