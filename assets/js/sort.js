import { dateFiltered} from './dateFilter.js';
import { tabItems, tabFilter } from './tabs.js';
import { showTable } from './dashboard.js';

const sortItems = document.querySelectorAll(".left-panel .sort");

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
    sorted = dateFiltered.sort(
      (a, b) => new Date(a.receivedDate) - new Date(b.receivedDate)
    );
  } else if (target === "approvedDate") {
    sorted = dateFiltered.sort(
      (a, b) => new Date(a.approvedDate) - new Date(b.approvedDate)
    );
  } else if (target === "totalPrice") {
    sorted = dateFiltered.sort(
      (a, b) => Number(a.totalPrice) - Number(b.totalPrice)
    );
  } else if (target === "totalLineNo") {
    sorted = dateFiltered.sort(
      (a, b) => Number(a.totalLineNo) - Number(b.totalLineNo)
    );
  } else {
    sorted = dateFiltered.sort((a, b) => a[target].localeCompare(b[target]));
  }
  let activeTab = Array.from(tabItems).find((item) =>
    item.classList.contains("active")
  );
  if (rev) {
    showTable(sorted.reverse());
  } else showTable(sorted);
  tabFilter(activeTab.dataset.target);
}