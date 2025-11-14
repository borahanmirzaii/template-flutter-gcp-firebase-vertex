# Claude Max Prompts for Flutty Development

## Overview

Deep reasoning and architecture review prompts for Claude Max to validate designs, review code, and solve complex problems during the 12-hour sprint.

---

## Architecture Review & Validation

### Complete Architecture Review

```
Context: Flutty platform - full production app deploying in 12 hours

[Paste complete architecture from FLUTTY_COMPLETE_GUIDE.md]

Task: Review this architecture comprehensively and provide:

1. SCALABILITY ANALYSIS:
   - Can this handle 10K concurrent users?
   - Identify bottlenecks in agent communication
   - Database query performance concerns
   - Cloud Run auto-scaling effectiveness
   - Rate limiting and quota management

2. RELIABILITY ANALYSIS:
   - Single points of failure
   - Error recovery mechanisms
   - Retry strategies
   - Data backup and recovery
   - Monitoring and alerting gaps

3. SECURITY ANALYSIS:
   - Authentication and authorization gaps
   - Data isolation concerns
   - API security issues
   - Service account permissions
   - Secrets management

4. COST OPTIMIZATION:
   - Unnecessary resource usage
   - AI model selection optimization
   - Caching opportunities
   - Database query optimization
   - Infrastructure cost reduction

5. PERFORMANCE ANALYSIS:
   - Latency bottlenecks
   - Throughput limitations
   - Resource allocation optimization
   - Network optimization opportunities

6. BEST PRACTICES:
   - GCP/Firebase best practices violations
   - Architecture pattern improvements
   - Missing production requirements
   - Documentation gaps

Provide specific, actionable recommendations with priority levels.
```

### Multi-Agent System Review

```
Context: Flutty uses 13 AI agents orchestrated via Vercel AI SDK

[Paste agent architecture from FLUTTY_COMPLETE_GUIDE.md]

Task: Analyze this multi-agent orchestration system:

1. ORCHESTRATION PATTERN:
   - Is the Orchestrator Agent design scalable?
   - Are there race conditions in agent communication?
   - State management between agents - is it robust?
   - Error propagation and handling

2. AGENT INTERACTIONS:
   - Are agent dependencies properly managed?
   - Can agents run in parallel where possible?
   - Is there unnecessary sequential processing?
   - Deadlock or circular dependency risks?

3. FAILURE SCENARIOS:
   - What happens if Orchestrator fails?
   - What happens if a critical agent fails mid-process?
   - How are partial results handled?
   - Retry strategies for each agent

4. PERFORMANCE OPTIMIZATION:
   - Can we parallelize more agent execution?
   - Are there caching opportunities between agents?
   - Can we reduce agent-to-agent communication overhead?
   - Token usage optimization

5. IMPROVEMENTS:
   - Suggest better orchestration patterns
   - Recommend agent communication optimizations
   - Propose monitoring and observability improvements

Provide detailed analysis with code examples where applicable.
```

---

## Code Review & Quality Assurance

### Next.js Code Review

```
Context: Flutty web console - Next.js 16 + React 19 + TypeScript

[Paste code file or describe implementation]

Task: Review this code for:

1. CODE QUALITY:
   - TypeScript type safety
   - React 19 best practices
   - Next.js 16 patterns
   - Error handling
   - Performance optimizations

2. SECURITY:
   - XSS vulnerabilities
   - CSRF protection
   - Input validation
   - Authentication/authorization
   - Secrets exposure

3. PERFORMANCE:
   - Unnecessary re-renders
   - Missing memoization
   - Large bundle sizes
   - Inefficient data fetching
   - Memory leaks

4. BEST PRACTICES:
   - Component structure
   - State management
   - API route patterns
   - Error boundaries
   - Loading states

5. ACCESSIBILITY:
   - Keyboard navigation
   - ARIA labels
   - Screen reader support
   - Color contrast

Provide specific line-by-line feedback with suggested improvements.
```

### Flutter Code Review

```
Context: Flutty mobile app - Flutter 3.27.x + Dart 3.6.x + Riverpod 2.6.x

[Paste Flutter code or describe implementation]

Task: Review this Flutter code for:

1. CODE QUALITY:
   - Dart best practices
   - Flutter widget optimization
   - Riverpod state management patterns
   - Error handling
   - Null safety

2. PERFORMANCE:
   - Widget rebuild optimization
   - Memory management
   - Build method optimization
   - Image optimization
   - List rendering efficiency

3. ARCHITECTURE:
   - Clean architecture principles
   - Separation of concerns
   - Dependency injection
   - State management patterns

4. BEST PRACTICES:
   - Material 3 theming
   - Navigation patterns
   - Code organization
   - Testing considerations

Provide specific feedback with code examples for improvements.
```

### AI Agent Code Review

