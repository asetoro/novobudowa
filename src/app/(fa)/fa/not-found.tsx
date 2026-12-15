import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ minHeight: "60vh", display: "grid", placeItems: "center", padding: "120px 24px", textAlign: "center" }}>
      <title>صفحه پیدا نشد | ایستا</title>
      <meta name="robots" content="noindex, follow" />
      <div>
        <p style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", opacity: 0.6, marginBottom: 16 }}>۴۰۴</p>
        <h1 style={{ fontSize: "clamp(32px,5vw,64px)", fontWeight: 800, letterSpacing: 0, margin: 0, fontFamily: "var(--font-display-fa), serif" }}>صفحه پیدا نشد</h1>
        <Link href="/fa" style={{ display: "inline-block", marginTop: 28, fontSize: 12, letterSpacing: "0.08em", borderBottom: "1px solid currentColor", paddingBottom: 6 }}>
          بازگشت به خانه
        </Link>
      </div>
    </main>
  );
}
