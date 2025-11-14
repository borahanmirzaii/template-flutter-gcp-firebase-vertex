# Figma Pro Prompts for Flutty Design Generation

## Overview

Complete design generation prompts for Figma Pro to create production-ready designs for Flutty web console and mobile app in the 12-hour sprint.

---

## Complete Web Console Design System

### Full Design System Generation

```
Context: Building Flutty web console - FULL PRODUCTION APP
Technology: Next.js 16.0 + React 19.0 + TypeScript 5.7+ + Tailwind CSS 4.0 + shadcn/ui
Timeline: Need complete design system in 2-3 hours
Export: CSS variables for Tailwind config, component specs for developers

Task: Create COMPLETE production-ready design system including:

1. COLOR SYSTEM:
   - Complete color palette (primary, secondary, accent, neutral)
   - Light mode colors (all shades 50-950)
   - Dark mode colors (all shades 50-950)
   - Semantic colors (success, warning, error, info)
   - Background colors (base, elevated, overlay)
   - Text colors (primary, secondary, muted, disabled)
   - Border colors
   - Export as CSS variables: --color-primary-500, etc.

2. TYPOGRAPHY SYSTEM:
   - Font families (sans-serif for UI, monospace for code)
   - Font sizes (xs, sm, base, lg, xl, 2xl, 3xl, 4xl, 5xl, 6xl)
   - Font weights (light, normal, medium, semibold, bold)
   - Line heights for each size
   - Letter spacing
   - Export as CSS variables: --font-size-base, --line-height-base, etc.

3. SPACING SYSTEM:
   - 4px grid system (0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128)
   - Padding scale
   - Margin scale
   - Gap scale
   - Export as CSS variables: --spacing-4, --spacing-8, etc.

4. BORDER RADIUS SYSTEM:
   - None, sm, base, md, lg, xl, 2xl, 3xl, full
   - Export as CSS variables: --radius-sm, --radius-base, etc.

5. SHADOW SYSTEM:
   - Elevation levels (0-24)
   - Light mode shadows
   - Dark mode shadows
   - Export as CSS variables: --shadow-sm, --shadow-md, etc.

6. ANIMATION/TRANSITION TOKENS:
   - Duration (fast, base, slow)
   - Easing functions (ease-in, ease-out, ease-in-out)
   - Export as CSS variables: --duration-fast, --ease-in-out, etc.

Requirements:
- Production-ready, polished design system
- shadcn/ui component patterns
- Material 3 design principles
- WCAG AA accessibility compliance
- Export-ready for Tailwind CSS 4.0 configuration
- Dark mode support throughout
```

### Complete Component Library

```
Context: Flutty web console - shadcn/ui compatible components
Design System: [Reference the design system created above]
Framework: Next.js 16 + React 19 + Tailwind CSS 4.0

Task: Create COMPLETE component library with all shadcn/ui components:

1. FORM COMPONENTS:
   - Input (text, email, password, number, search)
   - Textarea (with resize options)
   - Select (single, multi-select)
   - Checkbox (single, group)
   - Radio (single, group)
   - Switch/Toggle
   - Slider/Range
   - Date Picker
   - File Upload
   - All states: default, hover, focus, disabled, error

2. BUTTON COMPONENTS:
   - Primary button (all sizes: sm, md, lg)
   - Secondary button
   - Ghost button
   - Outline button
   - Destructive button
   - Icon button
   - Button group
   - Loading state
   - All states: default, hover, active, disabled, loading

3. NAVIGATION COMPONENTS:
   - Sidebar navigation (collapsible)
   - Top navigation bar
   - Breadcrumbs
   - Tabs (horizontal, vertical)
   - Pagination
   - Menu/Dropdown
   - Command palette
   - Mobile navigation drawer

4. DATA DISPLAY COMPONENTS:
   - Table (sortable, filterable, paginated)
   - Card (with header, footer, actions)
   - Badge/Tag (all variants)
   - Avatar (single, group)
   - Tooltip
   - Popover
   - Accordion
   - Tabs (content)
   - List (ordered, unordered, with icons)

5. FEEDBACK COMPONENTS:
   - Alert (success, warning, error, info)
   - Toast/Notification (all variants)
   - Dialog/Modal (small, medium, large, fullscreen)
   - Sheet/Drawer (left, right, top, bottom)
   - Progress bar (linear, circular)
   - Skeleton loader
   - Empty state
   - Error state

6. LAYOUT COMPONENTS:
   - Container (max-width variants)
   - Grid system (responsive)
   - Flex layouts
   - Separator/Divider
   - Stack/VStack/HStack

7. CHAT INTERFACE COMPONENTS:
   - Message bubble (user, assistant, system)
   - Chat input (with send button, attachments)
   - Typing indicator
   - Message timestamp
   - Message actions (copy, regenerate, etc.)
   - Chat container/layout

8. CODE EDITOR COMPONENTS:
   - Code block (with syntax highlighting)
   - Line numbers
   - Copy button
   - Language selector
   - Code editor container
   - File tree browser
   - Minimap

9. PROJECT MANAGEMENT COMPONENTS:
   - Project card (with preview, actions)
   - File tree (expandable, selectable)
   - Status badge (initializing, generating, completed, error)
   - Progress indicator (multi-step)
   - Project list/grid view
   - Filter/Search bar

10. SPECIALIZED COMPONENTS:
    - Agent status indicator (13 agents)
    - Real-time progress tracker
    - Code preview panel
    - Download button (with dropdown for formats)
    - Share button
    - Settings panel

Requirements:
- All components follow shadcn/ui patterns
- Responsive design (mobile, tablet, desktop)
- Dark mode variants for all components
- Accessible (keyboard navigation, ARIA labels)
- Export component specifications for developers
- Include usage examples and variants
```

