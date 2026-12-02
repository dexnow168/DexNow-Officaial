// Edit this file to publish or update DexNow news.
// Keep dates in YYYY-MM-DD format. Replace demo content with verified official announcements.
export const posts = [
  {
    id: 'welcome-to-dexnow',
    date: '2026-11-29',
    category: 'announcement',
    featured: true,
    title: { en: 'Welcome to the DexNow Official Information Center', zh: '欢迎来到 DexNow 官方信息中心' },
    excerpt: {
      en: 'A central place for verified project announcements, product updates, and ecosystem information.',
      zh: '这里将集中发布经过核实的项目公告、产品动态与生态信息。'
    },
    body: {
      en: [
        'Welcome to the DexNow official information center. This website is designed to make project information easier to find, follow, and verify.',
        'The news center will publish official announcements, product development updates, technical notices, and ecosystem news. Please use the links published on this website to identify official channels.',
        'This is an initial website release. Product capabilities, supported networks, contract addresses, and launch schedules will be published only after they are confirmed.'
      ],
      zh: [
        '欢迎访问 DexNow 官方信息中心。本网站旨在集中展示项目资讯，方便用户查阅、跟进和核实相关信息。',
        '新闻中心将发布官方公告、产品开发动态、技术通知及生态资讯。请通过本网站公布并经核实的入口识别官方渠道。',
        '当前为网站第一阶段版本。产品能力、支持网络、合约地址及上线计划，将在确认后再正式公布。'
      ]
    }
  },
  {
    id: 'news-center-launch',
    date: '2026-11-28',
    category: 'product',
    featured: false,
    title: { en: 'DexNow News Center — First Release', zh: 'DexNow 新闻中心第一阶段上线' },
    excerpt: {
      en: 'The first release introduces bilingual news browsing, categories, search, and article pages.',
      zh: '第一阶段提供双语新闻浏览、分类筛选、搜索和独立文章页面。'
    },
    body: {
      en: ['The first release focuses on the public information experience: responsive layouts, bilingual navigation, news categories, keyword search, and dedicated article pages.', 'Further website capabilities can be added in later releases as project requirements are confirmed.'],
      zh: ['第一阶段重点完善公开信息浏览体验，包括响应式页面、中英文切换、新闻分类、关键词搜索和独立文章页面。', '后续可根据项目实际需求继续增加网站功能。']
    }
  },
  {
    id: 'ecosystem-information',
    date: '2026-11-25',
    category: 'ecosystem',
    featured: false,
    title: { en: 'Ecosystem Information and Community Updates', zh: '生态信息与社区动态发布说明' },
    excerpt: {
      en: 'A dedicated section for ecosystem milestones and community-facing information.',
      zh: '网站将设置独立栏目，持续整理生态进展与面向社区的信息。'
    },
    body: {
      en: ['The ecosystem section is intended for confirmed integrations, community initiatives, and ecosystem milestones.', 'Items will be added when the relevant information is ready for public release.'],
      zh: ['生态资讯栏目用于发布已经确认的生态合作、社区活动和阶段性进展。', '相关信息具备公开发布条件后，将在此栏目更新。']
    }
  }
]

export const categoryLabels = {
  announcement: { en: 'Announcements', zh: '官方公告' },
  product: { en: 'Product Updates', zh: '产品动态' },
  ecosystem: { en: 'Ecosystem', zh: '生态资讯' },
  technical: { en: 'Technical', zh: '技术通知' }
}
