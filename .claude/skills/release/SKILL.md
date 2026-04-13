---
name: release
description: Prepare a release. Use when asked to release, publish, version, or create a changelog.
---

# Release Skill

## Release Process

### 1. Determine Version Bump
Follow [Semantic Versioning](https://semver.org/):
- **patch** `x.x.1` — bug fixes only
- **minor** `x.1.0` — new features, backward compatible
- **major** `1.0.0` — breaking changes

### 2. Update CHANGELOG.md
Move items from `[Unreleased]` to new version section:
```markdown
## [1.2.0] - YYYY-MM-DD

### Added
- New feature X

### Fixed
- Bug in Y

### Changed
- Updated Z behavior
```

### 3. Bump Version
```bash
npm version patch|minor|major
```

### 4. Tag and Push
```bash
git tag v1.2.0
git push origin main --tags
```

### 5. Deploy
Run `/deploy-staging` first, then production after verification.

## Release Checklist
- [ ] All tests passing
- [ ] CHANGELOG.md updated
- [ ] Version bumped in package.json
- [ ] PR merged to main
- [ ] Tag created
- [ ] Deployed to staging and verified
