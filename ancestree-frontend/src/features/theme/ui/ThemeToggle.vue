<template>
<Button
class="theme-toggle"
variant="ghost"
size="small"
:title="isDark ? 'Светлая':'Темная'"
@click="toggle"
>
{{ isDark ? '🌙' : '☀️' }}
</Button>
</template>

<script setup lang="ts">
import { useThemeStore } from '@/features/theme/model/themeStore';
import Button from '@/shared/ui/Button/Button.vue';
import { computed } from 'vue';

const store = useThemeStore()
const isDark = computed(() => store.theme === 'dark')

const toggle = () => store.toggleTheme()
</script>

<style scoped>
.theme-toggle {
  display: inline-flex !important;
  width: auto !important;
  padding: 0.25rem 0.5rem;
  font-size: 1.25rem;
  border-radius: 4px;
  background: transparent !important;
  color: var(--color-text) !important;
}

.theme-toggle:hover:not(:disabled) {
  background: var(--color-border) !important; 
}
</style>