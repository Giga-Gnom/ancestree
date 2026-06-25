import { defineStore } from "pinia"
import { ref } from "vue"

type Tree = {
    id: string,
    name: string,
    originCountry: string,
    progenitor?: string,
    createdAt: string
}

export const useTreeStore = defineStore('tree', () => {
    const tree = ref<Tree | null>(null)

    const loadTree = () => {
        const saved = localStorage.getItem('family-tree')
        if (saved) {
            try {
                tree.value = JSON.parse(saved)
            } catch {
                tree.value = null
            }
        }
    }

    const createTree = (data: Omit<Tree, 'id' | 'createdAt'>) => {
        const newTree: Tree = {
            id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
            createdAt: new Date().toISOString(),
            ...data
        }
        tree.value = newTree
        localStorage.setItem('family-tree', JSON.stringify(newTree))
        console.log(tree)
        return newTree
    }

    const clearTree = () => {
        tree.value = null
        localStorage.removeItem('family-tree')
    }

    loadTree()
    return {tree, createTree, clearTree}
})