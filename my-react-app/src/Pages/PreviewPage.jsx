import { useState } from "react";
import PreviewInput from "../components/PreviewInput";
import { ACCENT } from "../constants/questionTypes";
import { btnPrimary, btnGhost } from "../styles/shared";

export default function PreviewPage({ formTitle, formDesc, questions, onBack }) {
  const [responses, setResponses] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    const missing = questions.filter(
      q => q.required && !responses[q.id] && responses[q.id] !== 0
    );
    if (missing.length) {
      alert("Please answer all required questions.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f0eeff", padding: "32px 16px", fontFamily: "Inter,sans-serif" }}>
      <div style={{ maxWidth: 680, margin: "0 auto" }}>

        { }
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <span style={{ fontWeight: 700, fontSize: 15, color: "#555" }}>👁 Preview Mode</span>
          <button style={btnGhost} onClick={onBack}>← Back to Editor</button>
        </div>

        {submitted ? (
          
          <div style={{ background: "#fff", borderRadius: 16, padding: 48, textAlign: "center", boxShadow: "0 4px 24px #6c63ff18" }}>
            <div style={{ fontSize: 52, marginBottom: 12 }}>🎉</div>
            <h2 style={{ color: ACCENT, marginBottom: 8 }}>Response submitted!</h2>
            <p style={{ color: "#888" }}>Your response has been recorded.</p>
            <button
              style={{ ...btnPrimary, marginTop: 24 }}
              onClick={() => { setResponses({}); setSubmitted(false); }}
            >
              Submit another
            </button>
          </div>
        ) : (
          <>
            { }
            <div style={{
              background: "#fff", borderRadius: 16,
              padding: "28px 32px", marginBottom: 16,
              borderTop: `7px solid ${ACCENT}`,
              boxShadow: "0 4px 24px #6c63ff18",
            }}>
              <h1 style={{ margin: 0, fontSize: 28, color: "#222" }}>{formTitle || "Untitled Form"}</h1>
              {formDesc && <p style={{ color: "#666", marginTop: 8, marginBottom: 0 }}>{formDesc}</p>}
            </div>

            { }
            {questions.map((q, qi) => (
              <div key={q.id} style={{
                background: "#fff", borderRadius: 16,
                padding: "24px 32px", marginBottom: 14,
                boxShadow: "0 2px 12px #6c63ff0f",
              }}>
                <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 14, color: "#222" }}>
                  {q.title || `Question ${qi + 1}`}
                  {q.required && <span style={{ color: "#e53935", marginLeft: 4 }}>*</span>}
                </div>
                <PreviewInput
                  q={q}
                  value={responses[q.id]}
                  onChange={v => setResponses(r => ({ ...r, [q.id]: v }))}
                />
              </div>
            ))}

            <div style={{ textAlign: "right", marginTop: 8 }}>
              <button style={btnPrimary} onClick={handleSubmit}>Submit</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}