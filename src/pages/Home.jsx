import ScrollReveal from "../components/ScrollReveal";

export default function Home() {
  return (
    <section className="min-h-screen flex items-center justify-center px-8 pt-28">
      <ScrollReveal>
        <div className="grid md:grid-cols-2 gap-14 items-center max-w-6xl">

          {/* Profile Image */}
          <div className="flex justify-center md:justify-end">
            <img
              src="/images/profile.jpg"
              alt="Mohamed Jaseel"
              className="w-64 h-auto rounded-2xl border border-gold shadow-lg"
            />
          </div>

          {/* Text Content */}
          <div>
            <h1 className="text-4xl md:text-5xl font-semibold mb-4 tracking-wide">
              Mohamed Jaseel
            </h1>

            <h2 className="text-lg md:text-xl text-gold mb-6 tracking-wide">
              Cyber Security • Ethical Hacking • Linux • IoT
            </h2>

            <p className="text-base opacity-80 max-w-xl mb-8 leading-relaxed">
              Computer Science and Engineering student with a strong interest in
              Cyber Security, Ethical Hacking, Linux Administration, and IoT
              systems. Passionate about building secure, scalable, and reliable
              technology solutions.
            </p>

            {/* Buttons */}
            <div className="flex gap-4 flex-wrap">
              <a
                href="https://www.linkedin.com/in/mohamed-jaseel-b36090310"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-gold px-6 py-2 rounded hover:bg-gold hover:text-black transition"
              >
                LinkedIn
              </a>

              <a
                href="/Jaseel_Resume.pdf"
                download="Mohamed_Jaseel_Resume"
                className="border border-gold px-6 py-2 rounded hover:bg-gold hover:text-black transition"
              >
                Download Resume
              </a>
            </div>
          </div>

        </div>
      </ScrollReveal>
    </section>
  );
}
