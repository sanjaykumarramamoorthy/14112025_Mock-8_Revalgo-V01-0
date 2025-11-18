import { updateQuoteTotals, recalcModalRow } from "./newQuote.js";
import { approveQuote, deleteQuote, undoDeleteQuote } from "./quoteActions.js";
import { $ } from "./core/dom.js";
import { appendModalRowToTable } from "./features/modalToTable.js";
import { applyProductToModal } from "./productHelpers.js";

const approveQuotePopover = $(".approve-quote-popover");
const quoteDeleteModal = $(".delete-quote-modal");
const approveConfirmation = $(".approve-confirmation-modal");
const addItemsModal = $(".add-items-modal");
const suggestedModal = $(".suggested-popover");
const modalItemsTable = $(".modal-items-table");
const addLineBtn = $(".click-to-add-btn");
const undoQuoteModal = $(".undo-quote-modal");

let itemCheckboxes;
let modalWanted = false;

const selectedId = sessionStorage.getItem("selectedId");

export function initListeners() {
  document.addEventListener("click", (e) => {
    if (
      e.target.matches(".del-quote-btn") ||
      e.target.matches(".undo-del-btn") ||
      e.target.matches(".del-selected-btn")
    ) {
      setTimeout(updateQuoteTotals, 100);
    }
    if (e.target.closest(".click-to-add-btn")) {
      if (addItemsModal && typeof addItemsModal.showModal === "function")
        addItemsModal.showModal();
      else if (addItemsModal) addItemsModal.setAttribute("open", "");
    }
    if (e.target.closest(".open-suggested-modal")) {
      modalWanted = true;
      if (addItemsModal && typeof addItemsModal.close === "function") {
        addItemsModal.close();
      } else if (addItemsModal) addItemsModal.removeAttribute("open");
      if (suggestedModal && typeof suggestedModal.showPopover === "function")
        suggestedModal.showPopover();
    }
    if (e.target.matches(".modal-add-row-button")) {
      addRow(e.target.closest("tr"));
    }
    if (e.target.matches(".approve-quote-btn")) {
      approveConfirmation.showModal();
    }
    if (e.target.matches(".approve-confirm-btn")) {
      approveConfirmation.close();
      approveQuote();
      approveQuotePopover.showPopover();
    }
    if (e.target.matches(".no-btn")) {
      approveConfirmation.close();
      approveQuotePopover.hidePopover();
    }
    if (e.target.closest(".quote-delete-btn")) {
      quoteDeleteModal.querySelector("#delete-quote-id").innerText = selectedId;
      quoteDeleteModal.showModal();
    }
    if (e.target.matches(".delete-quote-modal .yes-btn")) {
      quoteDeleteModal.close();
      deleteQuote();
    }
    if (e.target.matches(".delete-quote-modal .no-btn")) {
      quoteDeleteModal.close();
    }
    if (e.target.closest(".quote-undo-btn")) {
      undoQuoteModal.showModal();
    }
    if (e.target.closest(".undo-yes-btn")) {
      undoDeleteQuote();
      undoQuoteModal.close();
    }
    if (e.target.closest(".undo-no-btn")) {
      undoQuoteModal.close();
    }
  });

  let currRow = modalItemsTable.querySelector("tbody tr");

  document.addEventListener("click", (e) => {
    const productItem = e.target.closest(".product-item");
    const selectedRow = e.target.closest("tr");

    if (selectedRow) currRow = selectedRow;
    let clickedRow = e.target.closest(".items-table tbody tr");
    if (clickedRow) {
      if (
        !e.target.matches(".open-suggested") &&
        !e.target.matches(".tag") &&
        !e.target.matches("input") &&
        !e.target.matches(".add-note-tip") &&
        !e.target.closest(".del-quote-btn") &&
        !e.target.closest('.undo-del-btn')
      ) {
        let productPreview = clickedRow.nextElementSibling;
        if (productPreview?.classList.contains("prod-preview")) {
          productPreview.remove();
        } else toggleProdPreview(clickedRow);
      }
    }

    if (e.target.matches(".add-items-modal .add-item-btn")) {
      const tableBody = modalItemsTable.querySelector("tbody");

      tableBody.querySelectorAll("tr").forEach(appendModalRowToTable);

      addLineBtn.querySelector("p").style.display = "none";
      addLineBtn.classList.add("bottom");
      document.querySelector(".main-content-section").appendChild(addLineBtn);

      [...tableBody.querySelectorAll("tr")]
        .slice(1)
        .forEach((row) => row.remove());
    }

    if (!productItem) return;

    applyProductToModal(currRow, productItem, e.target);

    if (!modalWanted || !addItemsModal?.hasAttribute("open")) return;

    recalcModalRow(modalItemsTable.querySelector("tbody tr"));

    const small = document.querySelector(".suggested-prods-small");
    small?.classList.remove("active");

    if (suggestedModal?.hidePopover) {
      try {
        suggestedModal.hidePopover();
      } catch {}
    }

    if (addItemsModal?.showModal) {
      try {
        addItemsModal.showModal();
      } catch {
        addItemsModal.setAttribute("open", "");
      }
    } else {
      addItemsModal.setAttribute("open", "");
    }

    modalWanted = false;
  });

  document.addEventListener("change", (e) => {
    let checkAllBox = document.getElementById("check-all");
    let target = e.target.matches(`.items-table #check-all`);
    itemCheckboxes = document.querySelectorAll(
      `.items-table input[type='checkbox']`
    );
    if (target) {
      if (e.target.checked) {
        itemCheckboxes?.forEach((checkbox) => {
          if (!checkbox.closest("tr").classList.contains("deleted")) {
            checkbox.checked = true;
          }
        });
      } else {
        itemCheckboxes?.forEach((checkbox) => (checkbox.checked = false));
      }
      return;
    }
    if (!e.target.checked) {
      checkAllBox.checked = false;
    }
  });
}

