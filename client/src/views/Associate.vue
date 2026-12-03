<script setup>
import { ref, computed, onMounted } from 'vue';
import QuoteCard from '@/cards/QuoteCard.vue';

import { formatCurrency } from '@/composables/formatter';

import { useCustomers } from '@/composables/customers';
const { customers, loading_customers, customer_error, loadCustomers, customerName } = useCustomers()
onMounted(loadCustomers)

import { useQuotes } from '@/composables/quotes';
const { quotes, loading_quotes, quotes_error, loadQuotes, loadQuotesByAssociateID } = useQuotes()
onMounted(loadQuotesByAssociateID)

// select customer
const customerSelectID = ref('')
const showQuoteCard = ref(false)
const selectedCustomer = computed(() =>
    customers.value.find(c => c.id === customerSelectID.value)
)

const selectedQuote = ref(null);

function openNewQuoteOverlay() {
    // ...existing customer check
    selectedQuote.value = null      // create mode
    showQuoteCard.value = true
}

function openEditQuoteOverlay(quote) {
    selectedQuote.value = quote     // edit mode
    showQuoteCard.value = true
}

// sorted list of quoted by creation datetime
const sortedQuotes = computed(() => {
    const filteredQuotes = [...quotes.value].filter(quote => quote.status === 'created')

    const sortedQuotes = filteredQuotes.sort((a, b) => {
        const dateDiff = new Date(b.creation_date) - new Date(a.creation_date);
        return dateDiff || a.quote_id - b.quote_id;
    });
    return sortedQuotes
})
</script>

<template>
    <main>
        <!-- CREATE A QUOTE -->
        <div class="create-quote">
            <!-- HEADER -->
            <div class="header">
                <h3>Create a New Quote:</h3>
                <p v-if="loading_customers" class="loading-text">Loading customers from legacy database...</p>
                <p v-else-if="customer_error" class="error-text">{{ customer_error }}</p>
            </div>
            
            <!-- SELECT A CUSTOMER -->
            <div class="select-customer" v-if="!loading_customers">
                <div class="customer-row">
                    <label for="customer-select" style="padding-right: 8px;">Select a customer: </label><br>
                    <select id="customer-select" v-model="customerSelectID">
                        <option disabled value="">-- choose a customer --</option>
                        <option v-for="c in customers" :key="c.id" :value="c.id">
                            {{ c.name }}
                        </option>
                    </select>
                    <i style="margin-left:auto">{{ customers.length ? `${customers.length} customers` : `${customers.length} customer` }} found</i>
                </div>
                <br>
                <button type="button" class="primary-button" :disabled="!customerSelectID" @click="openNewQuoteOverlay" style="width:100%">New Quote</button>
                <br>
            </div>
        </div>
        
        <br><hr>
        <!-- CURRENT QUOTES LIST -->
        <div class="current-quotes-list">
            <div class="header">
                <h3>Current Quotes:</h3>
                <p v-if="loading_quotes" class="loading-text">Loading quotes...</p>
                <p class="error-text" v-else-if="quotes_error">{{ quotes_error }}</p>
                <i v-else>{{ sortedQuotes.length > 1 ? `${sortedQuotes.length} quotes` : `${sortedQuotes.length} quote` }} found</i>
            </div>
            <div class="quote-card" v-for="q in sortedQuotes" :key="q.quote_id" :value="q.quote_id">
                <p>[ {{ q.quote_id }} ] : <b>{{ customerName(q.customer_id) }}</b></p>            
                <div class="right-align">
                    <p>{{ formatCurrency(q.total_amount) }}</p>
                    <button type="button" @click="openEditQuoteOverlay(q)">Edit Quote</button>
                </div>
            </div>
        </div>
        <br>
        
        <QuoteCard v-model:open="showQuoteCard" :customer="selectedCustomer" :quote="selectedQuote" @saved="loadQuotesByAssociateID" />
    </main>
</template>

<style scoped>
.customer-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-height: 2rem;
}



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