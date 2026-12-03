<script setup>
// TODO : build admin quotes list page (edit/delete quotes)

import { ref, computed, onMounted } from 'vue';
import { getQuotes } from '@/apis/quotes';

import { useCustomers } from '@/composables/customers';
const { customers, loadCustomers, customerName } = useCustomers()
onMounted(loadCustomers)

import { useAssociates } from '@/composables/associates';
const { associates, loadAssociates } = useAssociates()
onMounted(loadAssociates)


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
        <p>[ {{ q.quote_id }} ] : <b>{{ q.customer_id }}</b></p>            
    </div>

    <!-- ASSOCIATE CARD -->
    <div class="associate-card" v-for="a in associates" :key="a.id" :value="a.id">
        <p>[ {{ a.associate_id }} ] : <b>{{ a.name }}</b></p>            
        <div class="right-align">
            <p>{{ a.commission }}</p>
            <button type="button">Edit Associate</button>
        </div>
    </div>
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