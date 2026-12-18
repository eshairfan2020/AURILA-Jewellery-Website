/** Tiny helper for conditional class names. */
export const cn = (...classes) => classes.filter(Boolean).join(' ')