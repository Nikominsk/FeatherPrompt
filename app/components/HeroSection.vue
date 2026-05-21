<template>
  <section class="hero-card">
    <div class="hero-noise" />
    <AppBeam :accent="accent" />

    <!-- Nav -->
    <nav class="nav">
      <div class="nav-left">
        <div class="logo">
          <div class="logo-mark" :style="{ background: accent }">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M3 3h4M3 6h6M3 9h4M3 12h7" stroke="#0a0a0a" stroke-width="1.6" stroke-linecap="round" />
              <path d="M11.5 11.5l2.5 2.5" stroke="#0a0a0a" stroke-width="1.6" stroke-linecap="round" />
            </svg>
          </div>
          <span class="logo-text">FixPromptNotes</span>
        </div>
        <div class="nav-links">
          <a href="#workflow">Workflow</a>
          <a href="#privacy">Privacy</a>
          <a href="#pricing">Pricing</a>
        </div>
      </div>
      <div class="nav-right">
        <a href="#download" class="nav-cta" :style="{ background: accent }">
          Download App
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" stroke-width="2.4" stroke-linecap="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
    </nav>

    <!-- Hero body -->
    <div class="hero-inner">
      <div v-reveal="0" class="hero-eyebrow">
        <span class="eyebrow-dot" :style="{ background: accent }" />
        v1.0 · Windows &amp; macOS · One-time purchase
      </div>

      <h1 v-reveal="120" class="hero-title">
        From messy review notes<br>
        to <span class="hl">clean AI prompts.</span>
      </h1>

      <p v-reveal="240" class="hero-sub">
        A lightweight desktop app that turns rough code-review scribbles into
        structured prompts for Claude Code, Codex, Cursor &amp; any AI coding
        assistant — locally, privately, in seconds.
      </p>

      <div v-reveal="340" class="hero-ctas">
        <a href="#download" class="cta-primary" :style="{ background: accent }">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 3v13M6 11l6 6 6-6M5 21h14" />
          </svg>
          Download for Desktop
        </a>
        <a href="#workflow" class="cta-secondary">
          See how it works
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>

      <div v-reveal="420" class="hero-trust">
        <span class="trust-pill"><span class="dot dot-green" /> No login</span>
        <span class="trust-pill"><span class="dot dot-green" /> No cloud</span>
        <span class="trust-pill"><span class="dot dot-green" /> No subscription</span>
      </div>

      <div v-reveal="500" class="hero-chips">
        <span v-for="c in chips" :key="c" class="chip">{{ c }}</span>
      </div>
    </div>

    <!-- Screenshot -->
    <div class="mockup-stage">
      <div
        class="mockup-glow"
        style="background: radial-gradient(ellipse at 50% 0%, #5ACBFF55 0%, #5ACBFF22 25%, transparent 60%)"
      />
      <div ref="mockupRef" class="mockup-wrap" :class="{ 'in-view': mockupVisible }">
        <span
          v-for="s in sparkles"
          :key="s.id"
          class="sparkle-dot"
          :style="s.style"
        />
        <div class="screenshot-frame">
          <img src="/hero.png" alt="FixPromptNotes app screenshot" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ accent: string }>()

const mockupRef = ref<HTMLElement | null>(null)
const mockupVisible = ref(false)

onMounted(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        mockupVisible.value = true
        observer.disconnect()
      }
    },
    { threshold: 0.1 }
  )
  if (mockupRef.value) observer.observe(mockupRef.value)
})

const chips = [
  'Lightweight · < 20 MB',
  'Fully local',
  'No API key required',
  'Screenshot attachments',
  'Keyboard-driven',
  'Export Markdown',
]

const sparkles = [
  { id: 1, style: { top: '-8px',  left: '12%',  '--dur': '2.4s', '--delay': '0s'    } },
  { id: 2, style: { top: '-10px', left: '38%',  '--dur': '3.2s', '--delay': '0.7s'  } },
  { id: 3, style: { top: '-7px',  left: '65%',  '--dur': '2.8s', '--delay': '1.4s'  } },
  { id: 4, style: { top: '-11px', right: '14%', '--dur': '3.5s', '--delay': '0.3s'  } },
  { id: 5, style: { top: '22%',   left: '-7px', '--dur': '2.6s', '--delay': '1.1s'  } },
  { id: 6, style: { top: '55%',   left: '-8px', '--dur': '3.0s', '--delay': '2.0s'  } },
  { id: 7, style: { top: '30%',   right: '-7px','--dur': '2.2s', '--delay': '0.5s'  } },
  { id: 8, style: { top: '60%',   right: '-8px','--dur': '3.4s', '--delay': '1.8s'  } },
]
</script>
