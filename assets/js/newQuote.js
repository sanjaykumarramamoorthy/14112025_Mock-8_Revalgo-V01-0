import { quotes } from "./quotes.js";
import { $, $$ } from "./core/dom.js";
import { renderQuoteInfo, renderQuoteTable } from "./features/quoteRenderer.js";
import { initTabs, initControlBtns } from "./orderPad.js";
import { initListeners } from "./eventListeners.js";

initTabs();
initControlBtns();
initListeners();

const quoteId = $(".quote-id");
const tableBody = $(".items-table tbody");

const prodsDropdown = $(".products-dropdown");
const ddListItems = $$(".dropdown-item", prodsDropdown);
const addItemsModal = $(".add-items-modal");
const newQuoteBtn = $(".new-quote-btn");
const modalItemsTable = $(".modal-items-table");

newQuoteBtn.addEventListener("click", () => {
  window.location.href = "./create.html";
});

updateQuoteTotals();

const selectedId = sessionStorage.getItem("selectedId");
const newQuoteId = sessionStorage.getItem("newQuote");

if (selectedId) {
  const quoteInfo = quotes.find((item) => item.quoteId === selectedId);

  renderQuoteInfo(quoteInfo);
  renderQuoteTable(quoteInfo.quote_details.products, quoteInfo.totalLineNo);
}

if (newQuoteId && !selectedId) {
  document.querySelector("h1.quote-id").innerText = newQuoteId;
}

const descInputs = document.querySelectorAll(
  `.quick-order-table input[type='text'`
);

let clickedItem;

descInputs.forEach((input) => {
  input.addEventListener("click", (e) => {
    clickedItem = e.target;
    if (e.target.value.trim() === "") {
      prodsDropdown.classList.remove("active");
    }
    let input = e.target.closest("input");
    let x = input.getBoundingClientRect().left;
    let y = input.getBoundingClientRect().bottom;
    prodsDropdown.style.left = `${x + 20}px`;
    prodsDropdown.style.top = `${y + 10}px`;
    if (210 + y > window.innerHeight) {
      prodsDropdown.style.top = `${y / 1.5 - 50}px`;
    }
  });
  input.addEventListener("input", (e) => {
    if (e.target.value.trim() !== "") {
      prodsDropdown.classList.add("active");
    } else {
      prodsDropdown.classList.remove("active");
    }
    updateDropdown(e.target.value.trim());
  });
});

let notFound = document.createElement("div");
notFound.classList.add("dropdown-item");
notFound.innerHTML = "<p>No products found!</p>";

function updateDropdown(value) {
  ddListItems.forEach((item) => {
    if (
      value === "" ||
      item.querySelector("p").innerText.toLowerCase().includes(value)
    ) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });

  if (Array.from(ddListItems).every((item) => item.style.display === "none")) {
    prodsDropdown.appendChild(notFound);
  } else {
    notFound.remove();
  }
}

ddListItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    clickedItem.value = item.querySelector("p").innerText;
    clickedItem.dataset.id = item.dataset.id;
    prodsDropdown.classList.remove("active");
  });
});

export function updateQuoteTotals() {
  const rows = Array.from(tableBody.querySelectorAll("tr")).filter(
    (r) => !r.classList.contains("deleted")
  );

  const totalLines = rows.length;
  const totalPrice = rows.reduce((sum, row) => {
    const qtyInput = row.querySelector("td:nth-child(3) input");
    const sellingInput = row.querySelector(".selling-price");
    const qty = qtyInput ? Number(qtyInput.value) || 0 : 0;
    let selling = 0;
    if (sellingInput) selling = Number(sellingInput.value) || 0;
    else {
      const sellingText = row
        .querySelector("td:nth-child(9)")
        ?.textContent.replace(/[^0-9.]/g, "");
      selling = sellingText ? Number(sellingText) : 0;
    }
    return sum + qty * selling;
  }, 0);

  const blocks = Array.from(
    document.querySelectorAll(".quote-info-card .info-block")
  );
  blocks.forEach((block) => {
    const label = block.querySelector(".label")?.innerText || "";
    const dataEl = block.querySelector(".data");
    if (!dataEl) return;
    if (label.includes("# Lines")) dataEl.innerText = totalLines;
    if (label.includes("Total Price"))
      dataEl.innerText = `$ ${totalPrice.toFixed(2)}`;
  });
}

export function recalcModalRow(row) {
  if (!row) return;
  const qtyEl = row.querySelector("input.qty-req");
  const qty = qtyEl ? Number(qtyEl.value) || 0 : 0;
  const costEl = row.querySelector(".modal-cost");
  const unitCost = costEl ? Number(costEl.textContent.trim()) || 0 : 0;
  const marginInput = row.querySelector(".modal-margin input");
  const sellingInput = row.querySelector(".modal-selling-price input");

  let margin = marginInput ? Number(marginInput.value) || 0 : 0;
  let selling = sellingInput ? Number(sellingInput.value) || 0 : 0;
  if (document.activeElement === marginInput) {
    selling = unitCost * (1 + margin / 100);
    sellingInput.value = selling.toFixed(2);
  } else if (document.activeElement === sellingInput) {
    margin = (selling / unitCost - 1) * 100;
    marginInput.value = margin.toFixed(2);
  }
  const totalEl = row.querySelector(".modal-total-price");
  const total = selling * qty;
  if (totalEl)
    totalEl.innerText = `$ ${isFinite(total) ? total.toFixed(2) : "0.00"}`;
}

document.addEventListener("input", (e) => {
  if (e.target.closest(".items-table")) {
    setTimeout(updateQuoteTotals, 0);
  }
});

if (addItemsModal) {
  const modalClose = addItemsModal.querySelector(".modal-close-btn");
  const modalCancel = addItemsModal.querySelector(".cancel-btn");

  function closeAddItemsModal() {
    if (typeof addItemsModal.close === "function") {
      try {
        addItemsModal.close();
        let tableBody = modalItemsTable.querySelector("tbody");
        tableBody.querySelectorAll("tr").forEach((item, index) => {
          if (index === 0) return;
          else item.remove();
        });
      } catch (e) {
        addItemsModal.removeAttribute("open");
      }
    } else {
      addItemsModal.removeAttribute("open");
    }
  }

  modalClose?.addEventListener("click", closeAddItemsModal);
  modalCancel?.addEventListener("click", closeAddItemsModal);

  addItemsModal.addEventListener("click", (ev) => {
    if (ev.target === addItemsModal) closeAddItemsModal();
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && addItemsModal.hasAttribute("open")) {
      closeAddItemsModal();
    }
  });
}

document.addEventListener("input", (e) => {
  recalcModalRow(e.target.closest("tr"));
});


document.addEventListener('click',()=> {
  prodsDropdown.classList.remove("active");
})