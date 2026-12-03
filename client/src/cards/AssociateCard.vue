<script setup>
import { ref, watch } from 'vue';

import OverlayCard from '@/components/OverlayCard.vue';
import { updateAssociate as saveAssociate } from '@/apis/associates';

const open = defineModel('open', { default: false });
const props = defineProps({ associate: Object });
const emit = defineEmits(['saved']);

const error = ref('')

const associateName = ref('')
const associateAddress = ref('')
const associateNewPassword = ref('')
const associateCommission = ref(0)

function closeOverlay() { open.value = false; }

function validateForm() {
    if (!associateName.value || !associateAddress.value || associateCommission.value == null)
        return 'Associate must have a name, address, and set commission.'

    return ''
}

function loadAssociateInfoForm(associate) {
    if (!associate) return

    associateName.value = associate.name
    associateAddress.value = associate.address
    associateCommission.value = associate.commission
    associateNewPassword.value = ''
}

watch(() => [open.value, props.associate], ([isOpen, associate]) => {
    if (isOpen) loadAssociateInfoForm(associate)
})

async function updateAssociate() {
    error.value = validateForm();
    if (error.value) return;
        
    try {
        await saveAssociate(props.associate.associate_id, {
            name: associateName.value,
            address: associateAddress.value,
            commission: associateCommission.value,
            password: associateNewPassword.value,
        })

        emit('saved')
        closeOverlay()
    } catch (err) {
        error.value = err.message
    } 
}

</script>

<template>
    <OverlayCard :open="open" @close="closeOverlay">
        <template #header>
            <h3>Editing Associate: <span style="font-style: italic">{{ props.associate?.name }}</span></h3>
        </template>
        <br>
        <div class="associate-info">
            <!-- ASSOCIATE NAME -->
            <label for="associate-name-admin">Name:</label>
            <input type="text" name="associate-name-admin" placeholder="Enter associate name" v-model="associateName" required><br>
            
            <!-- ASSOCIATE ADDRESS -->
            <label for="associate-address">Address:</label>
            <input type="text" name="associate-address" placeholder="Enter associate address" v-model="associateAddress" required><br>
            
            <!-- NEW PASSWORD -->
            <label for="new-password">New password:</label>
            <input type="password" name="new-password" placeholder="Enter new password" v-model="associateNewPassword"><br>
            
            <label for="associate-commission">Commission:</label>
            <input type="number" name="associate-commission" placeholder="Enter associate commission" v-model="associateCommission" required>

            <p class="error-text" v-if="error">ERROR: {{ error }}</p>
            <br v-else>
            <button id="create-button" class="primary-button" type="button" @click="updateAssociate">Update Associate</button>
        </div>
        

    </OverlayCard>
</template>

<style scoped>
.associate-info {
    display: flex;
    flex-direction: column;
    margin: auto;
    width: 50%;
}
</style>