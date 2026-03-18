export default function Toggle({ checked, onChange, accent }) {
  return (
    <div
      onClick={() => onChange(!checked)}
      style={{
        width: 38,
        height: 21,
        borderRadius: 12,
        background: checked ? accent : "#ddd",
        cursor: "pointer",
        position: "relative",
        transition: "background .2s",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: 15,
          height: 15,
          borderRadius: "50%",
          background: "#fff",
          position: "absolute",
          top: 3,
          left: checked ? 20 : 3,
          transition: "left .2s",
          boxShadow: "0 1px 4px #0002",
        }}
      />
    </div>
  );
}