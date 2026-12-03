import { ref, computed } from "vue";
import { getCustomers } from "@/apis/customers";

const customers = ref([])
const loading_customers = ref(false)
const customer_error = ref('')

export const customerByID = computed(() => new Map(customers.value.map(c => [c.id, c])))


export async function loadCustomers() {
    loading_customers.value = true

    try {
        customers.value = await getCustomers()
        customer_error.value = ''
    } catch (err) {
        customer_error.value = err.message
    } finally {
        loading_customers.value = false
    }
}

export function customerName(id) {
    return customerByID.value.get(id)?.name ?? 'Unknown Customer'
} 

export function useCustomers() {
  return { customers, loading_customers, customer_error, loadCustomers, customerByID, customerName}
}