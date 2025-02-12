<template>
  <nav :class="['nav', { scrolled }]">
    <NuxtLink to="/" class="logo">Verso.</NuxtLink>
    <ul class="links">
      <li><NuxtLink to="/#services">Services</NuxtLink></li>
      <li><NuxtLink to="/work">Work</NuxtLink></li>
      <li><NuxtLink to="/#contact">Contact</NuxtLink></li>
    </ul>
    <NuxtLink to="/#contact" class="cta">Start Brief</NuxtLink>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const scrolled = ref(false)
const handleScroll = () => {
  scrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 500;
  display: flex; align-items: center; justify-content: space-between;
  padding: 1.5rem 4rem;
  background: rgba(8, 8, 15, 0.88);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid transparent;
  transition: all 0.25s var(--ease);
}
.nav.scrolled {
  padding: 1rem 4rem;
  border-bottom-color: var(--border);
}
.logo {
  font-family: var(--font-serif);
  font-size: 1.6rem; font-weight: 800; color: var(--text);
}
.links {
  display: flex; gap: 2.5rem; list-style: none;
}
.links a {
  font-size: 0.72rem; letter-spacing: 0.08em; text-transform: uppercase;
  color: var(--muted); transition: color 0.2s;
}
.links a:hover { color: var(--accent); }
.cta {
  font-size: 0.7rem; letter-spacing: 0.08em; text-transform: uppercase;
  background: rgba(0, 229, 153, 0.1); color: var(--accent);
  padding: 0.6rem 1.4rem; border-radius: 999px;
  border: 1px solid rgba(0, 229, 153, 0.35);
  font-weight: 700;
  box-shadow: inset 0 0 0 1px rgba(0, 229, 153, 0.08);
  transition: background 0.2s, color 0.2s;
}
.cta:hover { background: var(--accent); color: var(--text); }

@media (max-width: 768px) {
  .nav { padding: 1rem 1.5rem; }
  .links, .cta { display: none; }
}
</style>
