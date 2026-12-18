---
title: Publish with GitHub Pages
sidebar_label: Deployment
sidebar_position: 1
description: Trace the build artifact from the main branch to GitHub Pages and verify the public release.
---

A merge to `main` triggers the [deployment workflow](https://github.com/tvbinoy/daymark-docs-governance/actions/workflows/deploy.yml).
The workflow builds the merged revision so that the published files reflect the
commit recorded on `main`, including changes that landed during review.

## Check the publishing source

A repository administrator selects **Settings → Pages → Build and deployment →
Source → GitHub Actions**. The site configuration splits the public URL into
two parts.

| Setting | Daymark value | Purpose |
| --- | --- | --- |
| `url` | `https://tvbinoy.github.io` | Origin for canonical links |
| `baseUrl` | `/daymark-docs-governance/` | Project path for routes and assets |

The workflows derive these values from the repository owner and name. For a
custom domain or a site at the domain root, update the workflow environment
and local defaults together. Test a deep link and a stylesheet before release.

## Follow the artifact

1. **Build.** The runner checks out the commit, installs locked dependencies, and runs `npm run check`. A failure stops the job before upload.
2. **Upload.** The Pages upload action packages the checked `build/` directory. The build job has read access to repository contents.
3. **Deploy.** The `deploy` job waits for `build` and publishes the artifact through the `github-pages` environment. Only this job requests Pages write access and an identity token.

The workflow uses one Pages concurrency group. If several changes land in quick
succession, check which commit actually reached the environment.

## Verify the release

1. Copy the commit SHA from `main`. A squash merge creates a new SHA.
2. Open **Actions** and select the deployment run for that commit. Confirm that both `build` and `deploy` succeeded.
3. Open the environment URL in the run and navigate directly to the changed page. Reload it to test a fresh request.
4. [Run the smoke test](../developers/check-build.md) against the live site. Confirm the canonical URLs and stylesheet path use the project prefix.

If you cannot match the release to a commit, [query the workflow runs](../developers/trace-deployment.md).
For a failed job, follow the [recovery steps](troubleshooting.md).
