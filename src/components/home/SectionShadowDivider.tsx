export function SectionShadowDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 w-full overflow-hidden bg-white"
    >
      <div className="mx-auto h-px max-w-[1440px] bg-gradient-to-r from-transparent via-black/[0.08] to-transparent" />
      <div className="pointer-events-none mx-auto h-7 max-w-[1280px] bg-[radial-gradient(ellipse_at_top,rgba(17,17,17,0.06)_0%,rgba(17,17,17,0)_72%)]" />
    </div>
  );
}

