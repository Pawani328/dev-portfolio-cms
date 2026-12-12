"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiArrowLeft, FiBook, FiCode, FiFileText, FiHome, FiSettings, FiStar } from "react-icons/fi";
import { adminPath } from "@/lib/admin-path";

const sidebarItems = [
  { path: "", label: "Dashboard", icon: FiHome },
  { path: "/content", label: "Content", icon: FiFileText },
  { path: "/skills", label: "Skills", icon: FiCode },
  { path: "/projects", label: "Projects", icon: FiStar },
  { path: "/blog", label: "Writing", icon: FiBook },
  { path: "/settings", label: "Settings", icon: FiSettings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  return (
    <aside className="cms-sidebar">
      <Link className="cms-brand" href={adminPath}>Portfolio CMS</Link>
      <nav aria-label="CMS navigation">
        {sidebarItems.map(({ path, label, icon: Icon }) => (
          <Link href={`${adminPath}${path}`} key={label} aria-current={pathname === `${adminPath}${path}` || pathname === `/admin${path}` ? "page" : undefined}>
            <Icon aria-hidden="true" /> {label}
          </Link>
        ))}
      </nav>
      <Link className="text-link" href="/"><FiArrowLeft aria-hidden="true" /> Back to portfolio</Link>
    </aside>
  );
}
