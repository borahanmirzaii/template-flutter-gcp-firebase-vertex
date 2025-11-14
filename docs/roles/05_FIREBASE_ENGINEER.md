# Firebase Engineer - Flutty 12-Hour Sprint

## Role Overview

**Responsibility**: Configure and integrate all Firebase services for Flutty platform - FULL PRODUCTION SETUP.

**Timeline**: Hours 0-2 (Setup), Hours 2-8 (Integration), Hours 8-10 (Optimization)

**Critical Path**: YES - Firebase is core infrastructure

---

## 12-Hour Sprint Responsibilities

### Hour 0-2: Firebase Setup

**Tasks**:
1. **Firebase Project Setup**
   - Initialize Firebase in GCP project
   - Configure Firebase console
   - Set up Firebase CLI

2. **Firebase Auth**
   - Enable authentication providers (Email, Google)
   - Configure OAuth settings
   - Set up user management

3. **Firestore**
   - Create database (Native mode)
   - Set up collections structure
   - Configure security rules
   - Set up indexes

4. **Firebase Storage**
   - Configure storage buckets
   - Set up folder structure
   - Configure security rules

5. **Firebase Hosting**
   - Configure hosting site
   - Set up custom domain (if needed)
   - Configure redirects

6. **Firebase App Check**
   - Configure reCAPTCHA v3 (web)
   - Configure DeviceCheck/Play Integrity (mobile)
   - Set up enforcement

7. **Firebase Data Connect**
   - Create PostgreSQL instance
   - Create Data Connect backend
   - Configure schema connection
   - Set up migrations
   - Configure auth mapping

**Deliverables**:
- ✅ All Firebase services configured
- ✅ Security rules implemented
- ✅ Data Connect connected
- ✅ App Check enforced

### Hour 2-8: Integration

**Tasks**:
1. **Web Console Integration**
   - Firebase Auth integration
   - Firestore real-time updates
   - Storage file uploads
   - Data Connect queries

2. **Mobile App Integration**
   - Firebase Auth integration
   - Firestore real-time updates
   - Storage file access
   - Data Connect SDK integration

3. **Backend Integration**
   - Firebase Admin SDK setup
   - Service account authentication
   - Firestore admin operations
   - Data Connect admin operations

**Deliverables**:
- ✅ Web console fully integrated
- ✅ Mobile app fully integrated
- ✅ Backend services integrated

### Hour 8-10: Optimization

**Tasks**:
1. **Performance Optimization**
   - Query optimization
   - Index optimization
   - Caching strategies
   - Connection pooling

2. **Cost Optimization**
   - Operation optimization
   - Storage optimization
   - Function optimization

3. **Security Review**
   - Security rules review
   - App Check validation
   - Access control validation

**Deliverables**:
- ✅ Performance optimized
- ✅ Costs optimized
- ✅ Security validated

---

## Critical Questions to Ask This Role

1. "Are all Firebase services properly configured?"
2. "Are security rules production-ready?"
3. "Is Data Connect properly set up with pgvector?"
4. "Is App Check properly enforced?"
5. "Are costs optimized?"
6. "Is real-time functionality working correctly?"
7. "Are all integrations working?"

---

## Tool Consultation Prompts

### Perplexity Pro

```
Context: [Use CONTEXT_TEMPLATES.md - Infrastructure Context]

Question: What is the exact step-by-step process to set up Firebase Data Connect with PostgreSQL in production? Include:
1. Exact CLI commands or console steps
2. Required IAM roles and service account configuration
3. Schema migration process
4. Connection string configuration
5. Auth level mapping setup (USER level with request.auth.uid)
6. pgvector extension setup for Vector(768) columns
7. Index creation for vector similarity search
8. Common pitfalls and how to avoid them

Current Status: Starting from scratch, need production-ready setup ASAP.
```

### Claude Max

```
Context: [Use CONTEXT_TEMPLATES.md - Architecture Context]
[Paste Firebase configuration]

Question: Review this Firebase setup:
1. Are security rules correct?
2. Is App Check properly configured?
3. Are costs optimized?
4. Is Data Connect properly integrated?
5. Are there security gaps?
6. Is the setup production-ready?

Provide specific recommendations.
```

---

## Integration Points

**Works With**:
- **DevOps Engineer** - Infrastructure setup
- **Database Engineer** - Data Connect schema
- **Next.js Developer** - Web console integration
- **Flutter Engineer** - Mobile app integration
- **System Integration Engineer** - API integration

---

## Success Criteria

- ✅ All Firebase services configured
- ✅ Security rules implemented
- ✅ App Check enforced
- ✅ Data Connect functional
- ✅ Real-time updates working
- ✅ Costs optimized
- ✅ Production-ready

---

**Status**: Ready for 12-hour sprint Firebase setup

