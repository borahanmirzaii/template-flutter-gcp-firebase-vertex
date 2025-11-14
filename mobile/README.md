# Flutty Mobile App

AI-powered Flutter app builder for mobile devices. Create Flutter apps through AI on your phone.

## Features

- 🔐 **Authentication**: Email/password and Google Sign-In
- 📱 **Project Management**: Create and manage Flutter app projects
- 💬 **AI Chat Interface**: Describe your app and get generated Flutter code
- 🎨 **Material 3 Design**: Modern UI with light/dark theme support
- 📊 **Dashboard**: View all your projects in one place
- ⚡ **State Management**: Riverpod with code generation
- 🧭 **Navigation**: GoRouter for type-safe routing

## Prerequisites

- Flutter 3.27.x or higher
- Dart 3.6.x or higher
- Firebase project: `gen-lang-client-0847021877`
- iOS 13+ or Android 6.0+ (API 23)

## Setup

### 1. Install Dependencies

```bash
flutter pub get
```

### 2. Configure Firebase

Install FlutterFire CLI (if not already installed):

```bash
dart pub global activate flutterfire_cli
```

Configure Firebase for your project:

```bash
flutterfire configure --project=gen-lang-client-0847021877
```

This will generate `firebase_options.dart` files for each platform.

### 3. Update Firebase Initialization

After running `flutterfire configure`, update `lib/main.dart`:

```dart
await Firebase.initializeApp(
  options: DefaultFirebaseOptions.currentPlatform,
);
```

### 4. Generate Code

Run code generation for Riverpod providers and Freezed models:

```bash
flutter pub run build_runner build --delete-conflicting-outputs
```

### 5. Run the App

```bash
# iOS
flutter run -d ios

# Android
flutter run -d android

# Web
flutter run -d chrome
```

## Project Structure

```
lib/
├── main.dart                 # App entry point
├── app.dart                  # Main app widget
├── features/
│   ├── auth/                 # Authentication
│   │   ├── presentation/     # Login & Signup screens
│   │   └── providers/        # Auth state management
│   ├── dashboard/            # Dashboard feature
│   │   ├── presentation/     # Dashboard screen
│   │   └── providers/        # Projects provider
│   ├── projects/             # Project management
│   │   ├── presentation/     # Project screens
│   │   ├── providers/        # Project providers
│   │   └── models/           # Project models
│   ├── chat/                 # AI chat interface
│   │   ├── presentation/     # Chat screen
│   │   ├── providers/        # Chat state
│   │   └── models/           # Message models
│   └── settings/            # Settings screen
├── shared/
│   ├── theme/               # App theme (Material 3)
│   ├── widgets/             # Shared widgets
│   └── providers/           # Shared providers
└── router/
    └── app_router.dart      # GoRouter configuration
```

## Technology Stack

- **Flutter**: 3.27.x+
- **Dart**: 3.6.x+
- **State Management**: Riverpod 2.6.x (with code generation)
- **Navigation**: GoRouter 14.x
- **Firebase**: 
  - Authentication
  - Firestore (Database)
  - Storage
  - Data Connect (future)
- **Code Generation**: 
  - Freezed (immutable models)
  - json_serializable (JSON serialization)
  - riverpod_generator (provider generation)

## Development

### Code Generation

When you modify providers or models, regenerate code:

```bash
flutter pub run build_runner build --delete-conflicting-outputs
```

For watch mode (auto-regenerate):

```bash
flutter pub run build_runner watch
```

### Testing

```bash
flutter test
```

### Build for Production

```bash
# Android APK
flutter build apk --release

# Android App Bundle
flutter build appbundle --release

# iOS
flutter build ios --release
```

## Firebase Setup

### Enable Authentication Methods

1. Go to Firebase Console → Authentication
2. Enable Email/Password authentication
3. Enable Google Sign-In provider
4. Add authorized domains for web

### Firestore Database

Create a `projects` collection with the following structure:

```typescript
projects/{projectId}
  - userId: string
  - name: string
  - description?: string
  - status: string (draft, generating, completed)
  - createdAt: timestamp
  - updatedAt?: timestamp
```

### Security Rules

Set up Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /projects/{projectId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.userId;
    }
  }
}
```

## Troubleshooting

### Firebase Not Initialized

If you see Firebase initialization errors:

1. Run `flutterfire configure --project=gen-lang-client-0847021877`
2. Ensure `firebase_options.dart` exists
3. Update `main.dart` to use `DefaultFirebaseOptions.currentPlatform`

### Code Generation Errors

If build_runner fails:

```bash
flutter clean
flutter pub get
flutter pub run build_runner clean
flutter pub run build_runner build --delete-conflicting-outputs
```

### iOS Build Issues

```bash
cd ios
pod install
cd ..
flutter run
```

## Contributing

1. Follow Flutter style guide
2. Use Riverpod for state management
3. Keep providers simple and focused
4. Use const constructors where possible
5. Write tests for new features

## License

Private project - All rights reserved
