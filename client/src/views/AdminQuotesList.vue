<script setup>
// TODO : build admin quotes list page (edit/delete quotes)

import { ref, computed, onMounted } from 'vue';
import { getQuotes } from '@/apis/quotes';

import AdminQuoteCard from '@/cards/AdminQuoteCard.vue';


import { useCustomers } from '@/composables/customers';
const { customers, loadCustomers, customerName } = useCustomers()
onMounted(loadCustomers)

import { formatCurrency } from '@/composables/formatter';

const quotes = ref([]);
const loadingQuotes = ref(false);
const error = ref('');

async function loadQuotes() {
    loadingQuotes.value = true;

    try {
        quotes.value = await getQuotes();
        error.value = ''
    } catch (err) {
        error.value = err.message; 
    } finally {
        loadingQuotes.value = false;
    }
}

const showQuoteCard = ref(false);
const selectedQuote = ref(null);

function openAssociateCard(quote) {
    selectedQuote.value = quote
    showQuoteCard.value = true
}

onMounted(loadQuotes)

</script>

<template>
    <!-- HEADER -->
    <div class="header">
        <h3>All Quotes:</h3>
        <i v-if="loadingQuotes">Loading all quotes...</i>
        <i v-else>{{ quotes.length > 1 ? `${quotes.length} quotes` : `${quotes.length} quote` }} found</i>
    </div>

    <div class="quote-card" v-for="q in quotes" :key="q.id" :value="q.id">
        <p>[ {{ q.quote_id }} ] : <b>{{ customerName(q.customer_id) }}</b></p>
        <div class="right-align">
            <p>{{ formatCurrency(q.total_amount) }}</p>
            |
            <b>{{ q.status.toUpperCase() }}</b>
            <button @click="openAssociateCard(q)">View</button>
        </div>
    </div>

    <AdminQuoteCard v-model:open="showQuoteCard" :quote="selectedQuote" />
</template>

<style scoped>
.quote-card {
    display: flex;
    align-items: center;
    max-height: 8vh;
    gap: 1rem;

    background-color: #eee;
    border: 1px solid #ddd;
    padding: 8px;
    padding-left: 16px;
    padding-right: 16px;
}

.quote-card .right-align {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 1rem;
}

.quote-card p {
    margin: 0;
}

.create-associate {
    background-color: #eee;
    padding: 16px;
    align-items: center;
    display: flex;
    flex-direction: column;
}

.associate-info {
    width: 50%;
    background-color: #eee;
    display: flex;
    flex-direction: column;
}

.associate-info button {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 1rem;
}
</style>