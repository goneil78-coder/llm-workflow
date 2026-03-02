# Implement Workflow

**Purpose:** Execute planned work in small, focused chunks with continuous verification

**Philosophy:** Small chunks + rich context + human oversight = high-quality output

---

## When to Use

Use this workflow when:
- Executing a planned task or feature
- User requests implementation ("implement this", "build this", "create this")
- Following a Plan workflow
- Making changes to existing work

---

## Workflow Steps

### Step 1: Load Context

**Gather all relevant context:**

**For Teaching Content:**
- Previous lessons in the unit
- Learning objectives and standards
- Student level and background
- School/curriculum guidelines
- Examples of good lessons

**For Software Features:**
- Related source files
- API documentation
- Existing patterns in codebase
- Technical constraints
- Code style guidelines (CLAUDE.md, etc.)

**Context Loading:**
```
Read:
- Plan document (if exists)
- Related files in the project
- Relevant documentation
- Pattern/style guides
```

### Step 2: Identify Current Chunk

**Determine what to implement now:**

**From Plan:**
- Check TodoWrite list
- Identify next pending task
- Mark as in_progress

**From User Request:**
- Break request into chunk if needed
- Verify chunk size is appropriate (15-30 min)
- Create todo entry if not exists

**Chunk Size Check:**
- Can it be completed in one focused session?
- Does it have clear completion criteria?
- Can it be tested/verified independently?

**If chunk too large:** Break it down further before proceeding

### Step 3: Execute Implementation

**Implementation Principles:**

**Provide Clear Prompts:**
```
Task: [Specific chunk description]

Context:
- [Relevant files/content]
- [Constraints]
- [Patterns to follow]
- [Examples]

Output Requirements:
- [What to create]
- [Quality standards]
- [Format specifications]
```

**For Teaching Content:**
- Follow pedagogical best practices
- Align to learning objectives
- Consider student engagement
- Include scaffolding for EAL students (if applicable)
- Provide clear instructions

**For Software Features:**
- Follow existing code patterns
- Handle edge cases
- Include error handling
- Write self-documenting code
- Add comments only where necessary

**Continuous Verification:**
- Check output against requirements
- Verify alignment with plan
- Ensure quality standards met

### Step 4: Human Review

**NEVER skip this step - treat AI output as junior collaborator work**

**Review Checklist:**

**Teaching Content:**
- [ ] Aligns with learning objectives
- [ ] Appropriate for student level
- [ ] Clear and engaging
- [ ] Scaffolded appropriately
- [ ] Accurate and error-free
- [ ] Time allocation realistic

**Software Features:**
- [ ] Logic correctness
- [ ] Edge cases handled
- [ ] Error handling present
- [ ] Security considerations addressed
- [ ] Performance acceptable
- [ ] Code style consistent
- [ ] Documentation adequate

**If issues found:**
1. Use Implement workflow again to fix
2. Or use Review workflow for detailed analysis
3. Iterate until quality standards met

### Step 5: Test/Verify

**Verification appropriate to work type:**

**Teaching Content:**
- Read through as if you're the student
- Check flow and coherence
- Verify all materials present
- Test any activities/exercises
- Check formatting and clarity

**Software Features:**
- Run related tests
- Manual testing if needed
- Check console for errors
- Verify expected behavior
- Test edge cases

**Use Test workflow for comprehensive testing**

### Step 6: Update Todo

**Mark chunk complete:**
```
TodoWrite:
- Mark current chunk as completed
- Move to next chunk (if exists)
- Mark next chunk as in_progress
```

**Track progress clearly throughout implementation**

### Step 7: Commit (Optional Checkpoint)

**After successful verification, consider committing:**

**Commit if:**
- Chunk represents meaningful progress
- Tests passing (for code)
- Quality verified
- Logical save point

**Use Commit workflow for proper checkpoint creation**

**Benefits:**
- Easy rollback if next chunk goes wrong
- Clear documentation of progress
- Safe to experiment with next chunk

### Step 8: Continue or Pause

**Determine next action:**

**If more chunks remain:**
- Ask user: "Continue with next chunk?"
- Or: "Chunk [X] complete. Ready for chunk [Y]?"

**If work complete:**
- Run final Review workflow
- Use Commit workflow for final save
- Update project status in State

**If blocked:**
- Document blocker
- Ask user for guidance
- Update todo with blocker info

---

## Best Practices

**Implementation Session Practices:**
1. **One chunk at a time** - resist temptation to do multiple
2. **Rich context** - provide all relevant information
3. **Review everything** - you're the accountable human
4. **Test immediately** - don't accumulate untested work
5. **Commit often** - every verified chunk is a save point
6. **Track progress** - update todos in real-time

**Anti-Patterns to Avoid:**
1. **Monolithic implementation** - doing too much at once
2. **Context starvation** - not providing enough information
3. **Blind acceptance** - not reviewing AI output
4. **Skipping verification** - "looks good" is not verification
5. **Big bang commits** - waiting until everything is done
6. **Lost tracking** - not updating todo list

---

## Model Selection Strategy

**Choose model based on task type:**

| Task Type | Recommended Model | Reason |
|-----------|------------------|--------|
| Complex lesson design | Claude | Nuanced reasoning, pedagogical depth |
| Quick content iterations | Gemini | Speed for rapid iteration |
| API/integration code | GPT-4 | Broad API knowledge |
| Architectural decisions | Claude | Deep reasoning, long context |
| Boilerplate generation | Gemini | Speed, standard patterns |

**If model produces poor output:**
- Try switching to different model
- Add more context
- Break chunk smaller
- Provide examples

---

## Output Format

**During implementation, provide updates:**

```
🔧 IMPLEMENTING: [Chunk description]

📁 Context loaded:
- [File 1]
- [File 2]
- [Constraint 1]

[Generated content/code]

✅ VERIFICATION:
- [Check 1: ✅ Passed]
- [Check 2: ✅ Passed]
- [Check 3: ⚠️ Needs review]

📊 PROGRESS:
- Chunk [X] of [Y] complete
- [Z]% overall progress

➡️ NEXT: [Next action - continue, review, commit, or pause]
```

---

## Integration Points

**MEMORY System:**
- Load context from scratchpad plans
- Save work in progress
- Track learnings from implementation

**TodoWrite:**
- Mark chunks in_progress → completed
- Track overall progress
- Maintain visibility

**Voice Notifications:**
- Announce chunk completion
- Speak progress percentage

**Other Workflows:**
- **Plan** workflow creates the chunks to implement
- **Review** workflow for detailed quality checking
- **Test** workflow for comprehensive verification
- **Commit** workflow for saving checkpoints
- **Debug** workflow if issues arise

---

## Notes

- Implementation is where plans meet reality - adapt as needed
- Small chunks allow quick course correction
- Human review is non-negotiable - you're accountable
- Frequent commits create safety net
- Track progress visibly for user awareness
