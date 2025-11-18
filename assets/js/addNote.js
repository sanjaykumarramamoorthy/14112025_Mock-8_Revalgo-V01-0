import { $, $$ } from "./core/dom.js";

const addNotePopover = $("#addNote");
const noteDesc = $(".note-desc", addNotePopover);

let notes = {};

let lineNo;

document.addEventListener("click", (e) => {
  const clicked = e.target;

  if (clicked.matches(".add-note-tip")) {
    let row = clicked.closest("tr");
    console.log(notes);
    lineNo = $(".item-no", row).innerText;
    if (lineNo in notes) {
      noteDesc.value = notes[lineNo];
    } else {
      noteDesc.value = "";
    }
    addNotePopover.showPopover();
  }
  if (clicked.matches("#addNote .add-note-btn")) {
    handleAdd(lineNo);
    addNotePopover.hidePopover();
  }
  if (clicked.matches(".cancel-add-note")) {
    addNotePopover.hidePopover();
  }

  if (Object.keys(notes).length === 0) {
    return;
  }
  const lines = $$(`.items-table tbody tr:not(.prod-preview)`);
  const noteIndexes = Object.keys(notes);

  lines.forEach((row) => {
    const no = $(".item-no", row).innerText.trim();
    $(".add-note-tip", row).classList.toggle(
      "note-added",
      noteIndexes.includes(no) && notes[no]?.trim()
    );
  });
});

function handleAdd(lineNo) {
  console.log(lineNo);
  notes[lineNo] = noteDesc.value;
}
