import { useState } from "react";
import { ACCENT } from "./constants/questionTypes";
import { defaultQuestion, uid } from "./utils/helpers";
import { btnPrimary } from "./styles/shared";

import Navbar       from "./components/Navbar";
import FormHeader   from "./components/FormHeader";
import QuestionCard from "./components/QuestionCard";
import PreviewPage  from "./pages/PreviewPage";

export default function App() {
  const [mode,      setMode]      = useState("build"); 
  const [formTitle, setFormTitle] = useState("Untitled Form");
  const [formDesc,  setFormDesc]  = useState("");
  const [questions, setQuestions] = useState([defaultQuestion()]);
  const [activeId,  setActiveId]  = useState(questions[0].id);
  const [dragIdx,   setDragIdx]   = useState(null);
  const [dragOver,  setDragOver]  = useState(null);

 
  const upd = (id, patch) =>
    setQuestions(qs => qs.map(q => q.id === id ? { ...q, ...patch } : q));

  const addOption = (id) => {
    const q = questions.find(x => x.id === id);
    upd(id, { options: [...q.options, `Option ${q.options.length + 1}`] });
  };

  const updateOption = (id, idx, val) => {
    const q = questions.find(x => x.id === id);
    const opts = [...q.options];
    opts[idx] = val;
    upd(id, { options: opts });
  };

  const removeOption = (id, idx) => {
    const q = questions.find(x => x.id === id);
    if (q.options.length === 1) return;
    upd(id, { options: q.options.filter((_, i) => i !== idx) });
  };

  const addQuestion = (afterId) => {
    const q = defaultQuestion();
    setQuestions(qs => {
      const i = qs.findIndex(x => x.id === afterId);
      const next = [...qs];
      next.splice(i + 1, 0, q);
      return next;
    });
    setActiveId(q.id);
  };

  const dupQuestion = (id) => {
    const src = questions.find(q => q.id === id);
    const q   = { ...JSON.parse(JSON.stringify(src)), id: uid() };
    setQuestions(qs => {
      const i = qs.findIndex(x => x.id === id);
      const next = [...qs];
      next.splice(i + 1, 0, q);
      return next;
    });
    setActiveId(q.id);
  };

  const delQuestion = (id) => {
    if (questions.length === 1) return;
    const idx  = questions.findIndex(q => q.id === id);
    const next = questions.filter(q => q.id !== id);
    setQuestions(next);
    setActiveId(next[Math.max(0, idx - 1)].id);
  };

  const moveQuestion = (from, to) => {
    const next = [...questions];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    setQuestions(next);
  };

  const handleDrop = (toIdx) => {
    if (dragIdx !== null && dragIdx !== toIdx) moveQuestion(dragIdx, toIdx);
    setDragIdx(null);
    setDragOver(null);
  };

  if (mode === "preview") {
    return (
      <PreviewPage
        formTitle={formTitle}
        formDesc={formDesc}
        questions={questions}
        onBack={() => setMode("build")}
      />
    );
  }

  return (
    <div
      style={{ minHeight: "100vh", background: "#f0eeff", fontFamily: "Inter,sans-serif" }}
      onClick={() => setActiveId(null)}
    >
      <Navbar
        formTitle={formTitle}
        setFormTitle={setFormTitle}
        onPreview={() => setMode("preview")}
      />

      <div style={{ maxWidth: 740, margin: "0 auto", padding: "32px 16px 80px" }}>
        <FormHeader
          formTitle={formTitle}
          setFormTitle={setFormTitle}
          formDesc={formDesc}
          setFormDesc={setFormDesc}
        />

        {questions.map((q, qi) => (
          <QuestionCard
            key={q.id}
            q={q}
            qi={qi}
            active={activeId === q.id}
            onActivate={() => setActiveId(q.id)}
            upd={upd}
            addOption={addOption}
            updateOption={updateOption}
            removeOption={removeOption}
            onDuplicate={() => dupQuestion(q.id)}
            onDelete={() => delQuestion(q.id)}
            onAddBelow={() => addQuestion(q.id)}
            dragIdx={dragIdx}
            dragOver={dragOver}
            onDragStart={() => setDragIdx(qi)}
            onDragOver={() => setDragOver(qi)}
            onDrop={() => handleDrop(qi)}
            onDragEnd={() => { setDragIdx(null); setDragOver(null); }}
          />
        ))}

        { }
        <div style={{ display: "flex", justifyContent: "center", marginTop: 8 }}>
          <button
            onClick={() => addQuestion(questions[questions.length - 1].id)}
            style={{ ...btnPrimary, display: "flex", alignItems: "center", gap: 8, borderRadius: 50, padding: "12px 28px", fontSize: 15 }}
          >
           
          </button>
        </div>
      </div>
    </div>
  );
}