### Complete Page Designs

```
Context: Flutty web console - all pages needed for production
Design System: [Reference design system]
Component Library: [Reference component library]
Framework: Next.js 16 + React 19

Task: Create COMPLETE page designs for all Flutty console pages:

1. LANDING/ONBOARDING PAGE:
   - Hero section with value proposition
   - Feature highlights
   - CTA buttons (Get Started, Sign In)
   - Social proof/testimonials
   - Footer with links
   - Responsive: mobile, tablet, desktop

2. DASHBOARD PAGE:
   - Header with user menu, notifications
   - Sidebar navigation
   - Project list/grid view
   - Quick stats (projects created, apps generated)
   - Recent activity feed
   - Quick actions (New Project button)
   - Empty state (when no projects)
   - Responsive layout

3. PROJECT CREATION WIZARD (Multi-step):
   - Step 1: Project name and description
   - Step 2: Requirements input (chat interface)
   - Step 3: Architecture selection (optional)
   - Step 4: Review and confirm
   - Progress indicator
   - Navigation (Next, Back, Cancel)
   - Responsive: mobile-friendly wizard

4. CHAT INTERFACE PAGE:
   - Chat container with message history
   - Message bubbles (user, assistant)
   - Streaming message indicator
   - Chat input with send button
   - Agent status indicators
   - File attachments
   - Code preview panels
   - Responsive: mobile chat interface

5. CODE EDITOR VIEW PAGE:
   - File tree sidebar (collapsible)
   - Code editor main area
   - Preview panel (optional split view)
   - Toolbar (save, download, share, settings)
   - Syntax highlighting
   - Line numbers
   - Minimap
   - Responsive: mobile code view

6. PROJECT SETTINGS PAGE:
   - Settings tabs (General, Build, Deploy, Billing)
   - Form inputs for each setting
   - Save/Cancel buttons
   - Danger zone (delete project)
   - Responsive: mobile settings

7. USER PROFILE/SETTINGS PAGE:
   - Profile information form
   - Avatar upload
   - Account settings
   - Notification preferences
   - Billing information
   - API keys management
   - Responsive: mobile profile

8. BILLING/SUBSCRIPTION PAGE:
   - Current plan display
   - Plan comparison table
   - Upgrade/downgrade options
   - Payment method management
   - Billing history
   - Usage statistics
   - Responsive: mobile billing

9. HELP/DOCUMENTATION PAGE:
   - Search documentation
   - Table of contents
   - Article content area
   - Related articles
   - Feedback form
   - Responsive: mobile docs

10. ERROR PAGES:
    - 404 Not Found
    - 500 Server Error
    - 403 Forbidden
    - Network Error
    - All with helpful messages and CTAs

Requirements:
- All pages use design system and component library
- Consistent navigation and layout
- Responsive breakpoints: mobile (<640px), tablet (640-1024px), desktop (1024-1440px), large (>1440px)
- Dark mode variants for all pages
- Accessible design (WCAG AA)
- Export page specifications with component usage
```

---

## Mobile App Design (Flutter)

### Flutter Mobile App Design System

```
Context: Flutty mobile app - Flutter 3.27.x + Material 3
Platform: iOS + Android
Design: Material 3 design system
Timeline: Need complete design in 2-3 hours

Task: Create COMPLETE Material 3 design system for Flutty mobile app:

1. COLOR SYSTEM (Material 3):
   - Primary color palette (all shades)
   - Secondary color palette
   - Tertiary color palette
   - Error, warning, success, info colors
   - Surface colors (surface, surface-variant)
   - Background colors
   - On-surface colors (text on surfaces)
   - Export as Flutter Color values

2. TYPOGRAPHY (Material 3):
   - Display styles (Large, Medium, Small)
   - Headline styles (Large, Medium, Small)
   - Title styles (Large, Medium, Small)
   - Body styles (Large, Medium, Small)
   - Label styles (Large, Medium, Small)
   - Font families (Roboto for Android, SF Pro for iOS)
   - Export as Flutter TextTheme

3. SPACING SYSTEM:
   - 4dp grid system
   - Padding scale
   - Margin scale
   - Export as Flutter EdgeInsets/Double values

4. COMPONENT THEMING:
   - Button styles (Filled, Outlined, Text, Icon)
   - Card styles
   - Input field styles
   - AppBar styles
   - Bottom navigation styles
   - All Material 3 component variants

5. DARK MODE:
   - Complete dark mode color scheme
   - All component dark variants
   - Export as separate theme

Requirements:
- Material 3 design principles
- iOS and Android platform adaptations
- Dark mode support
- Export-ready for Flutter theming
```

