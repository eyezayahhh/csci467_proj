import { request, post, del, put } from "./api";

// ===== QUOTES ===== //

// get all quotes
export function getQuotes() {
  return request('/api/quotes');
}

// get quote by ID
export function getQuoteByID(id) {
    return request(`/api/quotes/${id}`);
}

// get quote by associate ID
export function getQuotesByAssociateID(associate_id) {
    return request(`/api/quotes/associate/${associate_id}`)
}

// add quote
export function addQuote(quote) {
  return post('/api/quotes', quote)
}

// delete quote
export function deleteQuote(quote_id) {
  return del(`/api/quotes/${quote_id}`)
}

// update quote data
export function updateQuote(quote_id, update_data) {
  return put(`/api/quotes/${quote_id}`, update_data)
}

// process order
export function processOrder(quote_id, order_data) {
  return post(`/api/quotes/${quote_id}/process-order`, order_data)
}

// ===== LIST ITEMS ===== //

// get all list items
export function getListItems() {
  return request('/api/quotes/list_items')
}
// get list item by ID
export function getListItemByID(list_item_id) {
  return request(`/api/quotes/list_items/${list_item_id}`)
}

// get list items of quote by ID
export function getListItemsByQuoteID(quote_id) {
  return request(`/api/quotes/${quote_id}/list_items`)
}

// create a list item
export function addListItem(listItem) {
  return post('/api/quotes/list_items', listItem)
}

// list item front-end api call 
export function removeListItem(list_item_id) {
  return del(`/api/quotes/list_items/${list_item_id}`)
}

// ===== SECRET NOTES ===== //

// get all secret notes
export function getSecretNotes() {
  return request(`/api/quotes/secret_notes`)
} 

// get secret note from ID
export function getSecretNoteByID(secret_note_id) {
  return request(`/api/quotes/secret_notes/${secret_note_id}`)
}

// get secret notes list for quote by ID
export function getSecretNotesByQuoteID(quote_id) {
  return request(`/api/quotes/${quote_id}/secret_notes`)
}

// add secret note to specified quote front-end api call 
export function addSecretNote(secret_note) {
  return post('/api/quotes/secret_notes', secret_note)
}

// remove secret note by ID
export function removeSecretNote(secret_note_id) {
  return del(`/api/quotes/secret_notes/${secret_note_id}`)
}
