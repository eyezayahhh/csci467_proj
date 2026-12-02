import { request, post } from "./api";

// TODO : !!! ORDERS ARE JUST QUOTES WITH A DIFFERENT STATE THAT RESTRICTS EDITABILITY !!!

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

// TODO : delete quote
export function deleteQuote(id) {
    // front-end makes delete quote call; back-end deletes list items and notes with it
}

// TODO : update quote data
export function updateQuote(quote_id, update_data) {}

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

// TODO : remove quote list item front-end api call 
export function removeListItem(quote_id, list_item_id) {}

// TODO : update list item front-end api call
export function updateListItem(quote_id, list_item_id, update_data) {}

// ===== SECRET NOTES ===== //

// TODO : get all secret notes
export function getSecretNotes() {} 

// TODO : get secret note from ID
export function getSecretNoteByID(secret_note_id) {}

// TODO : get secret notes list for quote by ID
export function getSecretNotesByQuoteID(quote_id) {}

// add secret note to specified quote front-end api call 
export function addSecretNote(secret_note) {
  return post('/api/quotes/secret_notes', secret_note)
}

// TODO : remove secret note by ID
export function removeSecretNote(secret_note_id) {}

// TODO : update secret note by ID
export function updateSecretNote(secret_note_id, update_data) {}
