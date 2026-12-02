<script setup>
// TODO : format and clamp item cost decimal and discount

import { ref, computed } from 'vue';
import { getUserID } from '../authenticator'
import { addListItem, addQuote, addSecretNote } from '@/apis/quotes';

import OverlayCard from '@/components/OverlayCard.vue';


const open = defineModel('open', { default: false });
const props = defineProps({ customers: [Object], customer: Object });
const emit = defineEmits(['saved']);

const error = ref('');

// new quote input data
const quoteContactEmail = ref('')   // required contact email 

const newQuoteSubtotal = computed(() => {
    if (newListItems.value.length == 0) return 0;

    return newListItems.value.reduce((sum, item) => sum + Number(item.value), 0)
})

const discount = ref(0);
const isPercentageDiscount = ref(true);

// TODO : format subtotal and total
const newQuoteTotal = computed(() => {
    if (isPercentageDiscount.value) { // percentage discount
        return newQuoteSubtotal.value * (1 - discount.value / 100)                
    } else { // amount discount
        return Math.max(0, newQuoteSubtotal.value - discount.value)
    }
})

function closeOverlay() {
    // reset inputs
    quoteContactEmail.value = ''
    newSecretNotes.value = []
    newListItems.value = []
    discount.value = 0
    isPercentageDiscount.value = true
    
    open.value = false 
}

const creatingQuote = ref(false);

async function createNewQuote() {
    error.value = ''

    // invalid email input
    if (!quoteContactEmail.value.trim()) { error.value = 'Contact email is required.'; return }

    // no list items in quote
    if (newListItems.value.length == 0) { error.value = 'No list items in quote.'; return }

    // invalid list item (no name or amount; unlocked)
    for (const item of newListItems.value) {
        if (!item.itemName?.trim()) { error.value = 'All list items must have an item name'; return }
        if (item.value === '' || item.value == null) { error.value = `"${item.itemName}" needs an amount`; return }
        if (item.locked === false) { error.value = 'All list items must be locked'; return }
    }

    // invalid secret note (no message or unlocked)
    for (const note of newSecretNotes.value) {
        if (!note.note?.trim()) { error.value = 'All listed secret notes must have a message.'; return }
        if (note.locked === false) { error.value = 'All listed secret notes must be locked.'; return}
    }

    creatingQuote.value = true;
    
    // setup quote itself
    const quote = {
        associate_id: getUserID(),
        customer_id: props.customer.id,
        contact_email: quoteContactEmail.value.trim(),
        total_amount: newQuoteTotal.value
    };

    try {
        let newQuote = await addQuote(quote);

        // setup list items
        const listItems = newListItems.value.map(i => ({
            item_name: i.itemName,
            item_cost: i.value,
            quote_id: newQuote.id,
        }))

        // add list items
        for (const item of listItems) { await addListItem(item) }

        // setup secret notes
        const secretNotes = newSecretNotes.value.map(i => ({
            quote_id: newQuote.id,
            note: i.note,
        }))

        for (const note of secretNotes) { await addSecretNote(note) }

        emit('saved')
        closeOverlay();
    } catch (err) {
        error.value = err.message;
    } finally {
        creatingQuote.value = false;
    }
}

// list items
const newListItems = ref([])    // list of list items
let nextItemTempID = 1 // temporary key for unsaved changes

// add empty list item to input list
async function createListItem() {
    newListItems.value.push({ tempId: nextItemTempID++, itemName: '', value: 0, locked: false})
}

async function removeListItem(tempId) {
    newListItems.value = newListItems.value.filter(i => i.tempId !== tempId)
}

// secret notes
const newSecretNotes = ref([])  // list of secret quotes
let nextNoteTempID = 1

// add empty secret note to input list
async function createSecretNote() {
    newSecretNotes.value.push({ tempId: nextNoteTempID++, note: '', locked: false })
}

async function removeSecretNote(tempId) {
    newSecretNotes.value = newSecretNotes.value.filter(i => i.tempId !== tempId)
}

</script>