### Flutter Mobile App Screens

```
Context: Flutty mobile app - complete app screens
Design System: [Reference Material 3 design system]
Framework: Flutter 3.27.x + Material 3 + Riverpod 2.6.x

Task: Create COMPLETE screen designs for Flutty mobile app:

1. ONBOARDING FLOW:
   - Welcome screen
   - Feature introduction (3-4 screens)
   - Sign up/Sign in screen
   - Permissions request (if needed)

2. MAIN NAVIGATION:
   - Bottom navigation bar (Projects, Create, Chat, Profile)
   - Tab navigation within screens

3. PROJECTS LIST SCREEN:
   - Project cards (grid/list view toggle)
   - Search bar
   - Filter options
   - Empty state
   - Pull to refresh
   - FAB for new project

4. PROJECT CREATION SCREEN:
   - Requirements input (chat interface)
   - Voice input option
   - Image upload option
   - Agent status indicators
   - Progress tracking

5. CHAT INTERFACE SCREEN:
   - Message list (user, assistant)
   - Streaming indicator
   - Input bar (text, voice, image)
   - Agent status
   - Code preview (expandable)

6. CODE VIEWER SCREEN:
   - File list (expandable tree)
   - Code viewer with syntax highlighting
   - Line numbers
   - Copy/share actions
   - Download options

7. PROJECT DETAILS SCREEN:
   - Project info
   - Generated files list
   - Build status
   - Download options
   - Share options
   - Settings

8. PROFILE SCREEN:
   - User info
   - Account settings
   - Subscription info
   - Usage statistics
   - Logout

9. SETTINGS SCREEN:
   - App settings
   - Notification preferences
   - Theme selection (light/dark/system)
   - About/Help

10. ERROR STATES:
    - Network error
    - Loading states
    - Empty states
    - Error messages

Requirements:
- Material 3 design throughout
- iOS and Android platform-specific adaptations
- Responsive to different screen sizes
- Dark mode variants
- Accessible design
- Export screen specifications for Flutter developers
```

---

## Export Specifications

### CSS Variables Export

```
Context: Design system created in Figma
Framework: Tailwind CSS 4.0 configuration

Task: Export design tokens as CSS variables in this format:

:root {
  /* Colors */
  --color-primary-50: #...;
  --color-primary-100: #...;
  /* ... all color shades */
  
  /* Typography */
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  /* ... all font sizes */
  
  /* Spacing */
  --spacing-0: 0;
  --spacing-4: 0.25rem;
  /* ... all spacing values */
  
  /* ... all other design tokens */
}

[data-theme="dark"] {
  /* Dark mode overrides */
}

Export as: CSS file ready for Tailwind config
```

### Component Specifications Export

```
Context: Component library created in Figma

Task: For each component, export:
1. Component name and description
2. Variants and states
3. Dimensions and spacing
4. Typography used
5. Colors used
6. Interactive states (hover, focus, active, disabled)
7. Responsive breakpoints
8. Accessibility requirements
9. Usage examples
10. Code implementation notes

Export as: Markdown documentation for developers
```

---

## Iterative Refinement Prompts

### Design Review

```
Context: [Paste Figma design link or describe design]

Question: Review this design and identify:
1. Accessibility issues (WCAG AA compliance)
2. Responsive design gaps
3. Inconsistencies with design system
4. Missing states or variants
5. Usability improvements
6. Performance considerations (image optimization, etc.)
7. Export readiness (are all tokens exportable?)

Provide specific, actionable feedback.
```

### Design System Validation

```
Context: [Paste design system]

Question: Validate this design system:
1. Is it complete for production use?
2. Are all necessary tokens included?
3. Are there inconsistencies?
4. Does it follow Material 3 / shadcn/ui patterns correctly?
5. Is dark mode properly implemented?
6. Are export formats correct?

Provide validation and improvement suggestions.
```

---

## Usage Instructions

1. **Start with Design System** - Generate complete design system first
2. **Create Component Library** - Build all components using design system
3. **Design Pages** - Create all pages using components
4. **Export Specifications** - Export CSS variables and component specs
5. **Iterate** - Use review prompts to refine designs
6. **Handoff** - Provide complete design files and specs to developers

---

## Best Practices

- **Start Broad**: Design system → Components → Pages
- **Be Consistent**: Use design system throughout
- **Think Responsive**: Design for all breakpoints
- **Consider Dark Mode**: Design both themes
- **Export Ready**: Ensure all tokens are exportable
- **Document**: Provide clear specs for developers
- **Iterate**: Use review prompts to improve

---

**Status**: Ready for 12-hour sprint design generation

