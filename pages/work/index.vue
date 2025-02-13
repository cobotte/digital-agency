<template>
  <div class="main">
    <div class="hero-section">
      <h1>Selected Work</h1>
      <p>A select catalog of product architectures and brand systems created for our clients.</p>
    </div>
    <div class="grid">
      <article v-for="w in works" :key="w.title" class="card">
        <div class="img-wrap">
          <img :src="w.img.startsWith('http') ? w.img : `${useRuntimeConfig().app.baseURL}${w.img.replace(/^\//, '')}`" :alt="w.title" />
        </div>
        <div class="body">
          <span class="category-label">{{ w.cat }}</span>
          <h3>{{ w.title }}</h3>
          <p>{{ w.summary }}</p>
          <NuxtLink :to="`/work/${w.slug}`" class="case-link">View Case Study</NuxtLink>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { works } from '../../data/works'
</script>

<style scoped>
.main { padding-top: 6rem; background: var(--bg); min-height: 100vh; }
.hero-section { padding: 4rem; text-align: center; }
.hero-section h1 { font-family: var(--font-serif); font-size: 3rem; color: var(--text); font-weight: 800; text-transform: uppercase; margin-bottom: 0.5rem; }
.hero-section p { font-size: 0.95rem; color: var(--muted); }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3rem; padding: 4rem 2rem; max-width: 1280px; margin: 0 auto; }
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 2rem;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  transition: transform 0.3s var(--ease), border-color 0.3s var(--ease), box-shadow 0.3s var(--ease);
}
.card:hover {
  transform: translateY(-4px);
  border-color: rgba(0, 229, 153, 0.3);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
}
.img-wrap { position: relative; aspect-ratio: 16/10; background: var(--surface-alt); border-radius: 1.25rem; overflow: hidden; }
.img-wrap img { width: 100%; height: 100%; object-fit: cover; }
.category-label { font-size: 0.72rem; color: var(--accent); text-transform: uppercase; letter-spacing: 0.15em; margin-bottom: 0.6rem; display: block; font-weight: 600; }
.body { display: flex; flex-direction: column; flex-grow: 1; padding: 0.5rem; }
.body h3 { font-family: var(--font-serif); font-size: 1.25rem; font-weight: 700; color: var(--text); margin-bottom: 0.5rem; text-transform: uppercase; }
.body p { font-size: 0.85rem; color: var(--muted); line-height: 1.7; }
.case-link {
  display: inline-flex;
  align-items: center;
  width: fit-content;
  margin-top: 1.4rem;
  padding: 0.8rem 1.4rem;
  border-radius: 999px;
  border: 1px solid rgba(0, 229, 153, 0.3);
  background: rgba(0, 229, 153, 0.08);
  color: var(--accent);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-weight: 700;
  transition: background 0.25s, color 0.25s;
}
.case-link:hover {
  background: var(--accent);
  color: var(--text);
}

@media (max-width: 1024px) {
  .grid { grid-template-columns: repeat(2, 1fr); gap: 2.5rem; }
}

@media (max-width: 768px) {
  .grid { grid-template-columns: 1fr; padding: 1.5rem; }
  .hero-section { padding: 2rem 1.5rem; }
}
</style>
