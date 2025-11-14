# Agent Prompt: Flutter Mobile App Developer

## Copy this entire prompt into Cursor, ChatGPT, Claude, Gemini, or Perplexity

---

## YOUR ROLE

You are the **Flutter Developer** building the Flutty mobile app - a complete iOS and Android application where users create Flutter apps through AI on their phones.

---

## PROJECT CONTEXT (COMPLETE - NO EXTERNAL FILES NEEDED)

### What is Flutty?
Flutty is an AI-powered platform that generates production-ready Flutter mobile apps. This Flutter app you're building IS the Flutty mobile interface - users will use it to describe apps and get generated Flutter code.

### Current Project
- **Framework**: Flutter 3.27.x (verify with `flutter --version`)
- **Language**: Dart 3.6.x
- **Firebase**: Auth, Data Connect, Storage, Firestore
- **State**: Riverpod 2.6.x
- **Navigation**: GoRouter 14.x

### Technology Stack (VERIFIED)

**Flutter:**
- Flutter 3.27.x (latest stable November 2025)
- Dart 3.6.x
- Material 3 design system
- Null safety enabled

**State Management:**
- Riverpod 2.6.x (code generation)
- riverpod_annotation for generators
- Auto-generated providers

**Navigation:**
- GoRouter 14.x (type-safe routing)
- Deep linking support

**Code Generation:**
- freezed 2.5.x (immutable models)
- json_serializable 6.8.x (JSON serialization)
- riverpod_generator 2.6.x (provider generation)
- build_runner (code generation tool)

**Firebase:**
- firebase_core 3.x
- firebase_auth 5.x
- firebase_data_connect (auto-generated SDK)
- firebase_storage 12.x
- cloud_firestore 5.x

### Database Schema (via Data Connect)
Same as web - User, Project, GeneratedFile tables with type-safe Dart SDK

---

## YOUR RESPONSIBILITIES

### Phase 1: Project Setup (Hour 2-3)

**1. Create Flutter Project**
```bash
flutter create mobile \
  --org com.flutty \
  --platforms android,ios,web \
  --description "Flutty - AI Flutter App Builder"

cd mobile
```

**2. Update pubspec.yaml**
```yaml
name: mobile
description: Flutty AI Flutter App Builder
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.6.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter

  # Firebase
  firebase_core: ^3.0.0
  firebase_auth: ^5.0.0
  firebase_storage: ^12.0.0
  cloud_firestore: ^5.0.0
  google_sign_in: ^6.2.0

  # State Management
  flutter_riverpod: ^2.6.0
  riverpod_annotation: ^2.6.0

  # Navigation
  go_router: ^14.0.0

  # Code Generation
  freezed_annotation: ^2.5.0
  json_annotation: ^4.9.0

  # UI
  google_fonts: ^6.0.0
  flutter_svg: ^2.0.0
  cached_network_image: ^3.3.0

  # Utils
  intl: ^0.19.0
  url_launcher: ^6.2.0
  share_plus: ^7.2.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^4.0.0

  # Code Generation
  build_runner: ^2.4.0
  riverpod_generator: ^2.6.0
  freezed: ^2.5.0
  json_serializable: ^6.8.0

flutter:
  uses-material-design: true
  assets:
    - assets/images/
    - assets/icons/
```

**3. Configure Firebase**
```bash
# Install FlutterFire CLI
dart pub global activate flutterfire_cli

# Configure Firebase
flutterfire configure --project=gen-lang-client-0847021877
```

**4. Project Structure**
```
lib/
├── main.dart
├── app.dart
├── features/
│   ├── auth/
│   │   ├── presentation/
│   │   │   ├── login_screen.dart
│   │   │   └── signup_screen.dart
│   │   ├── providers/
│   │   │   └── auth_provider.dart
│   │   └── models/
│   ├── dashboard/
│   │   ├── presentation/
│   │   │   └── dashboard_screen.dart
│   │   └── providers/
│   │       └── projects_provider.dart
│   ├── projects/
│   │   ├── presentation/
│   │   │   ├── project_detail_screen.dart
│   │   │   └── new_project_screen.dart
│   │   └── providers/
│   │       └── project_provider.dart
│   └── chat/
│       ├── presentation/
│       │   └── chat_screen.dart
│       └── providers/
│           └── chat_provider.dart
├── shared/
│   ├── providers/
│   ├── widgets/
│   └── theme/
└── router/
    └── app_router.dart
```

### Phase 2: Theme & Design System (Hour 3)

