# Refactor Workflow

**Purpose:** Improve code structure, clarity, or performance without changing behavior

**Philosophy:** Make it work, make it right, make it fast (in that order)

---

## When to Use

Use this workflow when:
- Code works but is messy
- User requests refactoring ("refactor this", "modernize this", "improve this code")
- Preparing to add new features
- Reducing technical debt
- Improving code readability
- Performance optimization needed

---

## Workflow Steps

### Step 1: Understand Current State

**Before changing anything, understand what exists:**

**Read the code:**
- What does it do?
- How does it work?
- Why was it written this way?
- What are the constraints?

**Identify issues:**
- Code smells (duplication, long functions, complex logic)
- Performance bottlenecks
- Unclear naming
- Missing abstractions
- Outdated patterns

**For Teaching Content:**
- What's unclear?
- What's repetitive?
- What could be more engaging?
- What's missing scaffolding?

### Step 2: Safety First - Create Tests

**CRITICAL: Test before refactoring**

**If tests don't exist, create them:**

```bash
# Use Test workflow to generate tests
/llm-workflow test --generate
```

**Tests should verify:**
- Current behavior is correct
- All inputs/outputs documented
- Edge cases covered
- Error cases handled

**Why this matters:**
- Tests verify refactoring didn't break anything
- Tests document current behavior
- Tests enable confident changes

**Commit tests before refactoring:**
```bash
git add tests/
git commit -m "test: add tests before refactoring [component]"
```

### Step 3: Plan Refactoring

**Don't refactor blindly - make a plan:**

**Use Plan workflow:**
```
Plan refactoring including:
- What to change
- Why to change it
- How to change it safely
- What could go wrong
- Testing strategy
```

**Break into chunks:**
```
Refactoring chunks:
1. Extract duplicated logic into function
2. Rename unclear variables
3. Split long function into smaller ones
4. Update tests
5. Verify behavior unchanged
```

**Each chunk should:**
- Be small and focused
- Preserve behavior
- Pass tests
- Be committable

### Step 4: Execute Refactoring (One Chunk at a Time)

**For each refactoring chunk:**

**Step 4.1: Make one change**

**Common refactorings:**

**Extract function:**
```typescript
// Before:
function processUser(user) {
  // Validation
  if (!user.email) throw new Error('Missing email');
  if (!user.name) throw new Error('Missing name');

  // Processing
  const normalized = user.email.toLowerCase().trim();
  const displayName = user.name.trim();

  return { email: normalized, name: displayName };
}

// After:
function processUser(user) {
  validateUser(user);
  return normalizeUser(user);
}

function validateUser(user) {
  if (!user.email) throw new Error('Missing email');
  if (!user.name) throw new Error('Missing name');
}

function normalizeUser(user) {
  return {
    email: user.email.toLowerCase().trim(),
    name: user.name.trim()
  };
}
```

**Rename for clarity:**
```typescript
// Before:
const d = new Date();
const x = calculateStuff(d);
const res = x > 100 ? 'high' : 'low';

// After:
const currentDate = new Date();
const userScore = calculateUserScore(currentDate);
const scoreLevel = userScore > 100 ? 'high' : 'low';
```

**Remove duplication:**
```typescript
// Before:
const userAge = calculateAge(user.birthdate);
const adminAge = calculateAge(admin.birthdate);

function calculateAge(birthdate) {
  // Same logic repeated
}

// After:
const userAge = calculateAge(user.birthdate);
const adminAge = calculateAge(admin.birthdate);

function calculateAge(birthdate) {
  // Single implementation
}
```

**Modernize patterns:**
```typescript
// Before (callbacks):
getUserData(userId, (error, user) => {
  if (error) return handleError(error);
  getOrders(user.id, (error, orders) => {
    if (error) return handleError(error);
    processOrders(orders);
  });
});

// After (async/await):
async function processUserOrders(userId) {
  const user = await getUserData(userId);
  const orders = await getOrders(user.id);
  processOrders(orders);
}
```

**Step 4.2: Run tests**

```bash
npm test
```

**Tests MUST pass after each refactoring step**

**If tests fail:**
- Refactoring changed behavior (bad)
- Revert change
- Try different approach
- Or fix to maintain behavior

**Step 4.3: Commit**

```bash
git add .
git commit -m "refactor: extract user validation into separate function"
```

**Benefits of committing each chunk:**
- Easy rollback if something breaks
- Clear refactoring history
- Can pause and resume
- Safe to experiment

**Step 4.4: Repeat for next chunk**

### Step 5: Performance Optimization (If Needed)

**Only optimize if:**
- Profiling shows actual problem
- Performance is measurably bad
- User experience impacted

**Don't optimize prematurely**

**If optimizing:**

**Measure first:**
```typescript
console.time('operation');
expensiveOperation();
console.timeEnd('operation');
```

**Identify bottleneck:**
- Use profiler
- Measure specific operations
- Find actual slow code

**Optimize:**
```typescript
// Before (slow):
const results = items.map(item => {
  return database.query(item.id); // N queries!
});

// After (fast):
const ids = items.map(item => item.id);
const results = database.queryBatch(ids); // 1 query
```

