<script setup>
// TODO : build admin page (list associates, add/edit/remove associates)
import { ref, computed, onMounted } from 'vue';
import { getAssociates } from '@/apis/associates';

const error = ref('');

const associates = ref([]);
const loadingAssociates = ref(false);

async function loadAssociates() {
    loadingAssociates.value = true;

    try {
        associates.value = await getAssociates();
        error.value = ''
    } catch (err) {
        error.value = err.message; 
    } finally {
        loadingAssociates.value = false;
    }
}

// add new associate
const newAssociateName = ref('');
const newAssociatePassword = ref('');
const passwordConfirm = ref('');

async function addAssociate() {
    if (!newAssociateName.value || !newAssociatePassword.value || !passwordConfirm.value) {

    }

    
    try {

    } catch (err) { error.value = err.message; }

    loadAssociates()
}

onMounted(loadAssociates)
</script>

<template>
    <!-- HEADER -->
    <div class="header">
        <h3>Our Sales Associates:</h3>
        <i v-if="loadingAssociates">Loading Associates...</i>
        <i v-if="associates.length==0">No associates found.</i>
        <i v-else>{{ associates.length }} associates found</i>
    </div>

    <!-- ASSOCIATE CARD -->
    <div class="associate-card" v-for="a in associates" :key="a.id" :value="a.id">
        <p>[ {{ a.associate_id }} ] : <b>{{ a.name }}</b></p>            
        <div class="right-align">
            <p>{{ a.commission }}</p>
            <button type="button">Edit Associate</button>
        </div>
    </div>

    <!-- NEW ASSOCAITE -->
    <br><hr>
    <div class="header">
        <h3>Add a new Associate:</h3>
    </div>
    <form class="create-associate" @submit.reject="addAssociate">
        <div class="associate-info">
            <label for="associate-name">Name: </label>
            <input type="text" name="associate-name" v-model="newAssociateName" placeholder="Enter associate name"><br>
            <label for="associate-password">Password: </label>
            <input type="password" name="associate-password" v-model="newAssociatePassword" placeholder="Enter associate password"><br>
            <label for="confirm-password">Confirm Password: </label>
            <input type="password" name="confirm-password" v-model="passwordConfirm" placeholder="Confirm password"><br>
        </div>
        
        <button type="submit" class="primary-button" style="width:50%">Add Associate</button>
    </form>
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
    gap: 1rem;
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