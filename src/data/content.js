/**
 * 内容装载器 —— 根据 <html lang> 选择语言包。
 *
 * 中文页（/index.html，lang=zh-CN）→ content.zh.js
 * 英文页（/en/index.html，lang=en）→ content.en.js
 *
 * 组件一律 import { site, ui } from this file，不直接碰语言包。
 */

import { site as siteZh, ui as uiZh } from './content.zh.js'
import { site as siteEn, ui as uiEn } from './content.en.js'

const LANG = document.documentElement.lang || 'zh-CN'
const isEn = LANG.toLowerCase().startsWith('en')

export const lang = isEn ? 'en' : 'zh'
export const site = isEn ? siteEn : siteZh
export const ui = isEn ? uiEn : uiZh
