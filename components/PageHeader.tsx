import Reveal from "./Reveal";

export default function PageHeader({
  eyebrow,
  title,
  crumb,
}: {
  eyebrow: string;
  title: string;
  crumb: string;
}) {
  return (
    <section className="relative pt-40 pb-20 md:pt-48 md:pb-28 container-px overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_rgba(201,168,118,0.12),_transparent_60%)]" />
      <Reveal>
        <p className="eyebrow mb-4">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h1 className="section-heading">{title}</h1>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="mt-6 text-cream/40 text-sm uppercase tracking-widest2">
          Home <span className="mx-2 text-sand">/</span> {crumb}
        </p>
      </Reveal>
    </section>
  );
}
