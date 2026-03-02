# Commit Workflow

**Purpose:** Create save points (checkpoints) for completed, verified work

**Philosophy:** Commits are save points in a game - frequent saves enable fearless experimentation

---

## When to Use

Use this workflow when:
- Chunk completed and verified
- User requests commit ("commit this", "save checkpoint", "create save point")
- Tests passing
- After successful review
- Before trying risky changes

---

## Workflow Steps

### Step 1: Pre-Commit Verification

**Verify work is commit-ready:**

**For All Work:**
- [ ] Chunk/task completed
- [ ] Quality verified (Review workflow)
- [ ] Todo updated (chunk marked complete)
- [ ] No known issues

**For Software:**
- [ ] Tests passing
- [ ] Linting passing
- [ ] Type checking passing (if applicable)
- [ ] No console errors
- [ ] Code reviewed

**For Teaching Content:**
- [ ] Content reviewed for accuracy
- [ ] Materials complete
- [ ] Formatting consistent
- [ ] Resources cited properly

**If verification fails:**
- Use Implement workflow to fix issues
- Use Test workflow to verify
- Use Review workflow to confirm quality
- DO NOT commit until verified

### Step 2: Stage Changes

**Check what's changed:**

```bash
git status
git diff
```

**Review changes carefully:**
- All changes intentional?
- No debug code left in?
- No sensitive data?
- No accidental inclusions?

**Stage appropriate files:**

```bash
# Stage specific files
git add path/to/file1 path/to/file2

# Stage all changes (use carefully)
git add .

# Stage interactively (recommended for mixed changes)
git add -p
```

**Verify staged changes:**
```bash
git diff --staged
```

### Step 3: Generate Commit Message

**Good commit message structure:**

```
<type>: <short summary> (max 50 chars)

<optional detailed description>

<optional body explaining what and why>

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

**Commit types:**
- `feat`: New feature or content
- `fix`: Bug fix or correction
- `refactor`: Code restructuring without behavior change
- `docs`: Documentation changes
- `test`: Adding or updating tests
- `chore`: Maintenance tasks
- `content`: Teaching content additions

**Examples:**

**Teaching Content:**
```
content: add TOK Language unit lesson 1

Created opening lesson on linguistic relativity including:
- Hook activity with Sapir-Whorf examples
- Main concept slides
- Discussion questions
- Student handout with key vocabulary

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

**Software Feature:**
```
feat: implement JWT authentication

Added JWT token generation and validation for user login:
- Created token generation utility with 1h expiration
- Added authentication middleware
- Implemented token refresh endpoint
- Tests covering token lifecycle

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

**Bug Fix:**
```
fix: cleanup event listeners in useEventListener hook

Memory leak caused by missing cleanup in useEffect.
Added cleanup function to remove listeners on unmount.

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

### Step 4: Create Commit

**Execute commit:**

```bash
git commit -m "$(cat <<'EOF'
<type>: <summary>

<body>

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
EOF
)"
```

**Verify commit created:**
```bash
git log -1
```

**If commit message needs fixing:**
```bash
git commit --amend
```

**NEVER amend commits that are pushed to shared branches**

### Step 5: Update Project State

**Track progress in your project state system:**

**Update State file (if project tracked):**
```
[your-state-directory]/[project-name].md

Add entry:
- YYYY-MM-DD: Completed [chunk description], committed as [commit hash]
```

**Update todo:**
```
TodoWrite:
- Mark committed chunk as completed (if not already)
- Update project status
```

### Step 6: Determine Next Action

**Based on project state:**

**If more chunks remain:**
- Continue with Implement workflow
- Load next chunk from plan
- Repeat cycle

**If feature/unit complete:**
- Run final Review workflow
- Consider push to remote (if software project)
- Archive plan to MEMORY/learnings/

**If trying risky change next:**
- Note current commit hash
- Easy rollback point established
- Proceed with experimentation

---

## Commit Frequency Guidelines

**When to commit:**

**After Each Successful Chunk:**
- Chunk completed
- Tests passing
- Quality verified
- Logical unit of work

**Benefits of frequent commits:**
- Easy rollback to any point
- Clear development history
- Safe experimentation
- Bisect-friendly for bug hunting

