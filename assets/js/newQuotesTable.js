import { updateQuoteTotals } from "./newQuote.js";

const els = {
  suggestedPopover: document.querySelector(".suggested-popover"),
  deleteBtns: document.querySelectorAll(".del-quote-btn"),
  deleteSelectedBtn: document.querySelector(".del-selected-btn"),
  deleteConfirm: document.querySelector(".delete-confirm-popover"),
  deleteSelected: document.querySelector(".delete-selected-popover"),
  suggestedSmall: document.querySelector(".suggested-prods-small"),
  expandBtn: document.querySelector(".expand-popover-btn"),
  openSuggestedBtns: document.querySelectorAll(".open-suggested"),
  tableBody: document.querySelector(".items-table tbody"),
  checkAll: document.querySelector("#check-all"),
};

let currentSuggestedRow = null;
document.addEventListener("click", handleClick);
document.addEventListener("change", handleChange);
document.addEventListener("input", handleInput);

updateQuoteTotals();

function handleClick(e) {
  const target = e.target;

  const productItem = target.closest(".product-item");
  if (
    productItem &&
    (target.closest(".suggested-popover") ||
      target.closest(".suggested-prods-small") ||
      target.closest("#suggestedProducts"))
  ) {
    applySuggestedProductToRow(productItem);
    return;
  }

  if (!target.closest(".suggested-prods-small"))
    els.suggestedSmall.classList.remove("active");

  if (target.matches(".open-suggested")) {
    els.suggestedSmall.classList.remove("active");
    showSuggestedProducts(e);
  }

  if (target.closest(".expand-popover-btn")) showExpandedPopover();

  if (target.matches(".del-quote-btn")) showDeleteConfirm(target);

  if (target.matches(".yes-btn")) confirmSingleDelete();

  if (target.matches(".undo-del-btn")) restoreQuote(getLineNumber(target));

  if (target.matches(".del-selected-btn")) els.deleteSelected.showPopover();

  if (target.matches(".yes-btn2")) confirmBulkDelete();

  toggleDeleteSelectedBtn();
}

function handleChange(e) {
  const target = e.target;
  if (target.matches(".items-table input[type='checkbox']"))
    toggleDeleteSelectedBtn();
}

function handleInput(e) {
  const target = e.target;

  if (target.closest("tr") && target.closest(".items-table")) {
    const row = target.closest("tr");

    if (target.matches(".num") || target.classList.contains("num")) {
      updateRowTotals(row, target);
    }
  }
}

function showDeleteConfirm(btn) {
  const lineNo = getLineNumber(btn);
  els.deleteConfirm.querySelector(".line-no").innerText = lineNo;
  els.deleteConfirm.showPopover();
}

function confirmSingleDelete() {
  const lineNo = els.deleteConfirm.querySelector(".line-no").innerText;
  markDeleted(lineNo);
}

function confirmBulkDelete() {
  const selected = [...els.tableBody.querySelectorAll("tr")].filter(
    (row) => row.querySelector("input[type='checkbox']").checked
  );
  if (!selected.length) return;
  selected.forEach(markRowDeleted);
  els.deleteSelectedBtn.classList.remove("active");
  els.checkAll.checked = false;
}

function markDeleted(lineNo) {
  const row = findRow(lineNo);
  if (!row) return;
  markRowDeleted(row);
}

function markRowDeleted(row) {
  row.classList.add("deleted");
  row.querySelector(".undo-del-btn").classList.add("active");
  row.querySelector("input[type='checkbox']").checked = false;
  updateQuoteTotals();
}

function restoreQuote(lineNo) {
  const row = findRow(lineNo);
  if (!row) return;
  row.classList.remove("deleted");
  row.querySelector(".undo-del-btn").classList.remove("active");
}

function findRow(lineNo) {
  return [...els.tableBody.querySelectorAll("tr")].find(
    (r) => r.querySelector(".item-no").innerText.trim() === lineNo
  );
}

function getLineNumber(el) {
  return el.closest("tr").querySelector(".item-no").innerText.trim();
}

function toggleDeleteSelectedBtn() {
  const boxes = [...document.querySelectorAll("td input[type='checkbox']")];
  const hasChecked = boxes.some((b) => b.checked);
  els.deleteSelectedBtn.classList.toggle("active", hasChecked);
}

new Sortable(els.tableBody, {
  animation: 150,
  ghostClass: "ghost",
  onEnd: updateLineIndexes,
});

