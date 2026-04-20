import SlokaPlayer from "./SlokaPlayer";

function DetailRow({ label, value }) {
  return (
    <div className="rounded-xl p-3" style={{ background: "transparent", border: "1.5px solid rgba(255, 183, 77, 0.4)" }}>
      <div className="text-[10px] font-black uppercase tracking-[0.16em]" style={{ color: "#f7d79a" }}>
        {label}
      </div>
      <div className="mt-1 text-sm" style={{ color: "#fff4da" }}>
        {value}
      </div>
    </div>
  );
}

export default function SlokaDetail({
  verse,
  chapter,
  language = "en",
  bookmarked = false,
  onBookmark,
}) {
  if (!verse) {
    return (
      <div className="rounded-2xl p-4 text-sm" style={{ background: "transparent", border: "1.5px solid rgba(255, 183, 77, 0.4)", color: "#ffe7b8" }}>
        Select a sloka to see details.
      </div>
    );
  }

  return (
    <div className="rounded-2xl p-4" style={{ background: "transparent", border: "1.5px solid rgba(255, 183, 77, 0.4)" }}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-[11px] font-black uppercase tracking-[0.2em]" style={{ color: "#f7d79a" }}>
            Bhagavad Gita {verse.chapter}.{verse.verse}
          </div>
          <h3 className="mt-1 text-lg font-black" style={{ color: "#fff6e1" }}>
            {chapter?.name || `Chapter ${verse.chapter}`}
          </h3>
          <p className="text-[11px]" style={{ color: "#f7d99c" }}>
            {chapter?.translation || chapter?.summary?.en || ""}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onBookmark?.(verse)}
          className="rounded-xl px-3 py-2 text-xs font-black uppercase tracking-wide"
          style={{
            background: "transparent",
            border: "1.5px solid rgba(255, 183, 77, 0.4)",
            color: "#fff0c2",
          }}
        >
          {bookmarked ? "Remove Bookmark" : "Bookmark"}
        </button>
      </div>

      <div className="mt-4">
        <SlokaPlayer verse={verse} language={language} />
      </div>

      <div className="mt-4 grid gap-2 md:grid-cols-3">
        <DetailRow label="Sanskrit" value={verse.slok} />
        <DetailRow label="Meaning" value={verse.meaning} />
      </div>
    </div>
  );
}
