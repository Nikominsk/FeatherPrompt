<template>
  <section id="pricing" class="section pricing">
    <div v-reveal class="section-head">
      <span class="kicker" :style="{ color: accent }">· Pricing ·</span>
      <h2>One payment. Yours forever.</h2>
      <p class="section-sub">
        No subscription. No seats. No expiring license. Updates for 12 months included.
      </p>
    </div>
    <div v-reveal="150" class="price-card-wrap">
      <span
        v-for="s in sparkles"
        :key="s.id"
        class="sparkle-dot"
        :style="s.style"
      />
      <div class="price-card">
        <div class="price-top">
          <div>
            <div class="price-name">FixPromptNotes</div>
            <div class="price-meta">Single-user · Windows &amp; macOS</div>
          </div>
          <div class="price-amount">
            <span class="price-cur">$</span>
            <span class="price-num">39</span>
            <span class="price-once">once</span>
          </div>
        </div>
        <div class="price-list">
          <div v-for="item in features" :key="item" class="price-item">
            <span :style="{ color: accent }">✓</span> {{ item }}
          </div>
        </div>
        <div class="price-foot">
          <a id="download" href="#download" class="cta-primary big" :style="{ background: accent }">
            Buy &amp; download — $39
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" stroke-width="2.4" stroke-linecap="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <span class="price-guarantee">30-day refund · pay once</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ accent: string }>()

const features = [
  'Six prompt modes & smart keyword detection',
  'Screenshot attachments, folders & sessions',
  'Auto-save, context memory, Markdown export',
  'Light / Dark / System theme · 9–40px text',
  'Rebindable shortcuts',
  'Optional AI rewrite (your key or Codex CLI)',
  '12 months of updates · lifetime use',
]

const sparkles = [
  { id: 1,  style: { top: '-8px',  left: '10%',  '--dur': '2.6s', '--delay': '0s'   } },
  { id: 2,  style: { top: '-10px', left: '35%',  '--dur': '3.3s', '--delay': '0.8s' } },
  { id: 3,  style: { top: '-7px',  left: '60%',  '--dur': '2.1s', '--delay': '1.6s' } },
  { id: 4,  style: { top: '-9px',  right: '12%', '--dur': '3.6s', '--delay': '0.3s' } },
  { id: 5,  style: { top: '25%',   left: '-8px', '--dur': '2.8s', '--delay': '1.2s' } },
  { id: 6,  style: { top: '60%',   left: '-7px', '--dur': '2.3s', '--delay': '2.1s' } },
  { id: 7,  style: { top: '25%',   right: '-8px','--dur': '3.1s', '--delay': '0.5s' } },
  { id: 8,  style: { top: '60%',   right: '-7px','--dur': '2.9s', '--delay': '1.7s' } },
  { id: 9,  style: { bottom: '-8px', left: '20%', '--dur': '3.4s', '--delay': '0.9s' } },
  { id: 10, style: { bottom: '-7px', left: '55%', '--dur': '2.5s', '--delay': '1.4s' } },
  { id: 11, style: { bottom: '-9px', right: '18%','--dur': '3.0s', '--delay': '0.1s' } },
]
</script>
