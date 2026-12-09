<script setup>
import { ref, computed, watch } from 'vue';
import { getUserID } from '../authenticator'
import { addListItem, addQuote, addSecretNote, getListItemsByQuoteID, getSecretNotesByQuoteID, processOrder, updateQuote } from '@/apis/quotes';

import { roundToCents, clampToMaxMoney, formatCurrency, clampDiscount, MAX_AMOUNT } from '@/composables/formatter';
import { customerByID } from '@/composables/customers';

import { useAssociates } from '@/composables/associates';
const { associateName } = useAssociates();

import OverlayCard from '@/components/OverlayCard.vue';

const open = defineModel('open', { default: false });
const props = defineProps({ customer: Object, quote: { type: Object, default: null } });
const isEditing = computed(() => props.quote !== null)
const isEditable = computed(() => !isEditing.value || props.quote.status === 'created')

const emit = defineEmits(['saved', 'processed']);
const error = ref('');

// input fields
const activeCustomer = computed(() => 
    customerByID.value.get(props.quote?.customer_id) ?? props.customer
)

const contactEmail = ref('')   // required contact email 
const listItems = ref([])    // list of list items
const secretNotes = ref([])  // list of secret quotes

const creatingQuote = ref(false);

// list items
let nextItemTempID = 1 // temporary key for unsaved changes

// add empty list item to input list
async function createListItem() {
    listItems.value.push({ tempId: nextItemTempID++, itemName: '', value: 0, locked: false})
}

async function removeListItem(tempId) {
    listItems.value = listItems.value.filter(i => i.tempId !== tempId)
}

// secret notes
let nextNoteTempID = 1

// add empty secret note to input list
async function createSecretNote() {
    secretNotes.value.push({ tempId: nextNoteTempID++, note: '', locked: false })
}

async function removeSecretNote(tempId) {
    secretNotes.value = secretNotes.value.filter(i => i.tempId !== tempId)
}

const subtotal = computed(() => {
    if (listItems.value.length == 0)
        if (props.quote?.total_amount) {
            return props.quote?.total_amount;
        } else { return 0; }

    return listItems.value.reduce((sum, item) => sum + Number(item.value), 0)
})

const discount = ref(0);
const isPercentageDiscount = ref(true);

const appliedDiscount = ref(0);
const appliedIsPercentage = ref(true);

watch(isPercentageDiscount, () => {
    discount.value = clampDiscount(discount.value, isPercentageDiscount.value, subtotal.value);
    if (!discount.value) discount.value = 0
});

const total = computed(() => {
    const sub = subtotal.value
    return appliedIsPercentage.value
        ? sub * (1 - appliedDiscount.value / 100)
        : Math.max(0, sub - appliedDiscount.value)
})

function applyDiscount() {
    discount.value = clampDiscount(discount.value, isPercentageDiscount.value, subtotal.value)
    appliedDiscount.value = discount.value
    appliedIsPercentage.value = isPercentageDiscount.value
}

