export function AmbientAtmosphere() {
  return (
    <>
      {/* Subtle fixed refractive light sources behind optical glass layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="ambient-orb-primary absolute -top-32 left-1/4 h-[32rem] w-[32rem] rounded-full" />
        <div className="ambient-orb-verified absolute top-1/3 right-0 h-[28rem] w-[28rem] rounded-full" />
        <div className="ambient-orb-primary absolute bottom-0 left-1/2 h-[26rem] w-[26rem] rounded-full opacity-75" />
      </div>

      {/* Tactile animated film grain overlay (compositor-only stepped shift) */}
      <div aria-hidden="true" className="ambient-grain-shell">
        <div className="ambient-grain-layer" />
      </div>
    </>
  );
}
