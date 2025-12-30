function sanitizeText(value) {
  if (typeof value !== 'string') return '';
  let v = value.trim();
  v = v.replace(/[\x00-\x1F\x7F]/g, '');
  v = v.replace(/\s+/g, ' ');
  if (v.length > 100) v = v.slice(0, 100);
  return v;
}

function isValidName(value) {
  return /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{1,60}$/.test(value);
}

function sanitizeEmail(value) {
  if (typeof value !== 'string') return '';
  const v = value.trim().toLowerCase();
  return v.length > 254 ? v.slice(0, 254) : v;
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

module.exports = {
  sanitizeText,
  isValidName,
  sanitizeEmail,
  isValidEmail,
};
