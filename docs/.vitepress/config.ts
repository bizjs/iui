import { defineConfig } from 'vitepress'
import { vitepressDemoPlugin } from 'vitepress-demo-plugin'
import path from 'path'

export default defineConfig({
  vite: {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '../../src'),
        '@bizjs/iui': path.resolve(__dirname, '../../src'),
        '@bizjs/iui/styles': path.resolve(__dirname, '../../src/styles/globals.css'),
      },
    },
  },
  title: '@bizjs/iui',
  description: 'Ant-like UI component library based on shadcn/ui and Tailwind CSS v4',
  base: '/iui/',

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Components', link: '/components/button' },
      { text: 'GitHub', link: 'https://github.com/bizjs/iui' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Introduction',
          items: [
            { text: 'Getting Started', link: '/guide/getting-started' },
            { text: 'Installation', link: '/guide/installation' },
            { text: 'Quick Start', link: '/guide/quick-start' },
          ],
        },
        {
          text: 'Customization',
          items: [
            { text: 'Theming', link: '/guide/theming' },
            { text: 'Styling', link: '/guide/styling' },
          ],
        },
      ],

      '/components/': [
        {
          text: 'Components',
          items: [{ text: 'Button', link: '/components/button' }],
        },
      ],
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/bizjs/iui' }],

    search: {
      provider: 'local',
    },

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026-present @bizjs/iui',
    },
  },

  markdown: {
    theme: {
      light: 'github-light',
      dark: 'github-dark',
    },
    config(md) {
      md.use(vitepressDemoPlugin)
    },
  },
})
