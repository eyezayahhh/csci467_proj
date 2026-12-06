<script setup>
import { ref, computed, onMounted, watch } from 'vue';

import AdminQuoteCard from '@/cards/AdminQuoteCard.vue';


import { useCustomers } from '@/composables/customers';
const { customers, loading_customers, customer_error, loadCustomers, customerName } = useCustomers()
onMounted(loadCustomers)

import { useAssociates } from '@/composables/associates';
const { associates, loading_associates, associates_error, loadAssociates } = useAssociates()
onMounted(loadAssociates)

import { useQuotes } from '@/composables/quotes';
const { quotes, loading_quotes, quotes_error, loadQuotes, loadQuotesByAssociateID } = useQuotes()
onMounted(loadQuotes)


import { formatCurrency } from '@/composables/formatter';

// view quote card
const showQuoteCard = ref(false);
const selectedQuote = ref(null);

function openQuoteCard(quote) {
    selectedQuote.value = quote
    showQuoteCard.value = true
}

const loadingText = computed(() => {
    if (loading_quotes.value) return 'Loading quotes...';
    if (loading_associates.value) return 'Loading associate data...';
    if (loading_customers.value) return 'Loading customer data...';
    return '';
})

const errorText = computed(() => {
    if (quotes_error.value !== '') return quotes_error;
    if (associates_error.value !== '') return associates_error;
    if (customer_error.value !== '') return customer_error;
    return ''
})

// filter/sort quotes
const startDate = ref(null);
const endDate = ref(null);
const associateFilter = ref('');
const quoteStatus = ref('');
const customerFilter = ref('');

function matchesFilters(quote) {
    if (quoteStatus.value && quote.status !== quoteStatus.value) return false;
    if (associateFilter.value && quote.associate_id !== associateFilter.value) return false;
    if (customerFilter.value && quote.customer_id !== customerFilter.value) return false;

    // dates
    const quoteDate = String(quote.creation_date).slice(0, 10);
    if (startDate.value && quoteDate < startDate.value) return false;
    if (endDate.value && quoteDate > endDate.value) return false;

    return true;
}

const sortedQuotes = computed(() => {
    return quotes.value
        .filter(matchesFilters)
        .sort((a, b) => {
            const dateDiff = new Date(b.creation_date) - new Date(a.creation_date);
            return dateDiff || a.quote_id - b.quote_id;
        });
});



</script>

<template>
    <!-- HEADER -->
    <div class="header">
        <h3>All Quotes:</h3>
        <i v-if="loadingText">{{ loadingText }}</i>
        <i v-else-if="errorText" class="error-text">{{ errorText }}</i>
        <i v-else>{{ quotes.length > 1 ? `${quotes.length} quotes` : `${quotes.length} quote` }} found</i>
    </div>

    <div class="filter-sort-container">
        <div class="date-container">
            <li>
                <label for="start-date">Date from: </label>
                <input type="date" name="start-date" v-model="startDate" :max="endDate">
            </li>
            <li>
                <label for="end-date">Date to: </label>
                <input type="date" name="end-date" v-model="endDate" :min="startDate">
            </li>
        </div>
        <div class="filter-conditions">
            <li>
                <label for="associate-select">Assocaite: </label>
                <select id="associate-select" v-model="associateFilter">
                    <option selected value="">All</option>
                    <option v-for="c in associates" :key="c.id" :value="c.id">{{ c.name }}</option>
                </select>
            </li>
            <li>
                <label for="quote-select">Quote Status: </label>
                <select id="quote-select" v-model="quoteStatus">
                    <option selected value="">All</option>
                    <option value="created">Created</option>
                    <option value="submitted">Submitted</option>
                    <option value="sanctioned">Sanctioned</option>
                    <option value="finalized">Finalized</option>
                </select>
            </li>
            <li>
                <label for="customer-select">Customer: </label>
                <select id="customer-select" v-model="customerFilter">
                    <option selected value="">All</option>
                    <option v-for="c in customers" :key="c.id" :value="c.id">{{ c.name }}</option>
                </select>
            </li>
        </div>
    </div>

    <br><hr><br>

    <div class="quote-card" v-for="q in sortedQuotes" :key="q.id" :value="q.id">
        <p>[ {{ q.quote_id }} ] : <b>{{ customerName(q.customer_id) }}</b></p>
        <div class="right-align">
            <p>{{ formatCurrency(q.total_amount) }}</p>
            |
            <b>{{ q.status.toUpperCase() }}</b>
            <button @click="openQuoteCard(q)">View</button>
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

.filter-sort-container {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin: 0 auto;
}

.filter-sort-container li {
    list-style-type: none;
}

.date-container {
    display: flex;
    gap: 1rem;
}

.filter-conditions {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.filter-conditions select {
    width: 10rem;
}


</style>