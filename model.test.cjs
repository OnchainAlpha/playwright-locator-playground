const test = require("node:test");
const assert = require("node:assert/strict");
const { locate, controls } = require("./model.js");
test("role filters before case-insensitive substring matching", () => {
  assert.equal(locate("button", "save").length, 3);
  assert.equal(locate("checkbox", "save")[0].id, "autosave");
});
test("exact names are case-sensitive and use the whole text", () => {
  assert.deepEqual(
    locate("button", " Save ", true).map((item) => item.id),
    ["save"],
  );
  assert.deepEqual(locate("button", "save", true), []);
});
test("empty names match the role and unsupported roles fail", () => {
  assert.equal(locate("textbox", "")[0], controls[0]);
  assert.throws(() => locate("link", "Save"));
});
