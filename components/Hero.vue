<template>
  <section class="hero">
    <div class="glow-orb glow-1"></div>
    <div class="glow-orb glow-2"></div>
    <div class="content">
      <span class="badge">Bespoke Design & Engineering</span>
      <h1>We shape interfaces<br />with <em>intent</em></h1>
      <p class="sub">Verso is an independent design studio crafting opinionated software interfaces, brand identities, and high-fidelity interactive platforms.</p>
      <div class="actions">
        <NuxtLink to="/work" class="btn">Explore Work</NuxtLink>
        <NuxtLink to="/#contact" class="link">Start Brief →</NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100vh; display: flex; flex-direction: column; justify-content: center;
  padding: 8rem 4rem 4rem 4rem; position: relative; background: var(--bg);
  overflow: hidden;
}
.glow-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(140px);
  opacity: 0.45;
  z-index: 1;
  pointer-events: none;
}
.glow-1 {
  top: -10%;
  right: -5%;
  width: 50vw;
  height: 50vw;
  background: radial-gradient(circle, rgba(0, 229, 153, 0.15) 0%, transparent 70%);
}
.glow-2 {
  bottom: -15%;
  left: -5%;
  width: 60vw;
  height: 60vw;
  background: radial-gradient(circle, rgba(45, 90, 255, 0.08) 0%, transparent 70%);
}
.content { position: relative; z-index: 2; max-width: 680px; }
.badge {
  display: block; color: var(--accent);
  font-size: 0.72rem; letter-spacing: 0.18em; text-transform: uppercase;
  margin-bottom: 2.2rem; font-weight: 600;
}
.content h1 {
  font-family: var(--font-serif); font-size: clamp(2.8rem, 6.5vw, 5rem);
  font-weight: 800; line-height: 1.05; letter-spacing: -0.03em; margin-bottom: 1.5rem; text-transform: uppercase;
}
.content h1 em { font-style: italic; color: var(--accent); font-weight: 400; }
.sub {
  font-size: 0.95rem; color: var(--muted); line-height: 1.8;
  margin-bottom: 3rem; max-width: 480px;
}
.actions { display: flex; gap: 2rem; align-items: center; }
.btn {
  background: rgba(0, 229, 153, 0.1); color: var(--accent); padding: 0.9rem 2.2rem;
  font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase;
  font-weight: 700; border-radius: 999px; border: 1px solid rgba(0, 229, 153, 0.35);
  box-shadow: inset 0 0 0 1px rgba(0, 229, 153, 0.08), 0 0 24px rgba(0, 229, 153, 0.08);
  transition: background 0.25s, color 0.25s, transform 0.25s, box-shadow 0.25s;
}
.btn:hover {
  background: var(--accent);
  color: var(--text);
  transform: translateY(-2px);
  box-shadow: 0 12px 30px rgba(0, 229, 153, 0.18);
}
.link {
  font-size: 0.72rem; letter-spacing: 0.08em; text-transform: uppercase;
  color: var(--muted); transition: color 0.25s;
}
.link:hover { color: var(--accent); }

@media (max-width: 768px) {
  .hero { padding: 6rem 1.5rem 3rem 1.5rem; }
  .actions { flex-direction: column; width: 100%; align-items: flex-start; gap: 1rem; }
  .btn { width: 100%; text-align: center; }
}
</style>