**Verify improvement:**
```typescript
console.time('operation');
optimizedOperation();
console.timeEnd('operation');
// Compare to before
```

**Ensure tests still pass**

### Step 6: Final Verification

**After all refactoring complete:**

**Full test suite:**
```bash
npm test -- --coverage
```

**Verify coverage maintained or improved**

**Manual testing:**
- Execute key user workflows
- Verify UI still works (if applicable)
- Check performance acceptable
- Confirm behavior unchanged

**Code review:**
- Use Review workflow
- Check code quality improved
- Verify readability better
- Confirm maintainability improved

### Step 7: Update Documentation

**If refactoring changed:**

**API signatures:**
- Update API documentation
- Update examples
- Update tests

**Architecture:**
- Update architecture docs
- Update diagrams
- Update README

**Commit documentation changes:**
```bash
git add docs/
git commit -m "docs: update after refactoring user service"
```

---

## Refactoring Patterns

### Code Smells to Fix

**Long functions:**
- Extract smaller functions
- Single responsibility principle
- Max 30-50 lines

**Duplication:**
- Extract common code
- Create reusable utilities
- DRY principle

**Complex conditionals:**
- Extract condition into named function
- Use early returns
- Guard clauses

**Magic numbers:**
- Extract to named constants
- Explain meaning

**Poor naming:**
- Rename variables, functions, classes
- Self-documenting code
- Clear intent

### Teaching Content Refactoring

**Unclear instructions:**
```markdown
<!-- Before: -->
Work on the activity.

<!-- After: -->
**Activity: Analyzing Knowledge Claims** (15 minutes)

Working in pairs:
1. Read the scenario on page 3
2. Identify the knowledge claim
3. Answer questions A-C in your worksheet
4. Prepare to share one insight

Materials needed: Worksheet, scenario handout
```

**Better scaffolding:**
```markdown
<!-- Before: -->
Write an essay on language and thought.

<!-- After: -->
**Essay Planning Guide**

1. Brainstorm (5 min): List 3 examples of language influencing thought
2. Thesis (5 min): What's your main argument?
3. Outline (10 min):
   - Introduction: Hook + thesis
   - Body 1: Example 1 + analysis
   - Body 2: Example 2 + analysis
   - Body 3: Counterargument + response
   - Conclusion: Synthesis
4. Draft (20 min): Write introduction and body 1

Success criteria: [checklist provided]
```

---

## Best Practices

**Refactoring Session Practices:**
1. **Test first** - create tests before refactoring
2. **Small steps** - one change at a time
3. **Test after each step** - verify behavior unchanged
4. **Commit frequently** - each step is save point
5. **Don't change behavior** - refactoring improves structure, not functionality
6. **Measure performance** - don't optimize without evidence

**Anti-Patterns to Avoid:**
1. **Big bang refactoring** - changing too much at once
2. **No tests** - refactoring without safety net
3. **Behavior changes** - mixing refactoring with new features
4. **Premature optimization** - optimizing without profiling
5. **No commits** - can't rollback if something breaks
6. **Unclear intent** - not documenting why refactoring

---

## When NOT to Refactor

**Don't refactor if:**

**Working on deadline:**
- Refactoring is investment
- Can introduce bugs
- Should be planned work

**Code is temporary:**
- Prototype code
- Code about to be deleted
- Experimental features

**No tests exist and can't create them:**
- Too risky without safety net
- Create tests first
- Or don't refactor

**It ain't broken:**
- Code works fine
- No maintenance issues
- No performance problems
- Don't fix what isn't broken

---

## Output Format

**Present refactoring results:**

```
♻️ REFACTORING COMPLETE: [Component/Feature]

🎯 Goal: [Why we refactored]

🔧 Changes Made:
1. [Change 1 description]
2. [Change 2 description]
3. [Change 3 description]

📊 Improvements:
- Readability: [Better/Same]
- Maintainability: [Better/Same]
- Performance: [X% faster] or [Same]
- Code complexity: [Reduced by X%]
- Test coverage: [X%]

✅ VERIFICATION:
- All tests passing: ✅
- Behavior unchanged: ✅
- Performance: ✅ [Same/Improved]
- Documentation updated: ✅

📝 Commits:
- [N] refactoring commits
- [commit hash 1]: [message]
- [commit hash 2]: [message]

➡️ NEXT: [Continue work | Add new features | Review other code]
```

---

## Integration Points

**MEMORY System:**
- Track refactoring decisions and learnings
- Document patterns that work
- Archive before/after examples

**Other Workflows:**
- **Test** workflow before and during refactoring
- **Plan** workflow to plan refactoring approach
- **Commit** workflow after each step
- **Review** workflow to verify improvements

**Voice Notifications:**
- Announce refactoring completion
- Speak improvement metrics

---

## Notes

- Refactoring is investment in maintainability
- Always refactor with tests as safety net
- Small steps enable safe progress
- Refactoring is separate from adding features
- Good code is code that's easy to change
- Premature optimization is root of evil
