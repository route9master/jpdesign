export default function SectionHead({ label, title, light = false, id }: { label: string; title: string; light?: boolean; id?: string }) {
  return (
    <div className="rv">
      <p className={`flex items-center gap-3 text-[14px] font-semibold ${light ? "text-accent" : "text-primary"}`}>
        {label}
        <span className="dim" />
      </p>
      <h2 id={id} className={`mt-4 text-[28px] md:text-[40px] font-bold leading-[1.3] tracking-[-0.02em] ${light ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
    </div>
  );
}
