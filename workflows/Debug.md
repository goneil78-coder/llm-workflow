# Debug Workflow

**Purpose:** Systematically identify and fix issues in work or code

**Philosophy:** Debugging is detective work - gather evidence, form hypotheses, test theories

---

## When to Use

Use this workflow when:
- Tests failing
- User requests debugging ("debug this", "fix this issue", "solve this problem")
- Unexpected behavior occurring
- Error messages appearing
- Something not working as expected

---

## Workflow Steps

### Step 1: Reproduce the Issue

**Confirm problem exists:**

**For Software:**
```bash
# Run failing test
npm test path/to/failing.test.ts

# Or reproduce manually
npm run dev
# Navigate to problem area
# Execute steps that trigger issue
```

**For Teaching Content:**
- Re-read problematic section
- Execute activity that's unclear
- Identify exact confusion point

**Document exact steps to reproduce:**
1. Step 1
2. Step 2
3. Step 3
4. → Problem occurs

**If can't reproduce:**
- Gather more information
- Check environment differences
- Verify problem report accuracy

### Step 2: Gather Evidence

**Collect diagnostic information:**

**For Software Issues:**

**Error messages:**
```
- Full error text
- Stack trace
- Console output
- Network errors (if applicable)
```

**Context:**
```
- When did it start failing?
- What changed recently?
- Does it fail consistently?
- Environment (dev/prod, OS, browser)
```

**Code context:**
```
Read relevant files:
- File with error
- Related files
- Recent changes (git diff)
- Test files
```

**For Content Issues:**

**Problem description:**
```
- What's unclear/wrong?
- Where exactly?
- Who identified it?
- What was expected?
```

**Context:**
```
- Related content sections
- Learning objectives
- Previous versions (if available)
- Similar successful examples
```

### Step 3: Form Hypothesis

**Develop theories about root cause:**

**Use AI to analyze evidence:**
```
Prompt: Analyze this error and suggest possible causes

Error: [paste full error]

Context:
- [Recent changes]
- [Related code]
- [Expected behavior]

What could be causing this?
```

**Common causes by category:**

**Software:**
- Logic errors (wrong algorithm, off-by-one)
- Type mismatches
- Null/undefined values
- Async timing issues
- Missing error handling
- API changes
- Dependency issues

**Content:**
- Unclear instructions
- Missing information
- Incorrect assumptions about student knowledge
- Logical inconsistencies
- Typos or factual errors

**Prioritize hypotheses:**
1. Most likely causes first
2. Easiest to test theories
3. Highest impact fixes

### Step 4: Test Hypotheses

**Systematically test each theory:**

**For Software:**

**Add debugging output:**
```typescript
console.log('Variable value:', variable);
console.log('Condition result:', condition);
console.log('Function called with:', args);
```

**Use debugger:**
```typescript
debugger; // Breakpoint in browser/Node
```

**Isolate problem:**
```typescript
// Comment out sections to narrow down
// Create minimal reproduction
// Test in isolation
```

**For Content:**

**Test with fresh reader:**
- Give to someone unfamiliar
- Ask them to execute instructions
- Observe where they get stuck

**Compare with working examples:**
- Find similar successful content
- Identify differences
- Test adjustments

### Step 5: Implement Fix

**Once root cause identified:**

**Use Implement workflow to fix:**
```
Implement:
- Specific fix for identified issue
- Include why this fixes it
- Add tests to prevent regression
```

**For Software:**
```typescript
// Before (broken):
const result = array[array.length]; // Off-by-one!

// After (fixed):
const result = array[array.length - 1]; // Correct last element
```

**For Content:**
```markdown
<!-- Before (unclear): -->
Complete the activity.

<!-- After (clear): -->
Complete the activity in pairs (5 minutes):
1. Read the scenario on the handout
2. Discuss the questions with your partner
3. Write your answers in the worksheet
```

### Step 6: Verify Fix

**Confirm issue resolved:**

**For Software:**
```bash
# Run tests
npm test

# Manual verification
npm run dev
# Execute reproduction steps
# → Should now work correctly

# Verify no regressions
npm test -- --coverage
```

**For Content:**
- Re-read fixed section
- Execute activity as written
- Verify clarity improved
- Check with another reader if possible

**If fix doesn't work:**
- Return to Step 3 (Form new hypothesis)
- Gather more evidence
- Try different theory

**If fix works:**
- Proceed to commit

### Step 7: Add Regression Prevention

**Prevent issue from recurring:**

**For Software:**

**Add test that would have caught it:**
```typescript
describe('Edge case that was broken', () => {
  it('should handle empty array', () => {
    const result = getLastElement([]);
    expect(result).toBeUndefined();
  });

  it('should handle single element array', () => {
    const result = getLastElement([42]);
    expect(result).toBe(42);
  });
});
```

**For Content:**

**Add clarity aids:**
- Explicit instructions
- Time allocations
- Examples
- Checks for understanding

### Step 8: Document Learning

**Capture insight for future:**

**Create debug log entry:**
```markdown
## Debug Log: [Issue Description]

**Date:** YYYY-MM-DD

**Issue:** [What was broken]

**Root Cause:** [Why it was broken]

**Fix:** [What fixed it]

**Prevention:** [How to avoid in future]

**Lesson:** [What we learned]
```

