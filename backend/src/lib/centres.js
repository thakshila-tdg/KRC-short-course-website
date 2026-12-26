// The regional centres a student can choose.
// Keep the names the same as regionalCentres in frontend/src/data/site.js.
export const DEFAULT_CENTRE = 'Colombo Regional Centre (Nawala)'

export const CENTRES = [
  DEFAULT_CENTRE,
  'Kandy Regional Centre',
  'Matara Regional Centre',
  'Jaffna Regional Centre',
  'Anuradhapura Regional Centre',
  'Batticaloa Regional Centre',
  'Badulla Regional Centre',
  'Kurunegala Regional Centre',
  'Ratnapura Regional Centre'
]

// Returns the official name for a full name, a town ("Kandy") or the old value "Nawala (Colombo)";
// returns '' when the centre is not known.
export function normalizeCentre(value) {
  const v = typeof value === 'string' ? value.trim().toLowerCase() : ''
  if (!v) return ''
  if (v === 'nawala (colombo)' || v === 'nawala') return DEFAULT_CENTRE
  return CENTRES.find((c) => c.toLowerCase() === v || c.toLowerCase().split(' ')[0] === v) || ''
}

export const centreOf = (user) => normalizeCentre(user && user.centre) || DEFAULT_CENTRE
