<template>
  <section id="workflow" class="section workflow">
    <div v-reveal class="section-head">
      <span class="kicker" :style="{ color: accent }">· Workflow ·</span>
      <h2>Three keystrokes from mess to ship-ready.</h2>
    </div>
    <div class="wf-grid">
      <!-- Step 01: Jot -->
      <div v-reveal="0" class="wf-step">
        <div class="wf-meta">
          <span class="wf-num" :style="{ color: accent }">01</span>
          <span class="wf-line-h" />
        </div>
        <div class="wf-content">
          <div class="wf-card">
            <div class="wf-line">button on mobile too small</div>
            <div class="wf-line">loading state missing</div>
            <div class="wf-line">spacing weird in dense view</div>
            <div class="wf-line caret">accessibility focus ring<span>|</span></div>
          </div>
          <h3>Jot</h3>
          <p>Open a session, dump rough thoughts while reviewing AI-generated code. Misspellings welcome.</p>
        </div>
      </div>

      <!-- Step 02: Generate -->
      <div v-reveal="150" class="wf-step">
        <div class="wf-meta">
          <span class="wf-num" :style="{ color: accent }">02</span>
          <span class="wf-line-h" />
        </div>
        <div class="wf-content">
          <div class="wf-card">
            <div class="wf-pill" :style="{ borderColor: accent, color: accent }">
              <span class="wf-pill-dot" :style="{ background: accent }" />
              Improve UI
            </div>
            <div class="wf-bars">
              <span :style="{ width: '92%', background: accent }" />
              <span :style="{ width: '70%', background: accent + 'AA' }" />
              <span :style="{ width: '84%', background: accent + '88' }" />
              <span :style="{ width: '60%', background: accent + '55' }" />
            </div>
            <div class="wf-mini">5 tasks · 3 rules · md</div>
          </div>
          <h3>Generate</h3>
          <p>Pick a mode (or let Auto decide). FixPromptNotes structures your notes into a prompt your AI tool can act on.</p>
        </div>
      </div>

      <!-- Step 03: Paste -->
      <div v-reveal="300" class="wf-step">
        <div class="wf-meta">
          <span class="wf-num" :style="{ color: accent }">03</span>
          <span class="wf-line-h" />
        </div>
        <div class="wf-content">
          <div class="wf-card">
            <div class="wf-target">
              <span class="t-dot" :style="{ background: accent }" /> claude-code
            </div>
            <div class="wf-target">
              <span class="t-dot" :style="{ background: accent }" /> cursor
            </div>
            <div class="wf-target">
              <span class="t-dot" :style="{ background: accent }" /> codex-cli
            </div>
            <div class="wf-check" :style="{ color: accent }">✓ pasted</div>
          </div>
          <h3>Paste</h3>
          <p>Ctrl+G copies a structured prompt. Drop it into Claude Code, Codex, Cursor — done.</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ accent: string }>()
</script>
