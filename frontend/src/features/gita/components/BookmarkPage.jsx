import { Link } from "react-router-dom";

export default function BookmarkPage({ bookmarks = [], onSelect, onRemove }) {
  return (
    <div className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255, 210, 120, 0.22)" }}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-black" style={{ color: "#fff6e1" }}>
            Bookmarked Slokas
          </h2>
          <p className="text-sm" style={{ color: "#f7d99c" }}>
            Saved locally in your browser.
          </p>
        </div>
        <Link
          to="/gita"
          className="rounded-xl px-3 py-2 text-xs font-black uppercase tracking-wide"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255, 220, 120, 0.24)",
            color: "#fff0c2",
          }}
        >
          Back to Gita
        </Link>
      </div>

      <div className="mt-4 grid gap-2">
        {bookmarks.length ? (
          bookmarks.map((verse) => (
            <div
              key={verse.id}
              className="rounded-xl p-3"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255, 220, 120, 0.18)" }}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <button type="button" onClick={() => onSelect?.(verse)} className="text-left">
                  <div className="text-xs font-black uppercase tracking-[0.16em]" style={{ color: "#f7d79a" }}>
                    Bhagavad Gita {verse.chapter}.{verse.verse}
                  </div>
                  <div className="mt-1 text-sm" style={{ color: "#fff4da" }}>
                    {verse.meaning}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onRemove?.(verse)}
                  className="rounded-lg px-3 py-1.5 text-[11px] font-black uppercase tracking-wide"
                  style={{
                    background: "transparent",
                    border: "1px solid rgba(255, 220, 120, 0.22)",
                    color: "#ffe8b8",
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-xl p-3 text-sm" style={{ color: "#ffe8b8" }}>
            No bookmarks yet. Save a sloka from the detail view.
          </div>
        )}
      </div>
    </div>
  );
}
