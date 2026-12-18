---
title: Quality gates
sidebar_position: 1
description: Reproduce the required pull request check and isolate failures in Markdown, prose, links, and rendered text.
---

The required `validate` job stops at the first failed command in `npm run check`.
Use the last command in the log to decide where to start.

| Command | Failure example | Where to fix it |
| --- | --- | --- |
| `npm run lint:md` | A section skips from level two to level four | Markdown headings or list indentation |
| `npm run lint:prose` | A product name has the wrong capitalization | Source text or the project vocabulary |
| `npm run build` | A link points to a heading that was removed | Link target, path, or heading ID |
| `npm run lint:site` | A navigation label uses a different spelling | Site configuration, category metadata, or homepage |

Use the Node.js version in `.nvmrc`. Run `npm ci` from the repository root
to install the versions in the lockfile, then run `npm run check`. A passing
run exits with status zero. The generated site is in `build/`.

## Fix a missing anchor

If a page links to `#verify-the-release` and the heading changes, readers with
bookmarks may still need the old destination. Give the new heading a stable ID.

```md
## Check the published page {#verify-the-release}
```

Run `npm run build` again. Open the source page in the production preview
and confirm that the link scrolls to the intended section. Docusaurus can
check that the ID exists. A reviewer checks that the text still makes sense.

## Add a terminology rule

For a repeated product naming error, add a substitution under the existing
`swap` key in [Terminology.yml](https://github.com/tvbinoy/daymark-docs-governance/blob/main/.github/styles/Daymark/Terminology.yml).
For example, a team that documents PostgreSQL could add this entry.

```yaml
  'PostgreSql|PostgresSQL': PostgreSQL
```

1. In a working branch, put each spelling in a sentence on a page.
2. Run `npm run lint:prose`. Confirm that `Daymark.Terminology` flags the two variants.
3. Replace them with the preferred name. If the dictionary also flags that name, add only the approved spelling to the project vocabulary.
4. Check a literal code example and run `npm run check`. Include the failing and passing cases in the pull request.

## Understand the limits

The build checks internal links, Markdown targets, and heading anchors. The
pull request workflow reports external link failures separately. A rate limit
or temporary outage at a third party can make an otherwise valid link fail.
Open the reported URL and replace it if the destination has moved.

See [change review](change-review.md) for the decisions that need a human check.
