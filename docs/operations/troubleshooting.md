---
title: Troubleshoot a deployment
sidebar_label: Troubleshooting
sidebar_position: 2
description: Diagnose an unpublished site, a failed Pages job, missing styles, or stale content after a merge.
---

Start with the commit on `main` and the corresponding run in **Actions**.
A local build only writes files to `build/`. The GitHub Pages deployment
has its own job and result.

## The first build passed, but there is no site URL

Open the workflow run and expand **deploy**. If the upload succeeded and
the deployment API returned a 404 with a message about enabling Pages, check
the repository settings before changing the page content.

1. In **Settings → Pages**, set **Source** to **GitHub Actions**. Ask the repository administrator if you cannot change the source.
2. Check that the failed run targets the current `main` commit and the uploaded artifact is still available.
3. In the run summary, select **Re-run jobs → Re-run failed jobs**. If the artifact expired, run the full workflow on the current `main` branch.
4. Wait for **deploy** to succeed. Open the environment URL and [verify the release](deployment.md#verify-the-release).

If the log reports a permissions error, inspect the `deploy` job for
`pages: write` and `id-token: write`. Check the deployment branch policy on
the `github-pages` environment before changing permissions.

## A page loads without styles

Open the browser's **Network** panel, reload the page, and filter for CSS.
A request to `/assets/` instead of `/daymark-docs-governance/assets/` indicates
a missing project prefix. Compare the workflow's `DOCS_BASE_URL` with the
repository name, including both slashes. Rebuild the site and
[check the stylesheet response](../developers/check-build.md).

## The live page still shows old content

Compare the SHA in the latest successful deployment with the SHA that introduced
the change. If they differ, [trace the later run](../developers/trace-deployment.md).
If they match, check the exact URL in a fresh browser session and allow time
for caches to refresh.

## Restore a working version

When a release publishes incorrect instructions, open the merged pull request
and select **Revert** if GitHub offers it. Review the inverse diff for later
changes that depend on the original work. If the revert conflicts, prepare a
corrective branch from the latest `main` instead. Run the checks, merge the
correction through a pull request, and verify the affected procedure on the
published site.
