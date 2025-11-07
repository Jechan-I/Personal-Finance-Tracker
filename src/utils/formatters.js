/**
 * Formats a number as a currency string.
 * @param {number} amount - The amount to format.
 * @param {string} currency - The currency code (e.g., 'USD').
 * @param {string} locale - The locale (e.g., 'en-US').
 * @returns {string} A formatted currency string.
 */
export const formatCurrency = (
  amount,
  currency = 'USD',
  locale = 'en-US',
) => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
  }).format(amount)
}

/**
 * Formats a date string or Date object.
 * @param {string | Date} date - The date to format.
 * @param {object} options - Intl.DateTimeFormat options.
 * @param {string} locale - The locale.
 * @returns {string} A formatted date string.
 */
export const formatDate = (
  date,
  options = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  },
  locale = 'en-US',
) => {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  // Add time zone correction to avoid off-by-one day errors
  const correctedDate = new Date(dateObj.getTime() + dateObj.getTimezoneOffset() * 60000);
  return new Intl.DateTimeFormat(locale, options).format(correctedDate)
}

/**
 * Returns a date string in YYYY-MM-DD format for input[type="date"].
 * @param {Date} date - The Date object.
 * @returns {string}
 */
export const getISODate = (date = new Date()) => {
  return date.toISOString().split('T')[0];
}