<template>
    <OverlayCard :open="open" @close="closeOverlay">
        <template #header>
            <h3>New quote for <span style="font-style: italic">{{ customer?.name }}</span></h3>
        </template>
        

        <div class="customer-info">
            <p><span class="customer-info-header">Address:</span>
                <br>{{ customer?.street }}
                <br>{{ customer?.city }}</p>
            <i><span class="customer-info-header">Contact:</span>
                <br>{{ customer?.contact }}</i>
        </div>

        <hr /><br>

        <form @submit.prevent="">
            <label for="contact-email"><b>Email: </b></label><br>
            <input type="email" name="contact-email" v-model="quoteContactEmail" placeholder="Enter contact email" required style="width: 50%"><br><br>
            

            <!-- LIST ITEMS -->
            <div class="new-quote-container">
                <!-- HEADER -->
                <div class="new-quote-container-header">
                    <h4>List Items:</h4>
                    <button type="button" @click="createListItem">New</button>
                </div>
                <!-- LIST ITEM ROW -->
                <div class="list-item-row" v-for="item in newListItems" :key="item.tempId">
                    <input class="item-name" type="text" v-model="item.itemName" :disabled="item.locked" placeholder="    Item Name">
                    <label class="item-price">
                        <b>$</b>
                        <input type="number" v-model.number="item.value" min="0" step="0.01" :disabled="item.locked">
                    </label>
                    <div class="button-container">
                        <button type="button" @click="item.locked = !item.locked" style="width:12vh">
                            {{ item.locked ? 'Unlock' : 'Lock' }}
                        </button>
                        <button :disabled="item.locked" type="button" @click="removeListItem(item.tempId)">Remove</button>
                    </div>
                </div>
            </div>

            <!-- SECRET NOTES -->
            <div class="new-quote-container">
                <!-- HEADER -->
                <div class="new-quote-container-header">
                    <h4>Secret Notes:</h4>
                    <button type="button" @click="createSecretNote">New</button>
                </div> 
                <!-- SECRET NOTE ITEM ROW -->
                <div class="list-item-row" v-for="note in newSecretNotes" :key="note.tempId">
                    <input type="text" v-model="note.note" :disabled="note.locked" placeholder="    Message" style="flex:1">
                    <div class="button-container">
                        <button type="button" @click="note.locked = !note.locked" style="width:12vh">
                            {{ note.locked ? 'Unlock' : 'Lock' }}
                        </button>
                        <button :disabled="note.locked" type="button" @click="removeSecretNote(note.tempId)">Remove</button>
                    </div>
                </div>
            </div>

            <br><hr /><br>

            <div class="finalize-container">
                <div class="totals-container">
                    <label for="discount-input"><b>Discount: </b></label>
                    <input type="number" name="discount-input" v-model.number="discount"><br><br>
                    
                    <input type="radio" id="percentage-discount" v-model="isPercentageDiscount" value="true">
                    <label for="percentage-discount">Percentage</label><br>
                    
                    <input type="radio" id="amount-discount" v-model="isPercentageDiscount" value="false">
                    <label for="amount-discount">Amount</label><br>

                    <p>
                        <b>SUBTOTAL: </b> ${{ newQuoteSubtotal }}<br>
                        <b>TOTAL: </b>${{ newQuoteTotal }}
                    </p>
                
                </div>

                <div class="create-container">
                    <p class="error-text" v-if="error!=''">ERROR: {{ error }}</p>
                    <p><b>Create quote to be edited later:</b><br>Associate is able to make changes before submitting</p>
                    <button id="create-button" class="primary-button" type="button" @click="createNewQuote">Create Quote</button>
                </div>
            </div>
            
            <hr />

            <div class="submit-container">
                <p><b>Finalize quote and submit to headquarters:</b><br>Associate cannot make changes after submitting</p>
                <button id="submit-quote-button" class="primary-button" type="button" @click="">Submit New Quote</button>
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
}

#create-button {
    width: 100%;
}

#submit-quote-button {
    width: 100%;
}
</style>