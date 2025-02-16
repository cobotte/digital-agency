<template>
  <section class="section" id="contact">
    <div class="grid">
      <div>
        <span class="tag">Brief Us</span>
        <h2>Let&apos;s start <br />a new project</h2>
        <p class="sub">Reach out to discuss pricing, timelines, or product requirements. Our director will reply within 24h.</p>
        <div class="office">
          <p><strong>Verso Studio London</strong></p>
          <p>88 Commercial St, Spitalfields</p>
          <p>London E1 6LZ</p>
        </div>
      </div>
      <div>
        <div v-if="success" class="success">
          <h3>Brief Submitted</h3>
          <p>We will review your project brief and schedule a callback shortly.</p>
        </div>
        <form v-else @submit.prevent="handleSubmit" class="form">
          <div class="field">
            <label for="name">Name</label>
            <input id="name" type="text" v-model="name" :disabled="loading" required />
          </div>
          <div class="field">
            <label for="email">Email</label>
            <input id="email" type="email" v-model="email" :disabled="loading" required />
          </div>
          <div class="field">
            <label for="brief">Project Brief Outline</label>
            <textarea id="brief" rows="4" v-model="brief" :disabled="loading" required></textarea>
          </div>
          <div v-if="errorMsg" class="error-msg">{{ errorMsg }}</div>
          <button type="submit" class="btn" :disabled="loading">
            {{ loading ? 'Sending Brief...' : 'Submit Brief' }}
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const brief = ref('')
const success = ref(false)
const loading = ref(false)
const errorMsg = ref('')

const handleSubmit = async () => {
  if (!name.value || !email.value || !brief.value) return
  
  loading.value = true
  errorMsg.value = ''
  
  try {
    const response = await $fetch<{ success: boolean }>('/api/contact', {
      method: 'POST',
      body: {
        name: name.value,
        email: email.value,
        brief: brief.value
      }
    })
    
    if (response && response.success) {
      success.value = true
      name.value = ''
      email.value = ''
      brief.value = ''
    } else {
      errorMsg.value = 'Failed to submit the project brief. Please try again.'
    }
  } catch (err: any) {
    console.error('Error submitting brief:', err)
    errorMsg.value = err.data?.message || err.message || 'An error occurred during submission.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.section { padding: 7rem 4rem; background: var(--bg); border-top: 1px solid var(--border); }
.grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 5rem; max-width: 1000px; margin: 0 auto; }
.tag { font-size: 0.72rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--accent); margin-bottom: 1.5rem; display: inline-block; }
.grid h2 { font-family: var(--font-serif); font-size: clamp(2rem, 3.5vw, 2.8rem); font-weight: 800; line-height: 1.2; margin-bottom: 1.5rem; text-transform: uppercase; }
.sub { font-size: 0.9rem; color: var(--muted); line-height: 1.8; margin-bottom: 2.5rem; }
.office { font-size: 0.85rem; color: var(--muted); line-height: 1.7; }
.form { display: flex; flex-direction: column; gap: 1.5rem; }
.field { display: flex; flex-direction: column; gap: 0.4rem; }
.field label { font-size: 0.65rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); }
.field input, .field textarea { background: var(--surface); border: 1px solid var(--border); outline: none; padding: 0.85rem 1rem; color: var(--text); font-family: var(--font-sans); border-radius: var(--radius); transition: border-color 0.25s; }
.field input:focus, .field textarea:focus { border-color: var(--accent); }
.error-msg { color: var(--accent); font-size: 0.75rem; background: rgba(0, 229, 153, 0.08); border: 1px solid rgba(0, 229, 153, 0.2); padding: 0.75rem 1rem; border-radius: var(--radius); }
.btn { background: var(--accent); color: var(--text); border: none; padding: 1rem 2rem; font-size: 0.72rem; letter-spacing: 0.1em; text-transform: uppercase; font-weight: 700; cursor: pointer; border-radius: var(--radius); transition: opacity 0.25s, transform 0.25s; align-self: flex-start; }
.btn:hover:not(:disabled) { opacity: 0.9; }
.btn:disabled { opacity: 0.6; cursor: not-allowed; }
.success { border: 1px solid var(--border); padding: 3rem; text-align: center; border-radius: var(--radius); background: var(--surface); }
.success h3 { font-family: var(--font-serif); font-size: 1.5rem; margin-bottom: 0.5rem; text-transform: uppercase; color: var(--accent); }
.success p { font-size: 0.85rem; color: var(--muted); }

@media (max-width: 768px) {
  .section { padding: 4rem 1.5rem; }
  .grid { grid-template-columns: 1fr; gap: 3rem; }
  .btn { width: 100%; }
}
</style>
