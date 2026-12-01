<template>
  <section id="thoughts" class="section thoughts">
    <div class="container">
      <header class="thoughts-head reveal">
        <span class="mono-label thoughts-eyebrow">{{ thoughts.eyebrow }}</span>
        <h2 class="thoughts-title">{{ thoughts.title }}</h2>
        <p class="thoughts-note">{{ thoughts.note }}</p>
      </header>

      <ul class="jot-grid">
        <li
          v-for="(item, i) in thoughts.items"
          :key="item.id"
          class="jot-item reveal"
          :style="{ transitionDelay: `${i * 60}ms` }"
        >
          <a class="jot-card" :href="item.href" target="_blank" rel="noopener noreferrer">
            <!-- 封面：笔记里那张题图，用站点自己的纸感重排一遍 -->
            <span class="jot-cover" :class="`tone-${item.tone}`">
              <span class="jot-glyph" aria-hidden="true">{{ thoughts.glyph }}</span>

              <span class="jot-top">
                <span class="mono-label jot-platform">{{ item.platform }}</span>
                <span class="mono-label jot-no">0{{ i + 1 }}</span>
              </span>

              <span class="jot-mid">
                <span class="jot-hook">
                  <span v-for="(line, li) in item.lead.split('\n')" :key="li">{{ line }}</span>
                </span>
                <span class="jot-tags">
                  <span v-for="t in item.tags" :key="t" class="mono-label jot-tag">#{{ t }}</span>
                </span>
              </span>

              <span class="mono-label jot-figs">{{ item.date }} · {{ item.figures }}</span>
              <span class="jot-hover mono-label">{{ ui.thoughts.view }} <span aria-hidden="true">→</span></span>
            </span>

            <span class="jot-body">
              <span class="jot-title">{{ item.title }}</span>
              <span class="jot-excerpt">{{ item.excerpt }}</span>
              <span class="mono-label jot-foot">
                <span>{{ ui.thoughts.like }} {{ item.like }}</span>
                <span aria-hidden="true">·</span>
                <span>{{ ui.thoughts.saved }} {{ item.saved }}</span>
              </span>
            </span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { site, ui } from '../data/content.js'

const { thoughts } = site
</script>

<style scoped>
.thoughts {
  background-color: var(--color-cream-paper);
  border-top: 1px solid var(--color-whisper-gray);
}

.thoughts-head {
  max-width: 640px;
  margin-bottom: var(--spacing-40);
}

.thoughts-eyebrow {
  display: block;
  color: var(--color-terracotta);
  margin-bottom: var(--spacing-16);
}

.thoughts-title {
  font-family: var(--font-display-cn);
  font-size: clamp(26px, 2.6vw, 34px);
  font-weight: 900;
  line-height: 1.25;
  letter-spacing: var(--tracking-cn);
  margin-bottom: var(--spacing-16);
}

.thoughts-note {
  font-size: var(--text-body-sm);
  line-height: 1.65;
  color: #3c4a2c;
}

/* ---------- 笔记卡片 ---------- */
.jot-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-24);
}

.jot-item {
  display: flex;
}

/* padding: 0 覆盖 base.css 里同名的便签卡样式 */
.jot-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 0;
  color: inherit;
  overflow: hidden;
  border-radius: var(--radius-cards);
  border: 1px solid var(--color-forest-ink);
  background-color: var(--color-cream-paper);
  transition:
    transform 0.2s ease,
    background-color 0.2s ease;
}

.jot-card:hover {
  transform: translateY(-4px);
  background-color: #f8f5ee;
}

/* 封面：糖果色纸 + 网点，比作品卡更「笔记」一点 */
.jot-cover {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--spacing-24);
  aspect-ratio: 4 / 3;
  padding: var(--spacing-24);
  overflow: hidden;
  border-bottom: 1px solid var(--color-forest-ink);
  background-image:
    radial-gradient(rgba(26, 51, 0, 0.06) 1px, transparent 1.4px),
    linear-gradient(165deg, rgba(255, 255, 255, 0.72), rgba(255, 255, 255, 0) 64%);
  background-size:
    14px 14px,
    100% 100%;
}

.tone-blush {
  background-color: #f7e6fb;
}

.tone-mint {
  background-color: #e6f5d8;
}

.jot-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* 封面角落的淡字，跟政务卡的「文」同一个做法 */
.jot-glyph {
  position: absolute;
  right: 16px;
  bottom: 2px;
  font-family: var(--font-display-cn);
  font-size: 104px;
  font-weight: var(--font-weight-extrabold);
  line-height: 1;
  color: rgba(26, 51, 0, 0.07);
  pointer-events: none;
}

.jot-top,
.jot-mid,
.jot-figs {
  position: relative;
}

.jot-platform {
  padding: 3px 10px;
  border-radius: var(--radius-tags);
  background-color: var(--color-terracotta);
  color: #fff;
}

.jot-no {
  color: rgba(26, 51, 0, 0.35);
}

.jot-mid {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-16);
}

/* 封面主句：笔记里那句话，放大当题图 */
.jot-hook {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-family: var(--font-display-cn);
  font-size: clamp(22px, 2.1vw, 30px);
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: var(--tracking-cn);
  color: var(--color-forest-ink);
}

.jot-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 10px;
}

.jot-tag {
  color: rgba(26, 51, 0, 0.42);
}

.jot-figs {
  color: rgba(26, 51, 0, 0.42);
}

.jot-hover {
  position: absolute;
  inset: auto 0 0 0;
  padding: 8px 12px;
  display: block;
  color: #fff;
  background-color: rgba(26, 51, 0, 0.82);
  transform: translateY(100%);
  transition: transform 0.22s ease;
}

.jot-card:hover .jot-hover,
.jot-card:focus-visible .jot-hover {
  transform: translateY(0);
}

.jot-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex-grow: 1;
  padding: var(--spacing-24);
}

.jot-title {
  font-family: var(--font-inter);
  font-size: 18px;
  font-weight: var(--font-weight-semibold);
  line-height: 1.42;
  letter-spacing: -0.005em;
}

.jot-excerpt {
  font-size: var(--text-caption);
  line-height: 1.7;
  color: #4a5a3a;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.jot-foot {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-top: var(--spacing-8);
  color: var(--color-pencil-gray);
}

/* ---------- 响应式 ---------- */
@media (max-width: 768px) {
  .jot-cover {
    aspect-ratio: 16 / 11;
  }
}

@media (max-width: 640px) {
  .jot-grid {
    grid-template-columns: 1fr;
  }
  .jot-cover {
    aspect-ratio: 4 / 3;
  }
}
</style>
