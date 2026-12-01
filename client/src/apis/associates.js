import { request } from './api'

// get list of associates front-end api call 
export function getAssociates() { return request('/api/associates') }

// TODO : update associate data front-end api call 
export function updateAssociate(associate_id, update_data) {}

// TODO : add associate front-end api call
export function addAssociate(associate) {}

// TODO : remove associate front-end api call
export function removeAssociate(associate_id) {}