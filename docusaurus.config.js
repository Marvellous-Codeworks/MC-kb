// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {lightCodeTheme, darkCodeTheme} from './src/data/prismThemes.js';
import path from 'node:path';
// `name` is the folder under projects/ and the route segment under /docs; the plugin id is
// its lowercase form. `label` is the name shown to readers.
import projects from './src/data/projects.json';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const SOCIAL_CARD_ALT =
  'Marvellous Codeworks knowledge base: documentation, FAQs, and changelogs for Marvellous Codeworks projects.';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Marvellous Codeworks',
  tagline: 'Documentation, FAQs, and changelogs for Marvellous Codeworks projects.',
  favicon: 'img/MarvellousCodeworks_Logo.png',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://kb.marvellouscode.works',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'Marvellous-Codeworks',
  // projectName: 'MarvellousSuspender',

  onBrokenLinks: 'throw',

  // Fonts are self-hosted (static/fonts/fonts.css), so no font CDN is
  // contacted. Like the site's boot script, the inline script marks <html> before the
  // first paint (an attribute: React owns the class list), which turns on the one-off sketch
  // animations in custom.css; without JavaScript, or with reduced motion, the sketches
  // simply show in their final state.
  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        href: '/fonts/geist-latin-400-normal.woff2',
        as: 'font',
        type: 'font/woff2',
        crossorigin: 'anonymous',
      },
    },
    {tagName: 'link', attributes: {rel: 'stylesheet', href: '/fonts/fonts.css'}},
    // Describe the social card (themeConfig.image): Docusaurus writes og:image and
    // twitter:image, but not their size or alt text. No page sets its own `image`
    // front matter; one that does should not reuse these sizes.
    ...[
      ['og:image:type', 'image/png'],
      ['og:image:width', '1200'],
      ['og:image:height', '630'],
      ['og:image:alt', SOCIAL_CARD_ALT],
    ].map(([property, content]) => ({tagName: 'meta', attributes: {property, content}})),
    {tagName: 'meta', attributes: {name: 'twitter:image:alt', content: SOCIAL_CARD_ALT}},
    {
      tagName: 'script',
      attributes: {},
      innerHTML: "document.documentElement.setAttribute('data-sketch-js', '');",
    },
  ],

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: false, // Welcome page only: the projects have their own sidebars
          routeBasePath: 'docs',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          blogTitle: 'Blog - Marvellous Codeworks',
          blogDescription: 'Updates about Marvellous Codeworks products',
          blogSidebarCount: 'ALL',
          blogSidebarTitle: 'All posts',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  plugins: [
    // One versioned instance per project: last version = released, current = next (in preview)
    ...projects.map(({name}) => [
      '@docusaurus/plugin-content-docs',
      {
        id: name.toLowerCase(),
        path: path.resolve(`./projects/${name}`),
        routeBasePath: `docs/${name}`,
        sidebarPath: path.resolve('./sidebarsProjects.js'),
        versions: {
          current: { label: 'Next' },
        },
      },
    ]),
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Social card (1200x630), built by scripts/og/render.mjs in the MC-home repository
      image: 'img/og-kb.png',
      algolia: {
        appId: '4NJGWH6IH2',
        apiKey: '276dccca1ca9a4cdab5fe8e4785f4612',
        indexName: 'MarvellousCrawler',
        contextualSearch: true,
        searchPagePath: 'search',
        insights: true,
      },
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Marvellous Codeworks',
        logo: {
          alt: 'Marvellous Codeworks Logo',
          src: 'img/MarvellousCodeworks_Logo.png',
          href: '/docs/intro',
        },
        items: [
          {
            href: 'https://marvellouscode.works',
            label: 'Home',
            position: 'left',
          },
          {
            type: 'html',
            value: '<span class="navbar-separator" aria-hidden="true"></span>',
            position: 'left',
          },
          {
            // Clicking "Docs" lands on the Welcome page; hovering lists each
            // project's Overview. The activeBaseRegex on the dropdown keeps
            // "Docs" highlighted on every docs page, the ones on the items
            // highlight the current project's section.
            type: 'dropdown',
            label: 'Docs',
            to: '/docs/intro',
            activeBaseRegex: '^/docs/',
            position: 'left',
            items: [
              {
                label: 'Welcome',
                to: '/docs/intro',
                activeBaseRegex: '^/docs/intro',
              },
              ...projects.map(({name, label}) => ({
                label,
                to: `/docs/${name}/overview`,
                activeBaseRegex: `^/docs/${name}/`,
              })),
            ],
          },
          { to: '/blog', label: "What's New", position: 'left' },
          {
            type: 'dropdown',
            label: 'Download',
            position: 'left',
            items: [
              {
                label: 'The Great-er Tab Discarder',
                href: 'https://www.marvellouscode.works/tgd',
              },
              {
                label: 'The Marvellous Suspender',
                href: 'https://www.marvellouscode.works/tms',
              },
            ],
          },
          {
            type: 'html',
            value: '<span class="navbar-separator" aria-hidden="true"></span>',
            position: 'left',
          },
          // Shown only inside the matching project (see src/theme/NavbarItem/DocsVersionDropdownNavbarItem.js)
          ...projects.map(({name}) => ({
            type: 'docsVersionDropdown',
            docsPluginId: name.toLowerCase(),
            position: 'right',
          })),
          {
            href: 'pathname:///blog/rss.xml',
            position: 'right',
            className: 'header-rss-link',
            'aria-label': 'RSS feed',
          },
          {
            href: 'https://github.com/Marvellous-Codeworks',
            position: 'right',
            className: 'header-github-link',
            'aria-label': 'GitHub repository',
          },
          // {
          //   href: '/docs/download',
          //   position: 'right',
          //   className: 'header-chrome-link',
          //   'aria-label': 'Chrome Web Store',
          // },
        ],
      },
      footer: {
        style: 'light',
        links: [
          {
            title: 'Marvellous Codeworks',
            items: [
              {
                label: 'Who We Are',
                to: '/docs/intro',
              },
              {
                label: 'Contributing',
                to: '/docs/intro#contributing-',
              },
              {
                label: 'License',
                to: '/docs/intro#license-',
              },
              {
                label: 'Something Missing?',
                to: '/docs/intro#something-missing-%EF%B8%8F%EF%B8%8F',
              },
              {
                label: 'Support',
                to: '/docs/intro#support-',
              },
              {
                label: 'Blog RSS feed',
                href: 'pathname:///blog/rss.xml',
              },
              {
                label: 'Blog Atom feed',
                href: 'pathname:///blog/atom.xml',
              },
            ],
          },
          {
            title: 'The Great-er Tab Discarder (TGD)',
            items: [
              {
                label: 'Download TGD',
                href: 'https://www.marvellouscode.works/tgd',
              },
              {
                label: 'Overview',
                to: '/docs/TGD/overview',
              },
              {
                label: 'FAQ',
                href: '/docs/TGD/faq',
              },
              {
                label: 'Discussions',
                href: 'https://github.com/rkodey/the-great-er-discarder-er/discussions',
              },
              {
                label: 'Open an issue',
                href: 'https://github.com/rkodey/the-great-er-discarder-er/issues/new',
              },
            ],
          },
          {
            title: 'The Marvellous Suspender (TMS)',
            items: [
              {
                label: 'Download TMS',
                href: 'https://www.marvellouscode.works/tms',
              },
              {
                label: 'Overview',
                to: '/docs/TMS/overview',
              },
              {
                label: 'FAQ',
                href: '/docs/TMS/faq',
              },
              {
                label: 'Discussions',
                href: 'https://github.com/gioxx/MarvellousSuspender/discussions',
              },
              {
                label: 'Open an issue',
                href: 'https://github.com/gioxx/MarvellousSuspender/issues/new',
              },
            ],
          },
          {
            title: 'logdrop',
            items: [
              {
                label: 'About logdrop',
                href: 'https://www.marvellouscode.works/logdrop',
              },
              {
                label: 'Overview',
                to: '/docs/logdrop/overview',
              },
              {
                label: 'FAQ',
                to: '/docs/logdrop/faq',
              },
              {
                label: 'Self-hosting',
                to: '/docs/logdrop/self-hosting',
              },
              {
                label: 'Open an issue',
                href: 'https://github.com/Marvellous-Codeworks/logdrop/issues/new',
              },
            ],
          },
          {
            title: 'OAuth Proxy for Google',
            items: [
              {
                label: 'About OAuth Proxy for Google',
                href: 'https://www.marvellouscode.works/tms-oauth-proxy',
              },
              {
                label: 'Overview',
                to: '/docs/tms-oauth-proxy/overview',
              },
              {
                label: 'FAQ',
                to: '/docs/tms-oauth-proxy/faq',
              },
              {
                label: 'Self-hosting',
                to: '/docs/tms-oauth-proxy/self-hosting',
              },
              {
                label: 'Open an issue',
                href: 'https://github.com/Marvellous-Codeworks/tms-oauth-proxy/issues/new',
              },
            ],
          },
        ],
        // copyright: `Copyright © ${new Date().getFullYear()} The Marvellous Suspender.`,
        copyright: `<p class="footer__copyright-year">© ${new Date().getFullYear()} Marvellous Codeworks</p>
        <p>Documentation licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>, site code under the <a href="https://github.com/Marvellous-Codeworks/MC-kb/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">MIT license</a>. The projects keep their own licenses. Names and logos are not covered by either license.</p>
        <p>All trademarks mentioned are the property of their respective owners. Third-party trademarks, product names, trade names, corporate names and companies mentioned may be trademarks of their respective owners or registered trademarks of other companies and have been used for explanatory purposes only and for the benefit of the owner, without any intent to infringe existing copyright.</p>`
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
    }),
};

export default config;
