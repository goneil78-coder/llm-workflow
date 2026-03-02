# Test Workflow

**Purpose:** Verify that implemented work functions correctly and meets requirements

**Philosophy:** Tests are documentation + verification + safety net

---

## When to Use

Use this workflow when:
- After implementing a chunk
- User requests testing ("test this", "verify this works", "check coverage")
- Before committing
- After fixes or changes
- Generating missing tests

---

## Workflow Steps

### Step 1: Determine Test Type

**Identify appropriate testing:**

**For Teaching Content:**
- Manual review testing
- Student perspective walkthrough
- Activity execution test
- Resource completeness check
- Time allocation verification

**For Software:**
- Unit tests (individual functions/components)
- Integration tests (multiple components together)
- End-to-end tests (full user workflows)
- Manual testing (visual, UX, edge cases)

### Step 2: Run Existing Tests

**For Software Projects:**

**Run test suite:**
```bash
# Run all tests
npm test  # or bun test, pytest, etc.

# Run specific test file
npm test path/to/test.test.ts

# Run with coverage
npm test -- --coverage
```

**Check results:**
- All tests passing?
- Any new failures?
- Coverage acceptable?

**If failures exist:**
1. Analyze failure reasons
2. Determine if code issue or test issue
3. Use Debug workflow if needed
4. Fix and re-test

**For Teaching Content:**

**Manual verification:**
- Read through as target audience
- Execute activities yourself
- Check all materials present
- Verify clarity and flow
- Test timing estimates

### Step 3: Identify Missing Tests

**For Software:**

**Coverage gaps:**
- New functions without tests
- Uncovered edge cases
- Error handling paths
- Integration points

**Required test types:**
- Happy path tests
- Edge case tests
- Error case tests
- Boundary condition tests

**For Teaching Content:**

**Verification gaps:**
- Unclear instructions
- Missing materials
- Untested activities
- Unverified timing

### Step 4: Generate Missing Tests

**For Software:**

**Use AI to generate tests:**
```
Prompt: Generate comprehensive tests for [function/component]

Include:
- Happy path tests
- Edge cases: [list relevant edge cases]
- Error cases: [list error scenarios]
- Boundary conditions
- Integration scenarios (if applicable)

Use: [test framework - Jest, pytest, etc.]
Follow: [test patterns in codebase]
```

**Review generated tests:**
- Tests actually test meaningful behavior
- Tests are not tautological
- Tests are maintainable
- Tests cover stated requirements

**For Teaching Content:**

**Create verification checklist:**
- Student instructions clear?
- All materials provided?
- Activities achievable in time?
- Learning objectives met?
- Assessment criteria clear?

### Step 5: Run Complete Test Suite

**For Software:**

```bash
# Full test suite with coverage
npm test -- --coverage

# Verify:
- All tests passing
- Coverage meets minimum (typically 80%+)
- No skipped tests without reason
- Performance acceptable
```

**Coverage targets:**
- Business logic: 90%+
- API endpoints: 85%+
- UI components: 75%+
- Overall: 80%+

**For Teaching Content:**

**Complete walkthrough:**
1. Read as if you're the student
2. Execute each activity
3. Check timing with timer
4. Verify all resources accessible
5. Confirm learning objectives achievable

### Step 6: Document Test Results

**Create test report:**

```markdown
## Test Results: [Work Description]

**Tested:** YYYY-MM-DD
**Test Type:** [Unit/Integration/E2E/Manual/Content Verification]

### Test Summary
- Total tests: [N]
- Passing: [N]
- Failing: [N]
- Coverage: [X]%

### Test Details

#### Passing Tests
- [Test category 1]: [N/N] passing
- [Test category 2]: [N/N] passing

#### Failing Tests (if any)
1. [Test name]
   - Reason: [Why it failed]
   - Action: [How to fix]

#### Coverage Gaps
- [Area 1]: [X]% coverage (target: Y%)
- [Area 2]: [X]% coverage (target: Y%)

### Verification Checklist
- [ ] All tests passing
- [ ] Coverage meets minimum
- [ ] Edge cases tested
- [ ] Error cases tested
- [ ] Performance acceptable
- [ ] No console errors/warnings

### Recommendation
[Ready to commit | Fix failures first | Add missing tests]
```

### Step 7: Determine Next Actions

**Based on test results:**

