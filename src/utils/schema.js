// Shared JSDoc typedefs (for editor intellisense)

/**
 * @typedef {Object} TranscriptSegment
 * @property {string} id
 * @property {('doctor'|'customer'|'other')} speaker
 * @property {string} text
 * @property {('positive'|'neutral'|'negative')} [sentiment]
 * @property {number} [startMs]
 * @property {boolean} [note]
 */

/**
 * @typedef {Object} Suggestion
 * @property {string} id
 * @property {string} text
 * @property {('open'|'binary'|'scale')} type
 * @property {number} [confidence]
 */

/**
 * @typedef {Object} Summary
 * @property {string|Object} summary
 */


