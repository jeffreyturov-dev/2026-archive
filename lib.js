export function sortEntries(entries) {
  return [...entries].sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
}

export function filterEntries(entries, category = 'all', query = '') {
  const needle = query.trim().toLocaleLowerCase('en');
  return sortEntries(entries).filter((entry) => {
    const inCategory = category === 'all' || entry.category === category;
    if (!inCategory) return false;
    if (!needle) return true;
    const haystack = [entry.title, entry.subtitle, entry.description, entry.lesson, entry.month, ...entry.tags]
      .join(' ').toLocaleLowerCase('en');
    return haystack.includes(needle);
  });
}

export function entriesByMonth(entries) {
  const counts = new Map();
  for (const entry of entries) counts.set(entry.month, (counts.get(entry.month) || 0) + 1);
  const monthOrder = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return monthOrder.filter((month) => counts.has(month)).map((month) => ({ month, count: counts.get(month) }));
}

export function validateArchive(value) {
  const errors = [];
  if (!value || value.year !== 2026) errors.push('Archive year must be 2026.');
  if (!value?.owner) errors.push('Archive owner is required.');
  if (!Array.isArray(value?.entries) || value.entries.length === 0) errors.push('At least one entry is required.');
  const ids = new Set();
  for (const entry of value?.entries || []) {
    if (!entry.id || ids.has(entry.id)) errors.push(`Duplicate or missing id: ${entry.id || '(missing)'}.`);
    ids.add(entry.id);
    if (!/^2026-\d{2}-\d{2}$/.test(entry.date || '')) errors.push(`${entry.id}: invalid 2026 date.`);
    for (const field of ['title', 'subtitle', 'description', 'lesson', 'month', 'category', 'url']) {
      if (!entry[field]) errors.push(`${entry.id}: missing ${field}.`);
    }
    try {
      const url = new URL(entry.url);
      if (url.protocol !== 'https:') errors.push(`${entry.id}: source must use HTTPS.`);
    } catch { errors.push(`${entry.id}: invalid source URL.`); }
  }
  return errors;
}

export function formatDate(isoDate) {
  const date = new Date(`${isoDate}T12:00:00Z`);
  return new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', timeZone: 'UTC' }).format(date);
}