**All tests passing + good coverage:**
- Approve for commit
- Use Commit workflow
- Document success

**Tests failing:**
- Use Debug workflow to investigate
- Use Implement workflow to fix
- Re-run tests after fixes
- DO NOT commit until green

**Coverage gaps:**
- Generate additional tests
- Or document decision to proceed
- Balance pragmatism with quality

---

## Test-Driven Development (TDD) Option

**For new features, consider TDD approach:**

### TDD Workflow:

**Step 1: Write failing test**
```
Write test that describes desired behavior
Run test - should fail (red)
```

**Step 2: Implement minimum code**
```
Write simplest code to make test pass
Run test - should pass (green)
```

**Step 3: Refactor**
```
Improve code quality
Run test - should still pass
```

**Step 4: Repeat**
```
Next test case
Repeat cycle
```

**Benefits:**
- Tests written first ensure testability
- Clear requirements before coding
- Built-in verification
- Comprehensive coverage

---

## Best Practices

**Testing Session Practices:**
1. **Test immediately after implementation** - don't accumulate untested work
2. **Write meaningful tests** - not just for coverage numbers
3. **Test behavior, not implementation** - tests should survive refactoring
4. **Include edge cases** - happy path alone is insufficient
5. **Keep tests fast** - slow tests won't be run
6. **Make tests readable** - tests are documentation

**Anti-Patterns to Avoid:**
1. **No tests** - "it works on my machine"
2. **Tautological tests** - testing the test
3. **Brittle tests** - break on any refactoring
4. **Slow tests** - discourages running them
5. **Coverage theater** - high numbers, low quality
6. **Skipping edge cases** - only testing happy path

---

## Testing Strategies by Content Type

### Teaching Content Testing

**Clarity Test:**
- Give to another teacher to read
- Ask: "Can you execute this lesson?"
- Iterate based on feedback

**Student Test:**
- Execute with small group first
- Observe confusion points
- Refine based on real usage

**Time Test:**
- Actually execute with timer
- Account for transitions
- Add buffer for questions

### Software Testing

**Unit Test Strategy:**
```typescript
// Test individual functions in isolation
describe('calculateGrade', () => {
  it('should return A for 90-100', () => {
    expect(calculateGrade(95)).toBe('A');
  });

  it('should return F for below 60', () => {
    expect(calculateGrade(45)).toBe('F');
  });

  it('should handle boundary at 90', () => {
    expect(calculateGrade(90)).toBe('A');
    expect(calculateGrade(89)).toBe('B');
  });
});
```

**Integration Test Strategy:**
```typescript
// Test multiple components together
describe('User Registration Flow', () => {
  it('should create user and send email', async () => {
    const user = await registerUser(validData);
    expect(user.id).toBeDefined();
    expect(emailService).toHaveBeenCalled();
  });
});
```

---

## Output Format

**Present test results:**

```
🧪 TESTING COMPLETE: [Work Description]

📊 Test Summary:
- Total: [N] tests
- Passing: ✅ [N]
- Failing: ❌ [N]
- Coverage: [X]%

✅ PASSING TEST CATEGORIES:
- Unit tests: [N/N]
- Integration tests: [N/N]
- Manual verification: Complete

❌ FAILING TESTS (if any):
1. [Test name]: [Reason]

📈 COVERAGE:
- Overall: [X]% (target: 80%)
- Critical paths: [Y]%
- Edge cases: [Z]%

✅ VERIFICATION:
- [ ] All tests passing
- [ ] Coverage acceptable
- [ ] Edge cases covered
- [ ] Performance OK

🎯 RECOMMENDATION:
[Ready to commit | Fix failures | Add tests | Manual review needed]

➡️ NEXT: [Commit workflow | Debug workflow | Implement fixes]
```

---

## Integration Points

**MEMORY System:**
- Save test reports with work
- Track test patterns and learnings
- Archive for future reference

**Other Workflows:**
- **Implement** workflow creates code to test
- **Debug** workflow when tests fail
- **Commit** workflow after tests pass
- **Review** workflow includes test coverage check

**Voice Notifications:**
- Announce test completion
- Speak pass/fail counts
- Indicate coverage level

---

## Notes

- Tests are investment in future confidence
- Good tests enable fearless refactoring
- Test failures are information, not condemnation
- Balance coverage with pragmatism
- Manual testing still valuable for UX and teaching content
