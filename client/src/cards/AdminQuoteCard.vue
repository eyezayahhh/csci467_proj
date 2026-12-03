<script setup>
import { ref, computed, watch } from 'vue';
import { getListItemsByQuoteID, getSecretNotesByQuoteID } from '@/apis/quotes';

import { clampToMaxMoney, formatCurrency, clampDiscount } from '@/composables/formatter';
import { customerByID, customerName } from '@/composables/customers';

import OverlayCard from '@/components/OverlayCard.vue';

const open = defineModel('open', { default: false });
const props = defineProps({ quote: { type: Object, default: null } });

const emit = defineEmits(['saved']);

// input fields
const activeCustomer = computed(() => 
    customerByID.value.get(props.quote?.customer_id)
)

const contactEmail = ref('')   // required contact email 
const listItems = ref([])    // list of list items
const secretNotes = ref([])  // list of secret quotes

let nextItemTempID = 1;
let nextNoteTempID = 1;

const total = computed(() => {
    if (listItems.value.length == 0) return 0;
    return listItems.value.reduce((sum, item) => sum + Number(item.value), 0)
})

function resetForm() {
    contactEmail.value = ''
    secretNotes.value = []
    listItems.value = []
}

function closeOverlay() {
    resetForm()
    open.value = false 
}

async function loadQuoteIntoForm(quote) {
    contactEmail.value = quote.email

    const items = await getListItemsByQuoteID(quote.quote_id)
    listItems.value = items.map(i => ({
        tempId: nextItemTempID++,
        itemName: i.item_name,
        value: Number(i.item_cost),
        locked: true,
    }))
    
    const notes = await getSecretNotesByQuoteID(quote.quote_id)
    secretNotes.value = notes.map(i => ({
        tempId: nextNoteTempID++,
        note: i.note,
        locked: true,
    }))
}

watch(() => [open.value, props.quote], ([isOpen, quote]) => {
    if (isOpen) loadQuoteIntoForm(quote)
})

</script>

<template>
    <OverlayCard :open="open" @close="closeOverlay">
        <template #header>
            <h3>Quote for <span style="font-style: italic">{{ activeCustomer?.name }}</span></h3>
        </template>
        

        <div class="customer-info">
            <p><span class="customer-info-header">Address:</span>
                <br>{{ activeCustomer?.street }}
                <br>{{ activeCustomer?.city }}</p>
            <i><span class="customer-info-header">Contact:</span>
                <br>{{ activeCustomer?.contact }}</i>
        </div>

        <hr /><br>

        <form @submit.prevent="">
            <label for="contact-email"><b>Email: </b></label><br>
            <input type="email" name="contact-email" v-model="contactEmail" disabled placeholder="Enter contact email" required style="width: 50%"><br><br>
            

            <!-- LIST ITEMS -->
            <div class="new-quote-container">
                <!-- HEADER -->
                <div class="new-quote-container-header">
                    <h4>List Items:</h4>
                </div>
                <!-- LIST ITEM ROW -->
                <div class="list-item-row" v-for="item in listItems" :key="item.tempId">
                    <input class="item-name" type="text" v-model="item.itemName" disabled placeholder="    Item Name">
                    <label class="item-price">
                        <b>$</b>
                        <input type="number" v-model.number="item.value" min="0" step="0.01" @blur="item.value = clampToMaxMoney(item.value)" :disabled="item.locked">
                    </label>
                </div>
            </div>

            <!-- SECRET NOTES -->
            <div class="new-quote-container">
                <!-- HEADER -->
                <div class="new-quote-container-header">
                    <h4>Secret Notes:</h4>
                </div> 
                <!-- SECRET NOTE ITEM ROW -->
                <div class="list-item-row" v-for="note in secretNotes" :key="note.tempId">
                    <input type="text" v-model="note.note" :disabled="note.locked" placeholder="    Message" style="flex:1">
                </div>
            </div>

            <br><hr />

            <div class="finalize-container">
                <div class="totals-container">
                    <p>
                        <b>TOTAL: </b> {{ formatCurrency(total) }}
                    </p>
                
                </div>
            </div>
        </form>
    </OverlayCard>
</template>

<style scoped>


.customer-info-header {
    font-weight: bold;
    font-style: italic;
}

.customer-info {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-left: 16px;
    padding-right: 16px;
    max-height: 12vh;
}

.new-quote-container-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-height: 2vh;
}

.new-quote-container {
    background-color: #eee;
    border-radius: 8px;
    padding: 16px;
    margin-top: 1rem;
}

.list-item-row {
    display: flex;
    align-items: center;
    gap: 12px;
    box-sizing: border-box;
    padding: 8px;
    margin-top: 8px;
    background-color: #ddd;
    border: 1px solid #bbb;
    border-radius: 6px;
}

.list-item-row input {
    box-sizing: border-box;
    min-width: 0;
    border: 1px solid #bbb;
    border-radius: 4px;
}

.item-name {
    flex: 1;
}

.item-price {
    display: flex;
    align-items: center;
    gap: 4px;
    flex: 0 0 auto;
}

.item-price input {
    width: 7rem;
}

.button-container {
    display: flex;
    gap: 6px;
    flex: 0 0 auto;
}

.list-item-row button {
    min-width: auto;
    padding: 0 10px;
    margin-left: 0;          /* gap handles spacing now */
}

.finalize-container {
    display: flex;
    align-items: end;
    justify-content: space-between;
    min-width: 50%;
}

.create-container {
    text-align: right;
    display: flex;
    flex-direction: column;
    width: 50%;
}

.totals-container {
    display: flex;
    flex-direction: column;
    width: 50%;
}

#create-button {
    width: 100%;
}

#submit-quote-button {
    width: 100%;
}
</style>