import { ACCENT } from "../constants/questionTypes";

export const btnPrimary = {
  background: ACCENT,
  color: "#fff",
  border: "none",
  borderRadius: 8,
  padding: "9px 22px",
  cursor: "pointer",
  fontWeight: 600,
  fontSize: 14,
};

export const btnGhost = {
  background: "transparent",
  border: `1.5px solid ${ACCENT}`,
  color: ACCENT,
  borderRadius: 8,
  padding: "8px 20px",
  cursor: "pointer",
  fontWeight: 600,
  fontSize: 14,
};

export const baseInputStyle = {
  border: "none",
  borderBottom: "1.5px solid #e0e0e0",
  outline: "none",
  fontSize: 14,
  color: "#444",
  padding: "5px 0",
  background: "transparent",
  width: "100%",
};

export const previewInputStyle = {
  width: "100%",
  padding: "10px 14px",
  border: "1.5px solid #ddd",
  borderRadius: 8,
  fontSize: 14,
  outline: "none",
  boxSizing: "border-box",
  color: "#333",
  fontFamily: "inherit",
};