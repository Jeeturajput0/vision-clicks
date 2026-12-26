export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    question: "How much does a project cost?",
    answer:
      "MVPs typically start at ₹80k, web platforms at ₹1.5L and enterprise builds are scoped individually. After a free 30-minute discovery call you get a fixed quote with zero hidden costs.",
  },
  {
    question: "How long will my project take?",
    answer:
      "A landing page ships in 1–2 weeks, an MVP in 4–8 weeks and complex platforms in 3–6 months. We work in weekly sprints with live demos, so you see progress from week one.",
  },
  {
    question: "Do I own the code and designs?",
    answer:
      "100%. From day one, all code, designs, credentials and documentation belong to you — hosted in your own accounts. No lock-in, ever.",
  },
  {
    question: "Can you take over my existing project?",
    answer:
      "Yes. We start with a free code audit, flag risks and quick wins, then stabilise and extend your product. Most takeovers are productive within two weeks.",
  },
  {
    question: "Do you sign NDAs?",
    answer:
      "Absolutely. We're happy to sign your NDA before the very first call, and every engagement includes strict confidentiality by default.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Every build includes 30 days of free fixes. After that, our Care & Scale plans cover monitoring, updates and continuous improvement from ₹40k/month.",
  },
  {
    question: "What technologies do you work with?",
    answer:
      "We build with modern, production-ready stacks — Next.js, React, Node.js, TypeScript, MongoDB and PostgreSQL for web, plus Flutter and React Native for mobile. We always pick the simplest stack that fits your product.",
  },
  {
    question: "How do we communicate during the project?",
    answer:
      "You get a dedicated point of contact, a shared project board and weekly sprint demos. Daily updates happen over Slack, WhatsApp or email — whatever your team prefers.",
  },
  {
    question: "Can you help with SEO and digital marketing?",
    answer:
      "Yes. Every website ships with solid technical SEO foundations, and our growth team can handle content, Google Ads, social campaigns and analytics reporting.",
  },
  {
    question: "Do you offer maintenance and support plans?",
    answer:
      "Yes. After the included 30-day support window, our Care & Scale plans cover monitoring, security updates, backups and feature enhancements.",
  },
];
