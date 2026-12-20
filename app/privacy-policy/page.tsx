import LegalPage, { type LegalSection } from "@/components/shared/LegalPage";

const sections: LegalSection[] = [
  {
    heading: "What We Collect",
    paragraphs: ["We only collect the details you give us by yourself:"],
    bullets: [
      "Your email address when you subscribe to our newsletter.",
      "Your name, email address and message when you use the contact form.",
      "Basic technical data that the hosting server records, such as your IP address and browser type, to keep the site safe and stable.",
    ],
  },
  {
    heading: "How We Use Your Data",
    paragraphs: ["We use your email address to send our newsletter with prop firm deals, new reviews and trading tips. You can unsubscribe at any time by replying to any email or by using the unsubscribe link in the email.", "We use contact form messages to answer your question or fix a problem."],
  },
  {
    heading: "What We Do Not Do",
    bullets: [
      "We do not sell or rent your personal data.",
      "We do not ask for your broker login details, passwords or payment card numbers.",
      "We do not share your details with third parties for their own marketing.",
    ],
  },
  {
    heading: "Affiliate Links and Other Websites",
    paragraphs: ["Pages on TradeEdge contain links to broker and prop firm websites. When you visit one of these websites, that company's own privacy policy applies. We are not responsible for their content or data practices."],
  },
  {
    heading: "Your Rights",
    paragraphs: ["You can ask us to see, correct or delete the personal data you gave us. Send your request from our Contact Us page and we will answer within a reasonable time."],
  },
];

export default function Page() {
  return <LegalPage title="Privacy Policy" description="What TradeEdge collects, how we use it and the choices you have." sections={sections} />;
}
