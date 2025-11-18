import { $, $$ } from "./core/dom.js";
import { availableProducts } from "./products.js";
import { updateQuoteTotals } from "./newQuote.js";

const tableBody = document.querySelector(".items-table tbody");
const orderPad = $(".order-pad");
const tabItems = $$(".tab-item");
const uploadSection = $(".upload-section");
const quickOrderTable = $(".order-pad .table-container");
const collapseBtn = $(".collapse-btn");
const expandBtn = $(".expand-btn");
const orderPadCollapseBtn = $(".order-pad-collapse-btn");
const orderUploadBtn = $(".table-container .upload-btn");
const quickOrders = $$(".quick-order-table tbody tr");

export function initTabs() {
  tabItems.forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelector(".tab-item.active").classList.remove("active");
      tab.classList.add("active");
      if (tab.dataset.target === "quick-order") {
        uploadSection.classList.remove("show");
        quickOrderTable.classList.add("show");
      } else {
        uploadSection.classList.add("show");
        quickOrderTable.classList.remove("show");
      }
    });
  });

  tabItems.forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelector(".tab-item.active").classList.remove("active");
      tab.classList.add("active");
    });
  });
}

export function initControlBtns() {
  collapseBtn.addEventListener("click", () => {
    collapseBtn.classList.toggle("active");
    orderPad.classList.toggle("collapsed");
    orderPad.classList.remove("expanded");
    orderPadCollapseBtn.classList.add("hide");
    expandBtn.classList.remove("hide");
  });

  expandBtn.addEventListener("click", () => {
    orderPad.classList.add("expanded");
    orderPadCollapseBtn.classList.remove("hide");
    expandBtn.classList.add("hide");
  });

  orderPadCollapseBtn.addEventListener("click", () => {
    expandBtn.classList.remove("hide");
    orderPad.classList.remove("expanded");
    orderPadCollapseBtn.classList.add("hide");
  });

  orderUploadBtn.addEventListener("click", () => {
    let lineNumber = tableBody.children.length + 1;

    quickOrders.forEach((item) => {
      let itemInfo = item.querySelectorAll("td input");
      let quantity = Number(itemInfo[0].value);
      let description = itemInfo[1].value.trim();

      if (quantity === 0 || description === "") {
        return;
      }

      let matchedProduct = availableProducts.find(
        (prod) => prod.desc === description
      );

      if (!matchedProduct) {
        return;
      }

      let totalCost = matchedProduct.selling_price * quantity;

      let trow = document.createElement("tr");
      trow.innerHTML = `
        <td class="checkbox"><input type="checkbox"></td>
        <td class='item-no'>${lineNumber}</td>
        <td><input type='number' min='1' value='${quantity}' class='num'></td>
        <td>
          <div class="item-desc">${matchedProduct.desc}</div>
          <div class='flexbox'>
            <img src='./assets/images/Order Pad/caret.svg' class='open-suggested'>
            <a href="#" class="product-id">${matchedProduct.product_id}</a>
            <span class="tag">tyd14xlp6</span>
            <span class="brand">- <i>Kanebridge</i></span>
          </div>
          <div class="text-muted">
            ${matchedProduct.desc}
          </div>
        </td>
        <td class='score'>${matchedProduct.score}%</td>
        <td>${matchedProduct.available}</td>
        <td class="money">$ <input type='number' min='0' value='${matchedProduct.unit_cost.toFixed(
          2
        )}' class='unit-cost num' /> </td>
        <td class="percent"><input type='number' min='0' step='0.1' value='${
          matchedProduct.margin
        }' class='margin num' /> % </td>
        <td>$ <input type='number' min='0' value='${
          matchedProduct.selling_price
        }' class='selling-price num' /></td>
        <td class="total-cost" style='border-right:1px solid white'>$ ${totalCost.toFixed(
          2
        )}</td>
        <td>
          <img src='./assets/images/Create/delete_icon.png' class='del-quote-btn' />
          <img src='./assets/images/Dashboard/Undo_icon.svg' class='undo-del-btn' />
        </td>
        <span class='add-note-tip'></span>
        `;

      tableBody.appendChild(trow);
      lineNumber++;
    });

    quickOrders.forEach((item) => {
      let itemInfo = item.querySelectorAll("td input");
      itemInfo[0].value = "";
      itemInfo[1].value = "";
    });
    updateQuoteTotals();
  });
}
