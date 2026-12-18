import React from "react";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import styles from "./index.module.css";

const checks = [
  ["lint:md", "Markdown structure"],
  ["lint:prose", "Editorial style and terminology"],
  ["build", "Routes, links, and anchors"],
  ["lint:site", "Rendered site copy"],
];

const guides = [
  {
    label: "Governance",
    title: "Review a change",
    text: "Decide what needs a second reader, who owns the files, and what has to pass before a merge.",
    to: "/docs/governance/change-review",
    action: "Review policy",
  },
  {
    label: "Developer guides",
    title: "Test the output",
    text: "Check routes, canonical URLs, and stylesheets against a local build or the live site.",
    to: "/docs/developers/check-build",
    action: "Run a smoke test",
  },
  {
    label: "Operations",
    title: "Find a failed release",
    text: "Trace a commit through GitHub Actions and find the step that stopped publication.",
    to: "/docs/developers/trace-deployment",
    action: "Inspect a workflow run",
  },
];

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  const repo = `https://github.com/${siteConfig.organizationName}/${siteConfig.projectName}`;
  return (
    <Layout
      title="Documentation governance and CI/CD"
      description="Follow a Docusaurus change through Markdown and Vale checks, pull request review, and deployment to GitHub Pages."
    >
      <main>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={`container ${styles.heroGrid}`}>
            <div>
              <p className={styles.eyebrow}>Documentation governance</p>
              <h1 id="hero-title">From pull request<br /><em>to published docs</em></h1>
              <p className={styles.lead}>
                See how Daymark checks every change, catches broken links, and
                publishes this Docusaurus site with GitHub Actions.
              </p>
              <div className={styles.actions}>
                <Link className={styles.primaryButton} to="/docs/intro">
                  Explore the pipeline <span aria-hidden="true">→</span>
                </Link>
                <Link className={styles.secondaryLink} href={repo + "/actions"}>
                  View workflow runs <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
            <section className={styles.pipeline} aria-labelledby="pipeline-title">
              <div className={styles.pipelineHeader}>
                <h2 id="pipeline-title">Pull request checks</h2>
                <code>npm run check</code>
              </div>
              <ol>
                {checks.map(([script, purpose]) => (
                  <li key={script}><code>{script}</code><span>{purpose}</span></li>
                ))}
              </ol>
              <Link to="/docs/governance/quality-gates">
                What blocks a merge? <span aria-hidden="true">→</span>
              </Link>
            </section>
          </div>
        </section>

        <section className={`container ${styles.paths}`} aria-labelledby="paths-title">
          <p className={styles.kicker}>Field guides</p>
          <h2 id="paths-title">Working with the pipeline</h2>
          <div className={styles.cardGrid}>
            {guides.map((guide) => (
              <Link key={guide.to} to={guide.to} className={styles.pathCard}>
                <span className={styles.cardLabel}>{guide.label}</span>
                <h3>{guide.title}</h3>
                <p>{guide.text}</p>
                <span className={styles.cardAction}>
                  {guide.action} <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
          <aside className={styles.recovery}>
            <div>
              <h3>Build passed, but the site is missing?</h3>
              <p>Check the Pages source and deployment job before you retry.</p>
            </div>
            <Link to="/docs/operations/troubleshooting">
              Troubleshoot publication <span aria-hidden="true">→</span>
            </Link>
          </aside>
        </section>
      </main>
    </Layout>
  );
}
