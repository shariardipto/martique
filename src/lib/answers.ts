/** Short answers for the Contact page and the page for new sellers. They say the same as the terms, so change both together. */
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
    link: { href: "/terms#refunds", label: "Read the terms" },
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

export const sellerAnswers: Answer[] = [
  {
    question: "What does it cost?",
    answer: "Opening a shop is free, and there's no monthly fee. We take 10% when something sells, and nothing when it doesn't.",
  },
  {
    question: "Can I sell the same work somewhere else?",
    answer: "Yes. Your work stays yours, and you can sell it wherever you like.",
  },
  {
    question: "Which files can I upload?",
    answer: "ZIP, PDF, FIG, PSD, AI, SVG, PNG, PPTX and EPUB, up to 100 MB for each product. Put a bigger set of files in one ZIP.",
  },
  {
    question: "How do prices work?",
    answer: "You set the price in US dollars, and a discount if you like. Buyers in Bangladesh see it in taka.",
  },
  {
    question: "How do I get my money?",
    answer: "Your Earnings page counts your 90% of every paid order. Payouts aren't automatic yet.",
    link: { href: "/contact", label: "Ask us about it" },
  },
  {
    question: "What if you say no?",
    answer: "You'll see the reason right here. Change your plan and send it again, as often as you need.",
  },
];
