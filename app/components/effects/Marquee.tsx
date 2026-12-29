/** Two rows of names sliding past in opposite directions. CSS only; it stops under the pointer. */
export default function Marquee({ rows, label }: { rows: string[][]; label: string }) {
  return (
    <div className="marquee space-y-4 overflow-hidden md:space-y-6">
      <p className="sr-only">{label}: {rows.flat().join(", ")}.</p>
      {rows.map((row, r) => (
        <div key={r} aria-hidden className="marquee-row" data-back={r % 2 ? "" : undefined}>
          {[0, 1].map((half) => (
            <div key={half} className="marquee-half">
              {[...row, ...row].map((name, i) => <span key={i} className="marquee-name">{name}</span>)}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
