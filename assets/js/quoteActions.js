import { $ } from "./core/dom.js";

const quoteInfoCard = $(".quote-info-card");
const mainSection = $(".main-content-section");

const quoteActions = $(".quote-actions");
const quoteUndoBtn = $(".quote-undo-btn");
const approveBtn = $(".approve-quote-btn");
const quoteDeleteBtn = $(".quote-delete-btn");

const status = $(".status");

export function approveQuote() {
  lockUI();
  status.innerText = "Approved";
  status.classList.remove("deleted", "pending");
  status.classList.add("approved");
  approveBtn.style.pointerEvents = "none";
}

export function deleteQuote() {
  status.innerText = "Deleted";
  status.classList.remove("pending", "approved");
  status.classList.add("deleted");
  lockUI();
  quoteDeleteBtn.classList.add("hide");
  quoteUndoBtn.classList.add("active");
}

export function undoDeleteQuote() {
  status.innerText = "Pending";
  status.classList.remove("deleted", "approved");
  status.classList.add("pending");
  unlockUI();
  quoteUndoBtn.classList.remove("active");
}

function lockUI() {
  approveBtn.style.pointerEvents = "none";
  [quoteInfoCard, mainSection, quoteActions].forEach((el) => {
    el.style.opacity = ".4";
    el.style.pointerEvents = "none";
  });
}

function unlockUI() {
  quoteUndoBtn.classList.remove("active");
  quoteDeleteBtn.classList.remove("hide");
  approveBtn.style.pointerEvents = "";

  [quoteInfoCard, mainSection, quoteActions].forEach((el) => {
    el.style.opacity = "";
    el.style.pointerEvents = "";
  });
}
