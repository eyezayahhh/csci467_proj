<script setup>
// TODO : style login page
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login, user } from '@/authenticator'

const router = useRouter()
const name = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function handleLogin() {
    loading.value = true
    error.value = ''

    console.log(`name: ${name.value}; Password ${password.value}`)

    try {
        await login(name.value, password.value) // 'authenticator' module updates 'user' to this validated user if no exception occured
        
        router.push('/associate')
    } catch (err) {
        error.value = err.message
    } finally {
        loading.value = false
    }
}
</script>

<template >
    <div class="login-card">
        <h3>Associate Login</h3>
        <form @submit.prevent="handleLogin">
            <label for="login-name">Name: </label><br>
            <input name="login-name" v-model="name" type="text" placeholder="Name" required /><br><br>
            <label for="login-password">Password: </label><br>
            <input name="login-password" v-model="password" type="password" placeholder="Password" required /><br>
            <p class="error-text" v-if="error">{{ error }}</p>
            <i class="loading-text" v-if="loading">Logging in...</i>
            <br v-if="!error">
            <button type="submit" class="primary-button" :disabled="loading">Log in</button>
        </form>
    </div>
    <br>
</template>

<style scoped>


.login-card {
  margin: auto;                          /* centers the card in .main-content */
  padding: 32px;
  background-color: #fff;
  border-radius: 12px;
  border: 1px solid #eee;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

  display: flex;
  flex-direction: column;
  align-items: center;
}

.login-card input {
    width: 18rem;
}

.login-card button {
    width: 100%;
}
</style>