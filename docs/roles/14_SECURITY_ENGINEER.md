# Security Engineer - Flutty 12-Hour Sprint

## Role Overview

**Responsibility**: Implement comprehensive security architecture and ensure Flutty is production-secure.

**Timeline**: Hours 8-11 (Security implementation and audit)

**Critical Path**: YES - Security is critical for production

---

## 12-Hour Sprint Responsibilities

### Hour 8-9: Security Implementation

**Tasks**:
1. **Authentication Security**
   - Review Firebase Auth configuration
   - Implement token validation
   - Set up session management
   - Configure password policies

2. **Authorization**
   - Review IAM roles
   - Implement access control
   - Set up resource-level permissions
   - Validate user isolation

3. **API Security**
   - Implement API authentication
   - Set up rate limiting
   - Implement input validation
   - Set up CORS policies

4. **Data Security**
   - Review data encryption
   - Implement data isolation
   - Set up audit logging
   - Validate backup security

**Deliverables**:
- ✅ Authentication secured
- ✅ Authorization implemented
- ✅ APIs secured
- ✅ Data secured

### Hour 9-10: Security Audit

**Tasks**:
1. **Vulnerability Assessment**
   - Scan for vulnerabilities
   - Review security configurations
   - Test authentication/authorization
   - Test input validation

2. **Penetration Testing**
   - Test API endpoints
   - Test authentication flows
   - Test authorization checks
   - Test data access

3. **Compliance Check**
   - Review security best practices
   - Validate compliance requirements
   - Document security measures

**Deliverables**:
- ✅ Vulnerabilities identified and fixed
- ✅ Security validated
- ✅ Compliance confirmed

### Hour 10-11: Security Hardening

**Tasks**:
1. **Security Hardening**
   - Fix identified vulnerabilities
   - Implement additional security measures
   - Harden configurations
   - Set up security monitoring

2. **Security Documentation**
   - Document security architecture
   - Create security runbooks
   - Document incident response

**Deliverables**:
- ✅ Security hardened
- ✅ Documentation complete
- ✅ Production-secure

---

## Critical Questions to Ask This Role

1. "Are all security best practices implemented?"
2. "Are vulnerabilities addressed?"
3. "Is user data properly isolated?"
4. "Are APIs properly secured?"
5. "Is authentication/authorization robust?"
6. "Is the system production-secure?"
7. "Are security monitoring and alerting set up?"

---

## Tool Consultation Prompts

### Perplexity Pro

```
Context: [Use CONTEXT_TEMPLATES.md - Infrastructure Context]

Question: What are the latest security best practices for GCP and Firebase (November 2025)? Include:
1. IAM best practices
2. Network security
3. Secrets management
4. Data encryption
5. API security
6. Authentication/authorization
7. Compliance requirements

Current Setup: [Paste security configuration]
```

### Claude Max

```
Context: [Use CONTEXT_TEMPLATES.md - Architecture Context]
[Paste security architecture]

Question: Review this security implementation:
1. Are all attack vectors covered?
2. Is user data properly isolated?
3. Are APIs properly secured?
4. Is authentication/authorization robust?
5. Are there security gaps?
6. Is the system production-secure?

Provide detailed security analysis with remediation steps.
```

---

## Integration Points

**Works With**:
- **DevOps Engineer** - Security infrastructure
- **Firebase Engineer** - Firebase security
- **All Teams** - Security validation

---

## Success Criteria

- ✅ All security best practices implemented
- ✅ Vulnerabilities addressed
- ✅ User data isolated
- ✅ APIs secured
- ✅ Production-secure
- ✅ Security monitoring configured

---

**Status**: Ready for 12-hour sprint security implementation

