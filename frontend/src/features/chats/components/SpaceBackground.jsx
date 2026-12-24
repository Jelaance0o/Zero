const DASHBOARD_IMAGE =
  "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=2400&q=90";

const SpaceBackground = () => (
  <div
    className="pointer-events-none absolute inset-0 overflow-hidden bg-[#050507] bg-cover bg-center"
    style={{ backgroundImage: `url("${DASHBOARD_IMAGE}")` }}
    aria-hidden="true"
  >
    <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/10 to-black/30" />
    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/75" />
  </div>
);

export default SpaceBackground;