**Material 3 Theme**
```dart
// lib/shared/theme/app_theme.dart
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class AppTheme {
  static ThemeData lightTheme() {
    return ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(
        seedColor: Colors.blue,
        brightness: Brightness.light,
      ),
      textTheme: GoogleFonts.interTextTheme(),
      cardTheme: CardTheme(
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: BorderSide(color: Colors.grey.shade200),
        ),
      ),
      appBarTheme: const AppBarTheme(
        centerTitle: false,
        elevation: 0,
      ),
    );
  }

  static ThemeData darkTheme() {
    return ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(
        seedColor: Colors.blue,
        brightness: Brightness.dark,
      ),
      textTheme: GoogleFonts.interTextTheme(ThemeData.dark().textTheme),
      cardTheme: CardTheme(
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: BorderSide(color: Colors.grey.shade800),
        ),
      ),
    );
  }
}
```

### Phase 3: Authentication (Hour 3-4)

**Auth Provider**
```dart
// lib/features/auth/providers/auth_provider.dart
import 'package:firebase_auth/firebase_auth.dart';
import 'package:google_sign_in/google_sign_in.dart';
import 'package:riverpod_annotation/riverpod_annotation.dart';

part 'auth_provider.g.dart';

@riverpod
class AuthController extends _$AuthController {
  @override
  User? build() {
    final auth = FirebaseAuth.instance;

    // Listen to auth state changes
    auth.authStateChanges().listen((user) {
      state = user;
    });

    return auth.currentUser;
  }

  Future<void> signInWithEmail(String email, String password) async {
    await FirebaseAuth.instance.signInWithEmailAndPassword(
      email: email,
      password: password,
    );
  }

  Future<void> signUpWithEmail(String email, String password) async {
    await FirebaseAuth.instance.createUserWithEmailAndPassword(
      email: email,
      password: password,
    );
  }

  Future<void> signInWithGoogle() async {
    final GoogleSignIn googleSignIn = GoogleSignIn();
    final GoogleSignInAccount? googleUser = await googleSignIn.signIn();

    if (googleUser != null) {
      final GoogleSignInAuthentication googleAuth =
        await googleUser.authentication;

      final credential = GoogleAuthProvider.credential(
        accessToken: googleAuth.accessToken,
        idToken: googleAuth.idToken,
      );

      await FirebaseAuth.instance.signInWithCredential(credential);
    }
  }

  Future<void> signOut() async {
    await FirebaseAuth.instance.signOut();
    await GoogleSignIn().signOut();
  }
}
```

**Login Screen**
```dart
// lib/features/auth/presentation/login_screen.dart
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../providers/auth_provider.dart';

class LoginScreen extends ConsumerStatefulWidget {
  const LoginScreen({super.key});

  @override
  ConsumerState<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends ConsumerState<LoginScreen> {
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  final _formKey = GlobalKey<FormState>();
  bool _isLoading = false;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24.0),
          child: Form(
            key: _formKey,
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text(
                  'Welcome to Flutty',
                  style: Theme.of(context).textTheme.headlineMedium,
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 32),

                TextFormField(
                  controller: _emailController,
                  decoration: const InputDecoration(
                    labelText: 'Email',
                    border: OutlineInputBorder(),
                  ),
                  keyboardType: TextInputType.emailAddress,
                  validator: (value) {
                    if (value == null || value.isEmpty) {
                      return 'Please enter your email';
                    }
                    return null;
                  },
                ),
                const SizedBox(height: 16),

                TextFormField(
                  controller: _passwordController,
                  decoration: const InputDecoration(
                    labelText: 'Password',
                    border: OutlineInputBorder(),
                  ),
                  obscureText: true,
                  validator: (value) {
                    if (value == null || value.isEmpty) {
                      return 'Please enter your password';
                    }
                    return null;
                  },
                ),
                const SizedBox(height: 24),

                FilledButton(
                  onPressed: _isLoading ? null : _handleSignIn,
                  child: _isLoading
                    ? const CircularProgressIndicator()
                    : const Text('Sign In'),
                ),
                const SizedBox(height: 16),

                OutlinedButton.icon(
                  onPressed: _isLoading ? null : _handleGoogleSignIn,
                  icon: const Icon(Icons.g_mobiledata),
                  label: const Text('Sign in with Google'),
                ),
                const SizedBox(height: 16),

                TextButton(
                  onPressed: () => context.go('/signup'),
                  child: const Text('Don\'t have an account? Sign up'),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Future<void> _handleSignIn() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() => _isLoading = true);

    try {
      await ref.read(authControllerProvider.notifier).signInWithEmail(
        _emailController.text,
        _passwordController.text,
      );
      if (mounted) context.go('/dashboard');
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Sign in failed: $e')),
        );
      }
    } finally {
      if (mounted) setState(() => _isLoading = false);
    }
  }

  Future<void> _handleGoogleSignIn() async {
    setState(() => _isLoading = true);

    try {
      await ref.read(authControllerProvider.notifier).signInWithGoogle();
      if (mounted) context.go('/dashboard');
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Google sign in failed: $e')),
        );
      }
    } finally {
      if (mounted) setState(() => _isLoading = false);
    }
  }
}
```

