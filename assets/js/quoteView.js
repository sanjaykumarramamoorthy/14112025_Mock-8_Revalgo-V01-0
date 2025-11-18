import { quotes } from "./quotes.js";

const orderPad = document.querySelector(".order-pad");
const collapseBtn = document.querySelector(".collapse-btn");
const expandBtn = document.querySelector(".expand-btn");
const orderPadCollapseBtn = document.querySelector(".order-pad-collapse-btn");
const tabItems = document.querySelectorAll(".tab-item");
const tableBody = document.querySelector(".items-table tbody");
const tableContainer = document.querySelector(".items-table-container");
const quoteInfoCard = document.querySelector(".quote-info-card");
const mainSection = document.querySelector(".main-content-section");
const approveBtn = document.querySelector(".approve-quote-btn");
const addNoteBtn = document.querySelector(".add-note-btn");
const quoteActions = document.querySelector(".quote-actions");
const undoBtn = document.querySelector(".undo-btn");
const attachments = document.querySelectorAll(".attachment");
const mailImgView = document.querySelector(".img-view");
const emailBody = document.querySelector(".email-body");
const mailImgClose = document.querySelector(".img-close-icon");
const emailContainer = document.querySelector(".email-container");
const uploadSection = document.querySelector(".upload-section");
const undoModal = document.querySelector(".undo-modal");
const approveQuoteModal = document.querySelector(".approve-quote-modal");
const approveConfirmBtn = document.querySelector(".approve-confirm-btn");
const approveConfirmationModal = document.querySelector(
  ".approve-confirmation-modal"
);

const newQuoteBtn = document.querySelector(".new-quote-btn");
newQuoteBtn.addEventListener("click", () => {
  window.location.href = "./create.html";
});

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

tabItems.forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelector(".tab-item.active").classList.remove("active");
    tab.classList.add("active");
    if (tab.dataset.target === "quick-order") {
      uploadSection.classList.remove("show");
      emailContainer.classList.add("show");
    } else {
      uploadSection.classList.add("show");
      emailContainer.classList.remove("show");
    }
  });
});

let itemCheckboxes;

document.addEventListener("change", (e) => {
  let checkAllBox = document.getElementById("check-all");
  let target = e.target.matches(`.items-table #check-all`);
  itemCheckboxes = document.querySelectorAll(
    `.items-table input[type='checkbox']`
  );
  if (target) {
    if (e.target.checked) {
      itemCheckboxes.forEach((checkbox) => (checkbox.checked = true));
    } else {
      itemCheckboxes.forEach((checkbox) => (checkbox.checked = false));
    }
    return;
  }
  if (!e.target.checked) {
    checkAllBox.checked = false;
  }
});

document.addEventListener("click", (e) => {
  if (e.target.matches(".yes-btn") || e.target.matches(".no-btn")) {
    undoModal.close();
    approveQuoteModal.close();
  }
  if (e.target.matches(".yes-btn")) {
    mainSection.style.opacity = "";
    mainSection.style.pointerEvents = "";
    quoteInfoCard.style.opacity = "";
    quoteInfoCard.style.pointerEvents = "";
    undoBtn.classList.remove("active");
    const statusText = document.querySelector(".quote-id .status");
    statusText.classList.add("pending");
    statusText.classList.remove("deleted");
    statusText.innerText = "Pending";
    quoteActions.style.opacity = "";
    quoteActions.style.pointerEvents = "";
  }
});

const infoBlocks = document.querySelectorAll(
  ".info-block .data,.info-block .subtext"
);

const selectedId = sessionStorage.getItem("selectedId");