function updateLineIndexes() {
  [...els.tableBody.querySelectorAll("tr:not(.prod-preview)")].forEach(
    (row, i) => (row.querySelector(".item-no").innerText = i + 1)
  );
}

function showExpandedPopover() {
  els.suggestedSmall.classList.remove("active");
  els.suggestedPopover.showPopover();
}

function showSuggestedProducts(e) {
  const { clientX, clientY } = e;
  const box = els.suggestedSmall;
  currentSuggestedRow = e.target.closest("tr");
  box.style.left = `${clientX + 20}px`;
  box.style.top = `${clientY}px`;
  box.classList.add("active");

  if (clientY + window.innerHeight * 0.3 + 2 > window.innerHeight) {
    box.style.top = `${clientY / 1.5}px`;
  }
}

function applySuggestedProductToRow(productItem) {
  if (!currentSuggestedRow) return;
  const idEl = productItem.querySelector(".product-id");
  const priceEl = productItem.querySelector(".product-price");
  const descEl = productItem.querySelector(".product-desc");
  const meta = productItem.querySelectorAll(".product-meta strong");

  const prodId = idEl ? idEl.textContent.trim() : "";
  let unitCost = 0;
  if (priceEl) {
    const m = priceEl.textContent.match(/\$\s*([0-9,.]+)/);
    if (m) unitCost = parseFloat(m[1].replace(/,/g, ""));
  }
  const desc = descEl ? descEl.textContent.trim() : "";
  const available = meta && meta[0] ? meta[0].textContent.trim() : "";
  const score = meta && meta[1] ? meta[1].textContent.trim() : "";

  try {
    const rowProdId = currentSuggestedRow.querySelector(".product-id");
    if (rowProdId) rowProdId.innerText = prodId;

    const txtMuted = currentSuggestedRow.querySelector(".text-muted");
    if (txtMuted) txtMuted.innerText = desc;

    const scoreCell = currentSuggestedRow.querySelector("td:nth-child(5)");
    if (scoreCell && score) scoreCell.innerText = score;

    const availCell = currentSuggestedRow.querySelector("td:nth-child(6)");
    if (availCell && available) availCell.innerText = available;

    const unitCostInput = currentSuggestedRow.querySelector(".unit-cost");
    if (unitCostInput && unitCost) unitCostInput.value = unitCost;

    ensureMarginInput(currentSuggestedRow);
    ensureSellingInput(currentSuggestedRow, unitCost);

    const marginInput = currentSuggestedRow.querySelector(".margin");
    const sellingInput = currentSuggestedRow.querySelector(".selling-price");

    if (marginInput && !isNaN(Number(marginInput.value)) && unitCost) {
      const m = Number(marginInput.value) || 0;
      const sellingFromMargin = unitCost * (1 + m / 100);
      if (sellingInput) sellingInput.value = sellingFromMargin.toFixed(2);
      updateRowTotals(currentSuggestedRow, sellingInput);
    } else if (sellingInput && unitCost) {
      const s = Number(sellingInput.value) || 0;
      if (s && unitCost > 0 && marginInput) {
        const newMargin = (s / unitCost - 1) * 100;
        if (isFinite(newMargin)) marginInput.value = newMargin.toFixed(2);
      }
      updateRowTotals(currentSuggestedRow, sellingInput);
    } else if (sellingInput) {
      updateRowTotals(currentSuggestedRow, sellingInput);
    } else {
      updateRowTotals(currentSuggestedRow);
    }
  } finally {
    els.suggestedSmall.classList.remove("active");
    if (
      els.suggestedPopover &&
      typeof els.suggestedPopover.hidePopover === "function"
    ) {
      try {
        els.suggestedPopover.hidePopover();
      } catch (e) {}
    }
    currentSuggestedRow = null;
  }
}

setupSearch("#suggestedSmallSearch", "#suggestedProdsSmall .product-list");
setupSearch("#suggestedExpandedSearch", ".suggested-popover .product-list");

