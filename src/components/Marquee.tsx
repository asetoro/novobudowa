export default function Marquee({ text }: { text: string }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {Array.from({ length: 4 }).map((_, i) => (
          <span className="marquee__item" key={i}>
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
