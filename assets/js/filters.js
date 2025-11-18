import { quotes } from "./quotes.js";

const filterHeader = document.querySelector(".filters .filter-header");
const collapseBtn = filterHeader.querySelector(".collapse-btn");
const filterGroupsList = document.querySelector(".filter-groups-list");
const tableBody = document.querySelector(".quotes-table tbody");
const statusButtons = document.querySelectorAll(".status-btn");
const filterTitles = document.querySelectorAll(".filter-title");
const searchResults = document.querySelector(".search-results-info");
const seeMoreBtn = document.querySelector(".see-more");
const checkBoxList = document.querySelector(".customer-name .checkbox-list");
const dateInputs = document.querySelectorAll(".date-input input");
const modesCheckBoxes = document.querySelectorAll(".checkbox-list.modes input");
const createBtn = document.querySelector(".create-quote-btn");
const nextBtn = document.querySelector(".next-btn");
const quoteSelect = document.querySelector(".quote-selection");
const searchBar = document.querySelector(".quotes-search-bar input");
const errMsg = document.querySelector(".err-message");
const quoteLinesModal = document.querySelector(".quote-lines-modal");
const linesTable = document.querySelector(".lines-table");
const filtersTableContainer = document.querySelector(
  ".filters-table-container"
);

let customersList;

filterHeader.addEventListener("click", () => {
  collapseBtn.classList.toggle("active");
  filterGroupsList.classList.toggle("collapsed");
});

statusButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("active");
  });
});

filterTitles.forEach((title) => {
  title.addEventListener("click", (e) => {
    e.stopPropagation();
    const filterBody = title.nextElementSibling;
    filterBody.classList.toggle("collapsed");
    title.classList.toggle("collapsed");
    const accordStatus = title.querySelector(".accord-status");
    if (filterBody.classList.contains("collapsed")) {
      accordStatus.textContent = "+";
    } else {
      accordStatus.textContent = "-";
    }
  });
});

document.querySelector(".select-all").addEventListener("click", (e) => {
  e.stopPropagation();
  statusButtons.forEach((btn) => btn.classList.add("active"));
  let filtered = searchedItemsFilter();
  filterMaster(filtered);
});

document.querySelector(".clear-all").addEventListener("click", (e) => {
  e.stopPropagation();
  statusButtons.forEach((btn) => btn.classList.remove("active"));
  let filtered = searchedItemsFilter();
  filterMaster(filtered);
});

function showResultsTable(data) {
  tableBody.innerHTML = "";
  const modeIcons = {
    call: "./assets/images/Dashboard/Call_icon.svg",
    email: "./assets/images/Dashboard/Email_icon.svg",
    ERP: "./assets/images/Dashboard/ERP_icon.svg",
  };
  data.forEach((data) => {
    const trow = document.createElement("tr");
    trow.innerHTML = `
      <td>
        <div class="id-cell">
          <img
            src="${modeIcons[data.mode]}"
            alt=""
          />
          <span class="quote-id">${data.quoteId}</span>
        </div>
      </td>
      <td>
        ${data.customerName} /
        ${data.contactNumber}
      </td>
      <td>${data.receivedDate}</td>
      <td>${
        data.status.toLowerCase() === "pending" ? "--" : data.approvedDate
      }</td>
      <td class="status ${data.status.toLowerCase()}">${data.status}</td>
      <td>${data.totalLineNo}</td>
      <td>
          $${data.totalPrice}
      </td>
    `;
    tableBody.appendChild(trow);
  });
}

showResultsTable(quotes);

createBtn.addEventListener("click", () => {
  let searched = searchBar.value.trim();
  const pattern = /^[A-Za-z0-9]+$/;
  if (searched === "") {
    showMessage("Quote Id must not be empty!");
    return;
  } else if (searched[0] !== "#") {
    showMessage("Quote Id must begin with `#`");
    return;
  } else if (searched.length < 5) {
    showMessage("Quote Id must be 5 characters long");
    return;
  } else if (!pattern.test(searched.slice(1))) {
    showMessage("Quote Id must contain only alphabets or numbers");
    return;
  } else if (quotes.find((item) => item.quoteId === searched)) {
    showMessage("Quote Id already exists!");
    return;
  }
  window.location.href = "./new-quote.html";
  sessionStorage.removeItem("selectedId");
  sessionStorage.removeItem("status");
  sessionStorage.setItem("newQuote", searched);
});

searchBar.addEventListener("change", () => {
  if (searchBar.value.trim() !== "") {
    errMsg.classList.remove("active");
  }
});

function showMessage(msg) {
  errMsg.innerText = msg;
  errMsg.classList.add("active");
}

showLess(4);

const searchByCustomer = document.querySelector(
  ".filter-body .search-box input"
);

searchByCustomer.addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  const matched = customersList.filter((item) => item.includes(q));
  customerFilter(matched);
});

function customerFilter(customers) {
  checkBoxList.innerHTML = "";

  if (!Array.isArray(customers) || customers.length === 0) {
    const box = document.createElement("label");
    box.innerText = "No Results!";
    checkBoxList.appendChild(box);
    seeMoreBtn.style.display = "none";
    showingAll = false;
    seeMoreBtn.textContent = "Show More";
    return [];
  }

  customers.forEach((item) => {
    const box = document.createElement("label");
    box.innerHTML = `<input type="checkbox" data-customer='${item}' /> ${item}`;
    checkBoxList.appendChild(box);
  });

  seeMoreBtn.style.display = customers.length > 4 ? "inline-block" : "none";
  showingAll = false;
  showLess(4);
  seeMoreBtn.textContent = "Show More";

  return customers;
}

