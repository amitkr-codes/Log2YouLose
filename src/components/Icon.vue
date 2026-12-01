<script setup lang="ts">
import { ICONS, type IconName } from './icons'

defineProps<{ name: IconName }>()
</script>

<template>
  <!-- Decorative inline SVG. Size follows font-size and colour follows text colour. -->
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="none"
    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
    focusable="false" class="inline-block align-[-0.125em] shrink-0">
    <path v-for="d in ICONS[name]" :key="d" :d="d" />
  </svg>
</template>
