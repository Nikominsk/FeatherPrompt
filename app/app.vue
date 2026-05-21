<template>
  <div class="page">
    <HeroSection :accent="ACCENT" />
    <WorkflowSection :accent="ACCENT" />
    <PrivacySection :accent="ACCENT" />
    <KeyboardSection :accent="ACCENT" />
    <PricingSection :accent="ACCENT" />
    <FooterSection :accent="ACCENT" />
  </div>
</template>

<script setup lang="ts">
const ACCENT = '#5AC8FF'

useHead({
  htmlAttrs: { lang: 'en' },
  title: 'FixPromptNotes — From messy review notes to clean AI prompts.',
  meta: [
    { name: 'description', content: 'A lightweight desktop app that turns rough code-review scribbles into structured prompts for Claude Code, Codex, Cursor & any AI coding assistant.' }
  ],
  style: [{ children: `:root { --accent: #5AC8FF; }` }]
})
</script>
