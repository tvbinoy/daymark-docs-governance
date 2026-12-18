# Contribute to Daymark

Start with a reader's task or a reproducible failure. For a broken procedure,
include the page URL, the step that failed, and the result you expected in a
[documentation request](https://github.com/tvbinoy/daymark-docs-governance/issues/new?template=doc-request.yml). Remove tokens,
private URLs, and personal data from logs.

## Prepare the change

1. Branch from the latest `main`. Keep a policy change and its documentation in
   the same pull request.
2. Use the Node.js version in `.nvmrc` and run `npm ci` from the repository root.
3. Follow the [style guide](STYLE_GUIDE.md). Use `npm start` to preview the
   affected pages and navigation.
4. Run `npm run check` before you push. If a step fails, fix the first reported
   problem and rerun that step before you repeat the full check.

| Command | What to inspect on failure |
| --- | --- |
| `npm run lint:md` | Find the rule ID and line number. Check heading order, fences, and list indentation. |
| `npm run lint:prose` | Read the Vale suggestion in context. Preserve literal commands and identifiers. |
| `npm run build` | Find the source page in the build log. Check the target path, heading anchor, or MDX syntax. |
| `npm run lint:site` | Check the rendered text in the report. Fix the source page, homepage, or navigation label and rebuild. |

## Review and publish

Open a pull request against `main`. Describe the effect on readers and include
the command you tested and its result. For a lint rule, show one input that
fails and one that passes. For a route change, check existing inbound links.

The [code owners file](.github/CODEOWNERS) identifies the maintainer. Peer
review is optional and especially useful for changes to publishing permissions
or lint rules. Push fixes to the same branch. Resolve review comments and
verify that `validate` passes on the latest commit before merging.

After the merge, open **Actions** and find the Pages workflow for the merge
commit. Check both `build` and `deploy`, then open the deployment URL and
verify the changed page. If a published change breaks a procedure, revert it
through a pull request and verify the replacement deployment.
