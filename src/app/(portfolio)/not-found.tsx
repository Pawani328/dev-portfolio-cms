import { TextLink } from "@/components/PortfolioSections";

export default function PortfolioNotFound() {
  return (
    <div className="shell inner-page">
      <div className="page-heading"><h1>Page not found</h1></div>
      <TextLink href="/">Back to home</TextLink>
    </div>
  );
}
