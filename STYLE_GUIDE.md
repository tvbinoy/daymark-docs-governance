# Daymark style guide

Write for someone who needs to ship a change or diagnose a failure. Start with
the result they want. Name the tool, the action, and the signal that confirms
success.

## Use US English

Use **analyze**, **behavior**, **center**, **customize**, and **organization**
in prose. Preserve the spelling and capitalization of commands, API fields,
file paths, and quoted error messages. Format those literals as code.

| Term | Meaning in Daymark |
| --- | --- |
| Pull request (PR) | A proposed change for review. Spell it out on first use. |
| Workflow run | One execution of a GitHub Actions workflow. |
| Build | The step that generates the static site in `build/`. |
| Deployment | The operation that publishes a site artifact to GitHub Pages. |

Use the product names GitHub Actions, GitHub Pages, Docusaurus, Markdown,
MDX, Node.js, npm, Vale, and markdownlint consistently.

## Write a verifiable procedure

- Give each page one task. Set `title`, `description`, and `sidebar_position`
  in its front matter. Use sentence case for headings and keep levels in order.
- Name the working directory, prerequisites, and permissions before the first
  command. Use numbered steps when order matters.
- Use **bold** for UI labels and inline code for filenames and commands.
  Specify a language on each fenced code block. Keep output separate so readers
  can copy commands without prompts or log lines.
- Include the expected result and a recovery step. For example, “If `build`
  passes but the site still shows the previous version, check the `deploy`
  job for the same commit.”
- Link to source files with relative paths. Use link text that describes the
  destination. Give informative images alt text that conveys their purpose.

## Maintain the rules

The [Vale rules](.github/styles/Daymark/) define spelling and terminology
checks. The [markdownlint configuration](.markdownlint-cli2.jsonc) defines
structural checks. Run the [local checks](CONTRIBUTING.md#prepare-the-change)
after editing either policy. Document the reason for any exception and limit
it to the smallest affected passage.
