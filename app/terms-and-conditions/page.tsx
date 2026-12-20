import LegalPage, { type LegalSection } from "@/components/shared/LegalPage";

const sections: LegalSection[] = [
  {
    heading: "Use of This Website",
    paragraphs: ["TradeEdge gives free information, comparisons and calculators for traders. By using this website, you agree to these terms. If you do not agree, please do not use the site."],
  },
  {
    heading: "Information, Not Advice",
    paragraphs: ["All content on TradeEdge is general information only. It is not financial, investment, tax or legal advice. We do not know your personal situation, your goals or your risk level. Always do your own research and speak to a licensed adviser if you need personal advice."],
  },
  {
    heading: "Trading Risk",
    paragraphs: ["Trading and prop firm challenges involve real risk. You can lose your money and pay fees with no return. Most traders who pay for a challenge do not pass it. Only use money you can afford to lose."],
  },
  {
    heading: "Affiliate Links",
    paragraphs: ["Some links on this site are affiliate links. See our Affiliate Disclosure page for details. We may earn a commission when you open an account or buy a challenge through these links."],
  },
  {
    heading: "Accuracy",
    paragraphs: ["Rules, fees and payout terms change often. We check our data with care, but we cannot promise that every number on the site is current or correct. Always confirm the latest terms on the official broker or prop firm website before you pay."],
  },
  {
    heading: "Limitation of Liability",
    paragraphs: ["TradeEdge is not responsible for losses or damages that come from using this website or from any trading decision you make. We are also not responsible for the content, rules or actions of any broker or prop firm that we review or link to."],
  },
  {
    heading: "Changes",
    paragraphs: ["We can update these terms at any time. The date at the top of this page shows the latest change. Please check this page again from time to time."],
  },
];

export default function Page() {
  return <LegalPage title="Terms & Conditions" description="The rules for using TradeEdge, our calculators and our reviews." sections={sections} />;
}
