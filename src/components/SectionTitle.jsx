export default function SectionTitle({ kicker, children }) {
  return (
    <div className="mb-8">
      {kicker && <p className="mb-2 text-xs font-bold uppercase tracking-widest text-cyan">{kicker}</p>}
      <h2 className="font-pixel text-lg leading-relaxed text-lime sm:text-2xl">{children}</h2>
    </div>
  );
}
