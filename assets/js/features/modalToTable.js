import { updateQuoteTotals } from "../newQuote.js";
import { parsePriceText } from "../productHelpers.js";
import { $ } from "../core/dom.js";

const tableBody = $(".items-table tbody");
const addItemsModal = $(".add-items-modal");

export function appendModalRowToTable(row) {
  if (!row || !tableBody) return;
  const lineNumber = tableBody.children.length + 1;
  const qtyEl = row.querySelector(".qty-req");
  const qty = qtyEl ? Number(qtyEl.value.trim()) || 0 : 0;
  const prodId = row.querySelector(".modal-prod-id")?.textContent.trim() || "";
  const desc = row.querySelector(".modal-prod-desc")?.textContent.trim() || "";
  const score = row.querySelector(".modal-score")?.textContent.trim() || "";
  const available =
    row.querySelector(".modal-available-qty")?.textContent.trim() || "";
  const costText = row.querySelector(".modal-cost")?.textContent || "";
  const unitCost = parsePriceText(costText);
  const marginInput = row.querySelector(".modal-margin input");
  const sellingInput = row.querySelector(".modal-selling-price input");
  const margin = marginInput ? Number(marginInput.value) || 0 : 0;
  const selling = sellingInput
    ? Number(sellingInput.value) || unitCost * (1 + margin / 100)
    : unitCost * (1 + margin / 100);
  const total = selling * qty;

  const trow = document.createElement("tr");
  trow.innerHTML = `
      <td class="checkbox"><input type="checkbox"></td>
      <td class='item-no'>${lineNumber}</td>
      <td><input type='number' min='1' value='${qty}' class='num'></td>
      <td>
        <div class="item-desc">Lorem ipsum dolor sit.</div>
        <div class='flexbox'>
          <img src='./assets/images/Order Pad/caret.svg' class='open-suggested'>
          <a href="#" class="product-id">${prodId}</a>
          <span class="tag">tyd14xlp6</span>
          <span class="brand">- <i>Kanebridge</i></span>
        </div>
        <div class="text-muted">
          ${desc}
        </div>
      </td>
      <td class='score'>${score}</td>
      <td>${available}</td>
      <td class="money">$ <input type='number' min='0' value='${unitCost.toFixed(
        2
      )}' class='unit-cost num' /> </td>
      <td class="percent"><input type='number' min='0' step='0.1' value='${margin}' class='margin num' /> % </td>
      <td>$ <input type='number' min='0' value='${selling.toFixed(
        2
      )}' class='selling-price num' /></td>
      <td class="total-cost" style='border-right:1px solid white'>$ ${total.toFixed(
        2
      )}</td>
      <td>
        <img src='./assets/images/Create/delete_icon.png' class='del-quote-btn' />
        <img src='./assets/images/Dashboard/Undo_icon.svg' class='undo-del-btn' />
      </td>
      <span class='add-note-tip'></span>
      `;

  tableBody.appendChild(trow);
  if (typeof addItemsModal.close === "function") {
    addItemsModal.close();
  } else addItemsModal.removeAttribute("open");
  updateQuoteTotals();
}
