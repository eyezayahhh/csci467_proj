<script setup>
// TODO : send finalized order to processor
import { ref, computed, onMounted } from 'vue';

import QuoteCard from '@/cards/QuoteCard.vue';

import { useCustomers } from '@/composables/customers';
const { customers, loading_customers, customer_error, loadCustomers, customerName } = useCustomers()
onMounted(loadCustomers)

import { formatCurrency, formatDate } from '@/composables/formatter';

import { useAssociates } from '@/composables/associates';
const { associateName, loadAssociates } = useAssociates()
onMounted(loadAssociates)

import { useQuotes } from '@/composables/quotes';
const { quotes, loading_quotes, quotes_error, loadQuotes, loadQuotesByAssociateID } = useQuotes()
onMounted(loadQuotes)

// sorted list of quoted by creation datetime
const sortedQuotes = computed(() => {
    const filteredQuotes = [...quotes.value].filter(quote => quote.status === 'sanctioned')

    const sortedQuotes = filteredQuotes.sort((a, b) => {
        const dateDiff = new Date(b.creation_date) - new Date(a.creation_date);
        return dateDiff || a.quote_id - b.quote_id;
    });
    return sortedQuotes
})

const showQuoteCard = ref(false);
const selectedQuote = ref(null);

function openQuoteCard(quote) {
    selectedQuote.value = quote
    showQuoteCard.value = true
}

</script>

<template>
    <div class="header">
        <h3>List of Sanctioned Quotes:</h3>
        <i style="margin-left:auto">{{ sortedQuotes.length ? `${sortedQuotes.length} sanctioned quotes` : `${sortedQuotes.length} sanctioned quotes` }} found</i>
    </div>

    <div v-if="sortedQuotes.length > 0" class="quote-card" v-for="q in sortedQuotes" :key="q.quote_id" :value="q.quote_id">
        <p>[ {{ q.quote_id }} ] : ( <i>{{ formatDate(q.creation_date) }}</i> : {{ associateName(q.associate_id) }} ) | <b>{{ customerName(q.customer_id) }}</b></p>            
        <div class="right-align">
            <p>{{ formatCurrency(q.total_amount) }}</p>
            <button type="button" @click="openQuoteCard(q)">Process Order</button>
        </div>
    </div>
    <hr>
    <QuoteCard v-model:open="showQuoteCard" :customer="null" :quote="selectedQuote" @saved="loadQuotes" />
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
</style>