function addRow(row) {
  const newRow = document.createElement("tr");
  newRow.innerHTML = row.innerHTML;
  row.insertAdjacentElement("afterend", newRow);
}

function toggleProdPreview(row) {
  let existingPreviews = document.querySelectorAll(".prod-preview");
  Array.from(existingPreviews).forEach((item) => item.remove());
  const previewRow = document.createElement("tr");
  previewRow.classList.add("prod-preview");
  previewRow.innerHTML = `
  <td colspan='11'>
  <div class="product-panel flexbox">
  <div class="left">
    <img src="./assets/images/Create/Product img.png" alt="Product" class="prod-img" />
    <div class="description">
      <h3>Description</h3>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor
        sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
        ut labore.
      </p>
    </div>
  </div>

  <div class="specs">
    <h3>Specifications</h3>

    <div class="spec-grid">
      <div class="spec-row">
        <span>Wire Size</span>
        <strong>12 AWG</strong>
      </div>

      <div class="spec-row">
        <span>Material</span>
        <strong>Polypropylene</strong>
      </div>

      <div class="spec-row">
        <span>Specifications</span>
        <strong>#10 Fork Terminal</strong>
      </div>

      <div class="spec-row">
        <span>Dimensions</span>
        <strong>1-1/2 in L</strong>
      </div>

      <div class="spec-row">
        <span>Housing material</span>
        <strong>Steel</strong>
      </div>

      <div class="spec-row">
        <span>Number of outlets</span>
        <strong>1</strong>
      </div>

      <div class="spec-row">
        <span>Brand</span>
        <strong>KaneBridge</strong>
      </div>

      <div class="spec-row">
        <span>Type</span>
        <strong>Standard</strong>
      </div>
    </div>
  </div>
</div>
<td>
`;
  row.insertAdjacentElement("afterend", previewRow);
  previewRow.lastElementChild.remove();
  previewRow.style.pointerEvents = "none";
}
