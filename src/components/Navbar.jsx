import { useState } from "react";

export default function Navbar() {
  const [light, setLight] = useState(false);

  const toggleTheme = () => {
    document.documentElement.classList.toggle("light");
    setLight(!light);
  };

  return (
    <nav className="fixed w-full z-50 px-8 py-4 flex justify-between border-b border-gold/20 bg-[var(--bg)]">
      <h1 className="text-xl font-semibold">Mohamed Jaseel</h1>

      <div className="flex gap-6 items-center">
        <a
          href="https://www.linkedin.com/in/mohamed-jaseel-b36090310"
          target="_blank"
          className="text-gold hover:opacity-80"
        >
          LinkedIn
        </a>

        <button
          onClick={toggleTheme}
          className="border px-3 py-1 border-gold rounded"
        >
          {light ? "Dark" : "Light"}
        </button>
      </div>
    </nav>
  );
}