function updateQuoteInfo() {
  let quoteStatus = sessionStorage.getItem("status");
  const statusText = document.querySelector(".quote-id .status");
  statusText.innerText = quoteStatus;
  document.querySelector(".quote-id span").innerText = selectedId;
  quoteStatus = quoteStatus.toLowerCase();
  if (quoteStatus === "pending") {
    statusText.classList.add("pending");
  } else if (quoteStatus === "approved") {
    statusText.classList.add("approved");
  } else {
    statusText.classList.add("deleted");
  }
  const quoteInfo = quotes.find((item) => item.quoteId === selectedId);
  console.log(quoteInfo);
  const q = quoteInfo.quote_details;
  const infoToDisplay = [
    q.bill_To.company_name,
    q.bill_To.address,
    q.ship_to.company_name,
    q.ship_to.address,
    q.po_no,
    q.job_no,
    q.buyer,
    q.delivery_date,
    quoteInfo.totalLineNo,
    "$ " + quoteInfo.totalPrice,
  ];
  infoBlocks.forEach((block, index) => {
    block.innerText = infoToDisplay[index];
  });
  const lineInfo = q.products;
  tableBody.innerHTML = "";
  Array.from({ length: Number(quoteInfo.totalLineNo) }, (_, index) => {
    let info = lineInfo[index % lineInfo.length];
    let trow = document.createElement("tr");
    trow.innerHTML = `
        <td class="checkbox"><input type="checkbox"></td>
        <td>${index + 1}</td>
        <td><a href="#" class="qty-link">${info.qty}</a></td>
        <td>
          <div class="item-desc">Lorem ipsum dolor sit.</div>
          <div class='flexbox'>
            <img src='./assets/images/Order Pad/caret.svg' class='open-suggested'>
            <a href="#" class="product-id">${info.requested}</a>
            <span class="tag">tyd14xlp6</span>
            <span class="brand">- <i>Kanebridge</i></span>
          </div>
          <div class="text-muted">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </div>
        </td>
        <td>${info.score}</td>
        <td>${info.available}</td>
        <td class="money">$ ${info.unit_cost}</td>
        <td class="percent">${info.margin}</td>
        <td>${info.selling_Price}</td>
        <td class="bold">$ ${info.total_cost}</td>`;

    tableBody.appendChild(trow);
  });
  if (quoteStatus.toLowerCase() === "approved") {
    Array.from(document.querySelectorAll(".info-block"))
      .slice(2, 6)
      .forEach((item) => (item.style.display = "none"));
  }
  updateMainSection(quoteStatus);
}

function updateMainSection(status) {
  if (status !== "pending") {
    quoteActions.style.opacity = ".5";
    quoteActions.style.pointerEvents = "none";
  }
  if (status === "approved") {
    tableContainer.style.opacity = "0.5";
    tableContainer.style.pointerEvents = "none";
    return;
  }
  if (status === "deleted") {
    mainSection.style.opacity = "0.5";
    mainSection.style.pointerEvents = "none";
    quoteInfoCard.style.opacity = "0.5";
    quoteInfoCard.style.pointerEvents = "none";
    undoBtn.classList.add("active");
  }
}

attachments.forEach((item) => {
  item.addEventListener("click", () => {
    attachments.forEach((item) => item.classList.remove("active"));
    item.classList.add("active");
    mailImgView.classList.add("show");
    emailBody.classList.add("hide");
  });
});

mailImgClose.addEventListener("click", () => {
  attachments.forEach((item) => item.classList.remove("active"));
  emailBody.classList.remove("hide");
  mailImgView.classList.remove("show");
});

updateQuoteInfo();

undoBtn.addEventListener("click", () => {
  undoModal.showModal();
  document.querySelector("#undo-quote-id").innerText =
    document.querySelector(".quote-id span").innerText;
});

approveBtn.addEventListener("click", () => {
  approveConfirmationModal.showModal();
});

approveConfirmBtn.addEventListener("click", () => {
  approveConfirmationModal.close();
  approveQuoteModal.showModal();
  mainSection.style.opacity = ".5";
  mainSection.style.pointerEvents = "none";
  const statusText = document.querySelector(".quote-id .status");
  statusText.innerText = "Approved";
  statusText.classList.add("approved");
  statusText.classList.remove("pending");
  quoteActions.style.opacity = ".5";
  quoteActions.style.pointerEvents = "none";
  quoteInfoCard.style.opacity = ".5";
  quoteInfoCard.style.pointerEvents = "none";
});
