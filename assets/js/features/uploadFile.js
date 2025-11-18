import { $ } from "../core/dom.js";

const selectFileBtn = $(".select-files-btn");
const excepInput = $("#excelInput");

selectFileBtn.addEventListener("click", () => {
  excepInput.click();
});

document.getElementById("excelInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = (evt) => {
    const data = evt.target.result;
    const workbook = XLSX.read(data, { type: "binary" });

    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];

    const json = XLSX.utils.sheet_to_json(sheet);

    console.log("Parsed Excel:", json);
  };

  reader.readAsBinaryString(file);
});
