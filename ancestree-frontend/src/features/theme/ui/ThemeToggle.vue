<template>
<button class="theme-toggle" @click="toggle" :title="isDark ? 'светлая тема' : 'темная тема'">
    <span>{{ isDark ? 'Темно' : 'Светло' }}</span>
</button>
</template>

<script setup lang="ts">
import { useThemeStore } from '@/features/theme/model/themeStore';
import { computed } from 'vue';

const store = useThemeStore()
const isDark = computed(() => store.theme === 'dark')

const toggle = () => store.toggleTheme()
</script>