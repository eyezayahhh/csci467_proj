<script setup>
// TODO : build admin page (list associates, add/edit/remove associates)
import { ref, onMounted } from 'vue';
import { addAssociate, removeAssociate } from '@/apis/associates';

import AssociateCard from '@/cards/AssociateCard.vue';

import { formatCurrency } from '@/composables/formatter';

import { useAssociates } from '@/composables/associates';
const { associates, loading_associates, associates_error, loadAssociates } = useAssociates()
onMounted(loadAssociates)


// add new associate
const newAssociateName = ref('');
const newAssociatePassword = ref('');
const passwordConfirm = ref('');

const creatingAssociate = ref(false);

async function createAssociate() {
    // empty fields
    if (!newAssociateName.value || !newAssociatePassword.value || !passwordConfirm.value) {
        associates_error.value = 'A required field is empty.'
        return;
    }

    // password mismatch
    if (newAssociatePassword.value !== passwordConfirm.value) {
        associates_error.value = 'Passwords do not match.'
        return;
    }

    try {
        await addAssociate({
            name: newAssociateName.value,
            password: newAssociatePassword.value,
        })

        // reset input
        newAssociateName.value = ''
        newAssociatePassword.value = ''
        passwordConfirm.value = ''

        loadAssociates()
    } catch (err) { associates_error.value = err.message; }
}

// edit associate
const showQuoteCard = ref(false);
const selectedAssociate = ref(null);

function openAssociateCard(associate) {
    selectedAssociate.value = associate
    showQuoteCard.value = true
}

// delete associate
async function deleteAssociate(associate_id) {
    await removeAssociate(associate_id)
    loadAssociates()
}

</script>

<template>
    <!-- HEADER -->
    <div class="header">
        <h3>Our Sales Associates:</h3>
        <i v-if="loading_associates">Loading Associates...</i>
        <i v-else>{{ associates.length > 1 ? `${associates.length} associates` : `${associates.length} associate` }} found</i>
    </div>

    <!-- ASSOCIATE CARD -->
    <div class="associate-card" v-for="a in associates" :key="a.id" :value="a.id">
        <p>[ {{ a.associate_id }} ] : <b>{{ a.name }}</b></p>            
        <div class="right-align">
            <p>{{ formatCurrency(a.commission) }}</p>
            <button type="button" @click="openAssociateCard(a)">Edit</button>
            <button class="destructive-button" type="button" @click="deleteAssociate(a.associate_id)">Remove</button>
        </div>
    </div>

    <!-- NEW ASSOCAITE -->
    <br><hr>
    <div class="header">
        <h3>Add a new Associate:</h3>
    </div>
    <div class="create-associate">
        <div class="associate-info">
            <label for="associate-name">Name: </label>
            <input type="text" name="associate-name" v-model="newAssociateName" placeholder="Enter associate name"><br>
            <label for="associate-password">Password: </label>
            <input type="password" name="associate-password" v-model="newAssociatePassword" placeholder="Enter associate password"><br>
            <label for="confirm-password">Confirm Password: </label>
            <input type="password" name="confirm-password" v-model="passwordConfirm" placeholder="Confirm password">
        </div>
        <br v-if="!associates_error">
        <p v-if="associates_error" class="error-text" style="text-align: left;"> ERROR: {{ associates_error }}</p>
        <button type="button" class="primary-button" @click="createAssociate" :disabled="creatingAssociate" style="width:50%">Add Associate</button>
    </div>

    <AssociateCard v-model:open="showQuoteCard" :associate="selectedAssociate" @saved="loadAssociates" />
</template>

<style scoped>
.associate-card {
    display: flex;
    align-items: center;
    max-height: 8vh;
    gap: 1rem;

    background-color: #eee;
    padding: 8px;
    padding-left: 16px;
    padding-right: 16px;
}

.associate-card .right-align {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.associate-card p {
    margin: 0;
}

.create-associate {
    background-color: #eee;
    padding: 16px;
    align-items: center;
    display: flex;
    flex-direction: column;
}

.associate-info, .create-associate .error-text {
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