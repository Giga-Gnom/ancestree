<script setup lang="ts">
import ThemeToggle from '@/features/theme/ui/ThemeToggle.vue';
import { RouterView } from 'vue-router';
</script>

<template>
  <div class="app">
    <header style="display: flex; justify-content: space-between; padding: 1rem; background: var(--color-bg-card); border-bottom: 1px solid var(--color-border);">
    <h1>Ancestree</h1>
    <ThemeToggle/>
    </header>
    <main>
      <RouterView/>
    </main>
  </div>
</template>

