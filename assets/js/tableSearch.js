import { dateFiltered } from "./dateFilter.js";

const searchBar = document.querySelector(".left-panel .search-input");

const tableBody = document.querySelector(".left-panel .quotes-table tbody");

searchBar.addEventListener("input", () => {
  filterTable(searchBar.value);
  findCount(
    dateFiltered.filter((item) => {
      let id = item.quoteId.toLowerCase();
      let customer = item.customerName.toLowerCase();
      if (
        id.includes(searchBar.value.toLowerCase()) ||
        customer.includes(searchBar.value.toLowerCase())
      ) {
        return item;
      }
    })
  );
});

export function filterTable(val) {
  const tableRows = tableBody.querySelectorAll("tr");
  const input = val.toLowerCase();
  tableRows.forEach((row) => {
    const cols = row.querySelectorAll("td");
    if (cols[0].classList.contains("error")) return;
    const quoteId = cols[0].innerText.toLowerCase();
    const customer = cols[1].innerText.toLowerCase();
    const matchCustomer = customer.includes(input);
    const matchQuote = quoteId.includes(input);

    row.style.display = matchQuote || matchCustomer ? "" : "none";
  });
}

export function findCount(items) {
  let pending = items.filter((item) => item.status.toLowerCase() === "pending");
  let approved = items.filter(
    (item) => item.status.toLowerCase() === "approved"
  );
  let deleted = items.filter((item) => item.status.toLowerCase() === "deleted");
  let total = items.length;
  const counts = document.querySelectorAll(".recent-quotes .quotes-count");
  counts[0].innerText = pending.length;
  counts[1].innerText = approved.length;
  counts[2].innerText = deleted.length;
  counts[3].innerText = total;
}
