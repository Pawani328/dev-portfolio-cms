import { connection } from "next/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { isReadOnlyContent } from "@/lib/json-db";
import { getSite } from "@/lib/public-portfolio";

export default async function PortfolioLayout({ children }: { children: React.ReactNode }) {
  if (!isReadOnlyContent()) await connection();

  const site = getSite();
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar name={site.name} resumePath={site.resumePath} />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer site={site} />
    </>
  );
}
