export default function PageHeader({ title, desc }) {
  return (
    <section className="border-b-2 border-edge bg-panel/60">
      <div className="container-page py-10 sm:py-14">
        <h1 className="font-pixel text-xl leading-relaxed text-lime sm:text-3xl">{title}</h1>
        {desc && <p className="mt-4 max-w-prose text-base text-mist sm:text-lg">{desc}</p>}
      </div>
    </section>
  );
}
