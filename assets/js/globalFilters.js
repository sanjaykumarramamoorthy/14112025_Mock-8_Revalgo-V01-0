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
const searchBar = document.querySelector(".search-box input");
const sortItems = document.querySelectorAll(".quotes-table thead .sort");
const newQuoteBtn = document.querySelector(".new-quote-btn");
const chipsList = document.querySelector(".filtered-chips");
const tableSearchBar = document.querySelector(".table-search-bar input");
const topFiltersBar = document.querySelector(".top-filters-bar");
const clearFilterBtn = document.querySelector(".clear-filter-btn");
const searchedVal = sessionStorage.getItem("searched");
const refreshBtn = document.querySelector(".refresh-btn");

let filtered;

newQuoteBtn.addEventListener("click", () => {
  window.location.href = "./create.html";
});

function globalSearchFilter(value) {
  filtered = quotes.filter((item) => {
    if (item.customerName.toLowerCase().includes(value.trim().toLowerCase())) {
      return item;
    }
  });
  document.querySelector(".searched-item strong").innerText = `"${value}"`;
  document.querySelector(".no-of-items").innerText = `${filtered.length} items`;
}

globalSearchFilter(searchedVal);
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
  searchFilter();
});

document.querySelector(".clear-all").addEventListener("click", (e) => {
  e.stopPropagation();
  statusButtons.forEach((btn) => btn.classList.remove("active"));
  topFiltersBar.style.display = "none";
  searchFilter();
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
        <br >
        <span class="cid">${data.contactNumber}</span>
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

showResultsTable(filtered);

const list = new Set(filtered.map((item) => item.customerName.toLowerCase()));
let customers = Array.from(list);

customers.forEach((item) => {
  const box = document.createElement("label");
  box.innerHTML = `<input type="checkbox" data-customer='${item}' /> ${item}`;
  checkBoxList.appendChild(box);
});

if (customers.length < 5) {
  seeMoreBtn.style.display = "none";
} else {
  seeMoreBtn.style.display = "";
}

showLess(4);

const searchByCustomer = document.querySelector(
  ".filter-body .search-box input"
);

searchByCustomer.addEventListener("input", () => {
  customerFilter();
});

function customerFilter() {
  checkBoxList.innerHTML = "";
  const filtered = [];

  for (let item of customers) {
    if (item.includes(searchByCustomer.value.toLowerCase())) {
      const box = document.createElement("label");
      box.innerHTML = `<input type="checkbox" data-customer='${item}' /> ${item}`;
      checkBoxList.appendChild(box);
      filtered.push(item);
    }
  }

  if (filtered.length === 0) {
    const box = document.createElement("label");
    box.innerText = "No Results!";
    checkBoxList.appendChild(box);
    seeMoreBtn.style.display = "none";
  } else {
    seeMoreBtn.style.display = filtered.length > 4 ? "inline-block" : "none";
  }

  showLess(4);
  showingAll = false;
  seeMoreBtn.textContent = "Show More";
  return filtered;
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
    searchFilter();
  }
  if (chipsList.children.length < 1) {
    topFiltersBar.style.display = "none";
  }
  if (e.target.matches(".chip-item")) {
    chipsList.removeChild(e.target);
  }
});

document.addEventListener("change", (e) => {
  if (e.target.matches(".filters input")) {
    searchFilter();
  }
  if (chipsList.children.length < 1) {
    topFiltersBar.style.display = "none";
  }
});

function searchFilter() {
  filterMaster(filtered);
}

function showLess(noOfItems = 4) {
  const boxes = Array.from(checkBoxList.children);
  boxes.forEach((item, index) => {
    item.style.display = index >= noOfItems ? "none" : "block";
  });
}

export function filterMaster(filteredData = null) {
  if (!filteredData) filteredData = filtered;

  let [startDate, endDate] = Array.from(dateInputs).map((item) => item.value);

  let filter1 = Array.from(statusButtons)
    .filter((item) => item.classList.contains("active"))
    .map((item) => item.dataset.status);

  let inputItems = checkBoxList.querySelectorAll("input");
  let filter2 = Array.from(inputItems)
    .filter((item) => item.checked)
    .map((item) => item.dataset.customer);

  let filter3 = [startDate, endDate];

  let filter4 = Array.from(modesCheckBoxes)
    .filter((item) => item.checked)
    .map((item) => item.dataset.mode);

  updateFilterChips({
    statuses: filter1,
    customers: filter2,
    dates: filter3,
    modes: filter4,
  });

  let result = filterByStatus(filteredData, filter1);
  result = filterByCustomer(result, filter2);
  result = filterByDate(result, filter3);
  result = filterByMode(result, filter4);

  renderResults(result);
}

