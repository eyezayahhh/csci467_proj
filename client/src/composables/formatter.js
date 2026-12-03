export const MAX_AMOUNT = 999999999.99

function clamp(value, min, max) {
    return Math.max(min, Math.min(value, max))
}

export function clampToMaxMoney(amount, max = MAX_AMOUNT) {
    return clamp(amount, 0, max)
}

export function roundToCents(amount) {
    return Math.round(amount * 100) / 100
}          

export function formatCurrency(amount) {
    return Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(amount))
}

export function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString()
}

export function clampDiscount(value, isPercentage, subtotal) {
    if (isPercentage) {
        return clamp(value, 0, 100)
    } else {
        return clamp(value, 0, subtotal)
    }
}