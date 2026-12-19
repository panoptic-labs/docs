// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require("prism-react-renderer/themes/palenight");
const darkCodeTheme = require("prism-react-renderer/themes/shadesOfPurple");

const { siteGraph, serializeJsonLd } = require("./src/data/entities.cjs");
const { isEmergencyShutdown } = require("./src/data/incident.cjs");


const math = require("remark-math");
const katex = require("rehype-katex");

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Panoptic",
  tagline: "The Panoptic Protocol",
  url: "https://panoptic.xyz",
  baseUrl: "/",
  customFields: { earnAppOrigin: new URL(process.env.EARN_APP_ORIGIN || "https://app.panoptic.xyz").origin },
  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",
  favicon: "img/favicon.ico",

  staticDirectories: ['static'],
  clientModules: [require.resolve('./src/suppress-resize-observer.js')],

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "panoptic-labs", // Usually your GitHub org/user name.
  projectName: "docs", // Usually your repo name.
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: "Panoptic",
        logo: {
          alt: "Panoptic Logo",
          src: "img/logo.svg",
        },
        style: "dark",
        items: [
          {
            type: "doc",
            docId: "intro",
            position: "left",
            label: "Docs",
          },
          {
            type: "doc",
            docId: "developers/overview",
            position: "left",
            label: "Developers",
          },
          {
            to: 'blog',
            label: 'Blog',
            position: 'left'
          },
          {
            to: 'research',
            label: 'Research',
            position: 'left'
          },
          {
            type: "doc",
            docId: "faq/faq",
            position: "right",
            label: "FAQ",
          },
          {
            href: "https://github.com/panoptic-labs/docs",
            label: "GitHub",
            position: "right",
          },
          ...isEmergencyShutdown ? [] : [{
            href: "https://app.panoptic.xyz",
            label: "App",
            position: "right",
          }],
        ],
      },
      footer: {
        style: "dark",
        logo: {
          alt: "Panoptic Logo",
          src: "https://panoptic.xyz/img/logo.svg",
          width: 160,
          height: 160,
        },
        links: [
          {
            title: "Learn",
            items: [
              {
                label: "Intro",
                to: "/docs/intro",
              },
              {
                label: "Options Trading 101",
                to: "/docs/trading/basic-concepts",
              },
              {
                label: "Developers",
                to: "/docs/developers/overview",
              },
              {
                label: "Glossary",
                to: "/docs/terms/American",
              },
            ],
          },
          {
            title: "Community",
            items: [
              {
                label: "Twitter",
                href: "https://twitter.com/panoptic_xyz",
              },
              {
                label: "Discord",
                href: "https://discord.gg/8sX5Af2KXG",
              },
              {
                label: "LinkedIn",
                href: "https://www.linkedin.com/company/panoptic-xyz",
              },
            ],
          },
          {
            title: "More",
            items: [
              {
                label: "GitHub",
                href: "https://github.com/panoptic-labs/docs",
              },
              {
                label: "Research",
                href: "https://panoptic.xyz/research",
              },
              {
                label: "Blog",
                href: "https://panoptic.xyz/blog",
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Axicon Labs Limited. All Rights Reserved. Panoptic™ is a trademark of Axicon Labs Inc. All other trademarks and registered trademarks are the sole property of their respective owners.<br><br>
        The content provided is for informational and educational purposes only and is not intended as, nor should it be construed as, financial, investment, or trading advice, or a recommendation to buy, sell, or hold any options. Options trading carries significant risks, including the potential for substantial losses, and may not be suitable for all investors. Before engaging in options trading, you should consult with a qualified financial advisor or other professional to evaluate your specific financial situation and objectives.`,
      },
      prism: {
        additionalLanguages: ["solidity"],
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
      colorMode: {
        defaultMode: 'dark',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      docs: {
        sidebar: {
          autoCollapseCategories: true,
          hideable: true,
        },
      },
      metadata: [
        {
          property: "og:image",
          content:
            "https://panoptic.xyz/img/website-banner.png?v=2",
        },
        {
          name: "twitter:image",
          content:
            "https://panoptic.xyz/img/website-banner.png?v=2",
        },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:site", content: "@panoptic_xyz" },
        { property: "og:site_name", content: "Panoptic" },
        { property: "og:type", content: "website" },
      ],
      // Announcement bar temporarily disabled — V2 info moved to homepage banner
      // announcementBar: {
      //   id: "Vulnerability_claims_open",
      //   content: `Panoptic V2 is Coming`,
      //   textColor: "#FFFFFF",
      //   isCloseable: false,
      // },
      image:
        "https://panoptic.xyz/img/website-banner.png?v=2",
      algolia: {
        appId: '8ICJTW297L',
        // Public API key: it is safe to commit it
        apiKey: '5274a086bb1beb9f844aa87f71435c7b',
        indexName: 'panoptic',
        contextualSearch: true,
        // Optional: Specify domains where the navigation should occur through window.location instead on history.push. Useful when our Algolia config crawls multiple documentation sites and we want to navigate with window.location.href to them.
        // externalUrlRegex: 'external\\.com|domain\\.com',

        // Optional: Replace parts of the item URLs from Algolia. Useful when using the same search index for multiple deployments using a different baseUrl. You can use regexp or string in the `from` param. For example: localhost:3000 vs myCompany.com/docs
        // replaceSearchResultPathname: {
        //   from: '/docs/', // or as RegExp: /\/docs\//
        //   to: '/',
        // },

        // Optional: Algolia search parameters
        searchParameters: {},

        // Optional: path for search page that enabled by default (`false` to disable it)
        searchPagePath: 'search',
      },
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 5,
      },
    }),

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: require.resolve("./sidebars.js"),
          remarkPlugins: [math],
          rehypePlugins: [[katex, { strict: false }]], // ✅ Math rendering works again
        },
        blog: {
          blogTitle: 'Panoptic Blog',
          blogDescription: 'All-Things DeFi Options',
          postsPerPage: 9,
          blogSidebarTitle: 'All posts',
          blogSidebarCount: "ALL",
          showReadingTime: true,
          readingTime: ({ content, frontMatter, defaultReadingTime }) =>
            defaultReadingTime({ content, options: { wordsPerMinute: 300 } }),
          feedOptions: {
            type: "all",
            copyright: `Copyright © ${new Date().getFullYear()} 2023 Axicon Labs Limited...`,
          },
          remarkPlugins: [math],
          rehypePlugins: [[katex, { strict: false }]], // ✅ Math in blog too
        },
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
        gtag: process.env.DISABLE_DOCS_ANALYTICS === "true" || process.env.VERCEL_ENV === "preview" ? false : {
          trackingID: "G-L8XETHMC9F",
          anonymizeIP: true,
        },
      },
    ],
  ],


  stylesheets: [
    {
      href: '/katex/katex.min.css',
      type: 'text/css',
    },
  ],


  plugins: [
    require.resolve("./plugins/earn-image.cjs"),
    require.resolve('./plugins/external-fonts.cjs'),
    // "@docusaurus-terminology/parser",

    [
      '@docusaurus/plugin-content-blog',
      {
        /**
         * Required for any multi-instance plugin
         */
        id: 'research',
        /**
         * URL route for the blog section of your site.
         * *DO NOT* include a trailing slash.
         */
        routeBasePath: 'research',
        /**
         * Path to data on filesystem relative to site dir.
         */
        path: 'research',
        blogTitle: 'Research',
        blogDescription: 'DeFi Options Research',
        postsPerPage: 9,
        blogSidebarTitle: 'All posts',
        blogSidebarCount: "ALL",
        showReadingTime: true,
        readingTime: ({content, frontMatter, defaultReadingTime}) =>
          defaultReadingTime({content, options: {wordsPerMinute: 300}}),
        feedOptions: {
          type: 'all',
          copyright: `Copyright © ${new Date().getFullYear()} 2023 Axicon Labs Limited. All Rights Reserved. Panoptic™ is a trademark of Axicon Labs Inc. All other trademarks and registered trademarks are the sole property of their respective owners.`,
          createFeedItems: async (params) => {
            const {blogPosts, defaultCreateFeedItems, ...rest} = params;
            return defaultCreateFeedItems({
              // keep only the 10 most recent blog posts in the feed
              blogPosts: blogPosts.filter((item, index) => index < 10),
              ...rest,
            });
          },
        },
        remarkPlugins: [math],
        rehypePlugins: [[katex, { strict: false }]],
      },
    ],
    async function myPlugin(context, options) {
      return {
        name: "docusaurus-tailwindcss",
        configurePostCss(postcssOptions) {
          // Appends TailwindCSS and AutoPrefixer.
          postcssOptions.plugins.push(require("tailwindcss"));
          postcssOptions.plugins.push(require("autoprefixer"));
          return postcssOptions;
        },
      };
    },
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {
            to: '/docs/contracts/smart-contracts-overview',
            from: '/docs/developers/smart-contracts-overview',
          },
          {
            to: '/docs/contracts/parameters',
            from: '/docs/developers/parameters',
          },
          {
            to: '/docs/contracts/pool-criteria',
            from: '/docs/developers/pool-criteria',
          },
          {
            to: '/docs/contracts/V1.1/contract.SemiFungiblePositionManager',
            from: '/docs/developers/V1.1/contract.SemiFungiblePositionManager',
          },
          {
            to: '/docs/contracts/V1.1/contract.PanopticPool',
            from: '/docs/developers/V1.1/contract.PanopticPool',
          },
          {
            to: '/docs/contracts/V1.1/contract.CollateralTracker',
            from: '/docs/developers/V1.1/contract.CollateralTracker',
          },
          {
            to: '/docs/contracts/V1.1/contract.PanopticFactory',
            from: '/docs/developers/V1.1/contract.PanopticFactory',
          },
          {
            to: '/docs/contracts/V1.1/base/abstract.Multicall',
            from: '/docs/developers/V1.1/base/abstract.Multicall',
          },
          {
            to: '/docs/contracts/V1.1/base/contract.FactoryNFT',
            from: '/docs/developers/V1.1/base/contract.FactoryNFT',
          },
          {
            to: '/docs/contracts/V1.1/base/contract.MetadataStore',
            from: '/docs/developers/V1.1/base/contract.MetadataStore',
          },
          {
            to: '/docs/contracts/V1.1/interfaces/interface.IV3CompatibleOracle',
            from: '/docs/developers/V1.1/interfaces/interface.IV3CompatibleOracle',
          },
          {
            to: '/docs/contracts/V1.1/libraries/library.Constants',
            from: '/docs/developers/V1.1/libraries/library.Constants',
          },
          {
            to: '/docs/contracts/V1.1/libraries/library.Errors',
            from: '/docs/developers/V1.1/libraries/library.Errors',
          },
          {
            to: '/docs/contracts/V1.1/libraries/library.InteractionHelper',
            from: '/docs/developers/V1.1/libraries/library.InteractionHelper',
          },
          {
            to: '/docs/contracts/V1.1/libraries/library.Math',
            from: '/docs/developers/V1.1/libraries/library.Math',
          },
          {
            to: '/docs/contracts/V1.1/libraries/library.PanopticMath',
            from: '/docs/developers/V1.1/libraries/library.PanopticMath',
          },
          {
            to: '/docs/contracts/V1.1/libraries/library.SafeTransferLib',
            from: '/docs/developers/V1.1/libraries/library.SafeTransferLib',
          },
          {
            to: '/docs/contracts/V1.1/libraries/library.V4StateReader',
            from: '/docs/developers/V1.1/libraries/library.V4StateReader',
          },
          {
            to: '/docs/contracts/V1.1/tokens/abstract.ERC1155',
            from: '/docs/developers/V1.1/tokens/abstract.ERC1155',
          },
          {
            to: '/docs/contracts/V1.1/tokens/abstract.ERC20Minimal',
            from: '/docs/developers/V1.1/tokens/abstract.ERC20Minimal',
          },
          {
            to: '/docs/contracts/V1.1/tokens/interfaces/interface.IERC20Partial',
            from: '/docs/developers/V1.1/tokens/interfaces/interface.IERC20Partial',
          },
          {
            to: '/docs/contracts/V1.1/types/library.LeftRightLibrary',
            from: '/docs/developers/V1.1/types/library.LeftRightLibrary',
          },
          {
            to: '/docs/contracts/V1.1/types/library.LiquidityChunkLibrary',
            from: '/docs/developers/V1.1/types/library.LiquidityChunkLibrary',
          },
          {
            to: '/docs/contracts/V1.1/types/library.PointerLibrary',
            from: '/docs/developers/V1.1/types/library.PointerLibrary',
          },
          {
            to: '/docs/contracts/V1.1/types/library.PositionBalanceLibrary',
            from: '/docs/developers/V1.1/types/library.PositionBalanceLibrary',
          },
          {
            to: '/docs/contracts/V1.1/types/library.TokenIdLibrary',
            from: '/docs/developers/V1.1/types/library.TokenIdLibrary',
          },
          {
            to: '/docs/contracts/V1.0/contract.SemiFungiblePositionManager',
            from: '/docs/developers/V1.0/contract.SemiFungiblePositionManager',
          },
          {
            to: '/docs/contracts/V1.0/contract.PanopticPool',
            from: '/docs/developers/V1.0/contract.PanopticPool',
          },
          {
            to: '/docs/contracts/V1.0/contract.CollateralTracker',
            from: '/docs/developers/V1.0/contract.CollateralTracker',
          },
          {
            to: '/docs/contracts/V1.0/contract.PanopticFactory',
            from: '/docs/developers/V1.0/contract.PanopticFactory',
          },
          {
            to: '/docs/contracts/V1.0/base/abstract.Multicall',
            from: '/docs/developers/V1.0/base/abstract.Multicall',
          },
          {
            to: '/docs/contracts/V1.0/base/contract.FactoryNFT',
            from: '/docs/developers/V1.0/base/contract.FactoryNFT',
          },
          {
            to: '/docs/contracts/V1.0/base/contract.MetadataStore',
            from: '/docs/developers/V1.0/base/contract.MetadataStore',
          },
          {
            to: '/docs/contracts/V1.0/libraries/library.CallbackLib',
            from: '/docs/developers/V1.0/libraries/library.CallbackLib',
          },
          {
            to: '/docs/contracts/V1.0/libraries/library.Constants',
            from: '/docs/developers/V1.0/libraries/library.Constants',
          },
          {
            to: '/docs/contracts/V1.0/libraries/library.Errors',
            from: '/docs/developers/V1.0/libraries/library.Errors',
          },
          {
            to: '/docs/contracts/V1.0/libraries/library.FeesCalc',
            from: '/docs/developers/V1.0/libraries/library.FeesCalc',
          },
          {
            to: '/docs/contracts/V1.0/libraries/library.InteractionHelper',
            from: '/docs/developers/V1.0/libraries/library.InteractionHelper',
          },
          {
            to: '/docs/contracts/V1.0/libraries/library.Math',
            from: '/docs/developers/V1.0/libraries/library.Math',
          },
          {
            to: '/docs/contracts/V1.0/libraries/library.PanopticMath',
            from: '/docs/developers/V1.0/libraries/library.PanopticMath',
          },
          {
            to: '/docs/contracts/V1.0/libraries/library.SafeTransferLib',
            from: '/docs/developers/V1.0/libraries/library.SafeTransferLib',
          },
          {
            to: '/docs/contracts/V1.0/tokens/abstract.ERC1155',
            from: '/docs/developers/V1.0/tokens/abstract.ERC1155',
          },
          {
            to: '/docs/contracts/V1.0/tokens/abstract.ERC20Minimal',
            from: '/docs/developers/V1.0/tokens/abstract.ERC20Minimal',
          },
          {
            to: '/docs/contracts/V1.0/tokens/interfaces/interface.IERC20Partial',
            from: '/docs/developers/V1.0/tokens/interfaces/interface.IERC20Partial',
          },
          {
            to: '/docs/contracts/V1.0/types/library.LeftRightLibrary',
            from: '/docs/developers/V1.0/types/library.LeftRightLibrary',
          },
          {
            to: '/docs/contracts/V1.0/types/library.LiquidityChunkLibrary',
            from: '/docs/developers/V1.0/types/library.LiquidityChunkLibrary',
          },
          {
            to: '/docs/contracts/V1.0/types/library.PointerLibrary',
            from: '/docs/developers/V1.0/types/library.PointerLibrary',
          },
          {
            to: '/docs/contracts/V1.0/types/library.PositionBalanceLibrary',
            from: '/docs/developers/V1.0/types/library.PositionBalanceLibrary',
          },
          {
            to: '/docs/contracts/V1.0/types/library.TokenIdLibrary',
            from: '/docs/developers/V1.0/types/library.TokenIdLibrary',
          },
          {
            to: '/docs/intro',
            from: '/docs',
          },
        ],
      },
    ]
  ],
  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1.0'
      },
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: serializeJsonLd(siteGraph),
    },
  ],
};

module.exports = {
  ...config,
};
