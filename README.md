# Daymark · Documentation governance and CI/CD

[Read the published reference](https://tvbinoy.github.io/daymark-docs-governance/) · [Inspect workflow runs](https://github.com/tvbinoy/daymark-docs-governance/actions) · [Contribute](CONTRIBUTING.md)

Daymark publishes its own documentation through the pipeline it describes.
A change to a page, a Vale rule, or a deployment workflow goes through a
pull request. The same commands run locally, on the pull request, and on
the merged commit before publication.

## What blocks a merge

The `main` ruleset requires a pull request and the `validate` check from
GitHub Actions. The [PR workflow](.github/workflows/pr-check.yml) runs
`npm ci` and `npm run check` with read access to repository contents.
The first failing stage stops validation.

| Stage | What it catches | Policy |
| --- | --- | --- |
| `lint:md` | Skipped heading levels, malformed lists, and missing fence languages | [markdownlint configuration](.markdownlint-cli2.jsonc) |
| `lint:prose` | Spelling errors, repeated words, and inconsistent product names | [Vale configuration](.vale.ini) and [Daymark rules](.github/styles/Daymark/) |
| `build` | Invalid MDX, unresolved Markdown links, missing internal routes, and broken anchors | [Docusaurus configuration](docusaurus.config.js) |
| `lint:site` | US English and terminology violations in rendered pages, including navigation and homepage copy | [US spelling](.github/styles/Daymark/USSpelling.yml) and [terminology](.github/styles/Daymark/Terminology.yml) |

**Why check both source and output?** Source checks point authors to the line
they can edit. The HTML pass also reaches text generated from React and
category metadata. External HTTP links get a separate advisory report because
a third party can rate-limit the runner. Reviewers check the destination and
test procedures that require product knowledge.

## How a revision reaches readers

The [Pages workflow](.github/workflows/deploy.yml) runs on pushes to `main`.
It validates the merged revision and uploads the checked `build/` directory.
A separate job publishes that artifact through the `github-pages` environment.
Only the deployment job receives `pages: write` and `id-token: write`.
A failed build prevents the upload and deployment.

The workflows derive the origin and project path from the GitHub repository.
Docusaurus uses the same values locally so a preview can reveal a missing
project prefix before publication. A Pages concurrency group serializes deployments.

## How to verify a release

- [Test the output with Bash and curl](docs/developers/check-build.md) to catch a route that returns the wrong HTML or a stylesheet that returns a fallback page.
- [Trace a commit with Node.js](docs/developers/trace-deployment.md) to identify the workflow run, attempt, and failed step.
- [Recover a failed deployment](docs/operations/troubleshooting.md) when the build passes but the site is missing or stale.

## Who owns the policy

[CODEOWNERS](.github/CODEOWNERS) identifies the maintainer.
The [review guide](docs/governance/change-review.md) defines the evidence to
provide for code, content, and policy changes. The [style guide](STYLE_GUIDE.md)
defines US English usage and exceptions for literal commands and identifiers.

GitHub stores the [branch rules](https://github.com/tvbinoy/daymark-docs-governance/rules)
and Pages source outside Git. To reproduce the controls in another repository,
require `validate` from GitHub Actions on the default branch and set the
Pages source to **GitHub Actions**. Keep the job name and the required check
in sync when editing the workflow.
