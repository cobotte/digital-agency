<template>
  <section class="section" id="services">
    <div class="header">
      <h2>Capabilities</h2>
      <p class="sub">Structured solutions covering design, development, and brand strategy.</p>
    </div>
    <div class="grid">
      <div v-for="s in services" :key="s.title" class="card">
        <div class="num">{{ s.num }}</div>
        <h3>{{ s.title }}</h3>
        <p>{{ s.desc }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const services = [
  { num: '01', title: 'Product Architecture', desc: 'Translating product concepts into high-fidelity component structures and modular codebases.' },
  { num: '02', title: 'Interactive Design', desc: 'Sleek, typography-focused interfaces built with rich aesthetics and premium usability.' },
  { num: '03', title: 'Engineering & Delivery', desc: 'Secure, production-ready stack deployments implementing strict security headers.' },
]
</script>

<style scoped>
.section { padding: 7rem 4rem; background: var(--surface); }
.header { margin-bottom: 4rem; text-align: center; }
.header h2 { font-family: var(--font-serif); font-size: clamp(2rem, 3.5vw, 2.8rem); font-weight: 800; color: var(--text); text-transform: uppercase; }
.sub { font-size: 0.88rem; color: var(--muted); max-width: 480px; margin: 0.5rem auto 0; }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; max-width: 1100px; margin: 0 auto; }
.card {
  background: var(--bg); border: 1px solid var(--border); border-radius: var(--radius);
  padding: 2.5rem; display: flex; flex-direction: column; transition: border-color 0.25s var(--ease);
}
.card:hover { border-color: var(--accent); }
.num { font-family: var(--font-serif); font-size: 1.8rem; color: var(--accent); margin-bottom: 1.5rem; }
.card h3 { font-family: var(--font-serif); font-size: 1.25rem; font-weight: 700; color: var(--text); margin-bottom: 0.75rem; text-transform: uppercase; }
.card p { font-size: 0.85rem; color: var(--muted); line-height: 1.7; }

@media (max-width: 1024px) { .grid { grid-template-columns: 1fr; max-width: 500px; } }
@media (max-width: 768px) { .section { padding: 4rem 1.5rem; } }
</style>
