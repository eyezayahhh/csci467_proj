<script setup>
/* 
    TODO : style associate page
    TODO : add list items (add/edit/remove)
    TODO : add secret nots (add/edit/remove)
    TODO : add discount implementation (% and between 0-100 for percentage; >0 for amount)
    TODO : send new quote to database with updated state (created or finalized)
*/

import { ref, computed, onMounted } from 'vue'
import { getCustomers } from '../apis/customers'
import { getUserName, getUserID } from '../authenticator'

import { getQuotesByAssociateID, addQuote } from '@/apis/quotes';
import QuoteCard from '@/cards/QuoteCard.vue';

// customer list
const loadingCustomers = ref(false);
const customers = ref([]);
const error = ref('');

// load customers on page loaded
async function loadCustomers() {
    loadingCustomers.value = true;
    customerSelectID.value = '';
    
    try {
        customers.value = await getCustomers();
        error.value = '' 
    } catch (err) { 
        error.value = err.message; 
    } finally {
        loadingCustomers.value = false;
    }
}


// new quote form
const customerSelectID = ref('')
const showNewQuoteOverlay = ref(false)
const selectedCustomer = computed(() =>
    customers.value.find(c => c.id === customerSelectID.value)
)

// new quote input data
const quoteContactEmail = ref('')   // required contact email 
const newListItems = ref([])    // list of list items
const newSecretNotes = ref([])  // list of secret quotes

const newQuoteSubtotal = computed(() => {
    if (newListItems.value.length == 0) return 0;

    return newListItems.value.reduce((sum, item) => sum + Number(item.value), 0)
})


const discount = ref(0);
const isPercentageDiscount = ref(true);

// TODO : format subtotal and total
const newQuoteTotal = computed(() => {
    if (isPercentageDiscount.value) { // percentage discount
        return newQuoteSubtotal * (1 - discount / 100)                
    } else { // amount discount
        return Math.max(0, newQuoteSubtotal - discount)
    }
})

function openNewQuoteOverlay() {
    if (customerSelectID.value == '') return false
    console.log(`${getUserName()} selected ${selectedCustomer?.name} (${customerSelectID.value})`)
    showNewQuoteOverlay.value = true;
}

function closeNewQuoteOverlay() { showNewQuoteOverlay.value = false; }

// current quotes & creating new quotes
const loadingQuotes = ref(false);
const customerByID = computed(() => new Map(customers.value.map(c => [c.id, c])))

function customerName(id) {
    return customerByID.value.get(id)?.name ?? 'Unknown Customer'
} 

const quotes = ref([]);
const sortedQuotes = computed(() => {
    const sortedQuotes = [...quotes.value].sort((a, b) => {
        const dateDiff = new Date(b.creation_date) - new Date(a.creation_date);
        return dateDiff || a.quote_id - b.quote_id;
    });
    return sortedQuotes
})

// TODO : load quotes with a 'created' state by associate with matching id
async function loadCurrentQuotes() {
    loadingQuotes.value = true

    try {
        quotes.value = await getQuotesByAssociateID(getUserID());
        error.value = '';



        customerSelectID.value = '';
    } catch (err) {
        error.value = err.message;
    } finally {
        loadingQuotes.value = false;
    }
}

onMounted(loadCustomers)
onMounted(loadCurrentQuotes)
</script>

<template>
    <main>
        <!-- CREATE A QUOTE -->
        <div class="create-quote">
            <!-- HEADER -->
            <div class="quotes-header">
                <h3>Create a New Quote:</h3>
            </div>
            <p v-if="error" class="error-text">{{ error }}</p>
            <p v-if="loadingCustomers" class="loading-text">Loading customers from legacy database...</p>
            
            <!-- SELECT A CUSTOMER -->
            <div class="select-customer" v-if="!loadingCustomers">
                    <div class="customer-row">
                        <label for="customer-select" style="padding-right: 8px;">Select a customer: </label><br>
                        <select id="customer-select" v-model="customerSelectID">
                            <option disabled value="">-- choose a customer --</option>
                            <option v-for="c in customers" :key="c.id" :value="c.id">
                                {{ c.name }}
                            </option>
                        </select>
                        <i style="margin-left:auto">{{ customers.length }} customers found</i>
                    </div>
                    <br>
                    <button type="button" class="primary-button" :disabled="!customerSelectID" @click="openNewQuoteOverlay" style="width:100%">New Quote</button>
                    <br>
                </div>
        </div>
        
        <br><hr />
        <!-- CURRENT QUOTES LIST -->
        <div class="current-quotes-list">
            <div class="quotes-header">
                <h3>Current Quotes:</h3>
            </div>
            <i>{{ quotes.length }} quotes found</i>
            <div class="quote-card" v-for="q in sortedQuotes" :key="q.quote_id" :value="q.quote_id">
                <p>[ {{ q.quote_id }} ] : <b>{{ customerName(q.customer_id) }}</b></p>            
                <div class="right-align">
                    <p>{{ q.total_amount }}</p>
                    <button type="button">Edit Quote</button>
                </div>
            </div>
        </div>
        <br>
        
        <QuoteCard v-model:open="showNewQuoteOverlay" :customers="customers" :customer="selectedCustomer" @saved="loadCurrentQuotes" />
    </main>
    
    
    
</template>

<style scoped>
.customer-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-height: 2rem;
}

.quotes-header {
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