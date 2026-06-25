<script setup lang="ts">
import CreateTreeForm from '@/features/create-tree/ui/CreateTreeForm.vue';
import { useTreeStore } from '@/features/tree/model/treeStore';
import { computed } from 'vue';

const store = useTreeStore()
const tree = computed(() => store.tree)

</script>

<template>
    <div class="dashboard">
        <header class="dashboard-header">
            <h1>Добро пожаловать в Ancestree</h1>
            <p class="subtitle">Исследуйте историю вашей семьи</p>
        </header>
        <CreateTreeForm v-if="!tree"/>
        <div class="tree-info" v-else>
            <h2>{{ tree.name }}</h2>
            <p>{{ tree.originCountry }}</p>
            <p v-if="tree.progenitor">Родоначальник: {{ tree.progenitor }}</p>
            <button @click="store.clearTree()" style="margin-top: 1rem;">Сбросить</button>
        </div>
    </div>
</template>

<style scoped>
.dashboard {
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
}
.dashboard-header {
  text-align: center;
  margin-bottom: 2rem;
}
.subtitle {
  color: var(--color-text-secondary);
}
.tree-info {
  background: var(--color-bg-card);
  padding: 2rem;
  border-radius: var(--radius);
  box-shadow: var(--color-shadow);
  text-align: center;
}
</style>