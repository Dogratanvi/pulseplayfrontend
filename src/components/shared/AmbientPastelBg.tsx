export function AmbientPastelBg({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 mx-auto h-[960px] max-w-[1620px] overflow-visible ${className}`}
    >
      {/* Top-left lavender radial glow */}
      <div
        className="absolute left-0 top-[-60px] h-[680px] w-[52%] min-w-[360px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(220,214,244,0.8) 0%, rgba(220,214,244,0.36) 45%, rgba(220,214,244,0) 75%)",
        }}
      />
      {/* Top-right peach radial glow */}
      <div
        className="absolute right-0 top-[20px] h-[680px] w-[50%] min-w-[360px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(249,220,196,0.75) 0%, rgba(249,220,196,0.34) 45%, rgba(249,220,196,0) 75%)",
        }}
      />
      {/* Bottom-center mint radial glow */}
      <div
        className="absolute left-1/2 top-[420px] h-[560px] w-[52%] min-w-[360px] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(207,232,218,0.6) 0%, rgba(207,232,218,0.27) 45%, rgba(207,232,218,0) 75%)",
        }}
      />
    </div>
  );
}

