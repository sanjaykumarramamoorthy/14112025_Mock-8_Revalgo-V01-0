import { $, $$ } from "../core/dom.js";

const quoteLinesModal = $(".quote-lines-modal");
const linesTable = $(".lines-table", quoteLinesModal);
const importQuoteBtn = $(".import-btn", quoteLinesModal);

importQuoteBtn.addEventListener("click", () => {
  const rows = $$("tbody tr", linesTable);
  const selectedLines = Array.from(rows).filter((row) => {
    const cb = row.querySelector("input[type='checkbox']");
    return cb && cb.checked;
  });

  importQuotes(selectedLines);
});

function importQuotes(lines) {
  let currQuoteId = $(".clicked-quote-id", quoteLinesModal);
  let selectedProds = lines.map(
    (item) => item.querySelector(".prod-id").innerText
  );
  sessionStorage.setItem("selectedLines", JSON.stringify(selectedProds));
  sessionStorage.setItem("selectedId", currQuoteId.innerText);
  window.location.href = './new-quote.html'
}
