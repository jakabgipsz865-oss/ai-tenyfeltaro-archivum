export default function HeroIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-[300px] w-full max-w-md rounded-sm border border-white/15 bg-white/5 p-5 sm:h-[340px]"
    >
      {/* Dossier tab */}
      <div className="absolute -top-3 left-6 rounded-t-sm bg-copper-600 px-4 py-1 font-mono-meta text-[10px] font-bold uppercase tracking-widest text-white">
        Ügyakta #04
      </div>

      <div className="mt-4 flex flex-col gap-2.5">
        {[
          { label: "Üzemeltetési szerződés", tone: "bg-white text-ink" },
          { label: "Testületi jegyzőkönyv", tone: "bg-white text-ink" },
          { label: "Belső ellenőrzési jelentés", tone: "bg-review-100 text-review-700" },
          { label: "Érintetti nyilatkozat", tone: "bg-copper-100 text-copper-700" },
        ].map((doc, i) => (
          <div
            key={doc.label}
            className={`flex items-center gap-3 rounded-sm border border-black/5 px-3 py-2.5 text-[11px] font-semibold shadow-sm ${doc.tone}`}
            style={{ marginLeft: i * 10 }}
          >
            <span className="font-mono-meta text-[9px] text-text-muted">
              {String(i + 1).padStart(2, "0")}
            </span>
            {doc.label}
          </div>
        ))}
      </div>

      <svg
        viewBox="0 0 340 90"
        className="mt-4 h-[70px] w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <line x1="20" y1="45" x2="320" y2="45" stroke="#f1e0c9" strokeWidth="2" />
        {[20, 120, 220, 320].map((x) => (
          <circle key={x} cx={x} cy={45} r={6} fill="#a15a25" />
        ))}
      </svg>
      <div className="flex justify-between font-mono-meta text-[9px] text-text-onink-muted">
        <span>2019</span>
        <span>2021</span>
        <span>2023</span>
        <span>2024</span>
      </div>

      <div className="absolute bottom-3 right-3 rounded-sm bg-maroon-700/90 px-2 py-1 text-[10px] font-semibold text-white">
        forrás → állítás → ellenőrzés
      </div>
    </div>
  );
}
