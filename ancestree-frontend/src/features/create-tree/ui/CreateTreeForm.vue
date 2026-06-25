<template>
    <div class="create-form">
        <h2>Создайте ваше семейное древо</h2>
        <form @submit.prevent="handleSubmit">
            <div class="form-group">
                <label>Название семьи</label>
                <input v-model="form.name" type="text" required placeholder="Романовы...">
            </div>
            <div class="form-group">
                <label>Страна происхождения</label>
                <input v-model="form.originCountry" type="text" required placeholder="Россия...">
            </div>
            <div class="form-group">
                <label>Родоначальник</label>
                <input v-model="form.progenitor" type="text" required placeholder="Иван Романов">
            </div>
            <button type="submit" :disabled="isLoading">Создать</button>
        </form>
    </div>
</template>

<script setup lang="ts">
import { useTreeStore } from '@/features/tree/model/treeStore';
import { ref } from 'vue';

const store = useTreeStore()
const isLoading = ref(false)
const form = ref({name: '', originCountry: '', progenitor: ''})

const handleSubmit = async () => {
    isLoading.value = true
    await new Promise(r => setTimeout(r, 1000)) //тут будет обращение к апихе
    store.createTree(form.value)
    isLoading.value = false
} 
</script>


<style>
.create-form{
    max-width: 400px;
    margin: 2rem auto;
    padding: 2rem;
    background: var(--color-bg-card);
    border-radius: var(--radius);
    box-shadow: var(--color-shadow);
}

.form-group{
    margin-bottom: 1rem;
} label {
    display: block;
    margin-bottom: 0.25rem;
    font-weight: 500;
}
input{
    width: 100%;
    padding: 0.5rem;
    border: 1px solid var(--color-border);
    border-radius: 4px;
    background: var(--color-bg);
    color: var(--color-text);
}

button{
    width: 100%;
    padding: 0.75rem;
    background: var(--color-primary);
    color: var(--color-primary-text);
    border: none;
    border-radius: 4px;
    font-weight: 600;
    cursor: pointer;
}

button:disabled { opacity: 0.5; }
</style>