**Don't commit:**
- Broken code
- Failing tests
- Work in progress (unless using WIP commit pattern)
- Unverified changes

---

## Advanced Commit Patterns

### Checkpoint Commits (WIP)

**For saving progress on long tasks:**

```bash
git commit -m "WIP: implementing user profile editing"
```

**Later, squash WIP commits:**
```bash
git rebase -i HEAD~3  # Squash last 3 commits
```

### Atomic Commits

**Each commit should:**
- Represent one logical change
- Be self-contained
- Build successfully
- Pass all tests

**Example atomic commits for a feature:**
```
commit 1: feat: add User model with validation
commit 2: feat: add user registration endpoint
commit 3: test: add user registration tests
commit 4: docs: update API documentation for users
```

### Semantic Versioning Commits

**Conventional commits for auto-versioning:**
- `feat:` → minor version bump
- `fix:` → patch version bump
- `BREAKING CHANGE:` → major version bump

---

## Rollback Strategies

### Undo Last Commit (Keep Changes)

```bash
git reset --soft HEAD~1
```

**Use when:**
- Commit message wrong
- Forgot to include file
- Committed too early

### Undo Last Commit (Discard Changes)

```bash
git reset --hard HEAD~1
```

**Use when:**
- AI generated bad code
- Took wrong approach
- Want complete fresh start

**DANGER:** This loses work permanently

### Rollback to Specific Commit

```bash
# See commit history
git log --oneline

# Rollback to specific commit
git reset --hard <commit-hash>
```

### Create Revert Commit

```bash
git revert <commit-hash>
```

**Use when:**
- Commit already pushed
- Want to preserve history
- Collaborative project

---

## Best Practices

**Commit Session Practices:**
1. **Commit often** - every verified chunk is a save point
2. **Verify first** - tests pass before commit
3. **Clear messages** - future you needs context
4. **Atomic commits** - one logical change per commit
5. **Review diff** - know exactly what you're committing
6. **Track progress** - update todos and state

**Anti-Patterns to Avoid:**
1. **Big bang commits** - accumulating many changes
2. **Vague messages** - "fixes", "updates", "changes"
3. **Broken commits** - committing failing tests
4. **Unreviewed commits** - committing without checking changes
5. **Missing co-author** - forgetting to credit AI assistance
6. **Sensitive data** - committing secrets or credentials

---

## Git Safety Checklist

**Before every commit:**

- [ ] `git status` - know what's staged
- [ ] `git diff --staged` - review exact changes
- [ ] Tests passing (if code)
- [ ] No debug code remaining
- [ ] No sensitive data (API keys, passwords, etc.)
- [ ] Commit message is clear
- [ ] Co-author line included

**Before every push:**

- [ ] `git remote -v` - verify correct repository
- [ ] Review commit history: `git log`
- [ ] Confirm branch is correct
- [ ] Check for sensitive data one more time

---

## Output Format

**Present commit completion:**

```
💾 COMMIT CREATED: [Commit message first line]

📝 Commit Details:
- Hash: [short hash]
- Files changed: [N]
- Insertions: +[N]
- Deletions: -[N]

📋 Changes included:
- [File 1]: [change description]
- [File 2]: [change description]

✅ Verification:
- Tests: Passing
- Quality: Verified
- Review: Complete

📊 Progress:
- Chunk [X] of [Y] complete
- [Z]% overall progress

📁 State updated:
- Todo: Chunk marked complete
- Project state: Updated

➡️ NEXT: [Continue with next chunk | Final review | Push to remote | Pause]
```

---

## Integration Points

**MEMORY System:**
- Update State files with commit progress
- Track completed work
- Archive plans when done

**TodoWrite:**
- Mark chunk complete after commit
- Update overall progress
- Maintain visibility

**Voice Notifications:**
- Announce commit completion
- Speak progress percentage

**Other Workflows:**
- **Implement** workflow produces work to commit
- **Test** workflow verifies before commit
- **Review** workflow ensures quality before commit

---

## Notes

- Commits are cheap - use them liberally
- Good commit history is valuable documentation
- Commits enable confident experimentation
- Rollback is easier than fixing in place
- Commit messages matter for future understanding
