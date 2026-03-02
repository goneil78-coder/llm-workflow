# Review Workflow

**Purpose:** Systematic quality checking of AI-generated or AI-assisted work

**Philosophy:** Treat all AI output as junior collaborator work requiring oversight

---

## When to Use

Use this workflow when:
- Reviewing AI-generated content or code
- User requests review ("review this", "check quality", "verify this")
- Before committing completed work
- After implementation of complex chunks
- Security or performance concerns exist

---

## Workflow Steps

### Step 1: Identify Review Type

**Determine appropriate review depth:**

**Quick Review:**
- Single chunk just implemented
- Low-risk changes
- Familiar patterns
- Focus on correctness and style

**Thorough Review:**
- Complete feature or unit
- Before final commit
- Unfamiliar territory
- Multiple chunks combined

**Specialized Reviews:**
- Security review (code with auth, data handling, external input)
- Performance review (code with loops, database queries, large data)
- Pedagogical review (teaching materials for effectiveness)
- Accessibility review (content for diverse learners)

### Step 2: Load Context

**Gather review context:**

**For All Reviews:**
- Original requirements/plan
- Related existing work
- Quality standards
- Style guidelines

**For Teaching Content:**
- Learning objectives
- Student level and needs
- Curriculum standards
- School guidelines

**For Software:**
- Codebase patterns
- Security best practices
- Performance requirements
- API specifications

### Step 3: Execute Review Checklist

**Teaching Content Review Checklist:**

**Alignment & Accuracy:**
- [ ] Aligns with stated learning objectives
- [ ] Factually accurate
- [ ] Appropriate depth for student level
- [ ] Matches curriculum standards

**Clarity & Engagement:**
- [ ] Instructions are clear and unambiguous
- [ ] Content is engaging and relevant
- [ ] Examples are appropriate and helpful
- [ ] Visual aids support understanding

**Scaffolding & Support:**
- [ ] Appropriate scaffolding for student level
- [ ] EAL support provided (if applicable)
- [ ] Differentiation opportunities present
- [ ] Assessment criteria clear

**Structure & Flow:**
- [ ] Logical progression of ideas
- [ ] Smooth transitions
- [ ] Time allocation realistic
- [ ] Complete materials provided

**Quality & Polish:**
- [ ] No typos or grammatical errors
- [ ] Consistent formatting
- [ ] Professional presentation
- [ ] Resources properly cited

---

**Software Code Review Checklist:**

**Correctness:**
- [ ] Logic is sound and correct
- [ ] Edge cases handled appropriately
- [ ] Error handling present and appropriate
- [ ] Inputs validated
- [ ] Outputs match specifications

**Security:**
- [ ] No SQL injection vulnerabilities
- [ ] No XSS vulnerabilities
- [ ] Authentication/authorization correct
- [ ] Sensitive data handled securely
- [ ] No hardcoded secrets

**Performance:**
- [ ] No obvious performance issues
- [ ] Database queries optimized
- [ ] No N+1 query problems
- [ ] Appropriate caching
- [ ] No memory leaks

**Code Quality:**
- [ ] Follows project style guidelines
- [ ] Functions are focused and small
- [ ] Names are clear and descriptive
- [ ] Comments explain why, not what
- [ ] No code duplication (DRY)
- [ ] Appropriate abstraction level

**Testing:**
- [ ] Tests exist and pass
- [ ] Edge cases tested
- [ ] Error cases tested
- [ ] Coverage acceptable
- [ ] Tests are meaningful

**Documentation:**
- [ ] Public APIs documented
- [ ] Complex logic explained
- [ ] README updated if needed
- [ ] Breaking changes noted

### Step 4: Identify Issues

**Categorize findings:**

**Critical Issues (Must Fix):**
- Security vulnerabilities
- Incorrect logic/content
- Broken functionality
- Factual errors

**Important Issues (Should Fix):**
- Missing edge case handling
- Performance concerns
- Unclear instructions
- Missing scaffolding

**Minor Issues (Nice to Fix):**
- Style inconsistencies
- Minor improvements
- Optimization opportunities
- Documentation gaps

**Track issues for resolution**

### Step 5: Document Findings

**Create structured feedback:**

