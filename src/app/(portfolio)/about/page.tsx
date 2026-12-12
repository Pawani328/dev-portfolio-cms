import { AboutCopy, Education, SectionHeading } from "@/components/PortfolioSections";
import { readJson } from "@/lib/json-db";
import { pageMetadata } from "@/lib/public-portfolio";

export const metadata = pageMetadata("/about", "About", "Pawani Gamage’s background, education, and career interests.");

export default function AboutPage() {
  const about = readJson("about.json");
  return (
    <div className="shell inner-page">
      <div className="page-heading"><h1>{about.headline}</h1></div>
      <AboutCopy {...about} />
      <section className="inner-section" aria-labelledby="about-education-heading">
        <SectionHeading id="about-education-heading">Education & credentials</SectionHeading>
        <Education {...readJson("education.json")} />
      </section>
    </div>
  );
}
