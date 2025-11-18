import { dateFilter, dateFiltered, updateStats } from "./dateFilter.js";
import { updateDashboard } from "./addWidgets.js";
import { quotes } from "./quotes.js";
import { tabFilter } from "./tabs.js";
import { findCount } from "./tableSearch.js";

const tableBody = document.querySelector(".left-panel .quotes-table tbody");
const timelineSelect = document.querySelector(".filter-select");
const timelineDropdown = document.querySelector(".timeline-dropdown");
const dateRange = document.querySelector("#date-range");
const addWidgetBtn = document.querySelector(".add-widget-btn");
const addWidgetDD = document.querySelector(".add-widget-dropdown");
const selectAll = document.querySelector("input#all");
const selectedTime = document.querySelector(".selected-time");
const newQuoteBtn = document.querySelector(".new-quote-btn");
const undoModal = document.querySelector(".undo-modal");
const topTransHeader = document.querySelector(
  ".top-transactions .panel-header"
);

newQuoteBtn.addEventListener("click", () => {
  window.location.href = "./create.html";
});

const checkBoxes = document.querySelectorAll(
  `.widgets-list input[type='checkbox']`
);
const timelineListItems = document.querySelectorAll(
  ".timeline-dropdown .list-item"
);

const modeIcons = {
  call: "./assets/images/Dashboard/Call_icon.svg",
  email: "./assets/images/Dashboard/Email_icon.svg",
  ERP: "./assets/images/Dashboard/ERP_icon.svg",
};

export function showTable(data) {
  let quotesData;
  quotesData = data;
  if (data.length === 0) {
    tableBody.innerHTML = `<tr><td colspan='8' class='error'>No quotes!</td></tr>`;
    return;
  }
  tableBody.innerHTML = "";
  quotesData.forEach((data) => {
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
        <br>
        <span class="cid">${data.contactNumber}</span>
      </td>
      <td>${data.receivedDate}</td>
      <td>${
        data.status.toLowerCase() === "pending" ? "--" : data.approvedDate
      }</td>
      <td class="status ${data.status.toLowerCase()}">${data.status}</td>
      <td>${data.totalLineNo}</td>
      <td>
        <div class="flexbox total-price">
          $${data.totalPrice}
        </div>
      </td>
      <td>
          ${
            data.status.toLowerCase() === "deleted"
              ? "<button class='undo-btn'>Undo</button>"
              : '<span class="plus"><img src="./assets/images/Dashboard/Add_icon.svg" alt="" /></span>'
          }
      </td>
    `;
    tableBody.appendChild(trow);
  });
}

let quoteToUndo;

topTransHeader.addEventListener("click", () => {
  topTransHeader.classList.toggle("active");
});

timelineSelect.addEventListener("click", () => {
  timelineDropdown.classList.toggle("active");
});

timelineListItems.forEach((item) => {
  item.addEventListener("click", () => {
    timelineListItems.forEach((item) => item.classList.remove("active"));
    item.classList.add("active");

    if (item.innerText.toLowerCase() === "custom") {
      dateRange.click();
      timelineDropdown.classList.toggle("active");
      return;
    }
    dateFilter(item.dataset.range);
    updateStats(dateFiltered);
    selectedTime.textContent = item.innerText;
  });
});

document.addEventListener("click", (e) => {
  if (
    !timelineDropdown.contains(e.target) &&
    !timelineSelect.contains(e.target)
  ) {
    timelineDropdown.classList.remove("active");
  }
  const clickedInside =
    e.target.closest(".add-widget-dropdown") ||
    e.target.closest(".add-widget-btn");

  if (!clickedInside) {
    addWidgetBtn.classList.remove("active");
    addWidgetDD.classList.remove("active");
  }
  if (e.target.matches(".yes-btn") || e.target.matches(".no-btn")) {
    undoModal.close();
  }
  if (e.target.closest(".plus")) {
    const row = e.target.closest("tr");
    let qId = row.querySelector(".quote-id").innerText.trim();
    sessionStorage.setItem("selectedId", qId);
    window.location.href = "./new-quote.html";
  }
  if (e.target.closest(".undo-btn")) {
    undoModal.showModal();
    quoteToUndo = e.target.closest("tr").querySelector(".quote-id").innerText;
    console.log(quoteToUndo, "s");
  }
  if (e.target.closest(".undo-modal .yes-btn")) {
    console.log(quoteToUndo);
    undoQuote(quoteToUndo);
  }
  if (e.target.matches(".no-btn")) {
    undoModal.close();
  }
});

addWidgetBtn.addEventListener("click", () => {
  addWidgetDD.classList.toggle("active");
});

let widgetCheckStatus = {};

checkBoxes.forEach((box) => {
  if (box.id === "all") return;
  box.addEventListener("change", () => {
    checkBoxes.forEach((item) => {
      widgetCheckStatus[item.id] = item.checked;
    });
    selectAll.checked = false;
    widgetCheckStatus["all"] = false;
    updateDashboard(widgetCheckStatus);
    return;
  });
});

selectAll.addEventListener("change", () => {
  checkBoxes.forEach((item) => (item.checked = true));
  for (let i in widgetCheckStatus) {
    widgetCheckStatus[i] = true;
  }
  updateDashboard(widgetCheckStatus);
});

const notFound = document.createElement("tr");
notFound.innerHTML = `<td colspan='8' class='error'>No quotes found!</td>`;

const observer = new MutationObserver(() => {
  const children = Array.from(tableBody.children);

  const allHidden = children.every(
    (child) => window.getComputedStyle(child).display === "none"
  );

  if (allHidden) {
    if (!tableBody.contains(notFound)) {
      tableBody.appendChild(notFound);
    }
  } else {
    if (tableBody.contains(notFound)) notFound.remove();
  }
});

observer.observe(tableBody, {
  attributes: true,
  attributeFilter: ["style"],
  subtree: true,
});

tableBody.addEventListener("click", (e) => {
  if (e.target.closest(".quote-id")) {
    let clickedId = e.target.innerText.trim();
    sessionStorage.setItem("selectedId", clickedId);
    sessionStorage.setItem(
      "status",
      quotes.find((item) => item.quoteId === clickedId).status
    );
    window.location.href = "./quote-view.html";
  }
});

function undoQuote(quoteId) {
  let pendingQuotes = sessionStorage.getItem("pendingQuotes");
  let quotesToPush = [quoteId];
  if (pendingQuotes) {
    let existingIDs = JSON.parse(pendingQuotes);
    quotesToPush = [quoteId, ...existingIDs];
  }
  sessionStorage.setItem("pendingQuotes", JSON.stringify(quotesToPush));
  quotes.forEach((item) => {
    if (quotesToPush.includes(item.quoteId)) {
      item.status = "Pending";
    }
  });
  findCount(dateFiltered);
  updateStats(dateFiltered);
  const tabItems = document.querySelectorAll(".left-panel .tab-item");
  let activeTab = Array.from(tabItems).find((item) =>
    item.classList.contains("active")
  );
  tabFilter(activeTab.dataset.target);
}
