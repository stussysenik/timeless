# Git Workflow

Frequent local commits, feature branches, and worktrees for parallel streams.

---

## Philosophy

- **Commit early, commit often** — local commits are free. Save your thinking.
- **WIP commits are fine** — `git save` or `git wip` for checkpoints. Clean up later.
- **Never commit directly to `main`** — the pre-commit hook blocks it.
- **One concern per commit** — makes `git bisect`, `git revert`, and review easy.
- **Branches are cheap** — spin one up for any experiment.

---

## Branch Naming

```
feature/<slug>   — new feature or enhancement
fix/<slug>       — bug fix
spike/<slug>     — time-boxed investigation (may be deleted)
wip/<slug>       — messy work-in-progress, will be squashed
chore/<slug>     — tooling, deps, config
docs/<slug>      — documentation only
```

Examples:
```
feature/projection-scoring
fix/ring-color-threshold
spike/sqlite-migration
```

---

## Daily Workflow

### 1. Start a feature

```bash
git checkout main
git pull
git checkout -b feature/my-feature
# or shorthand:
git branch-feature my-feature
```

### 2. Work + commit frequently

```bash
# Stage specific hunks interactively
git stage                    # git add -p

# Quick savepoint (no message needed)
git save                     # git add -A && git commit -m "savepoint: HH:MM"

# WIP checkpoint
git wip                      # git commit -m "WIP: ..."

# Proper commit (opens editor with template)
git commit

# Quick one-liner
git cm "feat(core): add scoring weights"
```

### 3. Check where you are

```bash
git s                        # status -sb (compact)
git lg                        # log --oneline --graph --decorate --all
git last                     # last commit + stat
git diffc                    # what's staged
```

### 4. Fix mistakes

```bash
git unstage <file>           # unstage a file
git uncommit                 # undo last commit, keep changes staged
git amend                    # amend last commit without changing message
```

### 5. Merge back to main

```bash
git checkout main
git pull
git merge feature/my-feature
git clean-merged             # delete local branches already merged
```

---

## Worktrees — Parallel Streams

Worktrees let you work on multiple branches **simultaneously** in separate directories — no stashing, no context-switching.

### When to use worktrees

| Scenario | Approach |
|----------|----------|
| Quick bugfix while mid-feature | `git wta fix/urgent-crash` |
| Review a PR while coding | `git wta pr-42-review` |
| Long-running spike + main work | `git wta spike/new-approach` |
| Build/test in isolation | `git wta test/integration` |

### Worktree commands

```bash
# List all worktrees
git wtl
git worktree list

# Create a worktree (shorthand)
git wta fix/urgent-crash
# → creates ../timeless-fix/urgent-crash with branch fix/urgent-crash

# Create from existing branch
git wta feature/existing-branch
# → creates ../timeless-feature/existing-branch

# Manual worktree creation
git worktree add ../timeless-hotfix hotfix
git worktree add -b feature/xyz ../timeless-xyz

# Remove a worktree
git worktree remove ../timeless-fix/urgent-crash

# Prune stale worktree references
git worktree prune
```

### Worktree directory layout

```
/data/
├── timeless/                    ← main checkout (main branch)
├── timeless-fix-urgent-crash/   ← worktree for fix/urgent-crash
├── timeless-spike-new-approach/ ← worktree for spike/new-approach
└── timeless-pr-42-review/       ← worktree for PR review
```

### Worktree rules

- Each worktree has its own working directory + index, **shared** `.git`
- The same branch can't be checked out in two worktrees simultaneously
- Worktrees share objects — no extra disk for unchanged files
- Clean up with `git worktree remove` when done

---

## Commit Message Convention

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
| Type | Use when |
|------|----------|
| `feat` | New feature or capability |
| `fix` | Bug fix |
| `refactor` | Code change that neither fixes nor adds |
| `docs` | Documentation only |
| `test` | Adding or fixing tests |
| `chore` | Tooling, deps, config |
| `wip` | Work-in-progress checkpoint |
| `savepoint` | Time-based checkpoint |

**Scopes (project-specific):**
| Scope | Area |
|-------|------|
| `core` | `src/core/` — atomic, deals, filter, search, similar, sort, projection |
| `data` | `src/data/` — database, api, seed |
| `ui` | `src/components/` — visual components |
| `routes` | `src/routes/` — pages |
| `api` | `src/routes/api/` — API endpoints |
| `config` | biome, vite, tsconfig, package.json |
| `deps` | dependency changes |
| `worktree` | worktree setup/moves |

---

## Alias Reference

| Alias | Command | Purpose |
|-------|---------|---------|
| `git s` | `status -sb` | Compact status |
| `git c` | `commit` | Commit (opens editor) |
| `git cm` | `commit -m` | Quick message commit |
| `git amend` | `commit --amend --no-edit` | Amend last commit |
| `git wip` | `commit -m "WIP: ..."` | WIP checkpoint |
| `git save` | `add -A && commit -m "savepoint: HH:MM"` | Full savepoint |
| `git stage` | `add -p` | Interactive hunk staging |
| `git unstage` | `reset HEAD --` | Unstage files |
| `git uncommit` | `reset --soft HEAD~1` | Undo commit, keep changes |
| `git last` | `log -1 --stat` | Last commit details |
| `git lg` | `log --oneline --graph --decorate --all -20` | Visual log |
| `git ll` | `log --oneline --graph --decorate --all --name-only -10` | Log with files |
| `git visual` | `log --oneline --graph --decorate --all --simplify-by-decoration` | Branch topology |
| `git diffc` | `diff --cached` | Staged diff |
| `git difflog` | `diff HEAD~1..HEAD` | Last commit diff |
| `git branch-feature` | `checkout -b feature/$1` | Create feature branch |
| `git branch-fix` | `checkout -b fix/$1` | Create fix branch |
| `git branch-spike` | `checkout -b spike/$1` | Create spike branch |
| `git branch-wip` | `checkout -b wip/$1` | Create WIP branch |
| `git wtl` | `worktree list` | List worktrees |
| `git wta` | `worktree add ../name [branch]` | Create worktree |
| `git clean-merged` | `branch --merged main \| xargs branch -d` | Delete merged branches |
| `git clean-remote` | `remote prune origin` | Prune stale remote refs |
| `git stash-all` | `stash save --include-untracked` | Stash everything |

---

## Hooks

| Hook | Behavior |
|------|----------|
| `pre-commit` | Blocks direct commits to `main`; allows WIP/savepoint freely |
| `post-checkout` | Shows branch name + recent commits after switching |

---

## Emergency Overrides

```bash
# Commit to main in an emergency (bypasses hook)
git commit --no-verify -m "chore: emergency fix"

# Skip pre-commit hook entirely
git commit --no-verify

# Force-push after rebasing a feature branch
git push --force-with-lease origin feature/my-feature
```

---

## Cleanup

```bash
# Delete local branches already merged into main
git clean-merged

# Prune remote-tracking refs that no longer exist
git clean-remote

# Remove a worktree
git worktree remove ../timeless-feature-xyz

# Prune stale worktree metadata
git worktree prune

# Garbage collect unreachable objects
git gc --prune=now
```
