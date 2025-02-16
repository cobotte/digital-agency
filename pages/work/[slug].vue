<template>
  <div class="page">
    <div class="case-container">
      <!-- Left Column: Sticky Media Display -->
      <aside class="media-column">
        <div class="image-wrapper">
          <img :src="work.img.startsWith('http') ? work.img : `${useRuntimeConfig().app.baseURL}${work.img.replace(/^\//, '')}`" :alt="work.title" />
        </div>

        <!-- Project Metadata Details Card -->
        <div class="project-meta-card">
          <div class="meta-row">
            <span class="meta-label">Client</span>
            <span class="meta-val">{{ work.client }}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Industry</span>
            <span class="meta-val">{{ work.industry }}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Timeline</span>
            <span class="meta-val">{{ work.timeline }}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">Stack</span>
            <div class="meta-tags">
              <span v-for="tech in work.stack" :key="tech" class="tech-tag">{{ tech }}</span>
            </div>
          </div>
          <div class="meta-row impact-row">
            <span class="meta-label">Outcome</span>
            <span class="meta-val impact-val">{{ work.impact }}</span>
          </div>
        </div>
      </aside>

      <!-- Right Column: Case Details & Narrative -->
      <main class="content-column">
        <NuxtLink to="/work" class="back-link">← Back to selected work</NuxtLink>
        
        <header class="header">
          <span class="eyebrow">{{ work.cat }}</span>
          <h1>{{ work.title }}</h1>
          <p class="summary">{{ work.summary }}</p>
        </header>

        <div class="meta-section">
          <div class="meta-item">
            <h4>Services</h4>
            <div class="deliverables">
              <span v-for="item in work.deliverables" :key="item">{{ item }}</span>
            </div>
          </div>
          <div class="meta-item">
            <h4>Year</h4>
            <p class="meta-value">2025</p>
          </div>
        </div>

        <section class="narrative">
          <div class="narrative-block">
            <h2>Project Focus</h2>
            <p>{{ work.focus }}</p>
          </div>

          <div class="cta-block">
            <h2>Need something similar?</h2>
            <p>We can build a case-study led experience, commerce flow, or product surface that feels more intentional and more distinctly yours.</p>
            <NuxtLink to="/#contact" class="cta">Start Brief</NuxtLink>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { works } from '../../data/works'

const route = useRoute()
const work = works.find((entry) => entry.slug === route.params.slug)

if (!work) {
  throw createError({ statusCode: 404, statusMessage: 'Work item not found' })
}

useSeoMeta({
  title: `${work.title} — Verso`,
  description: work.summary,
  ogTitle: `${work.title} — Verso`,
  ogDescription: work.summary,
  ogImage: work.img,
})
</script>

<style scoped>
.page {
  padding: 8rem 4rem 4rem;
  background: var(--bg);
  min-height: 100vh;
}
.case-container {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 4.5rem;
  align-items: start;
}
.media-column {
  position: sticky;
  top: 7.5rem;
}
.image-wrapper {
  width: 100%;
  border-radius: 0;
  overflow: hidden;
  border: 1px solid var(--border);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.35);
  background: var(--surface-alt);
  margin-left: 0;
}
.image-wrapper img {
  width: 100%;
  height: auto;
  display: block;
}
.project-meta-card {
  width: 100%;
  margin-top: 1.8rem;
  padding: 1.6rem;
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--border);
  border-radius: 0;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(10px);
}
.meta-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding-bottom: 0.7rem;
  border-bottom: 1px dashed rgba(255, 255, 255, 0.06);
}
.meta-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}
.meta-label {
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--muted);
  font-weight: 600;
}
.meta-val {
  font-size: 0.78rem;
  color: var(--text);
  font-weight: 500;
  text-align: right;
}
.meta-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  justify-content: flex-end;
  max-width: 75%;
}
.tech-tag {
  font-size: 0.65rem;
  padding: 0.15rem 0.5rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 0;
  color: var(--muted);
  font-weight: 500;
}
.impact-row {
  background: rgba(0, 229, 153, 0.02);
  border: 1px solid rgba(0, 229, 153, 0.12);
  border-radius: 0;
  padding: 0.8rem 1rem;
  margin-top: 0.2rem;
  justify-content: space-between;
  align-items: center;
}
.impact-val {
  color: var(--accent);
  font-weight: 700;
}
.content-column {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}
.back-link {
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
  transition: color 0.2s;
  font-weight: 600;
  display: inline-block;
  margin-bottom: 0.5rem;
}
.back-link:hover {
  color: var(--accent);
}
.eyebrow {
  display: block;
  color: var(--accent);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  margin-bottom: 0.8rem;
}
h1 {
  font-family: var(--font-serif);
  font-size: clamp(2.4rem, 4.5vw, 3.8rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  color: var(--text);
  margin: 0 0 1.2rem 0;
}
.summary {
  font-size: clamp(1.05rem, 1.8vw, 1.25rem);
  line-height: 1.6;
  color: var(--muted);
  max-width: 600px;
}
.meta-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  padding: 1.8rem 0;
  margin: 0.5rem 0;
}
.meta-item h4 {
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--muted);
  margin-bottom: 0.6rem;
  font-weight: 700;
}
.deliverables {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.deliverables span {
  font-size: 0.72rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--text);
  font-weight: 500;
}
.meta-value {
  font-size: 0.72rem;
  color: var(--text);
  font-weight: 500;
}
.narrative {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}
.narrative-block h2,
.cta-block h2 {
  font-family: var(--font-serif);
  font-size: clamp(1.6rem, 2.5vw, 2.1rem);
  color: var(--text);
  margin-bottom: 0.8rem;
  text-transform: uppercase;
  line-height: 1.1;
}
.narrative-block p,
.cta-block p {
  font-size: 0.95rem;
  line-height: 1.75;
  color: var(--muted);
}
.cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.9rem 2rem;
  border-radius: 0;
  border: 1px solid rgba(0, 229, 153, 0.4);
  background: rgba(0, 229, 153, 0.08);
  color: var(--accent);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-weight: 700;
  width: fit-content;
  transition: all 0.3s ease;
  margin-top: 1.2rem;
}
.cta:hover {
  background: var(--accent);
  color: var(--text);
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 229, 153, 0.25);
}

@media (max-width: 900px) {
  .page {
    padding: 7rem 1.5rem 4rem;
  }
  .case-container {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  .media-column {
    position: static;
  }
  .image-wrapper {
    max-width: 100%;
    border-radius: 0;
  }
  .content-column {
    gap: 2.2rem;
  }
}
</style>
