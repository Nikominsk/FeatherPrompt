<template>
  <section id="privacy" class="section privacy">
    <div class="privacy-card">
      <div v-reveal="0" class="privacy-left">
        <span class="kicker" :style="{ color: accent }">· Local-first ·</span>
        <h2>Your notes never leave your machine.</h2>
        <p>
          FixPromptNotes is a native desktop app built with Tauri. Sessions, screenshots,
          and prompts live in a folder you own. Disconnect the internet — it still works.
        </p>
        <ul class="privacy-list">
          <li v-reveal="100"><span class="check" :style="{ color: accent }">✓</span> Zero telemetry, zero analytics</li>
          <li v-reveal="160"><span class="check" :style="{ color: accent }">✓</span> Optional AI rewrite uses <em>your</em> key</li>
          <li v-reveal="220"><span class="check" :style="{ color: accent }">✓</span> Codex CLI mode — no key needed</li>
          <li v-reveal="280"><span class="check" :style="{ color: accent }">✓</span> Open file format · Markdown export</li>
        </ul>
      </div>
      <div v-reveal="150" class="privacy-right">
        <div class="trace">
          <div class="trace-row">
            <span class="t-label">Notes</span>
            <span class="t-arrow">→</span>
            <span class="t-target on" :style="{ color: accent }">Disk</span>
          </div>
          <div class="trace-row">
            <span class="t-label">Prompts</span>
            <span class="t-arrow">→</span>
            <span class="t-target on" :style="{ color: accent }">Disk</span>
          </div>
          <div class="trace-row">
            <span class="t-label">Screenshots</span>
            <span class="t-arrow">→</span>
            <span class="t-target on" :style="{ color: accent }">Disk</span>
          </div>
          <div class="trace-divider">— — — — — — — — — — —</div>
          <div class="trace-row muted">
            <span class="t-label">Cloud sync</span>
            <span class="t-arrow">×</span>
            <span class="t-target off">never</span>
          </div>
          <div class="trace-row muted">
            <span class="t-label">Telemetry</span>
            <span class="t-arrow">×</span>
            <span class="t-target off">never</span>
          </div>
          <div class="trace-row muted">
            <span class="t-label">Account</span>
            <span class="t-arrow">×</span>
            <span class="t-target off">never</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ accent: string }>()
</script>
