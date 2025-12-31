import ScrollReveal from "../components/ScrollReveal";

export default function About() {
  return (
    <section className="px-10 py-20">
      <ScrollReveal>
        <h2 className="text-3xl mb-4">About Me</h2>
        <p className="max-w-3xl opacity-80">
          Motivated CSE student with strong interest in cybersecurity, Linux,
          networking, and IoT. Passionate about building secure and scalable
          systems.
        </p>
      </ScrollReveal>
    </section>
  );
}
