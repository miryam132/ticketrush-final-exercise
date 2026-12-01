function joinWaitlist(list, email) {
  const result = list.slice();
  if (typeof email !== 'string') return result;
  const normalized = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) return result;
  if (!result.some(function (item) {
    return typeof item === 'string' && item.trim().toLowerCase() === normalized;
  })) result.push(normalized);
  return result;
}

module.exports = { joinWaitlist };
