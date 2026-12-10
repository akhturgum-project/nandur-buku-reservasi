export const DEFAULT_LONG_HOLIDAY = {
  enabled: false,
  title: 'Big things are in the works!',
  message:
    "We’ve temporarily closed our doors to prepare something fresh, exciting, and built just for you. We can't wait to share what we've been working on. Check back with us by the end of January 2027"
}

export function normalizeLongHoliday(raw) {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_LONG_HOLIDAY }
  }
  return {
    enabled: Boolean(raw.enabled),
    title: typeof raw.title === 'string' && raw.title.trim() ? raw.title : DEFAULT_LONG_HOLIDAY.title,
    message: typeof raw.message === 'string' && raw.message.trim() ? raw.message : DEFAULT_LONG_HOLIDAY.message
  }
}