function setupSearch(inputSel, listSel) {
  const input = document.querySelector(inputSel);
  const list = document.querySelector(listSel);
  const items = [...list.querySelectorAll(".product-item")];
  const msg = createMsg();

  input.addEventListener("input", (e) => filterItems(e.target.value));
  input.addEventListener(
    "keydown",
    (e) => e.key === "Enter" && e.preventDefault()
  );

  function filterItems(q) {
    const term = q.trim().toLowerCase();
    if (!term) {
      items.forEach((i) => (i.style.display = ""));
      msg.remove();
      return;
    }

    let visibleCount = 0;
    items.forEach((item) => {
      const id =
        item.querySelector(".product-id")?.textContent.toLowerCase() || "";
      const desc =
        item.querySelector(".product-desc")?.textContent.toLowerCase() || "";
      const match = id.includes(term) || desc.includes(term);
      item.style.display = match ? "" : "none";
      if (match) visibleCount++;
    });

    if (visibleCount === 0 && !list.contains(msg)) list.appendChild(msg);
    else if (visibleCount > 0 && list.contains(msg)) msg.remove();
  }
}

function updateRowTotals(row, changedEl) {
  const qtyInput = row.querySelector("td:nth-child(3) input");
  const unitCostInput = row.querySelector(".unit-cost");
  const marginInput = row.querySelector(".margin");
  const sellingCell = row.querySelector("td:nth-child(9)");
  const totalCell = row.querySelector("td:nth-child(10)");

  const qty = qtyInput ? Number(qtyInput.value) || 0 : 0;
  const unitCost = unitCostInput ? Number(unitCostInput.value) || 0 : 0;
  const margin = marginInput ? Number(marginInput.value) || 0 : 0;
  const sellingInput = row.querySelector(".selling-price");
  let sellingPrice = 0;

  if (changedEl && changedEl.classList.contains("margin")) {
    sellingPrice = unitCost * (1 + margin / 100);
    if (sellingInput) sellingInput.value = sellingPrice.toFixed(2);
    else if (sellingCell)
      sellingCell.innerText = `$ ${sellingPrice.toFixed(2)}`;
  } else if (changedEl && changedEl.classList.contains("selling-price")) {
    sellingPrice = Number(changedEl.value) || 0;
    if (unitCost > 0 && marginInput) {
      const newMargin = (sellingPrice / unitCost - 1) * 100;
      if (isFinite(newMargin)) marginInput.value = newMargin.toFixed(2);
    }
  } else if (changedEl && changedEl.classList.contains("unit-cost")) {
    if (sellingInput) {
      sellingPrice = Number(sellingInput.value) || 0;
      if (unitCost > 0 && marginInput) {
        const newMargin = (sellingPrice / unitCost - 1) * 100;
        if (isFinite(newMargin)) marginInput.value = newMargin.toFixed(2);
      }
    } else {
      sellingPrice = unitCost * (1 + margin / 100);
      if (sellingCell) sellingCell.innerText = `$ ${sellingPrice.toFixed(2)}`;
    }
  } else {
    if (sellingInput) {
      sellingPrice = Number(sellingInput.value) || 0;
    } else {
      sellingPrice = unitCost * (1 + margin / 100);
      if (sellingCell) sellingCell.innerText = `$ ${sellingPrice.toFixed(2)}`;
    }
  }

  const totalCost = sellingPrice * qty;
  if (totalCell) totalCell.innerText = `$ ${totalCost.toFixed(2)}`;
  updateQuoteTotals();
}

function ensureSellingInput(row, fallbackValue = 0) {
  const sellingCell = row.querySelector("td:nth-child(9)");
  if (!sellingCell) return;
  if (sellingCell.querySelector("input.selling-price")) return;

  const valText = sellingCell.textContent.replace(/[^0-9.]/g, "").trim();
  const val = valText ? Number(valText) : fallbackValue;
  sellingCell.innerHTML = "";
  const inp = document.createElement("input");
  inp.type = "number";
  inp.min = "0";
  inp.step = "0.01";
  inp.className = "selling-price num";
  inp.value = isNaN(val) ? (fallbackValue || 0).toFixed(2) : val.toFixed(2);
  sellingCell.appendChild(inp);
}

function ensureMarginInput(row, fallbackValue = 0) {
  const marginCell = row.querySelector("td:nth-child(8)");
  if (!marginCell) return;
  if (marginCell.querySelector("input.margin")) return;

  const valText = marginCell.textContent.replace(/[^0-9.-]/g, "").trim();
  const val = valText ? Number(valText) : fallbackValue;
  marginCell.innerHTML = "";
  const inp = document.createElement("input");
  inp.type = "number";
  inp.step = "0.01";
  inp.className = "margin num";
  inp.value = isNaN(val) ? (fallbackValue || 0).toFixed(2) : val.toFixed(2);
  marginCell.appendChild(inp);
}

function createMsg() {
  const msg = document.createElement("p");
  msg.classList.add("product-desc");
  msg.innerText = "No products found!";
  return msg;
}
