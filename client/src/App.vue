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
.main-content {
  margin: auto;
  padding: 1rem;
  max-width: 960px;
  background-color: #f9f9f9;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  height: auto;
}

</style>