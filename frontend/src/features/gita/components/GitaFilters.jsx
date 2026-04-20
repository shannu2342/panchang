import { GITA_THEME_ORDER, labelForTheme } from "../data/chapterThemes";

export default function GitaFilters({
  searchQuery,
  onSearchChange,
  themeFilter,
  onThemeChange,
}) {
  return (
    <div
      className="rounded-2xl p-3"
      style={{
        background: "transparent",
        border: "2px solid rgba(255, 220, 150, 0.45)",
        boxShadow: "none",
      }}
    >
      <div className="grid gap-2">
        <input
          value={searchQuery}
          onChange={(event) => onSearchChange?.(event.target.value)}
          placeholder="Search by keyword, meaning, or verse number"
          className="rounded-xl px-3 py-2 text-sm outline-none"
          style={{
            background: "transparent",
            border: "2px solid rgba(255, 220, 150, 0.85)",
            color: "#fff5df",
            boxShadow: "none",
          }}
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onThemeChange?.("all")}
          className="rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-wide"
          style={{
            background: "transparent",
            border: "1px solid rgba(255, 220, 120, 0.22)",
            color: "#fff0c2",
          }}
        >
          All
        </button>
        {GITA_THEME_ORDER.map((theme) => (
          <button
            key={theme}
            type="button"
            onClick={() => onThemeChange?.(theme)}
            className="rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-wide"
            style={{
              background: themeFilter === theme ? "rgba(255, 214, 102, 0.12)" : "transparent",
              border: "1px solid rgba(255, 220, 120, 0.22)",
              color: "#fff0c2",
            }}
          >
            {labelForTheme(theme)}
          </button>
        ))}
      </div>
    </div>
  );
}
