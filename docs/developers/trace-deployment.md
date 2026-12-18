---
title: Trace a Pages deployment
sidebar_position: 2
description: Find the GitHub Actions run for a specific commit and identify the first failed step in each job.
---

When a merged change is missing from the live site, start with the commit on `main`. A successful pull request check tells you that the proposed change passed validation. Publishing runs separately after the merge.

## Find the run for a commit

Save this script as `trace-deployment.mjs`. It uses Node.js and the public GitHub REST API. You can run it without a token for this public repository.

```js title="trace-deployment.mjs"
const sha = process.argv[2];
if (!/^[a-f0-9]{40}$/i.test(sha ?? "")) {
  throw new Error("Pass a full commit SHA from main.");
}

const api = "https://api.github.com/repos/tvbinoy/daymark-docs-governance/actions";
async function get(path) {
  const response = await fetch(api + path, {
    headers: { Accept: "application/vnd.github+json" },
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) {
    throw new Error(`GitHub returned HTTP ${response.status} for ${path}`);
  }
  return response.json();
}

const query = new URLSearchParams({
  branch: "main", event: "push", head_sha: sha, per_page: "1",
});
const runs = await get(`/workflows/deploy.yml/runs?${query}`);
const [run] = runs.workflow_runs;
if (!run) {
  throw new Error(`No push deployment found for ${sha} on main.`);
}

console.log(run.html_url, run.conclusion ?? run.status);
const { jobs } = await get(`/runs/${run.id}/attempts/${run.run_attempt}/jobs`);
for (const job of jobs) {
  console.log(job.name, job.conclusion ?? job.status);
  const failed = job.steps?.find(step => step.conclusion === "failure");
  if (failed) console.log(`  Step ${failed.number}: ${failed.name}`);
}
if (run.conclusion !== "success") process.exitCode = 1;
```

In Bash, run these commands from the checkout with the script in your current directory. To investigate an older release, replace the last argument with its full commit SHA.

```bash
git fetch origin
node trace-deployment.mjs "$(git rev-parse origin/main)"
```

The first line links to the workflow run. Open it for the logs. The script reports the latest attempt for that push, including any retries. A manual run uses a different event and falls outside this query.

## Choose the next step

| Result | Action |
| --- | --- |
| No matching run | Verify the commit on `main` and the push trigger in `.github/workflows/deploy.yml`. A squash merge creates a new SHA. |
| Queued or in progress | Wait for the run to finish. The script returns zero only for a successful run. |
| Build failed, deployment skipped | Open the failed step and reproduce the [quality gates](../governance/quality-gates.md) locally. |
| Build passed, deployment failed | Check **Settings → Pages** and the deployment job's permissions. See [troubleshooting](../operations/troubleshooting.md). |
| Both jobs succeeded | [Smoke-test the live site](check-build.md) to verify routing and CSS. |
