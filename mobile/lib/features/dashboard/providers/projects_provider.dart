// lib/features/dashboard/providers/projects_provider.dart
import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:riverpod_annotation/riverpod_annotation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../projects/models/project_model.dart';

part 'projects_provider.g.dart';

@riverpod
Future<List<Project>> projects(ProjectsRef ref) async {
  final user = FirebaseAuth.instance.currentUser;
  if (user == null) return [];

  final snapshot = await FirebaseFirestore.instance
      .collection('projects')
      .where('userId', isEqualTo: user.uid)
      .orderBy('createdAt', descending: true)
      .get();

  return snapshot.docs
      .map((doc) => Project.fromJson({
            'id': doc.id,
            ...doc.data(),
            'createdAt': (doc.data()['createdAt'] as Timestamp).toDate(),
            if (doc.data()['updatedAt'] != null)
              'updatedAt': (doc.data()['updatedAt'] as Timestamp).toDate(),
          }))
      .toList();
}

