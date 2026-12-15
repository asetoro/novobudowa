import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ minHeight: "60vh", display: "grid", placeItems: "center", padding: "120px 24px", textAlign: "center" }}>
      <title>Page not found | ISTA</title>
      <meta name="robots" content="noindex, follow" />
      <div>
        <p style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.6, marginBottom: 16 }}>404</p>
        <h1 style={{ fontSize: "clamp(32px,5vw,64px)", fontWeight: 500, letterSpacing: "-0.03em", margin: 0 }}>Page not found</h1>
        <Link href="/" style={{ display: "inline-block", marginTop: 28, fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", borderBottom: "1px solid currentColor", paddingBottom: 6 }}>
          Back to home
        </Link>
      </div>
    </main>
  );
}
