import { ACCENT } from "../constants/questionTypes";

export default function FormHeader({ formTitle, setFormTitle, formDesc, setFormDesc }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 16,
        padding: "28px 32px",
        marginBottom: 20,
        borderTop: `7px solid ${ACCENT}`,
        boxShadow: "0 4px 20px #6c63ff12",
      }}
    >
      <input
        value={formTitle}
        onChange={e => setFormTitle(e.target.value)}
        placeholder="Form Title"
        style={{
          width: "100%",
          border: "none",
          borderBottom: "2px solid #e0e0e0",
          outline: "none",
          fontSize: 26,
          fontWeight: 700,
          color: "#222",
          padding: "4px 0",
          marginBottom: 12,
          background: "transparent",
          boxSizing: "border-box",
        }}
        onFocus={e  => (e.target.style.borderBottomColor = ACCENT)}
        onBlur={e   => (e.target.style.borderBottomColor = "#e0e0e0")}
      />
      <input
        value={formDesc}
        onChange={e => setFormDesc(e.target.value)}
        placeholder="Form description (optional)"
        style={{
          width: "100%",
          border: "none",
          borderBottom: "1.5px solid #e0e0e0",
          outline: "none",
          fontSize: 15,
          color: "#555",
          padding: "4px 0",
          background: "transparent",
          boxSizing: "border-box",
        }}
        onFocus={e  => (e.target.style.borderBottomColor = ACCENT)}
        onBlur={e   => (e.target.style.borderBottomColor = "#e0e0e0")}
      />
    </div>
  );
}