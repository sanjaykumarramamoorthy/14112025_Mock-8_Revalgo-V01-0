import { quotes } from "./quotes.js";

const searchInput = document.querySelector(".navbar-center .search-bar input");
const dropdown = document.querySelector(".global-search-dropdown");
const customerListEl = dropdown
  ? dropdown.querySelector(".customer-list")
  : null;
const quoteIdListEl = dropdown ? dropdown.querySelector(".quoteId-list") : null;
const poListEl = dropdown ? dropdown.querySelector(".po-list") : null;

if (searchInput && dropdown) {
  const sanitize = (v) => (v === undefined || v === null ? "" : String(v));

  function showDropdown() {
    dropdown.style.display = "block";
  }
  function hideDropdown() {
    dropdown.style.display = "none";
  }

  function populateList(el, items) {
    if (!el) return;
    el.innerHTML = "";
    if (!items || items.length === 0) {
      const li = document.createElement("li");
      li.className = "search-item no-result";
      li.textContent = "No results";
      el.appendChild(li);
      return;
    }
    items.forEach((it) => {
      const li = document.createElement("li");
      li.className = "search-item";
      li.tabIndex = 0;
      li.textContent = it;
      li.addEventListener("click", (e) => {
        e.stopPropagation();
        searchInput.value = it;
        hideDropdown();
        searchInput.dispatchEvent(new Event("input", { bubbles: true }));
      });
      li.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          li.click();
        }
      });
      li.addEventListener("click", () => {
        hideDropdown();
        sessionStorage.setItem("searched", li.innerText);
        window.location.href = "./global-filter.html";
      });
      el.appendChild(li);
    });
  }

  function findMatches(query) {
    const q = sanitize(query).toLowerCase().trim();
    if (!q) return { customers: [], quoteIds: [], pos: [] };

    const customers = [];
    const quoteIds = [];
    const pos = [];
    const seenCust = new Set();
    const seenQuote = new Set();
    const seenPo = new Set();

    for (const item of quotes) {
      const cust = sanitize(item.customerName);
      const quoteId = sanitize(item.quoteId);
      const po =
        item.quote_details && item.quote_details.po_no
          ? sanitize(item.quote_details.po_no)
          : "";

      if (!seenCust.has(cust) && cust.toLowerCase().includes(q)) {
        customers.push(cust);
        seenCust.add(cust);
      }
      if (!seenQuote.has(quoteId) && quoteId.toLowerCase().includes(q)) {
        quoteIds.push(quoteId);
        seenQuote.add(quoteId);
      }
      if (po && !seenPo.has(po) && po.toLowerCase().includes(q)) {
        pos.push(po);
        seenPo.add(po);
      }

      if (customers.length >= 6 && quoteIds.length >= 6 && pos.length >= 6)
        break;
    }

    return {
      customers: customers.slice(0, 6),
      quoteIds: quoteIds.slice(0, 6),
      pos: pos.slice(0, 6),
    };
  }

  searchInput.addEventListener("input", (e) => {
    const q = e.target.value;
    if (!q || !q.toString().trim()) {
      hideDropdown();
      return;
    }
    const matches = findMatches(q);
    populateList(customerListEl, matches.customers);
    populateList(quoteIdListEl, matches.quoteIds);
    populateList(poListEl, matches.pos);
    showDropdown();
  });

  searchInput.addEventListener("focus", (e) => {
    const v = e.target.value;
    if (v && v.toString().trim()) {
      const matches = findMatches(v);
      populateList(customerListEl, matches.customers);
      populateList(quoteIdListEl, matches.quoteIds);
      populateList(poListEl, matches.pos);
      showDropdown();
    }
  });

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      if (searchInput.value.trim() === "") return;
      sessionStorage.setItem("searched", searchInput.value.trim());
      window.location.href = "./global-filter.html";
    }
  });

  document.addEventListener("click", (ev) => {
    const target = ev.target;
    if (!dropdown.contains(target) && !searchInput.contains(target)) {
      hideDropdown();
    }
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") hideDropdown();
  });

  hideDropdown();
}
