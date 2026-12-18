---
title: Smoke-test the site
sidebar_position: 1
description: Verify that a deep link loads the right page and that the browser can fetch its stylesheet.
---

A homepage can load even when a direct link to a guide fails. Test the production build at the same path GitHub Pages uses, then repeat the test against the live site.

## Serve the production build

From the repository root, run these commands with the project dependencies installed. Leave the server running.

```bash
npm run build
npm run serve -- --host 127.0.0.1 --port 3000 --no-open
```

## Check routes and CSS

Save the following as `smoke.sh` in a separate working folder. Use Bash with `curl`, `grep`, and `sed`. Git Bash on Windows includes these tools.

```bash title="smoke.sh"
set -eu
origin=${1:-http://127.0.0.1:3000}
prefix=/daymark-docs-governance
page=$(mktemp)
trap 'rm -f "$page"' EXIT

for route in / /docs/intro /docs/governance/quality-gates; do
  path="$prefix$route"
  status=$(curl -sS --max-time 15 -o "$page" -w '%{http_code}' "$origin$path")
  if [[ $status != 200 ]]; then
    echo "HTTP $status for $path" >&2
    exit 1
  fi
  canonical="https://tvbinoy.github.io$path"
  if ! grep -Fq "rel=\"canonical\" href=\"$canonical\"" "$page"; then
    echo "Expected canonical URL $canonical" >&2
    exit 1
  fi
  echo "OK $path"
done

css=$(sed -n 's/.*<link rel="stylesheet" href="\([^"]*\)".*/\1/p' "$page")
if [[ $css != "$prefix"/assets/css/*.css ]]; then
  echo "Unexpected stylesheet path: $css" >&2
  exit 1
fi
result=$(curl -sS --max-time 15 -o /dev/null -w '%{http_code} %{content_type}' "$origin$css")
if [[ $result != "200 text/css"* ]]; then
  echo "$result for $css" >&2
  exit 1
fi
echo "OK $css"
```

In a second terminal, switch to the folder that contains `smoke.sh`. Run the first command for the local build and the second after deployment.

```bash
bash smoke.sh
bash smoke.sh https://tvbinoy.github.io
```

Each run prints three page paths and the stylesheet path from the last page. The script exits with a nonzero status on the first failure.

## Read the result

| Symptom | What to check |
| --- | --- |
| A route returns a redirect or a 404 | Check the path and trailing slash. The script deliberately stops at redirects. |
| A page returns 200 but the canonical URL differs | Check `url` and `baseUrl` in `docusaurus.config.js`. The server may have returned the homepage for a missing route. |
| The stylesheet returns HTML | Check the asset prefix. A fallback page can return 200 even when the CSS file is missing. |

The script matches the link tags Docusaurus generates for this site. If you change how the theme emits these tags, inspect the generated HTML before changing the assertions.

If the local check passes and the live check fails, [trace the deployment](trace-deployment.md). For failures during the build, see [quality gates](../governance/quality-gates.md).
