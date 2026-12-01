/**
 * Site content (English) — rewritten for an international job-application
 * audience. Not a literal translation: Chinese-platform jargon is localized
 * (WeChat Official Account, Toutiao, Xiaohongshu / RedNote), work titles are
 * translated as natural English headlines, and achievements are phrased for
 * overseas recruiters.
 */

import { media } from './assets.js'
import { govDocsEn } from './docs.en.js'

export const site = {
  brand: {
    monogram: 'W',
    name: 'Weiqiao Li — Writing Desk',
    shortName: 'Writing Desk'
  },

  nav: [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#works' },
    { label: 'Reflections', href: '#thoughts' },
    { label: 'Contact', href: '#contact' }
  ],

  hero: {
    eyebrow: 'Copywriting · Scriptwriting · Video Editing',
    headlineLead: "Weiqiao's ",
    headlineHighlight: 'Writing Desk',
    primaryCta: { label: 'View Selected Work', href: '#works' },
    secondaryCta: { label: 'Start a Conversation', href: '#contact' }
  },

  about: {
    tags: [
      'Brand & Social Content',
      'Government Communications',
      'Promo-Film Scripts',
      'Digital Media Operations',
      'Video Editing',
      'AI-Assisted Workflows'
    ],
    stats: [
      { value: '10', label: 'Years of Content Creation' },
      { value: '1.1M', label: 'Audience on a Top Account' },
      { value: '820K', label: 'Most-Read Single Article' }
    ]
  },

  works: {
    collections: [
      {
        id: 'internet',
        index: '01',
        label: 'Commercial Copywriting Portfolio',
        meta: 'Brand Social Media · Campaigns · Content Columns',
        desc: 'Campaign copy across watches, fashion, consumer electronics, FMCG and mother-and-baby products. Whatever voice your brand needs, I adapt fast and deliver.',
        tags: ['Social Media Copy', 'Campaign Ideas', 'Brand Promotion'],
        qr: media.qrInternet,
        href: 'https://v.xiumius.cn/board/v5/3Pchj/231423583',
        platform: 'WeChat / Toutiao',
        items: [
          {
            id: 'w04',
            title: 'An Absolute Storm of a Drama',
            tag: 'Brand Advertorial',
            from: 'WeChat Official Account',
            href: 'https://mp.weixin.qq.com/s/tKIOVEKhYNgIPyvQdvZn4g',
            cover: media.w04
          },
          {
            id: 'w05',
            title: 'Looks Not Required Here',
            tag: 'Brand Advertorial',
            from: 'WeChat Official Account',
            href: 'https://mp.weixin.qq.com/s/MQWbzoxLVouAU7LGcWpGHg',
            cover: media.w05
          },
          {
            id: 'w06',
            title: 'A Qixi Story You Have Never Heard',
            tag: 'Seasonal Campaign',
            from: 'WeChat Official Account',
            href: 'https://mp.weixin.qq.com/s/1ZSAyfm4IUWbZXyPhq3y8g',
            cover: media.w06
          },
          {
            id: 'w01',
            title: 'Time to See Her Anew',
            tag: 'Brand Advertorial',
            from: 'WeChat Official Account',
            href: 'https://mp.weixin.qq.com/s/3ereuBN5EHqOxEmUCi7nlQ',
            cover: media.w01
          },
          {
            id: 'w02',
            title: 'The Code of Love, Only You Can Unlock',
            tag: 'Timepiece · MIDO Switzerland',
            from: 'WeChat Official Account',
            href: 'https://mp.weixin.qq.com/s/Tah4ALCen7FxPpHWxkwXUw',
            cover: media.w02
          },
          {
            id: 'w03',
            title: 'KEEP·INNOVATE | CARSYDA 19SS Brand Film',
            tag: 'Fashion Label',
            from: 'WeChat Official Account',
            href: 'https://mp.weixin.qq.com/s/PprzzzaSI5SRI1NeZ3RKPg',
            cover: media.w03
          },
          {
            id: 'w07',
            title: 'Canon Lens File | The "Forest Hunter" RF100-500mm Steps Forward',
            tag: 'Canon · Consumer Tech',
            from: 'WeChat Official Account',
            href: 'https://mp.weixin.qq.com/s/STARaaAU9bD8pkGbGUoPmw',
            cover: media.w07
          },
          {
            id: 'w09',
            title: 'I Threw Every Trick at Winning Her Over — and Then…',
            tag: 'Brand Advertorial',
            from: 'WeChat Official Account',
            href: 'https://mp.weixin.qq.com/s/xh7X7pOV5tcoaHY30Dc_XA',
            cover: media.w09
          },
          {
            id: 'w10',
            title: 'Talking Point | Nothing to Show Up Front? Then Turn Around.',
            tag: 'Content Column',
            from: 'WeChat Official Account',
            href: 'https://mp.weixin.qq.com/s/cgL2T_0YHHfRDv8Tdhyv5A',
            cover: media.w10
          },
          {
            id: 'w11',
            title: 'Super Mom | Diagnosed With Cancer Five Months Pregnant, She Made an Ordinary Yet Extraordinary Choice',
            tag: 'Human Interest · Parenting Column',
            from: 'WeChat Official Account',
            href: 'https://mp.weixin.qq.com/s/hqWEBxxCm8a3RhCdiIvsvQ',
            cover: media.w11
          },
          {
            id: 'w12',
            title: 'When Disneyland Loses Power, Kids and Grown-ups Alike Burst Into Tears',
            tag: 'Brand Advertorial',
            from: 'WeChat Official Account',
            href: 'https://mp.weixin.qq.com/s/lW6JZzrp2MAsl54xPacBQg',
            cover: media.w12
          },
          {
            id: 'w13',
            title: 'Stop Feeding Babies Seafood Like This — Malnutrition and Worse',
            tag: 'Parenting Science',
            from: 'Toutiao',
            href: 'https://www.toutiao.com/i6854062938907804173/',
            cover: media.w13
          },
          {
            id: 'w14',
            title: 'Why Does the US Contend With China Over the South China Sea? Ask the Fishermen First',
            tag: 'News Commentary',
            from: 'Toutiao',
            href: 'https://www.toutiao.com/i6854749364242514444/',
            cover: media.w14
          },
          {
            id: 'w15',
            title: 'Fishing Season Opens! Hainan Harbor Seafood That Feels Like Another World Up North',
            tag: 'Food · Regional Feature',
            from: 'Toutiao',
            href: 'https://www.toutiao.com/i6861780092905849348/',
            cover: media.w15
          }
        ]
      },

      {
        id: 'government',
        index: '02',
        label: 'Government & Public-Sector Writing Portfolio',
        meta: 'Government Communications · Press Releases · Speeches & Scripts',
        desc: "Profile interviews, official press releases, leadership speeches and narration scripts for promo films. Written for minors' mental-health services — accurate, and always humane.",
        tags: ['Profile Interviews', 'Press Releases', 'Official Speeches'],
        qr: media.qrGovernment,
        href: 'https://qr61.cn/onT7cz/qwmafO4',
        platform: 'Government / Nonprofit',
        // No ready-made covers for this set: cards use a typeset cover and
        // open an in-page reader with the full text.
        items: [
          {
            id: 'g1',
            ...govDocsEn.g1,
            file: '人物专访-一位小学校长的质朴心声.docx',
            href: 'https://ncstatic.clewm.net/rsrc/2026/0227/16/4a03f2a337f33b05a3be938b66549443.docx'
          },
          {
            id: 'g2',
            ...govDocsEn.g2,
            file: '心辅站项目成果介绍视频解说 V1.10（定稿）.doc',
            href: 'https://ncstatic.clewm.net/rsrc/2026/0227/16/1950076a2702056d1a9b45f60b620ea5.doc'
          },
          {
            id: 'g3',
            ...govDocsEn.g3,
            file: '2023 年满天星中阶结营领导致辞（for 教育局）V1.0.3.doc',
            href: 'https://ncstatic.clewm.net/rsrc/2026/0227/17/6706897e34725d1b5ab3ae4989ef7155.doc'
          },
          {
            id: 'g4',
            ...govDocsEn.g4,
            file: '新闻稿-清城区：用速度、温度、准度守护居民心理防线.docx',
            href: 'https://ncstatic.clewm.net/rsrc/2026/0227/17/4693ac45e515b927f6713061827ecfa3.docx'
          },
          {
            id: 'g5',
            ...govDocsEn.g5,
            file: '清城区以“点线面”构建儿童关爱服务体系 V1.0.1.docx',
            href: 'https://ncstatic.clewm.net/rsrc/2026/0227/17/4611adda8143d640c6e207459597180e.docx'
          }
        ]
      }
    ],

    videos: {
      eyebrow: 'Video Work',
      title: 'From script to final cut — the whole pipeline.',
      note: 'Scripting, shooting and editing. Not claiming mastery yet, but I can carry a project through every stage.',
      slots: [
        {
          id: 'v1',
          label: 'Counseling Station 2025 Year in Review',
          hint: 'Annual review film · script + edit',
          meta: '16:9 · 3 min 24 s',
          src: media.v1,
          poster: media.pv1
        },
        {
          id: 'v2',
          label: 'What Is "A Sky Full of Stars"?',
          hint: 'Program promo film · script + edit',
          meta: '16:9 · 2 min 23 s',
          src: media.v2,
          poster: media.pv2
        },
        {
          id: 'v3',
          label: "Kids Hooked on Phones Aren't 'Bad Kids'",
          hint: 'Vertical short video · voiceover + edit',
          meta: '9:16 · 3 min 12 s',
          src: media.v3,
          poster: media.pv3
        }
      ]
    }
  },

  thoughts: {
    eyebrow: 'Personal Reflections',
    title: 'Occasionally, I write for myself',
    note: "On parenting, on women's lives… becoming a mother started a lot of rethinking.",
    glyph: 'R',
    items: [
      {
        id: 't1',
        platform: 'RedNote',
        tone: 'blush',
        lead: 'The whole internet\nis piling on her',
        title: "How Much of a Child's Meltdown Is the Parent's Own Drama?",
        excerpt:
          'Everyone was slamming the mother who reported Prof. Shen, and I joined in. But after the pile-on I could not stop reflecting — and realized how much I have in common with her… this piece is the most honest reckoning I have written about myself.',
        tags: ['Parenting Reflection', 'Self-Awareness', "A Mother's Voice"],
        date: '2026-05-23',
        figures: '11 images',
        like: '2,770',
        saved: '921',
        href: 'https://www.xiaohongshu.com/discovery/item/6a1198150000000007020c01?source=webshare&xhsshare=pc_web&xsec_token=ABkISyWiHqFRvmwZYzWJaMKPrFgYrU9PjjS8T4UPqfEh4=&xsec_source=pc_share'
      },
      {
        id: 't2',
        platform: 'RedNote',
        tone: 'mint',
        lead: 'One news story,\none-sided comments',
        title: 'Losing My Temper Over Homework Taught Me This',
        excerpt:
          "Losing your temper over homework is nearly every mother's daily grind. Today I saw a news story — a mother made her child eat 30 packs of konjac snacks in one go, and the comments section erupted. I could not join the pile-on, because one night I wiped out my daughter's hard-earned 3,000 points too.",
        tags: ['Parent–Child Talk', 'Managing Emotions', 'The Homework Struggle'],
        date: '2026-08-04',
        figures: '15 images',
        like: '209',
        saved: '55',
        href: 'https://www.xiaohongshu.com/discovery/item/6a7205c00000000028008858?source=webshare&xhsshare=pc_web&xsec_token=ABkExZb4y2AQimL6xkODU2-RjOZ_efJWIH1RzvwoMilaE=&xsec_source=pc_share'
      }
    ]
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Something to discuss?\nDrop me a line',
    lede: 'Brand copy, government communications, video scripts — happy to talk. The more specific your message, the more specific my reply.',
    email: '1406137569@qq.com',
    phoneLabel: 'Phone / WeChat',
    phone: '+86 135 3314 2854',
    primaryCta: { label: 'Email Me', href: 'mailto:1406137569@qq.com' },
    secondaryCta: { label: 'Back to Top', href: '#top' }
  },

  footer: {
    note: 'A personal portfolio. All work is original.',
    meta: '© 2026 Weiqiao Li'
  }
}

/**
 * Fixed UI strings — the Chinese strings hardcoded in component templates,
 * collected here so both languages stay in one place.
 */
export const ui = {
  langSwitch: { href: '../', label: '中文' },
  navAria: { backToTop: 'Back to top', openMenu: 'Open navigation menu' },
  navButtons: { contact: 'Get in Touch', works: 'View Work' },
  collection: { indexSuffix: '/ Portfolio' },
  qrPanel: { hint: 'Scan for the original', link: 'or open it here' },
  workCard: { readFull: 'Read the full text', readOriginal: 'Read the original', docGlyph: 'D' },
  reader: { close: 'Close', source: 'Original document', sourceFallback: 'Counseling Station project document', download: 'Download the original' },
  video: { pending: 'Coming soon' },
  thoughts: { view: 'See it on RedNote', like: 'Likes', saved: 'Saves' },
  contact: { email: 'Email' },
  footerNavAria: 'Footer navigation'
}
