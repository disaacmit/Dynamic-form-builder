import { ACCENT, LIGHT } from "../constants/questionTypes";
import { baseInputStyle } from "../styles/shared";

export default function QuestionBody({ q, active, upd, addOption, updateOption, removeOption }) {
  if (q.type === "short") return (
    <div style={{ ...baseInputStyle, color: "#aaa", borderBottomStyle: "dashed", cursor: "default" }}>
      Short answer text
    </div>
  );

  if (q.type === "long") return (
    <div style={{ ...baseInputStyle, color: "#aaa", borderBottomStyle: "dashed", cursor: "default", paddingBottom: 24 }}>
      Paragraph text
    </div>
  );

  if (q.type === "number") return (
    <div style={{ ...baseInputStyle, color: "#aaa", borderBottomStyle: "dashed", cursor: "default" }}>
      Number
    </div>
  );

  if (q.type === "date") return (
    <div style={{ ...baseInputStyle, color: "#aaa", borderBottomStyle: "dashed", cursor: "default" }}>
      Month / Day / Year
    </div>
  );

  if (q.type === "time") return (
    <div style={{ ...baseInputStyle, color: "#aaa", borderBottomStyle: "dashed", cursor: "default" }}>
      Hour : Minute
    </div>
  );

  if (q.type === "linear") return (
    <LinearScaleBody q={q} upd={upd} />
  );

  if (["multiple", "checkbox", "dropdown"].includes(q.type)) return (
    <OptionsBody
      q={q}
      active={active}
      addOption={addOption}
      updateOption={updateOption}
      removeOption={removeOption}
    />
  );

  return null;
}


function LinearScaleBody({ q, upd }) {
  const nums = Array.from(
    { length: q.linearMax - q.linearMin + 1 },
    (_, i) => q.linearMin + i
  );

  return (
    <div>
      <div style={{ display: "flex", gap: 12, marginBottom: 12, alignItems: "center" }}>
        <span style={{ fontSize: 13, color: "#777" }}>Min</span>
        <select
          value={q.linearMin}
          onChange={e => upd(q.id, { linearMin: +e.target.value })}
          style={{ border: "1.5px solid #ddd", borderRadius: 7, padding: "4px 8px", fontSize: 13 }}
        >
          {[0, 1].map(v => <option key={v} value={v}>{v}</option>)}
        </select>

        <span style={{ fontSize: 13, color: "#777" }}>Max</span>
        <select
          value={q.linearMax}
          onChange={e => upd(q.id, { linearMax: +e.target.value })}
          style={{ border: "1.5px solid #ddd", borderRadius: 7, padding: "4px 8px", fontSize: 13 }}
        >
          {[2, 3, 4, 5, 6, 7, 8, 9, 10].map(v => <option key={v} value={v}>{v}</option>)}
        </select>
      </div>

      <div style={{ display: "flex", gap: 16 }}>
        <LabelField
          label="Min label (optional)"
          value={q.linearMinLabel}
          onChange={v => upd(q.id, { linearMinLabel: v })}
          placeholder={String(q.linearMin)}
        />
        <LabelField
          label="Max label (optional)"
          value={q.linearMaxLabel}
          onChange={v => upd(q.id, { linearMaxLabel: v })}
          placeholder={String(q.linearMax)}
        />
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 14, alignItems: "center" }}>
        {q.linearMinLabel && <span style={{ fontSize: 12, color: "#888" }}>{q.linearMinLabel}</span>}
        {nums.map(n => (
          <div key={n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <div
              style={{
                width: 28, height: 28, borderRadius: "50%",
                border: `2px solid ${ACCENT}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, color: ACCENT,
              }}
            >
              {n}
            </div>
          </div>
        ))}
        {q.linearMaxLabel && <span style={{ fontSize: 12, color: "#888" }}>{q.linearMaxLabel}</span>}
      </div>
    </div>
  );
}

function LabelField({ label, value, onChange, placeholder }) {
  return (
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 12, color: "#aaa", marginBottom: 3 }}>{label}</div>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{ ...baseInputStyle, boxSizing: "border-box" }}
        placeholder={placeholder}
      />
    </div>
  );
}


function OptionsBody({ q, active, addOption, updateOption, removeOption }) {
  const isCheck = q.type === "checkbox";
  const isMult  = q.type === "multiple";

  return (
    <div>
      {q.options.map((opt, oi) => (
        <div key={oi} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          {isMult  && <div style={{ width: 18, height: 18, borderRadius: "50%", border: "2px solid #bbb", flexShrink: 0 }} />}
          {isCheck && <div style={{ width: 18, height: 18, borderRadius: 4,    border: "2px solid #bbb", flexShrink: 0 }} />}
          {q.type === "dropdown" && (
            <span style={{ color: "#aaa", fontSize: 13, minWidth: 22 }}>{oi + 1}.</span>
          )}

          <input
            value={opt}
            onChange={e => updateOption(q.id, oi, e.target.value)}
            style={{ ...baseInputStyle, flex: 1 }}
            placeholder={`Option ${oi + 1}`}
          />

          {active && q.options.length > 1 && (
            <button
              onClick={() => removeOption(q.id, oi)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#bbb", fontSize: 18, lineHeight: 1, padding: "0 4px" }}
            >
              
            </button>
          )}
        </div>
      ))}

      {active && (
        <button
          onClick={() => addOption(q.id)}
          style={{
            display: "flex", alignItems: "center", gap: 8,
            background: "none", border: "none",
            color: ACCENT, cursor: "pointer",
            fontSize: 14, fontWeight: 600,
            marginTop: 4, padding: "6px 0",
          }}
        >
          {isMult  && <div style={{ width: 18, height: 18, borderRadius: "50%", border: `2px dashed ${ACCENT}` }} />}
          {isCheck && <div style={{ width: 18, height: 18, borderRadius: 4,    border: `2px dashed ${ACCENT}` }} />}
          {q.type === "dropdown" && (
            <span style={{ color: ACCENT, minWidth: 22, fontSize: 13 }}>{q.options.length + 1}.</span>
          )}
        
        </button>
      )}
    </div>
  );
}