const controls = [
  { id: "headline", role: "textbox", name: "Draft title" },
  { id: "autosave", role: "checkbox", name: "Save automatically" },
  { id: "save", role: "button", name: "Save" },
  { id: "draft", role: "button", name: "Save draft" },
  { id: "copy", role: "button", name: "Save copy" },
];
function locate(role, name, exact = false) {
  if (!controls.some((item) => item.role === role)) throw new Error("Choose an editor role.");
  const query = name.trim().replace(/\s+/g, " ");
  return controls.filter(
    (item) =>
      item.role === role &&
      (!query ||
        (exact ? item.name === query : item.name.toLowerCase().includes(query.toLowerCase()))),
  );
}
if (typeof module !== "undefined") module.exports = { locate, controls };
