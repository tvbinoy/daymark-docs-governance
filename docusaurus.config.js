// @ts-check
import { themes as prismThemes } from "prism-react-renderer";

const ORG = "tvbinoy";
const REPO = "daymark-docs-governance";
const repositoryUrl = `https://github.com/${ORG}/${REPO}`;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Daymark",
  tagline: "Documentation governance and CI/CD with GitHub Actions",
  favicon: "img/favicon.svg",
  url: process.env.DOCS_URL || `https://${ORG}.github.io`,
  baseUrl: process.env.DOCS_BASE_URL || `/${REPO}/`,
  organizationName: ORG,
  projectName: REPO,
  trailingSlash: false,
  onBrokenLinks: "throw",
  onBrokenAnchors: "throw",
  markdown: { hooks: { onBrokenMarkdownLinks: "throw" } },
  i18n: { defaultLocale: "en", locales: ["en"], localeConfigs: { en: { htmlLang: "en-US" } } },
  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */ ({
        docs: {
          sidebarPath: "./sidebars.js",
          editUrl: repositoryUrl + "/edit/main/",
          showLastUpdateTime: false,
        },
        blog: false,
        theme: { customCss: "./src/css/custom.css" },
      }),
    ],
  ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */ ({
      colorMode: { respectPrefersColorScheme: true },
      navbar: {
        title: "Daymark",
        logo: { alt: "", src: "img/logo.svg" },
        items: [
          { to: "/docs/intro", label: "Overview", position: "left" },
          { to: "/docs/governance/quality-gates", label: "Governance", position: "left", activeBasePath: "docs/governance" },
          { to: "/docs/developers/check-build", label: "Developer guides", position: "left", activeBasePath: "docs/developers" },
          { to: "/docs/operations/deployment", label: "Operations", position: "left", activeBasePath: "docs/operations" },
          { href: repositoryUrl, label: "GitHub", position: "right" },
        ],
      },
      footer: {
        style: "dark",
        links: [
          {
            title: "Governance",
            items: [
              { label: "Quality gates", to: "/docs/governance/quality-gates" },
              { label: "Change review", to: "/docs/governance/change-review" },
            ],
          },
          {
            title: "Operations",
            items: [
              { label: "Deployment", to: "/docs/operations/deployment" },
              { label: "Troubleshooting", to: "/docs/operations/troubleshooting" },
            ],
          },
          {
            title: "Repository",
            items: [
              { label: "Source code", href: repositoryUrl },
              { label: "Workflow runs", href: repositoryUrl + "/actions" },
              { label: "Report an issue", href: repositoryUrl + "/issues/new/choose" },
            ],
          },
        ],
        copyright: "Daymark · Documentation governance and CI/CD · Binoy Varghese",
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ["bash", "yaml", "json"],
      },
    }),
};
export default config;
