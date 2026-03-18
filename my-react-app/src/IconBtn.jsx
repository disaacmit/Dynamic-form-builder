export default function IconBtn({ children, onClick, title, accent, danger }) {
  return (
    <button
      title={title}
      onClick={onClick}
      style={{
        background: "none",
        border: "1.5px solid #eee",
        borderRadius: 8,
        padding: "5px 10px",
        cursor: "pointer",
        fontSize: 15,
        color: danger ? "#e53935" : accent || "#666",
        transition: "border-color .15s, background .15s",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = danger ? "#ffeaea" : "#f3f2ff";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = "none";
      }}
    >
      {children}
    </button>
  );
}