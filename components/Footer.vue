<template>
  <footer class="footer">
    <div class="logo">Verso.</div>
    <nav class="links">
      <NuxtLink to="/#services">Services</NuxtLink>
      <NuxtLink to="/work">Work</NuxtLink>
      <NuxtLink to="/#contact">Contact</NuxtLink>
    </nav>
    <p class="copy">© {{ year }} Verso. All rights reserved.</p>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  padding: 1.5rem 4rem; border-top: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
  flex-wrap: wrap; gap: 1.5rem; background: var(--bg);
}
.logo { font-family: var(--font-serif); font-size: 1.2rem; font-weight: 800; color: var(--text); }
.links { display: flex; gap: 2rem; }
.links a { font-size: 0.72rem; color: var(--muted); transition: color 0.25s; text-transform: uppercase; letter-spacing: 0.05em; }
.links a:hover { color: var(--accent); }
.copy { font-size: 0.72rem; color: var(--muted); }

@media (max-width: 768px) {
  .footer { padding: 1rem 1.5rem; flex-direction: column; text-align: center; }
  .links { justify-content: center; }
}
</style>
