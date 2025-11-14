# Gemini Pro Prompts for Flutty Development

## Overview

Prompt engineering and model testing prompts for Gemini Pro to optimize AI agent prompts and validate model behavior during the 12-hour sprint.

---

## Prompt Testing & Optimization

### Requirements Agent Prompt Testing

```
Context: Flutty Requirements Agent
Model: Gemini 2.5 Flash
Purpose: Extract structured requirements from user natural language input

Current Prompt:
[Paste current Requirements Agent prompt]

Task: Test and optimize this prompt:

1. TEST CASES:
   - Simple requirement: "Create a todo app"
   - Complex requirement: "Build a social media app with posts, comments, likes, user profiles, and real-time notifications"
   - Vague requirement: "Make something cool"
   - Very detailed requirement: [Long detailed description]

2. VALIDATION:
   - Does it extract all features correctly?
   - Does it identify constraints?
   - Does it capture preferences?
   - Is the output format consistent?
   - Are edge cases handled?

3. OPTIMIZATION:
   - Can we reduce token usage?
   - Can we improve accuracy?
   - Can we make output more consistent?
   - Can we handle edge cases better?

4. FEW-SHOT EXAMPLES:
   - Provide effective few-shot examples
   - Optimize example selection

Test the prompt with these cases and provide:
- Test results for each case
- Identified issues
- Optimized prompt version
- Few-shot examples if needed
```

### Architecture Agent Prompt Testing

```
Context: Flutty Architecture Agent
Model: Gemini 2.5 Pro
Purpose: Design Flutter app architecture from requirements

Current Prompt:
[Paste current Architecture Agent prompt]

Task: Test and optimize this prompt:

1. TEST CASES:
   - Simple app: Todo app
   - Medium app: E-commerce app
   - Complex app: Social media platform
   - Edge case: App with unusual requirements

2. VALIDATION:
   - Does it follow Flutter best practices?
   - Is the architecture scalable?
   - Are state management choices appropriate?
   - Is folder structure logical?
   - Does it include all necessary components?

3. OPTIMIZATION:
   - Can we improve reasoning quality?
   - Can we ensure consistency?
   - Can we reduce hallucinations?
   - Can we improve Flutter-specific knowledge?

Test and provide optimized prompt with reasoning chain.
```

### Flutter Code Generation Prompt Testing

```
Context: Flutty Frontend Agent
Model: Gemini 2.5 Pro
Purpose: Generate Flutter widget code from specifications

Current Prompt:
[Paste current Frontend Agent prompt]

Task: Test and optimize this prompt:

1. TEST CASES:
   - Simple widget: Button
   - Medium widget: Form with validation
   - Complex widget: Data table with sorting
   - Edge case: Custom complex widget

2. VALIDATION:
   - Is generated code valid Dart?
   - Does it follow Flutter best practices?
   - Is it properly formatted?
   - Are dependencies correct?
   - Does it use Riverpod correctly?

3. OPTIMIZATION:
   - Can we improve code quality?
   - Can we ensure consistency?
   - Can we reduce errors?
   - Can we improve Flutter-specific patterns?

Test and provide:
- Test results
- Code quality assessment
- Optimized prompt
- Best practices to include
```

---

## Model Capability Exploration

### Gemini 2.5 Model Comparison

```
Context: Flutty uses Gemini 2.5 Flash, Pro, and Flash Lite

Task: Analyze Gemini 2.5 model capabilities:

1. FLASH vs PRO:
   - When should we use Flash vs Pro?
   - What tasks require Pro's advanced reasoning?
   - Cost vs quality trade-offs
   - Response time differences

2. FLASH LITE:
   - What tasks are suitable for Flash Lite?
   - Quality vs cost analysis
   - When to use vs regular Flash

3. FUNCTION CALLING:
   - How does Gemini 2.5 handle function calling?
   - Best practices for tool use
   - Error handling in function calling

4. CONTEXT WINDOW:
   - How to handle large Flutter projects?
   - Chunking strategies
   - Context management best practices

Provide detailed analysis with examples.
```

### Prompt Engineering Best Practices

```
Context: Optimizing prompts for Flutty's 13 AI agents

Task: Provide prompt engineering best practices:

1. SYSTEM PROMPT STRUCTURE:
   - How to structure effective system prompts
   - Role definition
   - Constraints and guidelines
   - Output format specification

2. FEW-SHOT LEARNING:
   - How many examples are optimal?
   - Example selection strategies
   - Example formatting

3. TOKEN OPTIMIZATION:
   - How to reduce token usage?
   - Prompt compression techniques
   - Unnecessary verbosity removal

4. OUTPUT CONSISTENCY:
   - How to ensure consistent outputs?
   - Format enforcement
   - Validation strategies

5. ERROR REDUCTION:
   - How to reduce hallucinations?
   - How to improve accuracy?
   - Edge case handling

Provide comprehensive guide with examples.
```

---

## Iterative Prompt Refinement

### Prompt Improvement Workflow

```
Context: [Agent name] prompt needs improvement

Current Prompt:
[Paste current prompt]

Issues Identified:
- [Issue 1]
- [Issue 2]
- [Issue 3]

Task: Improve this prompt:

1. ANALYZE ISSUES:
   - Why are these issues occurring?
   - What's missing from the prompt?
   - What's unclear or ambiguous?

2. OPTIMIZE PROMPT:
   - Fix identified issues
   - Improve clarity
   - Add necessary constraints
   - Optimize token usage

3. TEST IMPROVEMENTS:
   - Test with same cases that failed
   - Verify improvements
   - Check for new issues

4. PROVIDE FINAL PROMPT:
   - Optimized version
   - Explanation of changes
   - Usage guidelines

Provide improved prompt with testing results.
```

---

## Usage Instructions

1. **Test Current Prompt** - Use test cases to validate prompt
2. **Identify Issues** - Note what's not working
3. **Optimize** - Use Gemini's feedback to improve
4. **Re-test** - Validate improvements
5. **Deploy** - Use optimized prompt in agent

---

**Status**: Ready for prompt optimization during 12-hour sprint

