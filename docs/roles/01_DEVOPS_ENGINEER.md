# DevOps Engineer - Flutty 12-Hour Sprint

## Role Overview

**Responsibility**: Set up and automate complete production infrastructure for Flutty platform, enabling rapid deployment and scaling.

**Timeline**: Hours 0-2 (Foundation), Hours 11-12 (Deployment), ongoing support

**Critical Path**: YES - Infrastructure must be ready first

---

## 12-Hour Sprint Responsibilities

### Hour 0-2: Infrastructure Foundation

**Tasks**:
1. **GCP Project Setup**
   - Create `flutty-prod` project
   - Link billing account
   - Enable all required APIs (12 APIs)
   - Configure IAM and service accounts

2. **Firebase Setup**
   - Initialize Firebase in project
   - Configure Firebase services (Auth, Firestore, Storage, Hosting, App Check, Data Connect)
   - Set up Firebase Data Connect PostgreSQL instance

3. **Service Accounts**
   - Create 3 service accounts with proper IAM roles
   - Configure least-privilege access
   - Set up authentication

4. **Cloud Run Services**
   - Configure `flutty-codegen-svc`
   - Set up autoscaling
   - Configure environment variables

5. **Cloud Functions Gen 2**
   - Set up Functions framework
   - Configure deployment settings
   - Set up triggers

6. **Cloud Build**
   - Configure build triggers
   - Set up build pipeline
   - Configure artifacts storage

7. **Monitoring & Logging**
   - Set up Cloud Logging
   - Configure Cloud Monitoring
   - Set up Error Reporting
   - Create dashboards

**Deliverables**:
- ✅ Complete GCP project configured
- ✅ All Firebase services enabled
- ✅ Service accounts created and configured
- ✅ Cloud Run services deployed
- ✅ Cloud Build pipeline configured
- ✅ Monitoring and alerting set up

### Hour 11-12: Deployment Automation

**Tasks**:
1. **Deployment Scripts**
   - Automated deployment for web console
   - Automated deployment for mobile app
   - Automated deployment for Cloud Functions
   - Automated deployment for Cloud Run services

2. **CI/CD Pipeline**
   - GitHub Actions or Cloud Build workflows
   - Automated testing
   - Automated deployment
   - Rollback procedures

3. **Production Validation**
   - Health checks
   - Smoke tests
   - Performance validation
   - Security checks

**Deliverables**:
- ✅ Complete deployment automation
- ✅ CI/CD pipeline functional
- ✅ Production deployment successful
- ✅ Monitoring confirms healthy deployment

---

## Critical Questions to Ask This Role

1. "Is the infrastructure production-ready for 10K concurrent users?"
2. "Are all security best practices implemented?"
3. "Is the deployment process fully automated?"
4. "Are monitoring and alerting configured correctly?"
5. "What's the rollback procedure if deployment fails?"
6. "Are costs optimized within budget?"
7. "Is the infrastructure scalable?"

---

## Tool Consultation Prompts

### Perplexity Pro

```
Context: [Use CONTEXT_TEMPLATES.md - Infrastructure Context]

Question: What are the exact steps to set up Firebase Data Connect with PostgreSQL in production for Flutty? Include:
1. Exact CLI commands or console steps
2. Required IAM roles and service account configuration
3. Schema migration process
4. Connection string configuration
5. Auth level mapping setup
6. pgvector extension setup
7. Common pitfalls and how to avoid them

Current Status: Starting from scratch, need production-ready setup in 2 hours.
```

### Claude Max

```
Context: [Use CONTEXT_TEMPLATES.md - Architecture Context]
[Paste infrastructure setup from INFRASTRUCTURE_SETUP.md]

Question: Review this infrastructure setup comprehensively:
1. Is it production-ready for 10K concurrent users?
2. Are there security gaps?
3. Are costs optimized?
4. Is monitoring adequate?
5. What's missing for production deployment?

Provide specific, actionable recommendations.
```

### ChatGPT Max

```
Context: Flutty infrastructure automation

Task: Generate complete Terraform configuration for Flutty infrastructure:
- GCP project and APIs
- Service accounts with IAM roles
- Cloud Run services
- Cloud Functions Gen 2
- Cloud Build triggers
- Monitoring and alerting

Include:
- All resources from INFRASTRUCTURE_SETUP.md
- Proper variable definitions
- Output values
- Documentation comments

Generate production-ready Terraform code.
```

---

## Integration Points

**Works With**:
- **Google Cloud Architect** - Infrastructure design decisions
- **Firebase Engineer** - Firebase service configuration
- **Database Engineer** - Database setup and migrations
- **System Integration Engineer** - Service connectivity
- **All Teams** - Deployment support

**Dependencies**:
- GCP project must be created first (Hour 0)
- Service accounts needed by all services (Hour 0-1)
- Infrastructure ready before development starts (Hour 2)

---

## Success Criteria

- ✅ All infrastructure deployed and functional
- ✅ Deployment fully automated
- ✅ Monitoring and alerting working
- ✅ Costs within budget (~$390/month)
- ✅ Security best practices implemented
- ✅ Scalable to 10K users
- ✅ Rollback procedures tested

---

## Post-Sprint Work

- Continuous monitoring and optimization
- Cost optimization
- Performance tuning
- Security updates
- Infrastructure scaling

---

## Cursor Agent Relationship

**Cursor Agents Can Help**:
- Generate Terraform/Infrastructure as Code
- Create deployment scripts
- Generate monitoring configurations
- Create runbooks
- Automate repetitive tasks

**How to Use**:
- Provide infrastructure requirements
- Ask for automation scripts
- Request monitoring setup
- Get deployment automation

---

**Status**: Ready for 12-hour sprint infrastructure setup

