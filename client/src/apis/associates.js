import { request, post, put, del } from './api';

// get list of associates front-end api call 
export function getAssociates() { return request('/api/associates') }

// add associate front-end api call
export function addAssociate(associate) { return post('/api/associates', associate) }

// update associate data front-end api call
export function updateAssociate(associate_id, update_data) {
    return put(`/api/associates/${associate_id}`, update_data)
}

// remove associate front-end api call
export function removeAssociate(associate_id) {
    return del(`/api/associates/${associate_id}`)
}
