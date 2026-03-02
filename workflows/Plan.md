# Plan Workflow

**Purpose:** Create detailed specifications and task breakdowns before implementation

**Philosophy:** "Waterfall in 15 minutes" - rapid structured planning prevents wasted cycles

---

## When to Use

Use this workflow when:
- Starting a new feature or content piece
- User requests planning ("plan this", "spec out", "break down this task")
- Beginning any non-trivial work
- You need to understand scope before implementation

---

## Workflow Steps

### Step 1: Understand the Goal

**Ask clarifying questions if needed:**
- What is the core objective?
- Who is the audience?
- What constraints exist?
- What success criteria apply?

**For teaching content:**
- Learning objectives?
- Student level (IB DP, specific grade)?
- Time constraints?
- Required standards alignment?

**For software features:**
- Functional requirements?
- Non-functional requirements (performance, security)?
- Technical constraints?
- Integration points?

### Step 2: Create Detailed Specification

**Generate comprehensive spec including:**

**Teaching Content Spec:**
- Learning objectives and key concepts
- Lesson/unit structure
- Activities and assessments
- Resource requirements
- Differentiation strategies
- Time allocation

**Software Feature Spec:**
- Functional requirements breakdown
- API design (if applicable)
- Data models
- UI/UX requirements
- Edge cases and error handling
- Security considerations
- Performance requirements

### Step 3: Decompose Into Chunks

**Break work into small, focused tasks:**

**Chunk Size Guidelines:**
- Each chunk should take 15-30 minutes maximum
- One clear focus per chunk
- Can be completed and tested independently
- Creates a natural commit point

**Example Chunking (TOK Lesson):**
1. Create lesson outline and learning objectives
2. Design opening hook activity
3. Develop main concept explanation slides
4. Create student discussion questions
5. Design practice activity
6. Develop assessment rubric
7. Create student handout

**Example Chunking (Auth Feature):**
1. Design API endpoints and request/response schemas
2. Create user model and validation
3. Implement password hashing utility
4. Build login endpoint with basic auth
5. Add JWT token generation
6. Implement token refresh logic
7. Add logout endpoint
8. Create authentication middleware

### Step 4: Identify Risks and Dependencies

**Risk Assessment:**
- What could go wrong?
- What assumptions are we making?
- What external dependencies exist?
- What knowledge gaps exist?

**Dependency Mapping:**
- What must be completed first?
- What can be parallelized?
- What external resources are needed?

### Step 5: Create Task List

**Use TodoWrite to create trackable task list:**

```
TodoWrite with:
- Each chunk as a separate task
- Status: pending
- Clear activeForm for progress tracking
```

**Update todo as you progress through implementation.**

### Step 6: Save Plan

**Save to MEMORY system:**

**Location:** `~/.claude/MEMORY/scratchpad/`

**Filename format:** `YYYY-MM-DD_[project-name]-plan.md`

**Plan document structure:**
```markdown
# [Project Name] - Implementation Plan

**Created:** YYYY-MM-DD
**Goal:** [One-sentence objective]

## Specification

[Detailed spec from Step 2]

## Task Breakdown

[Chunked tasks from Step 3]

## Risks and Dependencies

[Risk assessment from Step 4]

## Success Criteria

- [ ] [Criterion 1]
- [ ] [Criterion 2]
- [ ] [Criterion 3]

## Notes

[Any additional context]
```

### Step 7: Confirm with User

**Present plan summary:**
- High-level overview
- Number of chunks identified
- Estimated effort
- Key risks
- Request approval to proceed

---

## Best Practices

**Planning Session Practices:**
1. **Spend 15 minutes planning, save hours implementing**
2. **Be specific** - vague plans lead to confused implementation
3. **Think in chunks** - if you can't chunk it, it's not planned enough
4. **Identify risks early** - surprises during implementation are expensive
5. **Get user buy-in** - confirm plan before executing

**Anti-Patterns to Avoid:**
1. **Skipping planning** - "I'll just start coding"
2. **Vague specifications** - "Make it work well"
3. **Monolithic tasks** - "Build the entire feature"
4. **Ignoring edge cases** - "We'll handle that later"
5. **No success criteria** - "I'll know it when I see it"

---

## Output Format

**Present plan using this structure:**

```
📋 PLAN CREATED: [Project Name]

🎯 Goal: [One-sentence objective]

📊 Scope:
- [X] chunks identified
- [Y] estimated sessions
- [Z] key dependencies

🔧 Chunks:
1. [Chunk 1 description]
2. [Chunk 2 description]
...

⚠️ Risks:
- [Risk 1]
- [Risk 2]

✅ Success Criteria:
- [Criterion 1]
- [Criterion 2]

📁 Plan saved to: ~/.claude/MEMORY/scratchpad/[filename]

➡️ NEXT: Ready to proceed with implementation? (Approve to start Implement workflow)
```

---

## Integration Points

**MEMORY System:**
- Save plans to `scratchpad/` for current work
- Archive completed plans to `learnings/projects/`

**TodoWrite:**
- Create task list from chunks
- Track progress through implementation

**Voice Notifications:**
- Announce plan completion
- Speak number of chunks and estimated effort

**Next Workflow:**
- After user approval, transition to **Implement** workflow
- Load plan context for each chunk

---

## Notes

- Planning is not wasted time - it's investment
- Good plans are detailed but flexible
- Plans can be adjusted as you learn during implementation
- The plan is a map, not a prison - adapt as needed
