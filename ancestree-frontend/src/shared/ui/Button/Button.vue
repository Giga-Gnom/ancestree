<template>
    <button class="app-button"
    :class="{
      [`app-button--${variant}`]: variant,
      [`app-button--${size}`]: size,
      'app-button--loading': loading
    }"
    :disabled="disabled || loading"
    :type="type"
    v-bind="$attrs"
    @click="handleClick"
    >
        <span v-if="loading" class="app-button__loader">Загрузка</span>
        <span class="app-button__content">
            <slot />
        </span>
    </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps({
    variant:{
        type:String,
        default: 'primary',
        validator: (v: string) => ['primary', 'secondary', 'outline', 'ghost'].includes(v)
    },

    size:{
        type:String,
        default: 'medium',
        validator: (v: string) => ['small', 'medium', 'large'].includes(v)
    },

    loading:{
        type: Boolean,
        default: false
    },

    disabled:{
        type: Boolean,
        default: false
    },

    type:{
        type: String as () => 'button' | 'submit' | 'reset',
        default: 'button'
    }
})

const emit = defineEmits<{
    (e: 'click', event: MouseEvent): void
}>()

const handleClick = (event: MouseEvent) => {
    if (props.loading || props.disabled){
        return
    }
    emit('click', event)
}
</script>

<style scoped>
.app-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-family: inherit;
  font-weight: 600;
  border: 2px solid var(--color-border);
  border-radius: var(--radius, 8px);
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
  user-select: none;
  white-space: nowrap;
}

.app-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.app-button--loading {
  cursor: wait;
}

.app-button--small {
  padding: 0.4rem 0.8rem;
  font-size: 0.875rem;
}

.app-button--medium {
  padding: 0.6rem 1.2rem;
  font-size: 1rem;
}

.app-button--large {
  padding: 0.8rem 1.6rem;
  font-size: 1.125rem;
}

.app-button--primary {
  background: var(--color-primary, #667eea);
  color: var(--color-primary-text, #ffffff);
}
.app-button--primary:hover:not(:disabled):not(.app-button--loading) {
  background: var(--color-primary-hover, #5a67d8);
}

.app-button--secondary {
  background: var(--color-bg-card, #ffffff);
  color: var(--color-text, #2d3748);
  border-color: var(--color-border, #e2e8f0);
}
.app-button--secondary:hover:not(:disabled):not(.app-button--loading) {
  background: var(--color-border, #e2e8f0);
}

.app-button--outline {
  background: transparent;
  color: var(--color-primary, #667eea);
  border-color: var(--color-primary, #667eea);
}
.app-button--outline:hover:not(:disabled):not(.app-button--loading) {
  background: var(--color-primary, #667eea);
  color: var(--color-primary-text, #ffffff);
}

.app-button--danger {
  background: #fc8181;
  color: #ffffff;
}
.app-button--danger:hover:not(:disabled):not(.app-button--loading) {
  background: #f56565;
}

.app-button--ghost {
  background: transparent;
  color: var(--color-text, #2d3748);
}
.app-button--ghost:hover:not(:disabled):not(.app-button--loading) {
  background: var(--color-bg-card, #f7fafc);
}

.app-button__loader {
  display: inline-block;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>