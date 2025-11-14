// lib/main.dart
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:firebase_core/firebase_core.dart';
import 'app.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  
  // Initialize Firebase
  // Note: Run 'flutterfire configure --project=gen-lang-client-0847021877' 
  // to generate firebase_options.dart
  try {
    await Firebase.initializeApp(
      // options: DefaultFirebaseOptions.currentPlatform, // Uncomment after flutterfire configure
    );
  } catch (e) {
    // Firebase not configured yet - app will still run but Firebase features won't work
    debugPrint('Firebase initialization error: $e');
    debugPrint('Run: flutterfire configure --project=gen-lang-client-0847021877');
  }
  
  runApp(
    const ProviderScope(
      child: App(),
    ),
  );
}
