const modal = document.querySelector(".expand-modal");
const modalTable = document.querySelector(".expand-modal .quotes-table-modal");
const modalItems = document.querySelectorAll(".expand-modal .modal-item");
const modalTitle = document.querySelector(".expand-modal .modal-title");
const modalClose = document.querySelector(".modal-close");
const showModalBtns = document.querySelectorAll(".fullscr-btn, .view-more");

const tableFullScr = document.querySelector(".left-panel .fullscr-btn");
const leftPanel = document.querySelector(".left-panel");

showModalBtns.forEach((btn) =>
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    modalItems.forEach((item) => item.classList.remove("active"));
    switch (btn.dataset.target) {
      case "recent-quotes":
        modalItems[2].classList.add("active");
        modalTitle.innerText = "Recent Quotes";
        break;
      case "trend":
        modalItems[0].classList.add("active");
        modalTitle.innerText = "Trend";
        break;
      case "accuracy":
        modalItems[1].classList.add("active");
        modalTitle.innerText = "Accuracy";
        break;
      case "top-transactions":
        modalItems[3].classList.add("active");
        modalTitle.innerText = "Top Transactions";
        break;
    }
    modal.showModal();
  })
);

modalClose.addEventListener("click", () => {
  modal.close();
  tableFullScr.style.display = "block";
  const tableInModal = modalTable.querySelector(".expand-modal .recent-quotes");
  const tableClone = document.querySelector(".left-panel .recent-quotes");
  if (tableInModal && tableClone) {
    tableClone.parentNode.replaceChild(tableInModal, tableClone);
  }
  modalTable.innerHTML = "";
});

let clonedTable;

tableFullScr.addEventListener("click", () => {
  const tableMain = document.querySelector(".left-panel .recent-quotes");
  if (clonedTable) clonedTable.remove();
  clonedTable = tableMain.cloneNode(true);
  modalTable.appendChild(tableMain);
  leftPanel.appendChild(clonedTable);
  tableFullScr.style.display = "none";
});