```markdown
## Review Findings: [Work Description]

**Reviewed:** YYYY-MM-DD
**Review Type:** [Quick/Thorough/Security/Performance/Pedagogical]

### Summary
[Overall assessment - 2-3 sentences]

### Critical Issues
1. [Issue description]
   - Location: [Where]
   - Impact: [Why it matters]
   - Fix: [How to address]

### Important Issues
1. [Issue description]
   - Location: [Where]
   - Suggestion: [Recommended fix]

### Minor Issues
1. [Issue description]
   - Suggestion: [Optional improvement]

### Strengths
- [What works well]
- [Good decisions made]
- [Effective patterns used]

### Recommendations
1. [Action item 1]
2. [Action item 2]
```

### Step 6: Determine Next Actions

**Based on findings:**

**If Critical Issues Found:**
1. DO NOT commit or proceed
2. Use Implement workflow to fix issues
3. Re-review after fixes

**If Only Important Issues:**
1. Ask user: Fix now or accept as-is?
2. Document decision
3. Fix if user approves

**If Only Minor Issues:**
1. Present to user
2. Usually acceptable to proceed
3. Track as future improvements

**If No Issues:**
1. Approve for commit
2. Proceed with Commit workflow
3. Document successful review

---

## Specialized Review Types

### Security Review

**Focus areas:**
- Input validation
- Output encoding
- Authentication/authorization
- Data protection
- Dependency vulnerabilities

**Tools:**
- Security linters
- Dependency scanners
- Manual code inspection

### Performance Review

**Focus areas:**
- Algorithm complexity
- Database query efficiency
- Memory usage
- Network requests
- Caching opportunities

**Tools:**
- Profilers
- Performance testing
- Manual analysis

### Pedagogical Review

**Focus areas:**
- Learning objective alignment
- Student engagement
- Cognitive load
- Scaffolding effectiveness
- Assessment validity

**Expert judgment:**
- Your subject matter expertise
- Relevant curriculum standards
- Your pedagogical principles and approach

---

## Best Practices

**Review Session Practices:**
1. **Review with fresh eyes** - take a break before reviewing
2. **Use checklists** - systematic coverage beats ad-hoc checking
3. **Document everything** - capture findings for learning
4. **Separate trivial from critical** - prioritize what matters
5. **Provide actionable feedback** - specific fixes, not vague concerns
6. **Acknowledge strengths** - note what works well

**Anti-Patterns to Avoid:**
1. **Rubber-stamp approval** - reviewing without genuine scrutiny
2. **Perfectionism** - blocking on minor style issues
3. **Context-free review** - reviewing without understanding requirements
4. **Trust without verification** - "AI probably got it right"
5. **Checklist theater** - checking boxes without real analysis

---

## Output Format

**Present review findings:**

```
🔍 REVIEW COMPLETE: [Work Description]

📊 Review Type: [Quick/Thorough/Security/Performance/Pedagogical]

✅ STRENGTHS:
- [Strength 1]
- [Strength 2]

🚨 CRITICAL ISSUES: [N]
1. [Issue with location and fix]

⚠️ IMPORTANT ISSUES: [N]
1. [Issue with suggestion]

📝 MINOR ISSUES: [N]
1. [Issue with optional improvement]

🎯 RECOMMENDATION:
[Approve for commit | Fix critical issues first | Fix important issues | Optional improvements]

📁 Review saved to: [location if documented]

➡️ NEXT: [Recommended action - fix issues, commit, continue]
```

---

## Integration Points

**MEMORY System:**
- Save review findings for learning
- Track common issues for pattern recognition
- Archive reviews with completed work

**TodoWrite:**
- Create fix tasks for identified issues
- Track resolution progress

**Other Workflows:**
- **Implement** workflow to fix identified issues
- **Commit** workflow after successful review
- **Test** workflow for verification

**Voice Notifications:**
- Announce review completion
- Speak number of issues found
- Indicate approval status

---

## Notes

- Review is not optional - it's fundamental to quality
- You're the accountable human regardless of AI involvement
- Good reviews catch issues early (cheap) vs late (expensive)
- Review is a learning opportunity - understand AI decisions
- Balance perfectionism with pragmatism
