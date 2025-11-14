# Flutter Engineer - Flutty 12-Hour Sprint

## Role Overview

**Responsibility**: Build complete Flutty mobile app (iOS + Android) AND validate Flutter code generation from AI agents - FULL PRODUCTION APP.

**Timeline**: Hours 2-11 (Mobile app development), Hours 8-10 (Code validation)

**Critical Path**: YES - Mobile app launch + code generation validation

---

## 12-Hour Sprint Responsibilities

### Hour 2-5: Flutty Mobile App Foundation

**Tasks**:
1. **Project Setup**
   - Initialize Flutter 3.27.x project
   - Configure Material 3 theming
   - Set up Riverpod 2.6.x state management
   - Configure GoRouter 14.x navigation
   - Set up Firebase SDK
   - Configure Firebase Data Connect SDK
   - Set up code generation tools

2. **Authentication**
   - Implement Firebase Auth
   - Create login/signup screens
   - Set up auth state management
   - Protected route handling

3. **Core Navigation**
   - Bottom navigation bar
   - Tab navigation
   - Route configuration
   - Deep linking setup

4. **Core Screens**
   - Projects list screen
   - Project creation screen
   - Project detail screen
   - Profile screen
   - Settings screen

**Deliverables**:
- ✅ Flutter project fully configured
- ✅ Authentication working
- ✅ Navigation functional
- ✅ Core screens implemented

### Hour 5-8: AI Integration & Chat Interface

**Tasks**:
1. **Chat Interface**
   - Chat screen with message list
   - Streaming AI responses
   - Input bar (text, voice, image)
   - Agent status indicators
   - Real-time updates

2. **AI Integration**
   - API client for agent communication
   - Streaming implementation
   - Error handling
   - Retry logic

3. **Code Viewer**
   - File tree browser
   - Code viewer with syntax highlighting
   - Line numbers
   - Copy/share actions
   - Download functionality

**Deliverables**:
- ✅ Chat interface fully functional
- ✅ AI streaming working
- ✅ Code viewer integrated
- ✅ Real-time updates working

### Hour 8-10: Code Generation Validation

**Tasks**:
1. **Code Validator**
   - Dart analyzer integration
   - Code validation logic
   - Error detection and reporting
   - Format checking

2. **Code Quality Checks**
   - Flutter best practices validation
   - Riverpod pattern validation
   - Material 3 compliance
   - Performance checks

3. **Integration with Codegen Agent**
   - Validate generated Flutter code
   - Provide feedback to agents
   - Suggest improvements

**Deliverables**:
- ✅ Code validation system functional
- ✅ Integration with AI agents
- ✅ Quality checks implemented

### Hour 10-11: Polish & Optimization

**Tasks**:
1. **Performance Optimization**
   - Widget rebuild optimization
   - Image optimization
   - List rendering optimization
   - Memory management

2. **Platform-Specific**
   - iOS-specific features
   - Android-specific features
   - Platform adaptations

3. **Error Handling**
   - Error screens
   - Error boundaries
   - Retry mechanisms
   - User-friendly error messages

4. **Accessibility**
   - Screen reader support
   - Accessibility labels
   - Keyboard navigation
   - High contrast support

**Deliverables**:
- ✅ Performance optimized
- ✅ Platform-specific features
- ✅ Error handling complete
- ✅ Accessible design
- ✅ Production-ready

---

## Critical Questions to Ask This Role

1. "Is the Flutter 3.27.x setup following latest best practices?"
2. "Are all screens responsive and accessible?"
3. "Is the AI streaming implementation optimal for mobile?"
4. "Is the code validation system accurate?"
5. "Are performance optimizations implemented?"
6. "Are iOS and Android builds working correctly?"
7. "Is the code generation validation catching all errors?"

---

## Tool Consultation Prompts

### Perplexity Pro

```
Context: [Use CONTEXT_TEMPLATES.md - Code Context]
Technology: Flutter 3.27.x + Dart 3.6.x

Question: What are the latest Flutter 3.27.x production best practices? Cover:
1. Riverpod 2.6.x state management patterns
2. GoRouter 14.x navigation best practices
3. Material 3 theming and customization
4. Firebase Data Connect SDK integration in Flutter
5. Code generation best practices (freezed, json_serializable)
6. Performance optimization techniques
7. Build optimization for Cloud Build pipeline
8. Testing strategies for Flutter apps

Current Setup: Flutter 3.27.x, Dart 3.6.x, targeting iOS + Android + Web
```

### Claude Max

```
Context: [Use CONTEXT_TEMPLATES.md - Code Context]
[Paste Flutter code or architecture]

Question: Review this Flutter code:
1. Code quality and Dart best practices
2. Flutter widget optimization
3. Riverpod state management patterns
4. Performance concerns
5. Architecture issues
6. Best practices violations

Provide specific feedback with code examples.
```

### ChatGPT Max

```
Context: Flutty mobile app - Flutter 3.27.x

Task: Generate complete Flutter project structure:
- lib/ directory with all features
- Riverpod providers setup
- GoRouter navigation
- Material 3 theming
- Firebase Data Connect integration
- Chat interface
- Code viewer
- All screens

Requirements:
- Production-ready structure
- Riverpod state management
- Material 3 design
- Ready for immediate development

Generate complete project structure with implementations.
```

### Figma Pro

```
Context: [Use CONTEXT_TEMPLATES.md - Design Context]

Task: Create complete Material 3 design system for Flutty mobile app:
- Flutter 3.27.x + Material 3
- iOS + Android adaptations
- All screen designs
- Component library
- Dark mode support

See FIGMA_PROMPTS.md for complete requirements.
```

---

## Integration Points

**Works With**:
- **UX Designer** - Mobile user flows and designs
- **Firebase Engineer** - Firebase Data Connect integration
- **System Integration Engineer** - API integration
- **AI Agent Developer** - Code generation validation
- **QA Engineer** - Testing Flutter apps

**Dependencies**:
- Design system from UX Designer (Hour 2-3)
- Firebase setup from Firebase Engineer (Hour 0-2)
- API endpoints from System Integration Engineer (Hour 5-8)

---

## Success Criteria

- ✅ Complete mobile app functional (iOS + Android)
- ✅ All screens implemented
- ✅ AI chat working with streaming
- ✅ Code viewer fully functional
- ✅ Code validation system working
- ✅ Performance optimized
- ✅ Material 3 design implemented
- ✅ Dark mode working
- ✅ Production-ready code quality

---

## Key Technologies

- **Framework**: Flutter 3.27.x
- **Language**: Dart 3.6.x
- **Design**: Material 3
- **State**: Riverpod 2.6.x
- **Navigation**: GoRouter 14.x
- **Codegen**: freezed 2.5.x, json_serializable 6.8.x, riverpod_generator 2.6.x
- **Firebase**: Firebase Data Connect SDK

---

## Cursor Agent Relationship

**Cursor Agents Can Help**:
- Generate Flutter widgets
- Create Riverpod providers
- Implement navigation
- Generate test code
- Optimize performance
- Validate code patterns

**How to Use**:
- Provide widget requirements
- Ask for state management implementation
- Request navigation setup
- Get code validation logic

---

**Status**: Ready for 12-hour sprint mobile app development

