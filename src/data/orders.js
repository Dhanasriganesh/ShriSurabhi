export const ORDER_STATUSES = [
  { id: 'pending', label: 'Pending', labelKn: 'ಬಾಕಿ' },
  { id: 'confirmed', label: 'Confirmed', labelKn: 'ದೃಢಪಡಿಸಲಾಗಿದೆ' },
  { id: 'packed', label: 'Packed', labelKn: 'ಪ್ಯಾಕ್ ಆಗಿದೆ' },
  { id: 'shipped', label: 'Shipped', labelKn: 'ಕಳುಹಿಸಲಾಗಿದೆ' },
  { id: 'delivered', label: 'Delivered', labelKn: 'ತಲುಪಿದೆ' },
  { id: 'cancelled', label: 'Cancelled', labelKn: 'ರದ್ದು' },
]

export function statusLabel(status) {
  return ORDER_STATUSES.find((item) => item.id === status)?.label || 'Pending'
}

export function statusLabelKn(status) {
  return ORDER_STATUSES.find((item) => item.id === status)?.labelKn || 'ಬಾಕಿ'
}
