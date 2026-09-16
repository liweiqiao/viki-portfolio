<template>
  <section id="about" class="section about">
    <div class="container">
      <!-- 方向标签 -->
      <ul class="about-tags reveal">
        <li v-for="t in about.tags" :key="t" class="tag">{{ t }}</li>
      </ul>

      <!-- 数字条 -->
      <ul class="about-stats reveal">
        <li v-for="s in about.stats" :key="s.label">
          <span class="stat-value">{{ s.value }}</span>
          <span class="stat-label">{{ s.label }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { site } from '../data/content.js'

const { about } = site
</script>

<style scoped>
.about {
  background-color: var(--color-cream-paper);
  padding: var(--spacing-48) 0 var(--spacing-96);
}

.about-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* 标签比全局 .tag 大一号，做视觉锚点 */
.about-tags .tag {
  padding: 9px 18px;
  font-size: 14px;
  letter-spacing: 0.06em;
}

/* ---------- 数字条 ---------- */
.about-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-16);
  margin-top: var(--spacing-48);
  padding-top: var(--spacing-40);
  border-top: 1px solid var(--color-pencil-gray);
}

.about-stats li {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-value {
  font-family: var(--font-bricolage-grotesque);
  font-size: var(--text-heading-sm);
  font-weight: var(--font-weight-extrabold);
  line-height: 1.05;
  letter-spacing: 0.02em;
}

.stat-label {
  font-family: var(--font-roboto-mono);
  font-size: var(--text-micro);
  letter-spacing: 0.12em;
  color: var(--color-pencil-gray);
}

@media (max-width: 900px) {
  .about-stats {
    margin-top: var(--spacing-40);
  }
}

@media (max-width: 480px) {
  .about-stats {
    grid-template-columns: 1fr;
    gap: var(--spacing-24);
  }
}
</style>
