<template>
  <div class="beam-stage" aria-hidden="true">
    <div class="beam-halo" :style="haloStyle" />
    <div class="beam-column" :style="columnStyle" />
    <div class="beam-core" :style="coreStyle" />
    <div class="beam-floor" :style="floorStyle" />
    <div class="beam-particles">
      <span
        v-for="s in sparks"
        :key="s.i"
        class="spark"
        :style="{
          left: `${s.left}%`,
          width: `${s.size}px`,
          height: `${s.size}px`,
          background: accent,
          boxShadow: `0 0 8px ${accent}`,
          animationDelay: `-${s.delay}s`,
          animationDuration: `${s.dur}s`,
        }"
      />
    </div>
    <span
      v-for="d in beamDots"
      :key="d.id"
      class="sparkle-dot"
      :style="{
        top: d.top,
        left: '50%',
        transform: 'translateX(-50%)',
        '--dur': d.dur,
        '--delay': d.delay,
      }"
    />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ accent: string }>()

const haloStyle = computed(() => ({
  opacity: 0.55,
  background: `radial-gradient(closest-side, ${props.accent}AA 0%, ${props.accent}30 30%, transparent 70%)`,
}))

const columnStyle = computed(() => ({
  opacity: 0.85,
  background: `linear-gradient(to bottom, transparent 0%, ${props.accent}00 8%, ${props.accent}55 30%, ${props.accent}AA 65%, ${props.accent}EE 92%, ${props.accent} 100%)`,
  width: '260px',
  filter: 'blur(24px)',
}))

const coreStyle = computed(() => ({
  opacity: 1,
  background: `linear-gradient(to bottom, transparent 0%, ${props.accent}33 15%, ${props.accent} 55%, #ffffff 100%)`,
  boxShadow: `0 0 24px ${props.accent}, 0 0 60px ${props.accent}AA, 0 0 120px ${props.accent}66`,
}))

const floorStyle = computed(() => ({
  opacity: 0.9,
  background: `radial-gradient(ellipse at center, ${props.accent} 0%, ${props.accent}88 25%, ${props.accent}22 55%, transparent 75%)`,
}))

const sparks = Array.from({ length: 28 }, (_, i) => ({
  i,
  left: 48 + Math.sin(i * 2.3) * 6,
  delay: (i * 0.31) % 6,
  dur: 4 + ((i * 7) % 50) / 10,
  size: 1 + (i % 4) * 0.6,
}))

const beamDots = [
  { id: 1,  top: '10%', dur: '2.6s', delay: '0s'    },
  { id: 2,  top: '18%', dur: '3.4s', delay: '0.9s'  },
  { id: 3,  top: '27%', dur: '2.1s', delay: '1.7s'  },
  { id: 4,  top: '36%', dur: '3.8s', delay: '0.4s'  },
  { id: 5,  top: '45%', dur: '2.9s', delay: '2.1s'  },
  { id: 6,  top: '54%', dur: '2.4s', delay: '1.2s'  },
  { id: 7,  top: '63%', dur: '3.1s', delay: '0.6s'  },
  { id: 8,  top: '72%', dur: '2.7s', delay: '1.9s'  },
  { id: 9,  top: '81%', dur: '3.6s', delay: '0.2s'  },
  { id: 10, top: '90%', dur: '2.3s', delay: '1.5s'  },
]
</script>
