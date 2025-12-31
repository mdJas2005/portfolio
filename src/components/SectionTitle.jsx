export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-10">
      <h2 className="text-3xl font-semibold tracking-wide">{title}</h2>
      {subtitle && (
        <p className="text-sm opacity-60 mt-2 max-w-xl">
          {subtitle}
        </p>
      )}
      <div className="w-16 h-[2px] bg-gold mt-4"></div>
    </div>
  );
}
