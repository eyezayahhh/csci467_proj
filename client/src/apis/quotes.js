import { request, post } from "./api";

// TODO : !!! ORDERS ARE JUST QUOTES WITH A DIFFERENT STATE THAT RESTRICTS EDITABILITY !!!

// ===== FRONT-END API CALLS ===== //

export function getQuotes() {
  return request('/api/quotes');
}

export function getQuoteByID(id) {
    return request(`/api/quotes/${id}`);
}

export function getQuotesByAssociateID(associate_id) {
    return request(`/api/quotes/associate/${associate_id}`)
}

// add quote to database front-end api call
export function addQuote(quote) {
  return post('/api/quotes', quote)
}

// TODO : delete quote front-end api call
export function deleteQuote(id) {
    // TODO : front-end makes delete quote call; back-end deletes list items and notes with it
}

// TODO : update quote data front-end api call
export function updateQuote(quote_id, update_data) {}


// TODO : get quote list items for specified quote front-end api call
export function getListItems(quote_id) {}

// TODO : get quote list item from ID front-end api call
export function getListItemByID(quote_id, list_item_id) {}

// add list item front-end api call
export function addListItem(listItem) {
  return post('/api/quotes/list_items', listItem)
}

// TODO : remove quote list item front-end api call 
export function removeListItem(quote_id, list_item_id) {}

// TODO : update list item front-end api call
export function updateListItem(quote_id, list_item_id, update_data) {}


// TODO : get secret notes list for specified quote front-end api call 
export function getSecretNotes(quote_id) {}

// TODO : get secret note from ID front-end api call 
export function getSecretNoteByID(quote_id, secret_note_id) {}

// TODO : add secret note to specified quote front-end api call 
export function addSecretNote(quote_id) {}

// TODO : remove secret note from specified quote front-end api call 
export function removeSecretNote(quote_id, secret_note_id) {}

// TODO : update secret note from specified quote front-end api call
export function updateSecretNote(quote_id, secret_note_id, update_data) {}