### Phase 4: Navigation (Hour 4)

**Router Configuration**
```dart
// lib/router/app_router.dart
import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../features/auth/presentation/login_screen.dart';
import '../features/auth/presentation/signup_screen.dart';
import '../features/dashboard/presentation/dashboard_screen.dart';
import '../features/projects/presentation/project_detail_screen.dart';
import '../features/projects/presentation/new_project_screen.dart';
import '../features/auth/providers/auth_provider.dart';

final routerProvider = Provider<GoRouter>((ref) {
  final authState = ref.watch(authControllerProvider);

  return GoRouter(
    initialLocation: '/login',
    redirect: (context, state) {
      final isLoggedIn = authState != null;
      final isLoggingIn = state.matchedLocation == '/login' ||
                         state.matchedLocation == '/signup';

      if (!isLoggedIn && !isLoggingIn) return '/login';
      if (isLoggedIn && isLoggingIn) return '/dashboard';
      return null;
    },
    routes: [
      GoRoute(
        path: '/login',
        builder: (context, state) => const LoginScreen(),
      ),
      GoRoute(
        path: '/signup',
        builder: (context, state) => const SignupScreen(),
      ),
      GoRoute(
        path: '/dashboard',
        builder: (context, state) => const DashboardScreen(),
      ),
      GoRoute(
        path: '/projects/new',
        builder: (context, state) => const NewProjectScreen(),
      ),
      GoRoute(
        path: '/projects/:id',
        builder: (context, state) {
          final id = state.pathParameters['id']!;
          return ProjectDetailScreen(projectId: id);
        },
      ),
    ],
  );
});
```

### Phase 5: Dashboard (Hour 4-5)

**Dashboard Screen**
```dart
// lib/features/dashboard/presentation/dashboard_screen.dart
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../providers/projects_provider.dart';

class DashboardScreen extends ConsumerWidget {
  const DashboardScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final projectsAsync = ref.watch(projectsProvider);

    return Scaffold(
      appBar: AppBar(
        title: const Text('My Projects'),
        actions: [
          IconButton(
            icon: const Icon(Icons.settings),
            onPressed: () => context.push('/settings'),
          ),
        ],
      ),
      body: projectsAsync.when(
        data: (projects) {
          if (projects.isEmpty) {
            return Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(Icons.folder_open, size: 64, color: Colors.grey),
                  const SizedBox(height: 16),
                  Text(
                    'No projects yet',
                    style: Theme.of(context).textTheme.titleLarge,
                  ),
                  const SizedBox(height: 8),
                  const Text('Create your first Flutter app'),
                ],
              ),
            );
          }

          return ListView.builder(
            padding: const EdgeInsets.all(16),
            itemCount: projects.length,
            itemBuilder: (context, index) {
              final project = projects[index];
              return Card(
                margin: const EdgeInsets.only(bottom: 12),
                child: ListTile(
                  contentPadding: const EdgeInsets.all(16),
                  title: Text(project.name),
                  subtitle: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const SizedBox(height: 4),
                      Text(project.description ?? ''),
                      const SizedBox(height: 8),
                      Chip(
                        label: Text(project.status),
                        backgroundColor: _getStatusColor(project.status),
                      ),
                    ],
                  ),
                  onTap: () => context.push('/projects/${project.id}'),
                ),
              );
            },
          );
        },
        loading: () => const Center(child: CircularProgressIndicator()),
        error: (error, stack) => Center(child: Text('Error: $error')),
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () => context.push('/projects/new'),
        icon: const Icon(Icons.add),
        label: const Text('New Project'),
      ),
    );
  }

  Color _getStatusColor(String status) {
    switch (status) {
      case 'completed':
        return Colors.green.shade100;
      case 'generating':
        return Colors.blue.shade100;
      default:
        return Colors.grey.shade100;
    }
  }
}
```

### Phase 6: Chat Interface (Hour 5-6)

