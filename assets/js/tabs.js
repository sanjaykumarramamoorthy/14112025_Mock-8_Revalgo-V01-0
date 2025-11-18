import { showTable } from "./dashboard.js";
import { filterTable } from "./tableSearch.js";

export const tabItems = document.querySelectorAll(".left-panel .tab-item");
const searchBar = document.querySelector(".left-panel .search-input");

tabItems.forEach((item) => {
  item.addEventListener("click", () => {
    tabItems.forEach((item) => item.classList.remove("active"));
    item.classList.add("active");
    tabFilter(item.dataset.target);
  });
});

export async function tabFilter(target) {
  let { dateFiltered } = await import("./dateFilter.js");

  const searched = searchBar.value.trim();
  if (target === "all") {
    showTable(dateFiltered);
    if (searched !== "") {
      filterTable(searched);
    }
    return;
  }
  const filtered = dateFiltered.filter(
    (item) => item.status.toLowerCase() === target.toLowerCase()
  );
  showTable(filtered);
  if (searched !== "") {
    filterTable(searched);
  }
}

tabItems[1].click();
