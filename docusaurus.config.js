// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'YRC-Lab',
  tagline: '中原大學化學系 — 有機化學實驗室',
  favicon: 'img/favicon.png',

  future: {
    v4: true,
  },

  headTags: [
    {
      tagName: 'link',
      attributes: {rel: 'icon', type: 'image/svg+xml', href: '/lab-hub/img/favicon.svg'},
    },
    {
      tagName: 'link',
      attributes: {rel: 'apple-touch-icon', sizes: '180x180', href: '/lab-hub/img/apple-touch-icon.png'},
    },
  ],

  url: 'https://yrc-lab.github.io',
  baseUrl: '/lab-hub/',

  organizationName: 'YRC-Lab',
  projectName: 'lab-hub',
  trailingSlash: false,

  onBrokenLinks: 'warn',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  clientModules: [
    './src/clientModules/localePreference.js',
  ],

  i18n: {
    defaultLocale: 'zh-Hant',
    locales: ['zh-Hant', 'en'],
    localeConfigs: {
      'zh-Hant': {
        label: '繁體中文',
        direction: 'ltr',
        htmlLang: 'zh-Hant-TW',
      },
      en: {
        label: 'English',
        direction: 'ltr',
        htmlLang: 'en-US',
      },
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/YRC-Lab/lab-hub/tree/main/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: 'https://github.com/YRC-Lab/lab-hub/tree/main/',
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

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'YRC-Lab',
        logo: {
          alt: 'YRC-Lab Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: '文件',
          },
          {to: '/blog', label: '消息', position: 'left'},
          {
            type: 'localeDropdown',
            position: 'right',
          },
          {
            href: 'https://github.com/YRC-Lab/lab-hub',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: '文件',
            items: [
              {
                label: 'Onboarding',
                to: '/docs/onboarding',
              },
              {
                label: 'SOP',
                to: '/docs/sop',
              },
            ],
          },
          {
            title: '更多',
            items: [
              {
                label: '消息',
                to: '/blog',
              },
              {
                label: 'GitHub',
                href: 'https://github.com/YRC-Lab/lab-hub',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} YRC-Lab, 中原大學化學系. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
