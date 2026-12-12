import { ContactPanel } from "@/components/PortfolioSections";
import { getSite, pageMetadata } from "@/lib/public-portfolio";

export const metadata = pageMetadata("/contact", "Contact", "Connect with Pawani Gamage about graduate engineering opportunities.");

export default function ContactPage() {
  return <div className="shell inner-page"><ContactPanel site={getSite()} standalone /></div>;
}
