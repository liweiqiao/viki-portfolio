/**
 * 静态资源统一出口 —— 所有 import 走这里，内容文件只引用名字。
 */

import qrInternet from '../assets/works/qr-internet.png'
import qrGovernment from '../assets/works/qr-government.png'

// 互联网作品集封面（从原作品集画板抓取，统一裁成 900×383）
import w01 from '../assets/works/internet/w01.webp'
import w02 from '../assets/works/internet/w02.webp'
import w03 from '../assets/works/internet/w03.webp'
import w04 from '../assets/works/internet/w04.webp'
import w05 from '../assets/works/internet/w05.webp'
import w06 from '../assets/works/internet/w06.webp'
import w07 from '../assets/works/internet/w07.webp'
import w09 from '../assets/works/internet/w09.webp'
import w10 from '../assets/works/internet/w10.webp'
import w11 from '../assets/works/internet/w11.webp'
import w12 from '../assets/works/internet/w12.webp'
import w13 from '../assets/works/internet/w13.webp'
import w14 from '../assets/works/internet/w14.webp'
import w15 from '../assets/works/internet/w15.webp'

// 视频封面（取自成片首帧；竖版素材做了模糊补边）
import pv1 from '../assets/works/video/v1.webp'
import pv2 from '../assets/works/video/v2.webp'
import pv3 from '../assets/works/video/v3.webp'

// 视频成片（打进产物，英文页在 /en/ 子路径下也能用相对路径引用）
import v1 from '../assets/videos/qingcheng-annual-2025.mp4'
import v2 from '../assets/videos/what-is-mantianxing.mp4'
import v3 from '../assets/videos/kids-phone-addiction.mp4'

export const media = {
  qrInternet,
  qrGovernment,
  w01,
  w02,
  w03,
  w04,
  w05,
  w06,
  w07,
  w09,
  w10,
  w11,
  w12,
  w13,
  w14,
  w15,
  pv1,
  pv2,
  pv3,
  v1,
  v2,
  v3
}
