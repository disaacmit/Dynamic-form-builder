import { ACCENT } from "../constants/questionTypes";
import { btnPrimary, btnGhost } from "../styles/shared";

export default function Navbar({ formTitle, setFormTitle, onPreview }) {
  return (
    <div
      style={{
        background: "#fff",
        borderBottom: "1px solid #e8e5ff",
        padding: "0 28px",
        display: "flex",
        alignItems: "center",
        gap: 16,
        height: 58,
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: "0 2px 8px #6c63ff0a",
      }}
    >
      <span style={{ fontSize: 22 }}> </span>

      <input
        value={formTitle}
        onChange={e => setFormTitle(e.target.value)}
        style={{
          flex: 1,
          border: "none",
          outline: "none",
          fontSize: 17,
          fontWeight: 700,
          color: "#222",
          background: "transparent",
          maxWidth: 360,
        }}
        placeholder="Form Title"
      />

      <div style={{ marginLeft: "auto", display: "flex", gap: 10 }}>
        <button style={btnGhost} onClick={onPreview}>
          
        </button>
        <button style={btnPrimary} onClick={onPreview}>
    
        </button>
      </div>
    </div>
  );
}