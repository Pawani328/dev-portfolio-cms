import { FiDownload } from "react-icons/fi";

export default function ResumeLink({ href, className }: { href?: string; className: string }) {
  if (!href) return null;
  const local = href.startsWith("/");

  return (
    <a className={className} href={href} download={local || undefined} target={local ? undefined : "_blank"} rel={local ? undefined : "noreferrer"}>
      <FiDownload aria-hidden="true" />
      Download CV
    </a>
  );
}
