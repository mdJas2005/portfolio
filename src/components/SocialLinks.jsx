import { FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function SocialLinks() {
  return (
    <div className="fixed left-6 bottom-10 flex flex-col gap-4 z-40">
      <a
        href="https://www.linkedin.com/in/mohamed-jaseel-b36090310"
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 border border-gold rounded-full hover:bg-gold hover:text-black transition"
      >
        <FaLinkedin />
      </a>

      <a
        href="mailto:mohamedjaseel005@gmail.com"
        className="p-3 border border-gold rounded-full hover:bg-gold hover:text-black transition"
      >
        <FaEnvelope />
      </a>
    </div>
  );
}
