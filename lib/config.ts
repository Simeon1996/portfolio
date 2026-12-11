export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://simeonivanov.dev'

/**
 * Optional external booking page for the paid architecture review
 * (e.g. a scheduling link that takes payment). When unset, review buttons
 * open the contact form with the review pre-selected instead.
 */
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL ?? ''
