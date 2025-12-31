import { skills } from "../data/skills";
import ScrollReveal from "../components/ScrollReveal";
import SectionTitle from "../components/SectionTitle";

export default function Skills() {
  return (
    <section className="px-10 py-20 bg-[var(--card)]">
      <ScrollReveal>
        <SectionTitle
          title="Skills"
          subtitle="Core technical competencies and tools"
        />

        <ul className="grid md:grid-cols-3 gap-4 opacity-80">
          {skills.map((skill, i) => (
            <li key={i} className="border border-gold/20 p-3 rounded">
              {skill}
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </section>
  );
}
