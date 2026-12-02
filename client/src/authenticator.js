// front-end login interface
import { ref, computed } from 'vue'
import { request } from './apis/api'

export const user = ref(null)
export const isLoggedIn = computed(() => user.value !== null)
export const isAdmin = ref(false)
export const isHQ = ref(false)

let loaded = false

export function getUserID() {
    if (user.value == null) return;
    return user.value?.id;
}

export function getUserName() {
    if (user.value == null) return;
    return user.value?.name;
}

export async function loadUser() {
    if (loaded) return;

    try {
        user.value = await request('/api/me')
    } catch (err) {
        user.value = null
        return err.message;
    } finally {
        loaded = true
    }
}

export async function login(username, password) {
    const response = await fetch('/api/login', {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ username, password })
    })

    if (!response.ok) { throw new Error('Invalid credentials.'); }

    user.value = await response.json();
}

export async function logout() {
    try {
        await request('/api/logout', { method: 'POST' })
    } catch (err) {
        console.error(err)
    } finally {
        user.value = null
        loaded = true
    }
}