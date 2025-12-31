import ScrollReveal from "../components/ScrollReveal";

export default function Projects() {
  return (
    <section className="px-10 py-20 bg-[var(--card)]">
      <ScrollReveal>
        <h2 className="text-3xl mb-6">Projects</h2>
        <ul className="opacity-80">
          <li>IoT Monitoring System (ESP32)</li>
          <li>Cybersecurity Lab Exercises</li>
        </ul>
      </ScrollReveal>
    </section>
  );
}
