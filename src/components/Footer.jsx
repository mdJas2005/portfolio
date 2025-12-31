export default function Footer() {
  return (
    <footer className="mt-20 border-t border-gold/20 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-10 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Left */}
        <p className="text-sm opacity-70">
          © {new Date().getFullYear()} Mohamed Jaseel. All rights reserved.
        </p>

        {/* Center */}
        <p className="text-sm tracking-wide opacity-60">
          Cyber Security • Ethical Hacking • Linux • IoT
        </p>

        {/* Right */}
        <div className="flex gap-6 text-sm">
          <a
            href="https://www.linkedin.com/in/mohamed-jaseel-b36090310"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold hover:opacity-80 transition"
          >
            LinkedIn
          </a>

          <a
            href="mailto:mohamedjaseel005@gmail.com"
            className="hover:opacity-80 transition"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
