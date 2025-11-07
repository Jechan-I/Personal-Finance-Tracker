/**
 * Generates a simple unique ID.
 * @param {string} prefix - Optional prefix for the ID.
 * @returns {string} A unique ID string.
 */
export const generateId = (prefix = 'id') => {
  return `${prefix}_${Math.random().toString(36).substr(2, 9)}`
}