# Public Update Checklist

## Source and dependency boundary

- [ ] The repository installs from its own lockfile with no sibling checkout.
- [ ] No `workspace:*`, local path, private package, or generated runtime-data dependency exists.
- [ ] Fixtures and media are fictional, original, licensed, or separately approved.
- [ ] No private design URL, node ID, capture ID, task material, secret, or environment file is present.

## Product contract

- [ ] Card and layout components receive prepared props rather than fixture imports.
- [ ] Card links and favorite controls remain non-nested and keyboard accessible.
- [ ] Offer availability stays at offer/detail level.
- [ ] Empty, single, multiple, no-media, long-content, optional-price, favorite, direct-route, and not-found behavior remain intentional.
- [ ] Desktop and compact layouts have been reviewed in a real browser.

## Validation

- [ ] `corepack pnpm verify` passes on the working copy.
- [ ] A temporary clean copy installs with `--frozen-lockfile` and passes the same verification.
- [ ] `git diff --check` passes.
- [ ] Public links and selected screenshots have been manually reviewed.
- [ ] `PUBLIC-SAFETY-AUDIT.md` reflects commands actually run and evidence actually observed.

## Git and publication

- [ ] Review the full diff and staged file list.
- [ ] Keep the commit scoped to this repository.
- [ ] Confirm the target branch and commit message before committing.
- [ ] Push or deploy only with explicit approval.
