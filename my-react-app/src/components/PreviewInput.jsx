import { previewInputStyle } from "../styles/shared";

export default function PreviewInput({ q, value, onChange }) {
  if (q.type === "short") return (
    <input
      style={previewInputStyle}
      value={value || ""}
      onChange={e => onChange(e.target.value)}
      placeholder="Your answer"
    />
  );

  if (q.type === "long") return (
    <textarea
      style={{ ...previewInputStyle, minHeight: 90, resize: "vertical" }}
      value={value || ""}
      onChange={e => onChange(e.target.value)}
      placeholder="Your answer"
    />
  );

  if (q.type === "number") return (
    <input
      type="number"
      style={previewInputStyle}
      value={value || ""}
      onChange={e => onChange(e.target.value)}
      placeholder="Your answer"
    />
  );

  if (q.type === "date") return (
    <input
      type="date"
      style={previewInputStyle}
      value={value || ""}
      onChange={e => onChange(e.target.value)}
    />
  );

  if (q.type === "time") return (
    <input
      type="time"
      style={previewInputStyle}
      value={value || ""}
      onChange={e => onChange(e.target.value)}
    />
  );

  if (q.type === "multiple") return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {q.options.map((opt, oi) => (
        <label key={oi} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 14, color: "#333" }}>
          <input
            type="radio"
            name={q.id}
            checked={value === opt}
            onChange={() => onChange(opt)}
            style={{ accentColor: "#6c63ff" }}
          />
          {opt}
        </label>
      ))}
    </div>
  );

  if (q.type === "checkbox") {
    const vals = value || [];
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {q.options.map((opt, oi) => (
          <label key={oi} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 14, color: "#333" }}>
            <input
              type="checkbox"
              checked={vals.includes(opt)}
              onChange={e => {
                const next = e.target.checked
                  ? [...vals, opt]
                  : vals.filter(v => v !== opt);
                onChange(next);
              }}
              style={{ accentColor: "#6c63ff" }}
            />
            {opt}
          </label>
        ))}
      </div>
    );
  }

  if (q.type === "dropdown") return (
    <select
      style={{ ...previewInputStyle, cursor: "pointer" }}
      value={value || ""}
      onChange={e => onChange(e.target.value)}
    >
      <option value="">Choose...</option>
      {q.options.map((opt, oi) => (
        <option key={oi} value={opt}>{opt}</option>
      ))}
    </select>
  );

  if (q.type === "linear") {
    const nums = Array.from(
      { length: q.linearMax - q.linearMin + 1 },
      (_, i) => q.linearMin + i
    );
    return (
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        {q.linearMinLabel && (
          <span style={{ fontSize: 13, color: "#888" }}>{q.linearMinLabel}</span>
        )}
        {nums.map(n => (
          <label key={n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5, cursor: "pointer" }}>
            <input
              type="radio"
              name={q.id}
              checked={value === n}
              onChange={() => onChange(n)}
              style={{ accentColor: "#6c63ff" }}
            />
            <span style={{ fontSize: 13, color: value === n ? "#6c63ff" : "#555", fontWeight: value === n ? 700 : 400 }}>
              {n}
            </span>
          </label>
        ))}
        {q.linearMaxLabel && (
          <span style={{ fontSize: 13, color: "#888" }}>{q.linearMaxLabel}</span>
        )}
      </div>
    );
  }

  return null;
}