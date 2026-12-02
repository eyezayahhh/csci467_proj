import { ref, computed } from "vue";
import { getQuotes, getQuotesByAssociateID } from "@/apis/quotes";
import { getUserID } from "@/authenticator";

const quotes = ref([])
const loading_quotes = ref(false)
const quotes_error = ref('')

export async function loadQuotes() {
    if (loading_quotes.value) return;
    loading_quotes.value = true

    try {
        quotes.value = await getQuotes()
        quotes_error.value = ''
    } catch (err) {
        quotes_error.value = err.message
    } finally {
        loading_quotes.value = false
    }
}

export async function loadQuotesByAssociateID() {
    if (loading_quotes.value) return;
    loading_quotes.value = true

    try {

        quotes.value = await getQuotesByAssociateID(getUserID())
        quotes_error.value = ''
    } catch (err) {
        quotes_error.value = err.message
    } finally {
        loading_quotes.value = false
    }
}

export function useQuotes() {
  return { quotes, loading_quotes, quotes_error, loadQuotes, loadQuotesByAssociateID }
}