<script setup>
import { ref, onMounted } from 'vue';
import { request } from './apis/api.js';

import NavBar from './components/NavBar.vue'

const loadingApp = ref(false);
const error = ref('');

async function checkAPIHealth() {
  loadingApp.value = true;

  try {
    await request('/api/health/');
    error.value = '';
  } catch (err) {
    error.value = err.message;
  } finally {
    loadingApp.value = false;
  }
}

onMounted(checkAPIHealth)
</script>

<template>
  <div class="app-shell" v-if="!loadingApp && !error">
    <NavBar />
    <div class="main-content">
      <router-view />
    </div>

    <footer>
      <ul>
        <li><a href="https://github.com/eyezayahhh/csci467_proj" target="_blank">Source</a></li>
        <li><a href="/associate">Associate</a></li>
        <li><a href="/admin">Admin</a></li>
        <li><a href="/hq/quotes">HQ</a></li>
      </ul>
    </footer>
    
  </div>
  <div class="app-error" v-if="error">
    <h3>An error has occured while loading application.</h3>
    <p class="error-text">{{ error }}</p>
  </div>
  <p v-if="loadingApp">Loading app...</p>
</template>

<style scoped>
.app-shell, .app-error {
  display: flex;
  flex-direction: column;
  min-height: 95vh;
}

.main-content, .app-error {
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  margin: 0 auto;   /* was "auto"; only horizontal centering is needed now */
  box-sizing: border-box;

  margin: auto;
  padding: 1rem;
  max-width: 850px;
  background-color: #f9f9f9;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.app-error {
  align-items: center;
}

footer ul {
  padding: 1rem;
  max-width: 850px;
  margin: 0 auto;

  list-style-type: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

footer ul li a {
  display: block;
  color: #777;
  padding: 32px 16px;
  text-decoration: none;
}

footer ul li a:hover {
  color: #333;
}

</style>