**Save to MEMORY:**
```
~/.claude/MEMORY/learnings/debugging/YYYY-MM-DD_[issue-slug].md
```

---

## Debugging Strategies

### Binary Search Debugging

**For "it broke sometime between A and B":**

```bash
# Use git bisect
git bisect start
git bisect bad HEAD  # Current is broken
git bisect good <commit-hash>  # This commit was good

# Git will checkout commits
# Test each one:
npm test
git bisect good  # or git bisect bad

# Repeat until culprit found
git bisect reset
```

### Rubber Duck Debugging

**Explain problem out loud:**
1. Describe what code should do
2. Explain what it actually does
3. Walk through step by step
4. Often reveal issue while explaining

**Use AI as rubber duck:**
```
Prompt: I'm going to explain this problem to you. Help me find where my thinking is wrong.

[Explain problem in detail]
```

### Divide and Conquer

**Isolate the problem:**
1. Comment out half the code
2. Does problem persist?
3. Problem in uncommented half
4. Repeat until found

### Add Assertions

**Verify assumptions:**
```typescript
console.assert(array.length > 0, 'Array should not be empty');
console.assert(user !== null, 'User should be defined');
```

### Check Recent Changes

**Most bugs come from recent edits:**
```bash
git diff HEAD~1  # Last commit
git diff HEAD~5  # Last 5 commits
git log --oneline -10  # Recent commits
```

---

## Common Bug Patterns

### Software Bugs

**Off-by-one errors:**
```typescript
// Wrong:
for (let i = 0; i <= array.length; i++)

// Right:
for (let i = 0; i < array.length; i++)
```

**Async issues:**
```typescript
// Wrong:
const data = fetch(url);
console.log(data); // Promise, not data!

// Right:
const data = await fetch(url);
console.log(data); // Actual data
```

**Type issues:**
```typescript
// Wrong:
if (value === '0') // String comparison

// Right:
if (value === 0) // Number comparison
```

### Content Bugs

**Assumption gaps:**
```markdown
<!-- Wrong: -->
Calculate using the formula.

<!-- Right: -->
Calculate using the formula: E = mc²
(where E is energy, m is mass, c is speed of light)
```

**Missing context:**
```markdown
<!-- Wrong: -->
Discuss in groups.

<!-- Right: -->
Discuss in groups of 3-4 (10 minutes):
Use the questions on the handout to guide discussion.
Prepare to share one insight with the class.
```

---

## Best Practices

**Debugging Session Practices:**
1. **Reproduce first** - can't fix what you can't see
2. **Gather evidence** - don't guess without data
3. **One change at a time** - test each hypothesis independently
4. **Document as you go** - capture insights while fresh
5. **Add regression tests** - prevent recurrence
6. **Learn from bugs** - every bug is a lesson

**Anti-Patterns to Avoid:**
1. **Random changes** - trying things without theory
2. **Multiple changes** - can't isolate what fixed it
3. **Confirmation bias** - ignoring evidence against favorite theory
4. **Quick fixes** - addressing symptom not cause
5. **No regression test** - bug will return
6. **Blame AI** - focus on fix, not fault

---

## AI-Assisted Debugging

**Effective prompts for debugging:**

**Analysis prompt:**
```
Analyze this error and explain what's wrong:

Error: [full error message]

Code: [relevant code section]

What I expected: [expected behavior]
What happened: [actual behavior]

What could be causing this?
```

**Fix generation prompt:**
```
Here's the bug and root cause:

Bug: [description]
Root cause: [why it's happening]

Generate a fix that:
- Solves the root cause
- Handles edge cases
- Includes error handling
- Adds tests to prevent regression

Code to fix: [relevant code]
```

**Explanation prompt:**
```
Explain why this code doesn't work:

Code: [problematic code]

Expected: [what should happen]
Actual: [what happens]

Walk me through the execution step by step.
```

---

## Output Format

**Present debugging results:**

```
🐛 DEBUGGING COMPLETE: [Issue Description]

🔍 INVESTIGATION:
- Issue: [What was broken]
- Reproduced: ✅ Yes
- Root cause: [Why it broke]

💡 HYPOTHESIS:
[Theory that proved correct]

✅ FIX IMPLEMENTED:
[Description of fix]

🧪 VERIFICATION:
- Tests: ✅ Passing
- Manual check: ✅ Working
- Regression test: ✅ Added

📝 LEARNING:
[What we learned from this bug]

📁 Debug log saved to: ~/.claude/MEMORY/learnings/debugging/[filename]

➡️ NEXT: [Commit fix | Add more tests | Continue work]
```

---

## Integration Points

**MEMORY System:**
- Save debug logs to learnings/
- Track common bug patterns
- Build knowledge base

**Other Workflows:**
- **Implement** workflow to create fix
- **Test** workflow to verify and add regression tests
- **Commit** workflow after successful fix
- **Review** workflow if complex fix

**Voice Notifications:**
- Announce debug completion
- Speak fix summary

---

## Notes

- Debugging is normal part of development
- Good debugging builds expertise
- Every bug is a learning opportunity
- Systematic approach beats random trying
- Regression tests are insurance
