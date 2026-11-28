<script setup>
import { ref, onMounted } from 'vue';
import { getQuotes, createQuote } from './api';
import NavBar from './components/NavBar.vue'

const quotes = ref([]);
const error = ref('');
const customer = ref('');
const total = ref('');

async function loadQuotes() {
  try {
    quotes.value = await getQuotes();
    error.value = '';
  } catch (err) {
    error.value = err.message;
  }
}

async function addQuote() {
  try {
    await createQuote({ customer: customer.value, total: Number(total.value) });
    customer.value = '';
    total.value = '';
    await loadQuotes();
  } catch (err) {
    error.value = err.message;
  }
}

onMounted(loadQuotes);
</script>

<template>
  <NavBar/>
  <h1>Quotes</h1>

  <p v-if="error" style="color: red">{{ error }}</p>

  <form @submit.prevent="addQuote">
    <input v-model="customer" placeholder="Customer" required />
    <input v-model="total" type="number" step="0.01" placeholder="Total" required />
    <button type="submit">Add quote</button>
  </form>

  <ul>
    <li v-for="q in quotes" :key="q.id">
      #{{ q.id }} {{ q.customer }}: ${{ q.total }}
    </li>
  </ul>
</template>