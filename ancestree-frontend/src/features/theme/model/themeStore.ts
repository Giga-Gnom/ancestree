import { defineStore } from "pinia"
import { ref, watch } from "vue"

export type Theme = 'light' | 'dark'
export const useThemeStore = defineStore('theme', () => {
    const theme = ref<Theme>('light')

    const initTheme = () => {
        const saved = localStorage.getItem('theme') as Theme | null
        if (saved) {
            theme.value = saved
        } else if (window.matchMedia('(prefer-color-scheme: dark)').matches){
            theme.value = 'dark'
        } else {
            theme.value = 'light'
        }
    }

    const applyTheme = (newTheme: Theme) => {
        if (newTheme == 'dark'){
            document.documentElement.classList.add('dark-theme')
        } else {
            document.documentElement.classList.remove('dark-theme')
        }
    }

    const toggleTheme = () => {
        const newTheme = theme.value === 'light' ? 'dark' : 'light'
        theme.value = newTheme
        localStorage.setItem('theme', newTheme)
        applyTheme(newTheme)
    }

    watch(theme, (newValue) => {
        applyTheme(newValue)
        localStorage.setItem('theme', newValue)
    })

    initTheme()

    return {theme, toggleTheme, initTheme}
})