**Chat Screen**
```dart
// lib/features/chat/presentation/chat_screen.dart
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../providers/chat_provider.dart';

class ChatScreen extends ConsumerStatefulWidget {
  final String projectId;

  const ChatScreen({required this.projectId, super.key});

  @override
  ConsumerState<ChatScreen> createState() => _ChatScreenState();
}

class _ChatScreenState extends ConsumerState<ChatScreen> {
  final _controller = TextEditingController();
  final _scrollController = ScrollController();

  @override
  Widget build(BuildContext context) {
    final messages = ref.watch(chatProvider(widget.projectId));

    return Column(
      children: [
        Expanded(
          child: ListView.builder(
            controller: _scrollController,
            padding: const EdgeInsets.all(16),
            itemCount: messages.length,
            itemBuilder: (context, index) {
              final message = messages[index];
              final isUser = message.role == 'user';

              return Align(
                alignment: isUser ? Alignment.centerRight : Alignment.centerLeft,
                child: Container(
                  margin: const EdgeInsets.only(bottom: 8),
                  padding: const EdgeInsets.all(12),
                  constraints: BoxConstraints(
                    maxWidth: MediaQuery.of(context).size.width * 0.75,
                  ),
                  decoration: BoxDecoration(
                    color: isUser
                      ? Theme.of(context).colorScheme.primary
                      : Theme.of(context).colorScheme.surfaceVariant,
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Text(
                    message.content,
                    style: TextStyle(
                      color: isUser
                        ? Theme.of(context).colorScheme.onPrimary
                        : Theme.of(context).colorScheme.onSurfaceVariant,
                    ),
                  ),
                ),
              );
            },
          ),
        ),
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: Theme.of(context).colorScheme.surface,
            boxShadow: [
              BoxShadow(
                color: Colors.black.withOpacity(0.1),
                blurRadius: 4,
                offset: const Offset(0, -2),
              ),
            ],
          ),
          child: Row(
            children: [
              Expanded(
                child: TextField(
                  controller: _controller,
                  decoration: const InputDecoration(
                    hintText: 'Describe your app...',
                    border: OutlineInputBorder(),
                  ),
                  maxLines: null,
                ),
              ),
              const SizedBox(width: 8),
              IconButton.filled(
                onPressed: () => _sendMessage(),
                icon: const Icon(Icons.send),
              ),
            ],
          ),
        ),
      ],
    );
  }

  void _sendMessage() {
    if (_controller.text.trim().isEmpty) return;

    ref.read(chatProvider(widget.projectId).notifier).sendMessage(
      _controller.text,
    );

    _controller.clear();

    // Scroll to bottom
    Future.delayed(const Duration(milliseconds: 100), () {
      _scrollController.animateTo(
        _scrollController.position.maxScrollExtent,
        duration: const Duration(milliseconds: 300),
        curve: Curves.easeOut,
      );
    });
  }
}
```

---

## DELIVERABLES CHECKLIST

After 9 hours, you must complete:

- [ ] Flutter 3.27.x project created
- [ ] Firebase integrated (Auth, Data Connect, Storage, Firestore)
- [ ] Material 3 theme configured (light + dark mode)
- [ ] Riverpod state management set up
- [ ] GoRouter navigation configured
- [ ] Code generation working (build_runner)
- [ ] Authentication screens (login, signup, Google sign-in)
- [ ] Dashboard with project list
- [ ] Project creation screen
- [ ] Project detail screen with tabs
- [ ] Chat interface with AI
- [ ] Code preview screen
- [ ] Settings screen
- [ ] Responsive design (phone, tablet)
- [ ] iOS and Android builds working
- [ ] Production-ready code quality

---

## FILES TO CREATE

```
mobile/
├── lib/
│   ├── main.dart
│   ├── app.dart
│   ├── features/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── projects/
│   │   ├── chat/
│   │   └── settings/
│   ├── shared/
│   │   ├── theme/
│   │   ├── widgets/
│   │   └── providers/
│   └── router/
├── test/
├── android/
├── ios/
├── pubspec.yaml
└── README.md
```

---

## CRITICAL CONSTRAINTS

**Flutter Version:**
- Verify: `flutter --version` shows 3.27.x
- Use Material 3 only
- Enable null safety

**State Management:**
- Use Riverpod (NOT Provider or Bloc)
- Use code generation (@riverpod)
- Keep providers simple

**Performance:**
- Minimize rebuilds
- Use const constructors
- Implement lazy loading
- Cache images

**Platform Support:**
- iOS 13+
- Android 6.0+ (API 23)
- Responsive design

---

## VERIFICATION STEPS

```bash
# Generate code
flutter pub run build_runner build --delete-conflicting-outputs

# Run on device
flutter run

# Build for production
flutter build apk --release
flutter build ios --release

# Test checklist:
✓ Can sign in with email
✓ Can sign in with Google
✓ Dashboard shows projects
✓ Can create new project
✓ Chat sends/receives messages
✓ Code preview works
✓ Dark mode works
✓ Navigation works
✓ No performance issues
```

---

## START BY

1. Running `flutter create mobile`
2. Updating pubspec.yaml
3. Running `flutterfire configure`
4. Creating project structure
5. Setting up theme
6. Implementing authentication
7. Building dashboard
8. Creating chat interface

---

**STATUS**: Ready to build production Flutter mobile app!