let showingAll = false;

seeMoreBtn.addEventListener("click", () => {
  const boxes = Array.from(checkBoxList.children);
  if (boxes.length === 0) return;

  if (!showingAll) {
    boxes.forEach((item) => (item.style.display = "block"));
    seeMoreBtn.textContent = "Show Less";
    showingAll = true;
  } else {
    showLess(4);
    seeMoreBtn.textContent = "Show More";
    showingAll = false;
  }
});

document.addEventListener("click", (e) => {
  if (e.target.matches(".status-btn")) {
    let filtered = searchedItemsFilter();
    filterMaster(filtered);
  }
  if (e.target.closest(".quotes-table tbody tr")) {
    showLinesModal(e.target.parentElement.querySelector(".quote-id").innerText);
  }
  if (e.target.matches(".modal-close-btn") || e.target.matches(".cancel-btn")) {
    quoteLinesModal.close();
    document.querySelector("#check-all").checked = false;
  }
});

function showLinesModal(quoteId) {
  const foundItem = quotes.find((item) => item.quoteId === quoteId);
  quoteLinesModal.querySelector(".clicked-quote-id").innerText = quoteId;
  const q = foundItem.quote_details;
  const lineInfo = q.products;
  let tableBody = linesTable.querySelector("tbody");
  tableBody.innerHTML = "";
  Array.from({ length: Number(foundItem.totalLineNo) }, (_, index) => {
    let info = lineInfo[index % lineInfo.length];
    let trow = document.createElement("tr");
    trow.innerHTML = `
        <td class="checkbox"><input type="checkbox"></td>
        <td>${index + 1}</td>
        <td>${info.qty}</td>
        <td>
          <div class="item-desc">Lorem ipsum dolor sit.</div>
        </td>
        <td><a href="#" class="prod-id">${info.requested}</a></td>`;

    tableBody.appendChild(trow);
  });
  quoteLinesModal.showModal();
}

document.addEventListener("change", (e) => {
  if (e.target.matches(".filters input")) {
    let filtered = searchedItemsFilter();
    filterMaster(filtered);
  }
  if (e.target.matches("#check-all")) {
    const isChecked = e.target.checked;
    quoteLinesModal
      .querySelectorAll(`.quote-lines-modal input:not(#check-all)`)
      .forEach((item) => (item.checked = isChecked));
  }
  if (e.target.matches(`.quote-lines-modal input:not(#check-all)`)) {
    const inputs = quoteLinesModal.querySelectorAll(`input:not(#check-all)`);
    const allChecked = [...inputs].every((item) => item.checked);
    quoteLinesModal.querySelector("#check-all").checked = allChecked;
  }
});

function searchedItemsFilter() {
  let searchedVal = searchBar.value.toLowerCase();
  let filtered = quotes.filter((item) => {
    if (
      item.customerName.toLowerCase().includes(searchedVal) ||
      item.quoteId.toLowerCase().includes(searchedVal)
    ) {
      return item;
    }
  });
  return filtered;
}

function searchFilter() {
  let filtered = searchedItemsFilter();
  filterMaster(filtered);
  const list = new Set(filtered.map((item) => item.customerName.toLowerCase()));
  customersList = Array.from(list);
  customerFilter(customersList);
}

function showLess(noOfItems = 4) {
  const boxes = Array.from(checkBoxList.children);
  boxes.forEach((item, index) => {
    item.style.display = index >= noOfItems ? "none" : "block";
  });
}

export function filterMaster(filtered = null) {
  let [startDate, endDate] = Array.from(dateInputs).map((item) => item.value);
  let inputItems = checkBoxList.querySelectorAll("input");

  let filter1 = Array.from(statusButtons)
    .filter((item) => item.classList.contains("active"))
    .map((item) => item.dataset.status);

  let filter2 = Array.from(inputItems)
    .filter((item) => item.checked)
    .map((item) => item.dataset.customer);

  let filter3 = [startDate, endDate];

  let filter4 = Array.from(modesCheckBoxes)
    .filter((item) => item.checked)
    .map((item) => item.dataset.mode);

  if (!filtered) filtered = quotes;

  filtered = filterByStatus(filtered, filter1);
  filtered = filterByCustomer(filtered, filter2);
  filtered = filterByDate(filtered, filter3);
  filtered = filterByMode(filtered, filter4);

  renderResults(filtered);
}

function filterByStatus(data, activeStatuses) {
  if (activeStatuses.length === 0) return data;

  return data.filter((q) => activeStatuses.includes(q.status.toLowerCase()));
}

function filterByCustomer(data, selectedCustomers) {
  if (selectedCustomers.length === 0) return data;
  return data.filter((q) =>
    selectedCustomers.includes(q.customerName.toLowerCase())
  );
}

function filterByDate(data, [start, end]) {
  if (!start && !end) return data;

  return data.filter((q) => {
    const [month, day, year] = q.receivedDate.split("/").map(Number);
    const quoteDate = new Date(year, month - 1, day);

    const startDate = start
      ? new Date(start + "T00:00:00")
      : new Date("1900-01-01");

    const endDate = end ? new Date(end + "T23:59:59") : new Date("9999-12-31");

    return quoteDate >= startDate && quoteDate <= endDate;
  });
}

function filterByMode(data, selectedModes) {
  if (selectedModes.length === 0) return data;
  selectedModes = selectedModes.map((item) => item.toLowerCase());
  return data.filter((q) => selectedModes.includes(q.mode.toLowerCase()));
}

function renderResults(data) {
  showResultsTable(data);
}

nextBtn.addEventListener("click", () => {
  searchFilter();
});
