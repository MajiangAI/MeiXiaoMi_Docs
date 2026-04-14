import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "媒小秘",
  description: "使用文档",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: 'logo.png',
    search: {
      provider: 'local'
    },
    nav: [
      { text: '首页', link: 'http://www.meixiaomi.com' },
      { text: '文档', link: '/' },
      { text: '文档', link: '/markdown-examples' }
    ],

    sidebar: [
      {
        text: '套餐列表',
        items: [
          { text: '免费版套餐', link: '/markdown-examples' },
          { text: '分成版套餐', link: '/api-examples' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ],

    footer: {
      message: '<a href="https://beian.miit.gov.cn/" target="_blank">鄂ICP备2026017541号</a>',
      copyright: 'Copyright © 2026 媒小秘'
    }
  }
})
