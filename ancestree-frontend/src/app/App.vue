<script setup lang="ts">
import ThemeToggle from '@/features/theme/ui/ThemeToggle.vue';
</script>

<template>
  <div class="app">
    <header style="display: flex; justify-content: space-between; padding: 1rem; background: var(--color-bg-card); border-bottom: 1px solid var(--color-border);">
    <h1>Ancestree</h1>
    <ThemeToggle/>
    </header>
  </div>
</template>

