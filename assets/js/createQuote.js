import { quotes } from "./quotes.js";
import { filterMaster } from "./filters.js";

function $(sel, ctx = document) {
  return ctx.querySelector(sel);
}

function $all(sel, ctx = document) {
  return Array.from(ctx.querySelectorAll(sel));
}

const selectItems = $all(".select-item");
const createNewQuoteBtn = $(".create-quote-btn");
const nextBtn = $(".next-btn");
const searchList = $(".search-list");
const existingQuoteSearch = $(".quotes-search-bar input");
const createBtn = $(".create-quote-btn");
const quoteSelect = $(".quote-selection");
const searchBar = $(".quotes-search-bar");
const searchResults = $(".search-results-info");
const searchedItem = $(".searched-item strong");
const noOfFoundItems = $(".no-of-items");
const errMsg = $(".err-message");
const goBack = $(".arrow-left");
const filtersTableContainer = $(".filters-table-container");

goBack.addEventListener("click", () => {
  window.history.back();
});

const newQuoteBtn = document.querySelector(".new-quote-btn");
newQuoteBtn.addEventListener("click", () => {
  window.location.href = "./create.html";
});

selectItems.forEach((item) => {
  item.addEventListener("click", () => {
    const query = existingQuoteSearch.value.trim().toLowerCase();
    selectItems.forEach((item) => item.classList.remove("active"));
    item.classList.add("active");
    filtersTableContainer.classList.remove("show");
    quoteSelect.classList.remove("shrink");
    searchBar.style.display = "flex";
    searchResults.style.display = "none";
    nextBtn.style.display = "";
    createBtn.style.display = "";
    if (item.classList.contains("create-new")) {
      createNewQuoteBtn.classList.add("active");
      nextBtn.classList.remove("active");
      searchList.style.display = "none";
      existingQuoteSearch.value = "";
    } else {
      createNewQuoteBtn.classList.remove("active");
      nextBtn.classList.add("active");
      searchList.style.display = "";
      errMsg.classList.remove("active");
    }
    if (!query) {
      nextBtn.classList.add("disabled");
      return;
    } else {
      nextBtn.classList.remove("disabled");
    }
  });
});

let selected = false;

existingQuoteSearch.addEventListener("input", (e) => {
  selected = false;
  const query = e.target.value.trim().toLowerCase();
  searchList.innerHTML = "";

  if (!query) {
    searchList.style.display = "none";
    nextBtn.classList.add("disabled");
    return;
  } else {
    nextBtn.classList.remove("disabled");
  }

  const filtered = quotes.filter((q) => {
    return (
      q.quoteId.toLowerCase().includes(query) ||
      q.customerName.toLowerCase().includes(query)
    );
  });

  const header = document.createElement("li");
  header.className = "search-item header";
  header.innerHTML = `
    <span class="quote-id-title">Quote ID</span>
    <span class="customer-name-title">Customer Name</span>
  `;

  searchList.appendChild(header);

  if (filtered.length === 0) {
    const empty = document.createElement("li");
    empty.className = "search-item empty";
    empty.textContent = "No results found";
    searchList.appendChild(empty);
    searchList.style.display = "block";
    if (selectItems[0].classList.contains("active")) {
      searchList.style.display = "none";
    }
    return;
  }

  filtered.forEach((q) => {
    const li = document.createElement("li");
    li.className = "search-item";
    li.innerHTML = `
      <span class="quote-id">${q.quoteId}</span>
      <span class="customer-name">${q.customerName}</span>
    `;
    li.addEventListener("click", () => {
      existingQuoteSearch.value = q.quoteId;
      searchList.style.display = "none";
      console.log("Selected:", q);
      sessionStorage.setItem("selectedId", q.quoteId);
      sessionStorage.setItem("status", q.status);
      sessionStorage.removeItem("newQuote");
      selected = true;
    });
    searchList.appendChild(li);
  });

  searchList.style.display = "block";
  if (selectItems[0].classList.contains("active")) {
    searchList.style.display = "none";
  }
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-list")) {
    searchList.style.display = "none";
  }
});

nextBtn.addEventListener("click", (e) => {
  if (selected) {
    window.location.href = "./new-quote.html";
  } else {
    if (existingQuoteSearch.value.trim() !== "") {
      filtersTableContainer.classList.add("show");
      quoteSelect.classList.add("shrink");
      searchBar.style.display = "none";
      searchResults.style.display = "block";
      nextBtn.style.display = "none";
      searchedItem.innerText = `"${existingQuoteSearch.value}"`;
      searchFilter();
    }
  }
});

function searchFilter() {
  let searchedVal = existingQuoteSearch.value.toLowerCase();
  let filtered = quotes.filter((item) => {
    if (
      item.customerName.toLowerCase().includes(searchedVal) ||
      item.quoteId.toLowerCase().includes(searchedVal)
    ) {
      return item;
    }
  });
  noOfFoundItems.innerText = `${filtered.length} items`;
  filterMaster(filtered);
}

existingQuoteSearch.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    if (createNewQuoteBtn.classList.contains("active")) {
      existingQuoteSearch.blur();
      createNewQuoteBtn.click();
    } else {
      nextBtn.click();
    }
  }
});