function updateFilterChips(filters) {
  chipsList.innerHTML = "";

  filters.statuses.forEach((status) => {
    addChip(status, "status");
  });

  filters.customers.forEach((cust) => {
    addChip(cust, "customer");
  });

  const [start, end] = filters.dates;
  if (start) addChip("From " + start, "startDate");
  if (end) addChip("To " + end, "endDate");

  filters.modes.forEach((mode) => {
    addChip(mode, "mode");
  });
}

function addChip(label, type) {
  console.log("chip added");
  topFiltersBar.style.display = "flex";
  const chip = document.createElement("li");
  chip.classList.add("chip-item");
  chip.dataset.type = type;
  chip.dataset.value = label;
  chip.innerHTML = `&times; ${label}`;
  chipsList.appendChild(chip);
}

document.addEventListener("click", (e) => {
  if (e.target.matches(".chip-item")) {
    const type = e.target.dataset.type;
    const value = e.target.dataset.value.toLowerCase();

    removeFilter(type, value);
    searchFilter();
  }
});

function removeFilter(type, value) {
  if (chipsList.children.length < 1) {
    topFiltersBar.style.display = "none";
  }
  if (type === "status") {
    document
      .querySelector(`[data-status='${value}']`)
      .classList.remove("active");
  }

  if (type === "customer") {
    console.log(value)
    const box = checkBoxList.querySelector(`input[data-customer='${value}']`);
    if (box) box.checked = false;
  }

  if (type === "startDate") {
    dateInputs[0].value = "";
  }

  if (type === "endDate") {
    dateInputs[1].value = "";
  }

  if (type === "mode") {
    const box = document.querySelector(`.modes input[data-mode='${value}']`);
    if (box) box.checked = false;
  }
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

sortItems.forEach((item) => {
  item.addEventListener("click", () => {
    item.classList.toggle("reverse");
  });
});

sortItems.forEach((item) =>
  item.addEventListener("click", () => {
    sortData(
      item.parentElement.dataset.sort,
      item.classList.contains("reverse") ? false : true
    );
  })
);

function sortData(target, rev = false) {
  let sorted;
  if (target === "receivedDate") {
    sorted = filtered.sort(
      (a, b) => new Date(a.receivedDate) - new Date(b.receivedDate)
    );
  } else if (target === "approvedDate") {
    sorted = filtered.sort(
      (a, b) => new Date(a.approvedDate) - new Date(b.approvedDate)
    );
  } else if (target === "totalPrice") {
    sorted = filtered.sort(
      (a, b) => Number(a.totalPrice) - Number(b.totalPrice)
    );
  } else if (target === "totalLineNo") {
    sorted = filtered.sort(
      (a, b) => Number(a.totalLineNo) - Number(b.totalLineNo)
    );
  } else {
    sorted = filtered.sort((a, b) => a[target].localeCompare(b[target]));
  }
  if (rev) {
    showResultsTable(sorted.reverse());
  } else showResultsTable(sorted);
}

tableSearchBar.addEventListener("input", (e) => {
  let results = filtered.filter((item) => {
    if (
      item.customerName.toLowerCase().includes(e.target.value.toLowerCase()) ||
      item.quoteId.toLowerCase().includes(e.target.value.toLowerCase())
    ) {
      return item;
    }
  });
  filterMaster(results);
});

clearFilterBtn.addEventListener("click", () => {
  statusButtons.forEach((btn) => btn.classList.remove("active"));
  Array.from(checkBoxList.querySelectorAll("input")).forEach((input) => {
    input.checked = false;
  });
  dateInputs[0].value = "";
  dateInputs[1].value = "";
  modesCheckBoxes.forEach((box) => (box.checked = false));
  topFiltersBar.style.display = "none";
  searchFilter();
});

refreshBtn.addEventListener("click", () => {
  filtered = quotes;
  document.querySelector(".searched-item strong").innerText = `"All"`;
  document.querySelector(".no-of-items").innerText = `${quotes.length} items`;
  statusButtons.forEach((btn) => btn.classList.remove("active"));
  Array.from(checkBoxList.querySelectorAll("input")).forEach((input) => {
    input.checked = false;
  });
  dateInputs[0].value = "";
  dateInputs[1].value = "";
  modesCheckBoxes.forEach((box) => (box.checked = false));
  topFiltersBar.style.display = "none";
  customers = quotes.map((item) => item.customerName.toLowerCase());
  customerFilter();
  searchFilter();
});
