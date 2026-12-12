import { FaJava } from "react-icons/fa";
import { FiActivity, FiCode, FiCpu, FiGitBranch, FiLink, FiSliders, FiTerminal } from "react-icons/fi";
import {
  SiBitbucket, SiClickup, SiCplusplus, SiCss3, SiElectron, SiExpress, SiGit, SiGithub,
  SiHtml5, SiJavascript, SiLlvm, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiOpencv,
  SiPostgresql, SiPostman, SiPython, SiPytorch, SiReact, SiSpringboot, SiSqlite,
  SiTailwindcss, SiTensorflow, SiTypescript, SiVuedotjs,
} from "react-icons/si";
import type { IconType } from "react-icons";
import type { SkillsData } from "@/lib/portfolio";

const skillIcons: Record<string, IconType> = {
  FaJava, FiActivity, FiCpu, FiGitBranch, FiLink, FiSliders, FiTerminal,
  SiBitbucket, SiClickup, SiCplusplus, SiCss3, SiElectron, SiExpress, SiGit, SiGithub,
  SiHtml5, SiJavascript, SiLlvm, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiOpencv,
  SiPostgresql, SiPostman, SiPython, SiPytorch, SiReact, SiSpringboot, SiSqlite,
  SiTailwindcss, SiTensorflow, SiTypescript, SiVuedotjs,
};

export default function SkillsGrid({ categories, standalone = false }: SkillsData & { standalone?: boolean }) {
  const Heading = standalone ? "h2" : "h3";
  return (
    <div className="skills-grid">
      {categories.map(category => (
        <section className="skill-group" key={category.name}>
          <Heading>{category.name}</Heading>
          {category.note && <p className="muted">{category.note}</p>}
          <ul>
            {category.skills.map(skill => {
              const Icon = skillIcons[skill.icon ?? ""] ?? FiCode;
              return <li key={skill.name}><Icon aria-hidden="true" /> {skill.name}</li>;
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
