export const uid = () => Math.random().toString(36).slice(2, 9);

export const defaultQuestion = () => ({
  id: uid(),
  type: "multiple",
  title: "",
  required: false,
  options: ["Option 1"],
  linearMin: 1,
  linearMax: 5,
  linearMinLabel: "",
  linearMaxLabel: "",
});