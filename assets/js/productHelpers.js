const suggestedModal = document.querySelector(".suggested-popover");
const addItemsModal = document.querySelector(".add-items-modal");

export function parsePriceText(text) {
  if (!text) return 0;
  const m = String(text).match(/([0-9,.]+)/);
  if (!m) return 0;
  return Number(m[1].replace(/,/g, ""));
}

export function applyProductToModal(modalElement, productItem, prodEl = null) {
  if (!modalElement || !productItem) return;
  if (prodEl.closest(".suggested-prods-small")) return;
  addItemsModal.showModal();
  const idEl = productItem.querySelector(".product-id");
  const priceEl = productItem.querySelector(".product-price");
  const descEl = productItem.querySelector(".product-desc");
  const meta = productItem.querySelectorAll(".product-meta strong");

  const prodId = idEl ? idEl.textContent.trim() : "";
  const price = priceEl ? parsePriceText(priceEl.textContent) : 0;
  const desc = descEl ? descEl.textContent.trim() : "";
  const available = meta && meta[0] ? meta[0].textContent.trim() : "";
  const score = meta && meta[1] ? meta[1].textContent.trim() : "";

  const prodIdEl = modalElement.querySelector(".modal-prod-id");
  const descElModal = modalElement.querySelector(".modal-prod-desc");
  const scoreEl = modalElement.querySelector(".modal-score");
  const availEl = modalElement.querySelector(".modal-available-qty");
  const costEl = modalElement.querySelector(".modal-cost");
  const marginInput = modalElement.querySelector(".modal-margin input");
  const sellingInput = modalElement.querySelector(".modal-selling-price input");

  if (prodIdEl) prodIdEl.innerText = prodId;
  if (descElModal) descElModal.innerText = desc;
  if (scoreEl && score) scoreEl.innerText = score;
  if (availEl && available) availEl.innerText = available;
  if (costEl && price) costEl.innerText = `${price.toFixed(2)}`;

  if (marginInput && price) {
    if (!marginInput.value) marginInput.value = "20";
  }
  if (sellingInput && price) {
    if (!sellingInput.value) sellingInput.value = price.toFixed(2);
  }
  suggestedModal.hidePopover();
}
