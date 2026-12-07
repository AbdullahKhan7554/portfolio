// ============================================================================
// FILL THESE IN. Until they are replaced, the footer hides the street line and
// the JSON-LD omits streetAddress / sameAs, so the placeholders never ship.
// ============================================================================
export const STREET_ADDRESS = '177 B Block, High Court Society Phase 2';
export const POSTAL_CODE = '54800';
export const GBP_MAPS_URL = 'https://maps.google.com/?cid=14380904702579974124';

export const HAS_STREET_ADDRESS = STREET_ADDRESS !== 'STREET_ADDRESS';
export const HAS_GBP_MAPS_URL = GBP_MAPS_URL !== 'GBP_MAPS_URL';

/** One-line display form, used by the footer and /contact. */
export const FULL_ADDRESS = `${STREET_ADDRESS}, Lahore ${POSTAL_CODE}`;
