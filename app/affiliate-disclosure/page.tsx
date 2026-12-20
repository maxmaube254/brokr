import LegalPage, { type LegalSection } from "@/components/shared/LegalPage";

const sections: LegalSection[] = [
  {
    heading: "How TradeEdge Makes Money",
    paragraphs: [
      "TradeEdge is a free website. We earn money through affiliate links. When you click a link on our site and then open a broker account or buy a prop firm challenge, the company may pay us a commission.",
      "You pay nothing extra for this. The price you pay the broker or prop firm is the same whether you use our link or go to their website directly.",
    ],
  },
  {
    heading: "Our Reviews Stay Independent",
    paragraphs: [
      "A commission never buys a higher rating or a better place in a list. We score every prop firm and broker with the same checklist: fees, rules, platform quality, payout terms and user feedback.",
      "We can add, change or remove a firm from our site at any time. If a firm does not pay a commission, it can still be in our lists. If a firm pays a commission, it can still get a low score or no listing.",
    ],
  },
  {
    heading: "Where You Will See Affiliate Links",
    bullets: [
      "Buttons such as “Get Funded” and “Visit Broker” on our lists, reviews and comparison tools.",
      "Links in some education articles and guides.",
      "All paid links point to an external company website. We mark them with rel=\"sponsored\" in the page code.",
    ],
  },
  {
    heading: "Risk Warning",
    paragraphs: [
      "Trading forex, futures, CFDs, stocks and crypto carries a high level of risk. You can lose some or all of your money. Prop firm challenges are paid evaluations, and most traders do not pass them. Past results do not promise future results.",
      "Nothing on TradeEdge is financial advice. We give general information only. Always do your own research and never risk money you cannot afford to lose.",
    ],
  },
];

export default function Page() {
  return <LegalPage title="Affiliate Disclosure" description="How TradeEdge earns money and how we keep our reviews independent." sections={sections} />;
}
