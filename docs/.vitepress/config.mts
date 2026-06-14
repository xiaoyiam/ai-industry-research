import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'AI 产业投资研究',
  description: '从宏观到微观，长期演进的 AI 产业认知体系',

  lastUpdated: true,
  cleanUrls: true,
  appearance: 'dark',

  head: [
    ['meta', { name: 'theme-color', content: '#3DDC84' }],
    ['link', { rel: 'preconnect', href: 'https://rsms.me' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
  ],

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '总体规划', link: '/plan' },
      {
        text: '研究',
        items: [
          { text: '宏观', link: '/macro/' },
          { text: '产业链', link: '/industry-chain/' },
          { text: '公司', link: '/companies/' },
          { text: '组合', link: '/portfolio/' },
        ],
      },
      { text: '季度跟踪', link: '/tracking/' },
      { text: '方法论', link: '/meta/methodology' },
    ],

    sidebar: {
      '/': [
        {
          text: '导览',
          items: [
            { text: '首页', link: '/' },
            { text: '总体规划', link: '/plan' },
          ],
        },
        {
          text: '研究方法',
          items: [
            { text: '方法论', link: '/meta/methodology' },
            { text: '研究模板', link: '/meta/templates' },
            { text: '术语表', link: '/meta/glossary' },
          ],
        },
        {
          text: '宏观',
          collapsed: false,
          items: [
            { text: '总览', link: '/macro/' },
            { text: '收入 vs Capex 剪刀差 ⭐', link: '/macro/revenue-capex-gap' },
            { text: '历史科技周期类比', link: '/macro/historical-analogy' },
            { text: 'AI Capex 周期', link: '/macro/capex-cycle' },
            { text: '能源瓶颈', link: '/macro/energy-bottleneck' },
            { text: '中美脱钩', link: '/macro/us-china-decoupling' },
            { text: '估值周期', link: '/macro/valuation-cycle' },
          ],
        },
        {
          text: '中观 — 产业链',
          collapsed: true,
          items: [
            { text: '总览', link: '/industry-chain/' },
            { text: '上游 · 算力', link: '/industry-chain/upstream/' },
            { text: '中游 · 云与模型', link: '/industry-chain/midstream/' },
            { text: '下游 · 应用', link: '/industry-chain/downstream/' },
          ],
        },
        {
          text: '微观 — 公司',
          collapsed: false,
          items: [
            { text: '总览', link: '/companies/' },
            {
              text: 'NVIDIA (NVDA)',
              collapsed: true,
              items: [
                { text: '总览', link: '/companies/nvda/' },
                { text: '业务拆解', link: '/companies/nvda/business' },
                { text: '财务质量', link: '/companies/nvda/financials' },
                { text: '护城河与竞争', link: '/companies/nvda/moat' },
                { text: '估值与情景', link: '/companies/nvda/valuation' },
                { text: '关键变量与拐点', link: '/companies/nvda/catalysts' },
              ],
            },
            {
              text: 'Anthropic',
              collapsed: true,
              items: [
                { text: '总览', link: '/companies/anthropic/' },
                { text: '集中度风险', link: '/companies/anthropic/concentration-risk' },
              ],
            },
          ],
        },
        {
          text: '组合',
          collapsed: true,
          items: [
            { text: '主题轮动框架', link: '/portfolio/' },
          ],
        },
        {
          text: '季度跟踪',
          collapsed: true,
          items: [
            { text: '总览', link: '/tracking/' },
          ],
        },
      ],
    },

    search: {
      provider: 'local',
      options: {
        locales: {
          zh: {
            translations: {
              button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
              modal: {
                noResultsText: '没有找到相关内容',
                resetButtonTitle: '清除查询',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭',
                },
              },
            },
          },
        },
      },
    },

    outline: {
      level: [2, 3],
      label: '本页目录',
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },

    lastUpdatedText: '最后更新',
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
  },
})
