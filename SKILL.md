---
name: LLMWorkflow
description: AI-augmented work workflow based on Addy Osmani's methodology. Implements structured planning, chunked execution, extensive context provision, strategic model selection, human oversight, granular commits, and continuous learning. Treats LLMs as pair programmers requiring clear direction rather than autonomous agents. Adapted for teaching materials, content creation, and software development.
---

# LLMWorkflow

AI-augmented workflow that maximizes LLM effectiveness through structured processes, clear context, and human oversight.

**Core Philosophy:** AI-augmented work, not autonomous AI execution. The human remains the director; the AI is a capable collaborator.

## Workflow Routing

**When executing a workflow, output this notification:**

```
Running the **WorkflowName** workflow from the **LLMWorkflow** skill...
```

| Workflow | Trigger | File |
|----------|---------|------|
| **Plan** | "plan this work", "create plan for", "spec out", "break down this task" | `workflows/Plan.md` |
| **Implement** | "implement this", "execute plan", "build this feature", "create this content" | `workflows/Implement.md` |
| **Review** | "review this work", "check quality", "security review", "performance review" | `workflows/Review.md` |
| **Test** | "test this", "verify this works", "check coverage", "generate tests" | `workflows/Test.md` |
| **Commit** | "commit this work", "save checkpoint", "create save point" | `workflows/Commit.md` |
| **Debug** | "debug this", "fix this issue", "solve this problem" | `workflows/Debug.md` |
| **Refactor** | "refactor this", "modernize this", "improve this code" | `workflows/Refactor.md` |

## The 10 Principles

This workflow is built on 10 core principles that maximize AI effectiveness:

### 1. Plan Before Coding

**Never start implementation without a plan.** Use AI to rapidly create detailed specifications.

This is "waterfall in 15 minutes" - rapid structured planning that prevents wasted cycles.

### 2. Break Work Into Small Chunks

**Never request monolithic outputs.** Feed the LLM focused, manageable tasks one at a time.

Each iteration carries forward context from completed work.

### 3. Provide Extensive Context

**LLMs are only as good as the context you provide.** Supply all relevant information:
- Related files and patterns
- Documentation
- Technical constraints
- Preferred approaches
- Examples of good solutions
- Warnings about problematic approaches

### 4. Choose the Right Model Strategically

Practice "model musical chairs" - different models have different strengths:

| Model | Strengths | Use For |
|-------|-----------|---------|
| Claude | Reasoning, nuance, long context | Architecture, complex logic |
| GPT-4 | Broad knowledge, tool use | Integration, APIs |
| Gemini | Multimodal, speed | Quick iterations, docs |

### 5. Leverage AI Agents Across Development Lifecycle

CLI tools can handle multiple tasks: reading files, running tests, fixing bugs, creating content.

**Critical:** Never let agents run unattended for extended periods.

### 6. Maintain Human Oversight

**Never blindly trust LLM output.** Treat AI-generated work as if it came from a junior collaborator.

**Review Checklist:**
- [ ] Logic correctness
- [ ] Edge case handling
- [ ] Security implications (if applicable)
- [ ] Performance considerations
- [ ] Style consistency
- [ ] Quality standards met

You remain the **accountable human** regardless of AI involvement.

### 7. Use Frequent, Granular Git Commits

Treat commits as **save points in a game**. Commit after each small task completes successfully.

**Benefits:**
- Easy rollback if AI suggestions introduce issues
- Clear documentation of development progression
- Safe experimentation with AI suggestions

### 8. Customize AI Behavior

Create rules files to guide AI outputs toward your idioms and patterns.

### 9. Embrace Strong Testing and Automation

Robust testing pipelines **enhance AI productivity**. Automated feedback loops help refine outputs.

### 10. Continuous Learning

Using AI doesn't dull skills - it **amplifies existing expertise**. LLMs reward best practices.

**Learning Practices:**
- Review every piece of AI-generated work
- Understand why AI made specific choices
- Debug AI mistakes yourself first
- Keep notes on effective prompts

---

## Examples

**Example 1: Planning a new lesson unit**
```
User: "Plan a TOK unit on Knowledge and Language"
→ Invokes Plan workflow
→ Creates structured unit plan with learning objectives, key concepts, activities
→ Breaks down into lesson chunks
→ Identifies resource needs
→ Saves plan to MEMORY/scratchpad/
```

**Example 2: Implementing lesson content**
```
User: "Implement the first lesson from the plan"
→ Invokes Implement workflow
→ Loads context from plan
→ Creates lesson slides in chunks
→ Generates student materials
→ Commits each completed section
```

**Example 3: Reviewing content quality**
```
User: "Review this lesson plan for clarity and engagement"
→ Invokes Review workflow
→ Checks pedagogical soundness
→ Verifies learning objectives alignment
→ Suggests improvements
→ Provides structured feedback
```

**Example 4: Building a feature**
```
User: "Build user authentication with JWT"
→ Invokes Plan workflow first (creates spec)
→ Then Implement workflow (builds in chunks)
→ Then Test workflow (verifies functionality)
→ Then Commit workflow (saves checkpoints)
```

**Example 5: Debugging an issue**
```
User: "Debug memory leak in event handlers"
→ Invokes Debug workflow
→ Gathers context about the issue
→ Analyzes with AI
→ Implements fix in chunks
→ Verifies solution
→ Commits fix
```

---

## Architecture

**CLI-First Pattern:**
```
Goal: Structured AI-augmented work
  ↓
Code: llm-workflow-cli (deterministic workflow orchestration)
  ↓
CLI: plan, implement, review, test, commit, debug, refactor commands
  ↓
Prompts: This skill (AI intelligence for content generation + guidance)
```

**Integration:**
- MEMORY system for tracking work and learnings
- State tracking in your project's state directory
- TodoWrite for chunk tracking and progress visualization

---

## Use Cases

**Teaching & Education:**
- Lesson planning and unit design
- Creating teaching materials (slides, handouts, assessments)
- Developing TOK units and activities
- Curriculum development

**Content Creation:**
- Blog posts and articles
- Documentation
- Presentations
- Reports and analyses

**Software Development:**
- Feature implementation
- Bug fixing and debugging
- Code refactoring
- API development
- Testing and quality assurance

---

**Version:** 1.0
**Created:** 2026-01-16
**Status:** Production Ready
**Architecture:** CLI-First Architecture
