/* Logo: Krone mit Play-Symbol (2026-12-20). Das Symbol liegt in public/logo-mark.svg */
export function Logo() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-mark.svg" alt="" width={44} height={44} style={{ width: 44, height: 44 }} />
      <span className="font-display" style={{ display: "inline-grid", gap: 4, lineHeight: 1 }}>
        <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".2em", color: "#fff" }}>KAUFEN</span>{" "}
        <span className="text-gold-gradient" style={{ fontSize: 22, fontWeight: 800, letterSpacing: ".05em" }}>IPTV</span>
      </span>
    </>
  );
}
