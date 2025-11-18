import { quotes } from "./quotes.js";
import { showTable } from "./dashboard.js";
import { updateChartsOnDateFilter } from "./charts.js";
import { chartFilter } from "./charts.js";

export let dateFiltered = quotes;

$("#date-range").daterangepicker({
  minDate: "01/01/2024",
  opens: "center",
  showDropdowns: true,
});

$("#date-range").on("apply.daterangepicker", function (ev, picker) {
  document.querySelector(".selected-time").textContent =
    picker.startDate.format("YYYY/MM/DD") +
    " - " +
    picker.endDate.format("YYYY/MM/DD");
  dateFilter([
    picker.startDate.format("MM/DD/YYYY"),
    picker.endDate.format("MM/DD/YYYY"),
  ]);
  updateStats(dateFiltered);
});

$("#date-range").on("cancel.daterangepicker", function (ev, picker) {
  const timelineListItems = document.querySelectorAll(
    ".timeline-dropdown .list-item"
  );
  timelineListItems.forEach((item) => {
    if (
      item.innerText.trim() ===
      document.querySelector(".selected-time").innerText
    ) {
      item.classList.add("active");
      return;
    }
    item.classList.remove("active");
  });
});

export function dateFilter(range) {
  let startDate, endDate;
  document.querySelector(".left-panel .search-input").value = "";
  const toStartOfDay = (date) => {
    date.setHours(0, 0, 0, 0);
    return date;
  };

  const toEndOfDay = (date) => {
    date.setHours(23, 59, 59, 999);
    return date;
  };

  if (Array.isArray(range)) {
    if (typeof range[0] === "object") {
      startDate = range[0];
      endDate = range[1];
    } else {
      startDate = toStartOfDay(parseDate(range[0]));
      endDate = toEndOfDay(parseDate(range[1]));
    }
  } else {
    switch (range) {
      case "today":
        startDate = toStartOfDay(new Date());
        endDate = toEndOfDay(new Date());
        break;

      case "yesterday": {
        const y = new Date();
        y.setDate(y.getDate() - 1);
        startDate = toStartOfDay(new Date(y));
        endDate = toEndOfDay(new Date(y));
        break;
      }

      case "last-week":
        endDate = toEndOfDay(new Date());
        startDate = toStartOfDay(new Date());
        startDate.setDate(endDate.getDate() - 7);
        break;

      case "last-30-days":
        endDate = toEndOfDay(new Date());
        startDate = toStartOfDay(new Date());
        startDate.setDate(endDate.getDate() - 30);
        break;

      case "last-6-months":
        endDate = toEndOfDay(new Date());
        startDate = toStartOfDay(new Date());
        startDate.setMonth(endDate.getMonth() - 5);
        break;

      default:
        console.warn("Unknown range:", range);
        return [];
    }
  }

  const filteredItems = quotes.filter((item) => {
    const apprDate = parseDate(item.approvedDate);
    return apprDate >= startDate && apprDate <= endDate;
  });
  showTable(filteredItems);
  if (dateFiltered) dateFiltered = filteredItems;
  findCount(filteredItems);
  updateChartsOnDateFilter(dateFiltered, startDate, endDate);
  const tabItems = document.querySelectorAll(".left-panel .tab-item");
  tabItems.forEach((item) => {
    item.addEventListener("click", () => {
      tabToChartFilter(dateFiltered, item.dataset.target, startDate, endDate);
    });
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest(".undo-modal .yes-btn")) {
      tabToChartFilter(
        dateFiltered,
        Array.from(tabItems).find((item) => item.classList.contains("active"))
          .dataset.target,
        startDate,
        endDate
      );
    }
  });

  tabItems.forEach((item) => item.classList.remove("active"));
  tabItems[3].classList.add("active");
}

export function parseDate(dateStr) {
  const [month, day, year] = dateStr.split("/");
  let date = new Date(Number(year), Number(month) - 1, Number(day));
  date.setHours(0, 0, 0, 0);
  return date;
}

export function findCount(items) {
  let pending = items.filter((item) => item.status.toLowerCase() === "pending");
  let approved = items.filter(
    (item) => item.status.toLowerCase() === "approved"
  );
  let deleted = items.filter((item) => item.status.toLowerCase() === "deleted");
  let total = items.length;
  const counts = document.querySelectorAll(".left-panel .quotes-count");
  counts[0].innerText = pending.length;
  counts[1].innerText = approved.length;
  counts[2].innerText = deleted.length;
  counts[3].innerText = total;
  document.querySelector(".chart-label .quotes-count").innerText = `${total}`;
  document.querySelector(
    ".right-panel .chart-label .quotes-count"
  ).innerText = `${total}`;
}

export function updateStats(dateFiltered) {
  let stats = document.querySelectorAll(".stats-bar .stat-desc span");
  if (dateFiltered?.length === 0) {
    stats.forEach((item) => {
      item.innerText = 0;
    });
    return;
  }
  let pending = dateFiltered.filter(
    (item) => item.status.toLowerCase() === "pending"
  ).length;
  let approved = dateFiltered.filter(
    (item) => item.status.toLowerCase() === "approved"
  ).length;
  let total = Number(pending) + Number(approved);
  let totalRevn = dateFiltered
    .filter((item) => item.status.toLowerCase() !== "deleted")
    .map((item) => Number(item.totalPrice))
    .reduce((agg, curr) => agg + curr);
  totalRevn =
    "$" +
    Number(totalRevn).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  const statsArray = [total, approved, pending, totalRevn];
  stats.forEach((item, index) => {
    item.innerText = statsArray[index];
  });
}

dateFilter("last-6-months");
updateStats(dateFiltered);

function tabToChartFilter(data, activeTab, date1, date2) {
  chartFilter(data, activeTab, date1, date2);
}

const tabItems = document.querySelectorAll(".left-panel .tab-item");
tabItems[1].click();