function resetForm() {
    contactEmail.value = ''
    secretNotes.value = []
    listItems.value = []
    discount.value = 0
    appliedDiscount.value
    appliedIsPercentage.value = true
    isPercentageDiscount.value = true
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

function validateForm() {
    // invalid email input
    if (!contactEmail.value.trim())  return 'Contact email is required.' 

    // email exceeds 100 characters
    if (contactEmail.length > 100) return 'Email exceeds character limit.'

    // no list items in quote
    if (listItems.value.length == 0) return 'No list items in quote.'

    // invalid list item (no name or amount; unlocked)
    for (const item of listItems.value) {
        if (!item.itemName?.trim()) { return 'All list items must have an item name' }
        if (item.value === '' || item.value == null) { return `"${item.itemName}" needs an amount` }
        if (item.locked === false) { return 'All list items must be locked' }
    }

    // invalid secret note (no message or unlocked)
    for (const note of secretNotes.value) {
        if (!note.note?.trim()) { return 'All listed secret notes must have a message.' }
        if (note.locked === false) { return 'All listed secret notes must be locked.' }
    }

    if (total.value >= MAX_AMOUNT || subtotal.value > MAX_AMOUNT)
        return 'Total exceeds character limit.'

    return '';
}

function saveQuote() {
    if (isEditing.value) {
        updateExistingQuote()
    } else {
        createNewQuote()
    }
}

watch(() => [open.value, props.quote], ([isOpen, quote]) => {
    if (!isOpen) resetForm()
    else if (quote) loadQuoteIntoForm(quote)
})

function buildQuotePayload() {
    return {
        contact_email: contactEmail.value.trim(),
        total_amount: roundToCents(total.value),
        items: listItems.value.map(i => ({
            item_name: i.itemName.trim(),
            item_cost: i.value,
        })),
        notes: secretNotes.value.map(n => ({ note: n.note.trim() })),
    }
}

async function updateExistingQuote() {
    applyDiscount()
    error.value = validateForm()
    if (error.value) return

    creatingQuote.value = true
    try {
        await updateQuote(props.quote.quote_id, buildQuotePayload())
        emit('saved')
        
        closeOverlay()
    } catch (err) {
        error.value = err.message
    } finally {
        creatingQuote.value = false
    }
}

async function submitQuote() {
    applyDiscount()                      // make sure a typed discount is included in the total
    error.value = validateForm()
    if (error.value) return

    let nextState = 'submitted'
    if (props.quote?.status === 'submitted') nextState = 'sanctioned'
    
    // next state is finalization, proces order
    if (props.quote?.status === 'sanctioned') {
        try {
            const response = await processOrder(props.quote.quote_id)

            alert(`PO has been processed for ${response.processDay}.
                '${associateName(props.quote.associate_id)}' has earned a commission of $${response.commission}.`)

            emit('saved')
            closeOverlay()
        } catch (err) {
            error.value = err.message
        }

        return;
    }

    creatingQuote.value = true
    try {
        const payload = buildQuotePayload()   // capture before anything resets the form
        let quoteId

        if (isEditing.value) { // is editing a quote, update it
            quoteId = props.quote.quote_id

            const updated = await updateQuote(quoteId, {
                contact_email: payload.contact_email,
                total_amount: payload.total_amount,
                items: payload.items,
                notes: payload.notes,
                status: nextState,
            })

            emit('saved')
            closeOverlay()
        } else {
            const created = await addQuote({
                associate_id: getUserID(),
                customer_id: props.customer.id,
                contact_email: payload.contact_email,
                total_amount: payload.total_amount,
                status: nextState
            })
            quoteId = created.id
        }
    } catch (err) {
        error.value = err.message
    } finally {
        creatingQuote.value = false
    }
}

async function createNewQuote(status = 'created') {
    applyDiscount();
    error.value = validateForm();
    if (error.value) return;

    creatingQuote.value = true;
    
    try {
        const quote = await addQuote({
            associate_id: getUserID(),
            customer_id: props.customer.id,
            contact_email: contactEmail.value.trim(),
            total_amount: roundToCents(total.value),
            status: status
        });

        // setup list items
        const items = listItems.value.map(i => ({
            item_name: i.itemName,
            item_cost: i.value,
            quote_id: quote.id,
        }))

        // add list items
        for (const item of items) { await addListItem(item) }

        // setup secret notes
        const notes = secretNotes.value.map(i => ({
            quote_id: quote.id,
            note: i.note,
        }))

        // add secret notes
        for (const note of notes) { await addSecretNote(note) }

        emit('saved')
        closeOverlay();
    } catch (err) {
        error.value = err.message;
    } finally {
        creatingQuote.value = false;
    }
}
</script>

<template>
    <OverlayCard :open="open" @close="closeOverlay">
        <template #header>
            <h3 v-if="!isEditing">New quote for <span style="font-style: italic">{{ activeCustomer?.name }}</span></h3>
            <h3 v-else>Editing quote for <span style="font-style: italic">{{ activeCustomer?.name }}</span></h3>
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
            <input type="email" :disabled="quote?.status !== 'created' && (quote !== null)" name="contact-email" v-model="contactEmail" placeholder="Enter contact email" required style="width: 50%"><br><br>
            

            <!-- LIST ITEMS -->
            <div class="new-quote-container">
                <!-- HEADER -->
                <div class="new-quote-container-header">
                    <h4>List Items:</h4>
                    <button v-if="quote?.status!=='sanctioned'" type="button" @click="createListItem">New</button>
                </div>
                <!-- LIST ITEM ROW -->
                <div class="list-item-row" v-for="item in listItems" :key="item.tempId">
                    <input class="item-name" type="text" v-model="item.itemName" :disabled="item.locked" placeholder="    Item Name">
                    <label class="item-price">
                        <b>$</b>
                        <input type="number" v-model.number="item.value" min="0" step="0.01" @blur="item.value = clampToMaxMoney(item.value)" :disabled="item.locked">
                    </label>
                    <div class="button-container">
                        <button v-if="quote?.status!=='sanctioned'" type="button" @click="item.locked = !item.locked" style="width:12vh">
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
                    <button v-if="quote?.status!=='sanctioned'" type="button" @click="createSecretNote">New</button>
                </div> 
                <!-- SECRET NOTE ITEM ROW -->
                <div class="list-item-row" v-for="note in secretNotes" :key="note.tempId">
                    <input type="text" v-model="note.note" :disabled="note.locked" placeholder="    Message" style="flex:1">
                    <div class="button-container">
                        <button v-if="quote?.status!=='sanctioned'" type="button" @click="note.locked = !note.locked" style="width:12vh">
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
                    <input type="number" name="discount-input" @blur="discount = clampDiscount(discount, isPercentageDiscount, subtotal)" v-model.number="discount" min="0" step="0.01"><br>
                    <div style="display: flex; gap: 1rem; ">
                        <div>
                            <input type="radio" id="percentage-discount" v-model="isPercentageDiscount" :value="true">
                            <label for="percentage-discount">Percentage</label>
                        </div>
                        <div>
                            <input type="radio" id="amount-discount" v-model="isPercentageDiscount" :value="false">
                            <label for="amount-discount">Amount</label><br>
                        </div>
                    </div>
                    
                    <br><button type="button" @click="applyDiscount" style="width:100%">Apply</button>

                    <p>
                        <b>SUBTOTAL: </b> {{ formatCurrency(subtotal) }}<br>
                        <b>TOTAL: </b> {{ formatCurrency(total) }}
                    </p>
                
                </div>
                <div class="create-container">
                    <p class="error-text" v-if="error!=''">ERROR: {{ error }}</p>
                    <i v-if="quote == null">Associate is able to make changes before submitting</i>
                    <i v-else>Save changes to be submitted later.</i><br>
                    <button id="create-button" class="primary-button" type="button" @click="saveQuote" >
                        {{ quote == null ? "Create Quote" : "Save Changes" }}
                    </button>
                </div>
            </div>
            
            <hr />

            <div class="submit-container">
                <p><b>Finalize quote and submit to headquarters:</b><br>Associate cannot make changes after submitting</p>
                <button id="submit-quote-button" class="primary-button" type="button" @click="submitQuote()">
                    {{ quote?.status === 'submitted' ? "Sanction Quote" : quote?.status==='sanctioned' ? "Process PO" :"Submit New Quote" }}
                </button>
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