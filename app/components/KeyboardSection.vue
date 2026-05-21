<template>
  <section class="section keyboard">
    <div v-reveal class="kb-head">
      <span class="kicker" :style="{ color: accent }">· Keyboard-driven ·</span>
      <h2>Hands stay on the keys.</h2>
      <p class="section-sub">Every shortcut rebindable. Defaults shipped sensible.</p>
    </div>
    <div class="kb-grid">
      <div v-for="(row, idx) in rows" :key="row.label" v-reveal="idx * 60" class="kb-row">
        <span class="kb-label">{{ row.label }}</span>
        <span class="kb-keys">
          <template v-for="(k, idx) in row.keys" :key="idx">
            <kbd>{{ k }}</kbd>
            <span v-if="idx < row.keys.length - 1" class="kb-plus">+</span>
          </template>
        </span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ accent: string }>()

const rows = [
  { label: 'Generate prompt',        keys: ['Ctrl', '↵'] },
  { label: 'Copy generated prompt',  keys: ['Ctrl', 'G'] },
  { label: 'Copy review notes',      keys: ['Ctrl', 'R'] },
  { label: 'New session',            keys: ['Ctrl', 'N'] },
  { label: 'Save now',               keys: ['Ctrl', 'S'] },
  { label: 'Open / close sidebar',   keys: ['Ctrl', 'B'] },
  { label: 'Focus notes editor',     keys: ['Ctrl', 'E'] },
  { label: 'Focus session search',   keys: ['Ctrl', 'K'] },
  { label: 'Next / previous session', keys: ['Ctrl', 'Shift', '↑↓'] },
  { label: 'Open settings',          keys: ['Ctrl', ','] },
]
</script>
