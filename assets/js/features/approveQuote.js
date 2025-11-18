import { $, $$ } from "../core/dom.js";
import { quotes } from "../quotes.js";
import { saveQuote } from "./saveQuote.js";

const approveQuoteBtn = $(".approve-confirm-btn");

const quoteId = $(".quote-id").innerText;

approveQuoteBtn.addEventListener("click", () => {
  approveQuote(quoteId);
});

function approveQuote(quoteId) {
  console.log("worked");
  let approvedQuotes = sessionStorage.getItem("approvedQuotes");
  let isInQuotes = quotes.find((item) => {
    console.log(item.quoteId, quoteId);
    if (item.quoteId === quoteId) {
      return item;
    }
  });
  if (isInQuotes) {
    if (approvedQuotes) {
      approvedQuotes = JSON.parse(approvedQuotes);
      sessionStorage.setItem(
        "approvedQuotes",
        JSON.stringify([isInQuotes.quoteId, ...approvedQuotes])
      );
    } else {
      sessionStorage.setItem(
        "approvedQuotes",
        JSON.stringify([isInQuotes.quoteId])
      );
    }
  } else {
    saveQuote(quoteId);
  }
}
