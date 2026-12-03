import { ref, computed } from "vue";
import { getAssociates } from "@/apis/associates";

const associates = ref([])
const loading_associates = ref(false)
const associates_error = ref('')

export async function loadAssociates() {
    loading_associates.value = true

    try {
        associates.value = await getAssociates()
        associates_error.value = ''
    } catch (err) {
        associates_error.value = err.message
    } finally {
        loading_associates.value = false
    }
}

export function useAssociates() {
    return { associates, loading_associates, associates_error, loadAssociates }
}