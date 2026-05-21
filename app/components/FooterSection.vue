<template>
  <footer class="footer">
    <div v-reveal class="footer-inner">
      <div class="foot-brand">
        <div class="logo-mark sm" :style="{ background: accent }">
          <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
            <path d="M3 3h4M3 6h6M3 9h4M3 12h7" stroke="#0a0a0a" stroke-width="1.6" stroke-linecap="round" />
            <path d="M11.5 11.5l2.5 2.5" stroke="#0a0a0a" stroke-width="1.6" stroke-linecap="round" />
          </svg>
        </div>
        <span>FixPromptNotes</span>
      </div>
      <div class="foot-cols">
        <div class="foot-col">
          <h4>Product</h4>
          <a href="#workflow">Workflow</a>
          <a href="#pricing">Pricing</a>
          <a href="#download">Download</a>
        </div>
        <div class="foot-col">
          <h4>About</h4>
          <a href="#">Changelog</a>
          <a href="#">Roadmap</a>
          <a href="#">Built with Tauri</a>
        </div>
        <div class="foot-col">
          <h4>Contact</h4>
          <a href="#">Support</a>
          <a href="#">hello@fixpromptnotes.app</a>
          <a href="#">@fixpromptnotes</a>
        </div>
      </div>
    </div>
    <div class="foot-bottom">
      <span>© 2026 FixPromptNotes</span>
      <span>Made for keyboard people.</span>
    </div>
  </footer>
</template>

<script setup lang="ts">
defineProps<{ accent: string }>()
</script>
