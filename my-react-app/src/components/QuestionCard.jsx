import { useState } from "react";
import { QUESTION_TYPES, ACCENT, LIGHT } from "../constants/questionTypes";
import QuestionBody from "./QuestionBody";
import Toggle from "./Toggle";
import IconBtn from "../IconBtn";

export default function QuestionCard({
  q, qi,
  active, onActivate,
  upd, addOption, updateOption, removeOption,
  onDuplicate, onDelete, onAddBelow,
  dragIdx, dragOver,
  onDragStart, onDragOver, onDrop, onDragEnd,
}) {
  const [showTypeMenu, setShowTypeMenu] = useState(false);
  const isDragTarget = dragOver === qi;

  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragOver={e => { e.preventDefault(); onDragOver(); }}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      onClick={e => { e.stopPropagation(); onActivate(); }}
      style={{
        background: "#fff",
        borderRadius: 16,
        padding: "22px 28px",
        marginBottom: 14,
        boxShadow: active ? "0 4px 24px #6c63ff28" : "0 2px 10px #6c63ff0a",
        borderLeft: active ? `4px solid ${ACCENT}` : "4px solid transparent",
        cursor: "grab",
        transition: "box-shadow .15s, border-left .15s",
        opacity: dragIdx === qi ? 0.45 : 1,
        outline: isDragTarget && dragIdx !== qi ? `2px dashed ${ACCENT}` : "none",
      }}
    >
      {/* Drag handle */}
      <div style={{ textAlign: "center", color: "#ccc", fontSize: 12, marginBottom: 6, letterSpacing: 4, userSelect: "none" }}>
        ⋮⋮
      </div>

      {/* Header row: title input + type selector */}
      <div style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 16 }}>
        <input
          value={q.title}
          onChange={e => upd(q.id, { title: e.target.value })}
          placeholder={`Question ${qi + 1}`}
          style={{
            flex: 1,
            border: "none",
            borderBottom: `2px solid ${active ? ACCENT : "#e0e0e0"}`,
            outline: "none",
            fontSize: 15,
            fontWeight: 600,
            color: "#222",
            padding: "4px 0",
            background: "transparent",
          }}
        />

        {/* Type selector */}
        <div style={{ position: "relative" }}>
          <button
            onClick={e => { e.stopPropagation(); setShowTypeMenu(v => !v); }}
            style={{
              display: "flex", alignItems: "center", gap: 6,
              border: "1.5px solid #ddd", borderRadius: 8,
              padding: "6px 12px", background: "#fafafa",
              cursor: "pointer", fontSize: 13, fontWeight: 600,
              color: "#444", whiteSpace: "nowrap",
            }}
          >
            <span>{QUESTION_TYPES.find(t => t.value === q.type)?.icon}</span>
            <span>{QUESTION_TYPES.find(t => t.value === q.type)?.label}</span>
            <span style={{ fontSize: 10, color: "#aaa" }}>▾</span>
          </button>

          {showTypeMenu && (
            <div
              onClick={e => e.stopPropagation()}
              style={{
                position: "absolute", right: 0, top: "110%",
                background: "#fff", borderRadius: 12,
                boxShadow: "0 8px 32px #0002",
                zIndex: 200, minWidth: 210,
                padding: 6, border: "1px solid #eee",
              }}
            >
              {QUESTION_TYPES.map(t => (
                <div
                  key={t.value}
                  onClick={() => { upd(q.id, { type: t.value }); setShowTypeMenu(false); }}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "9px 14px", borderRadius: 8, cursor: "pointer",
                    background: q.type === t.value ? LIGHT : "transparent",
                    color:      q.type === t.value ? ACCENT : "#333",
                    fontWeight: q.type === t.value ? 700 : 400,
                    fontSize: 14,
                  }}
                >
                  <span style={{ width: 18, textAlign: "center" }}>{t.icon}</span>
                  {t.label}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Body */}
      <QuestionBody
        q={q}
        active={active}
        upd={upd}
        addOption={addOption}
        updateOption={updateOption}
        removeOption={removeOption}
      />

      {/* Footer (only when active) */}
      {active && (
        <div style={{
          display: "flex", alignItems: "center",
          justifyContent: "flex-end", gap: 10,
          marginTop: 18, paddingTop: 14,
          borderTop: "1px solid #f0f0f0",
        }}>
          <label style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13, color: "#555", cursor: "pointer", marginRight: "auto" }}>
            <Toggle checked={q.required} onChange={v => upd(q.id, { required: v })} accent={ACCENT} />
            Required
          </label>

          <IconBtn title="Duplicate"           onClick={onDuplicate}>⧉</IconBtn>
          <IconBtn title="Add question below"  onClick={onAddBelow} accent={ACCENT}>＋</IconBtn>
          <IconBtn title="Delete"              onClick={onDelete} danger>🗑</IconBtn>
        </div>
      )}
    </div>
  );
}