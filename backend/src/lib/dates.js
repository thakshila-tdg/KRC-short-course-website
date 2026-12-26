// Dates in Sri Lankan time, so a payment made early in the morning, or a reference created
// just after midnight on 1 January, gets the right day and year wherever the server runs.
const format = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Colombo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
})

// For example "2027-01-05"
export function dateInSriLanka(date = new Date()) {
  const parts = Object.fromEntries(format.formatToParts(date).map((p) => [p.type, p.value]))
  return `${parts.year}-${parts.month}-${parts.day}`
}

export const yearInSriLanka = (date = new Date()) => dateInSriLanka(date).slice(0, 4)

// Short, stable display id built from the account id and the year the account was created
export function regIdFor(user) {
  const id = String(user._id || user.id)
  const n = parseInt(id.slice(-6), 16) % 100000
  const created = user.created_at ? new Date(user.created_at) : new Date()
  return `OUSL/${yearInSriLanka(created)}/SC-${String(n).padStart(5, '0')}`
}
