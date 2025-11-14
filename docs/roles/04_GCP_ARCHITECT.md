# Google Cloud Architect - Flutty 12-Hour Sprint

## Role Overview

**Responsibility**: Design and validate production-grade GCP infrastructure architecture for Flutty platform.

**Timeline**: Hours 0-2 (Architecture design), Hours 8-10 (Optimization)

**Critical Path**: YES - Infrastructure architecture must be correct from start

---

## 12-Hour Sprint Responsibilities

### Hour 0-2: Architecture Design

**Tasks**:
1. **Infrastructure Architecture**
   - Design Cloud Run service architecture
   - Design Cloud Functions Gen 2 architecture
   - Design Cloud Build pipeline
   - Design networking and security
   - Design monitoring and logging

2. **Scalability Design**
   - Auto-scaling configuration
   - Load balancing strategy
   - Resource allocation
   - Capacity planning

3. **Cost Optimization**
   - Resource sizing
   - Instance configuration
   - Caching strategies
   - Cost monitoring setup

4. **Security Architecture**
   - IAM design
   - Network security
   - Secrets management
   - Compliance considerations

**Deliverables**:
- ✅ Complete infrastructure architecture
- ✅ Scalability plan
- ✅ Cost optimization strategy
- ✅ Security architecture

### Hour 8-10: Architecture Optimization

**Tasks**:
1. **Performance Optimization**
   - Identify bottlenecks
   - Optimize resource allocation
   - Improve caching strategies
   - Optimize networking

2. **Cost Review**
   - Analyze actual costs
   - Identify optimization opportunities
   - Implement cost-saving measures

3. **Architecture Validation**
   - Review against best practices
   - Validate scalability assumptions
   - Security audit
   - Performance validation

**Deliverables**:
- ✅ Optimized architecture
- ✅ Cost optimizations implemented
- ✅ Architecture validated

---

## Critical Questions to Ask This Role

1. "Is the architecture scalable to 10K concurrent users?"
2. "Are costs optimized within budget?"
3. "Is the security architecture production-ready?"
4. "Are there any single points of failure?"
5. "Is monitoring and alerting adequate?"
6. "Are there performance bottlenecks?"
7. "Does the architecture follow GCP best practices?"

---

## Tool Consultation Prompts

### Perplexity Pro

```
Context: [Use CONTEXT_TEMPLATES.md - Architecture Context]

Question: What are the latest GCP production best practices for November 2025? Specifically:
1. Cloud Run configuration for AI workloads
2. Service account IAM roles - least privilege
3. Cost optimization strategies
4. Monitoring and alerting setup
5. Security best practices
6. Disaster recovery strategies

Current Architecture: [Paste from INFRASTRUCTURE_SETUP.md]
```

### Claude Max

```
Context: [Use CONTEXT_TEMPLATES.md - Architecture Context]
[Paste complete architecture]

Question: Review this GCP infrastructure architecture:
1. Scalability analysis (10K concurrent users)
2. Reliability analysis (single points of failure)
3. Security analysis (gaps, vulnerabilities)
4. Cost optimization (unnecessary resources)
5. Performance analysis (bottlenecks)
6. Best practices (violations, improvements)

Provide specific, actionable recommendations with priority levels.
```

---

## Integration Points

**Works With**:
- **DevOps Engineer** - Infrastructure implementation
- **Firebase Engineer** - Firebase integration
- **Database Engineer** - Database architecture
- **Security Engineer** - Security implementation
- **Performance Engineer** - Performance optimization

---

## Success Criteria

- ✅ Architecture scalable to 10K users
- ✅ Costs within budget (~$390/month)
- ✅ Security best practices implemented
- ✅ No single points of failure
- ✅ Monitoring and alerting configured
- ✅ Performance optimized

---

**Status**: Ready for 12-hour sprint architecture design

