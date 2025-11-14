// lib/features/chat/providers/chat_provider.dart
import 'package:riverpod_annotation/riverpod_annotation.dart';
import '../models/message_model.dart';

part 'chat_provider.g.dart';

@riverpod
class ChatController extends _$ChatController {
  @override
  List<ChatMessage> build(String projectId) {
    // Initialize with empty list
    // TODO: Load messages from Firestore
    return [];
  }

  void sendMessage(String content) {
    final message = ChatMessage(
      id: DateTime.now().millisecondsSinceEpoch.toString(),
      role: 'user',
      content: content,
      timestamp: DateTime.now(),
    );

    state = [...state, message];

    // TODO: Send to AI backend and add response
    // For now, just echo back
    Future.delayed(const Duration(seconds: 1), () {
      final response = ChatMessage(
        id: DateTime.now().millisecondsSinceEpoch.toString(),
        role: 'assistant',
        content: 'I received: $content',
        timestamp: DateTime.now(),
      );
      state = [...state, response];
    });
  }
}

