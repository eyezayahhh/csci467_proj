import { request } from './api'

// get list of legacy customers front-end api call 
export function getCustomers() { return request('/api/legacy/customers') }