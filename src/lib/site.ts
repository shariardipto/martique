/** Shown in the footer and on the contact and legal pages. */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@martique.shop";
/** While payments run in test mode, the footer says so. Set to "false" at launch. */
export const TEST_MODE = process.env.NEXT_PUBLIC_TEST_MODE !== "false";
