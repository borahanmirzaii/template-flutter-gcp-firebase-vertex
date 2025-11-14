// Firebase Data Connect SDK Integration
// Purpose: Type-safe database operations using Firebase Data Connect
// Effect: Provides type-safe wrappers for all database queries and mutations
// Decision: Use auto-generated SDK with wrapper functions for error handling
// Note: Temporarily using Firestore until Data Connect SDK is generated

import { executeQuery, executeMutation } from 'firebase/data-connect';
import { collection, query, where, getDocs, doc, getDoc, addDoc, updateDoc, orderBy, limit as firestoreLimit } from 'firebase/firestore';
import { db } from './firebase';
import type { Project, GeneratedFile } from './types';

// Note: These imports will be available after running:
// firebase dataconnect:sdk:generate --connector=flutty-connector --language=typescript --output=web/lib/dataconnect
// Once SDK is generated, replace Firestore implementation with Data Connect calls

// Temporary Firestore implementation (until Data Connect SDK is generated)
export async function getUserProjects(limitNum: number = 20, offset: number = 0): Promise<Project[]> {
  try {
    // TODO: Replace with Data Connect once SDK is generated
    // const result = await executeQuery(listProjects());
    // return result.data.project_many;
    
    // Temporary Firestore implementation
    const projectsRef = collection(db, 'projects');
    const q = query(
      projectsRef,
      orderBy('created_at', 'desc'),
      firestoreLimit(limitNum)
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      created_at: doc.data().created_at?.toDate?.()?.toISOString() || new Date().toISOString(),
      updated_at: doc.data().updated_at?.toDate?.()?.toISOString() || new Date().toISOString(),
    })) as Project[];
  } catch (error) {
    console.error('Failed to fetch projects:', error);
    throw error;
  }
}

export async function getProjectById(projectId: string): Promise<Project> {
  try {
    // TODO: Replace with Data Connect once SDK is generated
    // const result = await executeQuery(getProject({ projectId }));
    // return result.data.project;
    
    // Temporary Firestore implementation
    const projectRef = doc(db, 'projects', projectId);
    const projectSnap = await getDoc(projectRef);
    
    if (!projectSnap.exists()) {
      throw new Error('Project not found');
    }
    
    const data = projectSnap.data();
    return {
      id: projectSnap.id,
      ...data,
      created_at: data.created_at?.toDate?.()?.toISOString() || new Date().toISOString(),
      updated_at: data.updated_at?.toDate?.()?.toISOString() || new Date().toISOString(),
    } as Project;
  } catch (error) {
    console.error('Failed to fetch project:', error);
    throw error;
  }
}

export async function createNewProject(
  name: string,
  description?: string,
  requirements?: any,
  userId?: string
): Promise<{ id: string }> {
  try {
    // TODO: Replace with Data Connect once SDK is generated
    // const result = await executeMutation(createProject({ name, description, requirements }));
    // return result.data.project_insert;
    
    // Temporary Firestore implementation
    const projectsRef = collection(db, 'projects');
    const now = new Date().toISOString();
    
    const newProject = {
      name,
      description: description || '',
      status: 'INITIALIZING',
      requirements: requirements || {},
      user_id: userId || '',
      created_at: now,
      updated_at: now,
    };
    
    const docRef = await addDoc(projectsRef, newProject);
    return { id: docRef.id };
  } catch (error) {
    console.error('Failed to create project:', error);
    throw error;
  }
}

export async function updateProject(projectId: string, status: string): Promise<void> {
  try {
    // TODO: Replace with Data Connect once SDK is generated
    // const result = await executeMutation(updateProjectStatus({ projectId, status }));
    // return result.data.project_update;
    
    // Temporary Firestore implementation
    const projectRef = doc(db, 'projects', projectId);
    await updateDoc(projectRef, {
      status,
      updated_at: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Failed to update project:', error);
    throw error;
  }
}

export async function searchSimilarCodeRAG(embedding: number[], limit: number = 10): Promise<GeneratedFile[]> {
  try {
    // TODO: Replace with Data Connect once SDK is generated
    // const result = await executeQuery(searchSimilarCode({ embedding, limit }));
    // return result.data.generatedFile_many;
    
    // Temporary: Return empty array until Data Connect SDK is ready
    // This will work once pgvector similarity search is set up
    console.warn('RAG search not yet implemented - requires Data Connect SDK');
    return [];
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
): Promise<{ id: string }> {
  try {
    // TODO: Replace with Data Connect once SDK is generated
    // const result = await executeMutation(saveGeneratedFile({
    //   projectId, path, content, language, embedding: embedding || []
    // }));
    // return result.data.generatedFile_insert;
    
    // Temporary Firestore implementation
    const filesRef = collection(db, 'projects', projectId, 'files');
    const now = new Date().toISOString();
    
    const newFile = {
      project_id: projectId,
      path,
      content,
      language,
      created_at: now,
      // embedding will be stored once Data Connect is set up
    };
    
    const docRef = await addDoc(filesRef, newFile);
    return { id: docRef.id };
  } catch (error) {
    console.error('Failed to save file:', error);
    throw error;
  }
}

// Export types for use in components
export type { Project, GeneratedFile } from './types';
