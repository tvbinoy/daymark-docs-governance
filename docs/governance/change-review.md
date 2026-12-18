---
title: Review a documentation change
sidebar_label: Change review
sidebar_position: 2
description: Match the review to the risk of a change and confirm that the required check covers the latest commit.
---

A pull request gives the maintainer one place to compare the proposed behavior,
the evidence, and the result of the automated checks.
[CODEOWNERS](https://github.com/tvbinoy/daymark-docs-governance/blob/main/.github/CODEOWNERS)
identifies the repository owner. The author describes the change and tests it.
The maintainer decides whether the evidence is sufficient to merge.

## Choose the evidence

| Change | Ask the author for | Review focus |
| --- | --- | --- |
| Procedure or code block | Command, prerequisites, and observed result | Can a reader reproduce the result from the stated directory? |
| Page move or heading change | Old and new destinations | Do existing links and bookmarks still work? |
| Editorial rule | One failing and one passing input | Does the rule preserve valid code and product names? |
| Publishing workflow | Trigger, job permissions, and artifact path | Can an unreviewed change publish a site or access a write token? |

For a change to permissions or editorial policy, ask a second person to
review the diff. Daymark requires a pull request and a successful `validate`
check on `main`. The repository allows the maintainer to merge without a
separate approval.

## Inspect a pull request

1. In **Files changed**, compare the public instructions with the actual commands and configuration.
2. Open **Checks** and select **validate**. Confirm the check ran on the latest revision and inspect any external link warnings.
3. Follow the affected navigation path in a preview. For a procedure, also try one failure case and follow the recovery instructions.
4. Request corrections on the same pull request. After a new push, check the revised diff and the new result.
5. After merging, use the commit on `main` to [verify publication](../operations/deployment.md#verify-the-release).

## Keep the rule and workflow aligned

The required check name lives in the GitHub ruleset. The job name lives in
[pr-check.yml](https://github.com/tvbinoy/daymark-docs-governance/blob/main/.github/workflows/pr-check.yml).
If they diverge, GitHub can wait for a check that never runs. To rename the
check, introduce the new job alongside the existing one, verify both on a pull
request, update the ruleset, and then remove the old job.

A change to the ruleset requires repository administration access. A change to
the workflow follows the same review path as any other change.
