# Next.js Developer - Flutty 12-Hour Sprint

## Role Overview

**Responsibility**: Build complete Flutty web console using Next.js 16, React 19, TypeScript, and shadcn/ui - FULL PRODUCTION APP.

**Timeline**: Hours 2-11 (Core development)

**Critical Path**: YES - Web console is primary interface

---

## 12-Hour Sprint Responsibilities

### Hour 2-5: Foundation & Core Pages

**Tasks**:
1. **Project Setup**
   - Initialize Next.js 16 project with TypeScript
   - Configure Tailwind CSS 4.0
   - Set up shadcn/ui components
   - Configure Firebase SDK
   - Set up Vercel AI SDK
   - Configure environment variables

2. **Authentication**
   - Implement Firebase Auth
   - Create login/signup pages
   - Set up auth context/providers
   - Protected route middleware

3. **Core Layout**
   - Root layout with providers
   - Navigation sidebar
   - Top navigation bar
   - Responsive layout system

4. **Dashboard Page**
   - Project list/grid view
   - Quick stats
   - Recent activity feed
   - Empty states

5. **Project Pages**
   - Project creation wizard
   - Project detail page
   - Project list page

**Deliverables**:
- ✅ Next.js 16 project fully configured
- ✅ Authentication working
- ✅ Core layout and navigation
- ✅ Dashboard functional
- ✅ Project management pages

### Hour 5-8: AI Integration & Chat Interface

**Tasks**:
1. **Chat Interface**
   - Chat UI component
   - Streaming AI responses
   - Message history
   - Agent status indicators
   - Real-time updates (Firestore)

2. **AI Integration**
   - Vercel AI SDK setup
   - API routes for agent communication
   - Streaming implementation
   - Error handling

3. **Code Editor**
   - Monaco Editor integration
   - File tree browser
   - Code preview
   - Syntax highlighting
   - Download functionality

**Deliverables**:
- ✅ Chat interface fully functional
- ✅ AI streaming working
- ✅ Code editor integrated
- ✅ Real-time updates working

### Hour 8-11: Advanced Features & Polish

**Tasks**:
1. **Settings & Profile**
   - User profile page
   - Account settings
   - Billing/subscription page
   - API keys management

2. **Help & Documentation**
   - Help page
   - Documentation viewer
   - FAQ section

3. **Error Handling**
   - Error boundaries
   - Error pages (404, 500, etc.)
   - Error notifications
   - Retry mechanisms

4. **Performance Optimization**
   - Code splitting
   - Image optimization
   - Caching strategies
   - Bundle optimization

5. **Accessibility**
   - Keyboard navigation
   - ARIA labels
   - Screen reader support
   - Focus management

**Deliverables**:
- ✅ All pages complete
- ✅ Error handling implemented
- ✅ Performance optimized
- ✅ Accessible design
- ✅ Production-ready

---

## Critical Questions to Ask This Role

1. "Is the Next.js 16 setup following latest best practices?"
2. "Are all pages responsive and accessible?"
3. "Is the AI streaming implementation optimal?"
4. "Are error states handled properly?"
5. "Is performance optimized for production?"
6. "Are all Firebase integrations working correctly?"
7. "Is the code editor fully functional?"

---

## Tool Consultation Prompts

### Perplexity Pro

```
Context: [Use CONTEXT_TEMPLATES.md - Code Context]
Technology: Next.js 16.0 + React 19.0 + TypeScript 5.7+

Question: What are the exact breaking changes and migration requirements from Next.js 15 to Next.js 16? Include:
1. API route changes
2. Server components changes
3. React 19 compatibility requirements
4. Turbopack production build configuration
5. Cache components ('use cache') implementation
6. React Compiler setup
7. shadcn/ui compatibility with React 19
8. Known issues and workarounds

Current Version: Planning to use Next.js 16.0 (released October 2025)
```

### Claude Max

```
Context: [Use CONTEXT_TEMPLATES.md - Code Context]
[Paste Next.js code or architecture]

Question: Review this Next.js 16 implementation:
1. Code quality and TypeScript safety
2. React 19 best practices
3. Performance optimizations
4. Security concerns
5. Accessibility issues
6. Error handling
7. Best practices violations

Provide specific line-by-line feedback.
```

### ChatGPT Max

```
Context: Flutty web console - Next.js 16 + React 19

Task: Generate complete Next.js 16 project structure:
- app/ directory with all routes
- components/ directory (shadcn/ui)
- lib/ directory (Firebase, AI SDK setup)
- Complete configuration files
- Authentication implementation
- Chat interface with streaming
- Code editor integration

Requirements:
- Production-ready code
- TypeScript strict mode
- All features from FLUTTY_COMPLETE_GUIDE.md
- Ready for immediate development

Generate complete project structure with implementations.
```

### Figma Pro

```
Context: [Use CONTEXT_TEMPLATES.md - Design Context]

Task: Create complete production-ready design system for Flutty web console:
- Next.js 16 + React 19 + shadcn/ui + Tailwind CSS 4.0
- Complete component library
- All page designs
- Responsive breakpoints
- Dark mode support
- Export CSS variables

See FIGMA_PROMPTS.md for complete requirements.
```

---

## Integration Points

**Works With**:
- **UX Designer** - Design requirements and user flows
- **UI Designer** - Design system and components
- **Firebase Engineer** - Firebase integration
- **System Integration Engineer** - API integration
- **AI Agent Developer** - Agent communication

**Dependencies**:
- Design system from UI Designer (Hour 2-3)
- Firebase setup from Firebase Engineer (Hour 0-2)
- API endpoints from System Integration Engineer (Hour 5-8)

---

## Success Criteria

- ✅ Complete web console functional
- ✅ All pages implemented
- ✅ AI chat working with streaming
- ✅ Code editor fully functional
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark mode working
- ✅ Performance optimized
- ✅ Accessible (WCAG AA)
- ✅ Production-ready code quality

---

## Key Technologies

- **Framework**: Next.js 16.0
- **Runtime**: React 19.0
- **Language**: TypeScript 5.7+
- **Styling**: Tailwind CSS 4.0
- **Components**: shadcn/ui
- **State**: Zustand 5.0 (UI), TanStack Query 5.0 (Server)
- **Editor**: Monaco Editor
- **Firebase**: firebase 11.x (modular SDK)
- **AI**: Vercel AI SDK

---

## Cursor Agent Relationship

**Cursor Agents Can Help**:
- Generate Next.js components
- Create API routes
- Implement Firebase integration
- Set up Vercel AI SDK
- Generate test code
- Optimize performance

**How to Use**:
- Provide component requirements
- Ask for API route implementation
- Request Firebase integration code
- Get AI streaming implementation

---

**Status**: Ready for 12-hour sprint web console development