```
Context: Flutty AI agents - Vercel AI SDK + Gemini 2.5

[Paste agent implementation code]

Task: Review this AI agent implementation:

1. PROMPT ENGINEERING:
   - Is the system prompt optimal?
   - Are few-shot examples effective?
   - Token usage optimization
   - Output format consistency

2. ERROR HANDLING:
   - Rate limit handling
   - API error recovery
   - Invalid response handling
   - Timeout management

3. PERFORMANCE:
   - Streaming optimization
   - Caching opportunities
   - Parallel execution possibilities
   - Response time optimization

4. INTEGRATION:
   - Tool/function calling implementation
   - State management
   - Agent communication
   - Data validation

Provide specific improvements with code examples.
```

---

## Problem Solving & Debugging

### Performance Issue Analysis

```
Context: [Describe performance issue]

Symptoms:
- [What's slow or not working]
- [When it happens]
- [Error messages if any]

Current Implementation:
[Paste relevant code or architecture]

Task: Analyze this performance issue:

1. ROOT CAUSE ANALYSIS:
   - Identify the bottleneck
   - Explain why it's happening
   - Quantify the impact

2. SOLUTIONS:
   - Immediate fixes
   - Long-term optimizations
   - Alternative approaches

3. PREVENTION:
   - How to avoid this in future
   - Monitoring recommendations
   - Best practices to follow

Provide detailed analysis with code examples.
```

### Security Vulnerability Assessment

```
Context: [Describe security concern or paste code]

Current Implementation:
[Paste code or describe security setup]

Task: Assess security:

1. VULNERABILITY IDENTIFICATION:
   - Specific vulnerabilities
   - Attack vectors
   - Risk levels

2. EXPLOITATION SCENARIOS:
   - How could this be exploited?
   - What data could be compromised?
   - Impact assessment

3. REMEDIATION:
   - Immediate fixes
   - Long-term security improvements
   - Best practices to implement

4. PREVENTION:
   - Security patterns to follow
   - Code review checklist
   - Security testing recommendations

Provide detailed security analysis with remediation steps.
```

---

## System Design & Optimization

### Caching Strategy Design

```
Context: Flutty platform - need to reduce AI API costs and improve performance

Current Usage:
- 25M input tokens/month Gemini 2.5 Flash
- 2M tokens/month Gemini 2.5 Pro
- Target: Reduce by 40% through caching

Requirements:
- Cache frequently generated Flutter widgets
- Cache agent responses where appropriate
- Cache RAG search results
- Invalidate cache when needed

Task: Design a comprehensive caching strategy:

1. CACHING LAYERS:
   - What to cache at each layer
   - Cache keys design
   - TTL strategies
   - Invalidation strategies

2. IMPLEMENTATION:
   - Where to implement (Cloud Run, Cloud Functions, CDN)
   - Cache storage (Memory, Redis, Cloud Storage)
   - Cache warming strategies

3. COST ANALYSIS:
   - Cost savings estimation
   - Cache storage costs
   - Implementation complexity

4. MONITORING:
   - Cache hit/miss metrics
   - Performance improvements
   - Cost tracking

Provide detailed design with implementation recommendations.
```

### Error Recovery System Design

```
Context: Flutty multi-agent system - need robust error recovery

Current System:
- 13 AI agents
- Orchestrator coordinates workflow
- Firebase Data Connect for state
- Cloud Run for execution

Failure Scenarios:
- Agent API failures
- Timeout errors
- Invalid responses
- Network issues
- Partial failures

Task: Design comprehensive error recovery system:

1. ERROR CLASSIFICATION:
   - Transient vs permanent errors
   - Retryable vs non-retryable
   - Critical vs non-critical

2. RETRY STRATEGIES:
   - Exponential backoff
   - Circuit breaker pattern
   - Fallback mechanisms
   - Partial retry strategies

3. STATE MANAGEMENT:
   - Checkpoint system
   - Resume from failure point
   - Partial result preservation

4. MONITORING:
   - Error tracking
   - Alerting thresholds
   - Recovery metrics

Provide detailed design with code examples.
```

---

## Documentation Review

### Documentation Completeness Check

```
Context: [Paste documentation section]

Task: Review this documentation:

1. COMPLETENESS:
   - Missing information
   - Unclear sections
   - Incomplete examples

2. ACCURACY:
   - Outdated information
   - Incorrect details
   - Contradictions

3. CLARITY:
   - Ambiguous language
   - Missing context
   - Unclear instructions

4. IMPROVEMENTS:
   - What to add
   - How to clarify
   - Examples to include

Provide specific feedback with suggested improvements.
```

---

## Usage Instructions

1. **Copy relevant prompt** for your review need
2. **Add context** from Flutty documentation
3. **Paste code/architecture** to review
4. **Submit to Claude Max**
5. **Review feedback** carefully
6. **Implement improvements**
7. **Re-consult** if clarification needed

---

## Best Practices

- **Be Specific**: Include exact code or architecture sections
- **Provide Context**: Reference Flutty documentation
- **Ask Follow-ups**: Use Claude's reasoning for deep dives
- **Iterate**: Refine based on Claude's feedback
- **Document**: Update Flutty docs with validated improvements

---

**Status**: Ready for 12-hour sprint architecture reviews and problem solving

