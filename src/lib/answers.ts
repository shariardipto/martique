/** Short answers for the Contact page. They say the same as the terms, so change both together. */
export interface Answer {
  question: string;
  answer: string;
  link?: { href: string; label: string };
}

export const answers = {
  missing: {
    question: "I paid but can't see my file",
    answer: "Open Downloads in your dashboard. If the order still says pending after ten minutes, send us its number.",
    link: { href: "/dashboard", label: "Open my dashboard" },
  },
  broken: {
    question: "The file doesn't open",
    answer: "Check the file type and the software listed on the product page. If it still fails, we'll sort it out with the creator.",
  },
  refund: {
    question: "Can I get my money back?",
    answer: "Yes, if the file is broken or isn't what the page described. Write to us within 14 days, and we'll fix it or return your money.",
    link: { href: "/terms", label: "Read the terms" },
  },
  approval: {
    question: "How long does approval take?",
    answer: "We look at applications and new products by hand, usually within two working days.",
    link: { href: "/become-a-seller", label: "Open a shop" },
  },
  reviews: {
    question: "Which reviews do you remove?",
    answer: "Reviews that are abusive, off topic or paid for. Send us the link of the product, and say which review you mean.",
  },
} satisfies Record<string, Answer>;
