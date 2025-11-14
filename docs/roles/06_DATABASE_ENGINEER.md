# Database Engineer - Flutty 12-Hour Sprint

## Role Overview

**Responsibility**: Design, implement, and optimize Firebase Data Connect schema with pgvector for RAG - FULL PRODUCTION DATABASE.

**Timeline**: Hours 0-2 (Schema design), Hours 2-8 (Optimization), Hours 8-10 (Performance tuning)

**Critical Path**: YES - Database is foundation for all data operations

---

## 12-Hour Sprint Responsibilities

### Hour 0-2: Schema Design & Setup

**Tasks**:
1. **Schema Design**
   - Design User table
   - Design Project table
   - Design GeneratedFile table
   - Design optional tables (Tenant, TenantMember, UsageEvent, Build)
   - Design relationships and foreign keys

2. **pgvector Setup**
   - Enable pgvector extension
   - Configure Vector(768) columns
   - Create vector indexes (IVFFlat or HNSW)
   - Optimize index parameters

3. **Indexes**
   - Create performance indexes
   - Create vector similarity indexes
   - Optimize query performance

4. **Migrations**
   - Set up migration system
   - Create initial migration
   - Test migrations

**Deliverables**:
- ✅ Complete schema designed
- ✅ pgvector configured
- ✅ Indexes created
- ✅ Migrations working

### Hour 2-8: Query Optimization

**Tasks**:
1. **Query Design**
   - Design GraphQL queries
   - Design mutations
   - Optimize query performance
   - Add query caching

2. **RAG Optimization**
   - Optimize vector similarity queries
   - Tune index parameters
   - Optimize embedding storage
   - Improve search accuracy

3. **Performance Tuning**
   - Query performance analysis
   - Index optimization
   - Connection pooling
   - Query caching

**Deliverables**:
- ✅ All queries optimized
- ✅ RAG queries efficient
- ✅ Performance tuned

### Hour 8-10: Production Optimization

**Tasks**:
1. **Cost Optimization**
   - Reduce operation count
   - Optimize query patterns
   - Implement caching
   - Optimize instance size

2. **Scalability**
   - Validate scalability
   - Optimize for 10K users
   - Connection management
   - Query performance at scale

3. **Monitoring**
   - Set up query monitoring
   - Track slow queries
   - Monitor costs
   - Alert on issues

**Deliverables**:
- ✅ Costs optimized
- ✅ Scalability validated
- ✅ Monitoring configured

---

## Critical Questions to Ask This Role

1. "Is the schema properly normalized?"
2. "Are indexes optimized for our queries?"
3. "Is pgvector properly configured?"
4. "Are RAG queries efficient?"
5. "Are costs optimized?"
6. "Is the database scalable?"
7. "Are migrations safe and tested?"

---

## Tool Consultation Prompts

### Perplexity Pro

```
Context: [Use CONTEXT_TEMPLATES.md - Architecture Context]

Question: What is the exact implementation for pgvector similarity search in Firebase Data Connect? Include:
1. pgvector extension installation/enabling
2. Vector(768) column creation syntax
3. Index creation for cosine similarity (IVFFlat vs HNSW)
4. GraphQL query syntax for similarity search
5. Performance optimization (index tuning, query optimization)
6. Best practices for 768-dimensional vectors
7. Handling large vector datasets

Current Schema: GeneratedFile table with embedding: Vector(768) column
```

### Claude Max

```
Context: [Use CONTEXT_TEMPLATES.md - Architecture Context]
[Paste database schema]

Question: Review this Firebase Data Connect schema:
1. Is it properly normalized?
2. Are indexes optimal?
3. Are relationships correct?
4. Is pgvector properly configured?
5. Are there performance concerns?
6. Are costs optimized?
7. Is it production-ready?

Provide specific recommendations.
```

### ChatGPT Max

```
Context: Flutty database - Firebase Data Connect

Task: Generate complete Firebase Data Connect schema:
- User, Project, GeneratedFile tables
- All relationships
- pgvector configuration
- All indexes
- GraphQL queries and mutations
- Migration files

Requirements:
- Production-ready schema
- Optimized indexes
- pgvector properly configured
- Ready for immediate use

Generate complete schema with queries.
```

---

## Integration Points

**Works With**:
- **Firebase Engineer** - Data Connect setup
- **AI Agent Developer** - RAG implementation
- **System Integration Engineer** - Query integration
- **Performance Engineer** - Performance optimization

---

## Success Criteria

- ✅ Complete schema implemented
- ✅ pgvector working correctly
- ✅ All indexes optimized
- ✅ RAG queries efficient
- ✅ Costs optimized
- ✅ Scalable to 10K users
- ✅ Production-ready

---

**Status**: Ready for 12-hour sprint database setup

