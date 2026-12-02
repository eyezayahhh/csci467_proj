<script setup>
import NavBar from './components/NavBar.vue'
</script>

<template>
  <div class="app-shell">
    <NavBar />
    <div class="main-content">
      <router-view />
    </div>
  </div>

  <!-- <p v-if="error" style="color: red">{{ error }}</p>

  <form @submit.prevent="addQuote">
    <input v-model="customer" placeholder="Customer" required />
    <input v-model="total" type="number" step="0.01" placeholder="Total" required />
    <button type="submit">Add quote</button>
  </form>

  <ul>
    <li v-for="q in quotes" :key="q.id">
      #{{ q.id }} {{ q.customer }}: ${{ q.total }}
    </li>
  </ul> -->
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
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

</style>