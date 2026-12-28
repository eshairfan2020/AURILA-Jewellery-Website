export const formatPrice = (value) =>
  value === 0 ? 'Free' : `PKR ${value.toLocaleString('en-US')}`

export const formatTime = (date = new Date()) =>
  date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })

export const createId = () =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
