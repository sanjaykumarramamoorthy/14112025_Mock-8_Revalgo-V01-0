function $(sel, ctx = document) {
  return ctx.querySelector(sel);
}

const table = $(".results-table .quotes-table") || $(".quotes-table");
const tbody = table ? $("tbody", table) : null;
const entriesSelect = $("#entries-select");
const tableInfo = $(".table-info");
const paginationList = $(".pagination-list");
const prevBtn = $(".page-prev");
const nextBtn = $(".page-next");

let currentPage = 1;
let perPage = entriesSelect ? Number(entriesSelect.value) : 10;

function getAllRows() {
  if (!tbody) return [];
  return Array.from(tbody.children).filter((r) => r.nodeName === "TR");
}

function renderPage(page = 1) {
  const rows = getAllRows();
  const total = rows.length;
  perPage = entriesSelect ? Number(entriesSelect.value) : perPage;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  currentPage = Math.min(Math.max(1, page), totalPages);

  rows.forEach((row, idx) => {
    const start = (currentPage - 1) * perPage;
    const end = start + perPage;
    row.style.display = idx >= start && idx < end ? "" : "none";
  });

  const startItem = total === 0 ? 0 : (currentPage - 1) * perPage + 1;
  const endItem = Math.min(total, currentPage * perPage);
  if (tableInfo)
    tableInfo.textContent = `Showing ${startItem} to ${endItem} of ${total} entries`;

  if (paginationList) {
    paginationList.innerHTML = "";
    const createPageItem = (n, active = false) => {
      const li = document.createElement("li");
      li.className = "page-item" + (active ? " active" : "");
      li.dataset.page = String(n);
      li.textContent = String(n);
      li.tabIndex = 0;
      li.addEventListener("click", () => renderPage(n));
      li.addEventListener("keydown", (e) => {
        if (e.key === "Enter") renderPage(n);
      });
      return li;
    };

    const maxButtons = 7;
    if (totalPages <= maxButtons) {
      for (let i = 1; i <= totalPages; i++)
        paginationList.appendChild(createPageItem(i, i === currentPage));
    } else {
      paginationList.appendChild(createPageItem(1, currentPage === 1));
      let left = Math.max(2, currentPage - 2);
      let right = Math.min(totalPages - 1, currentPage + 2);
      if (currentPage <= 3) {
        left = 2;
        right = 5;
      }
      if (currentPage >= totalPages - 2) {
        left = totalPages - 4;
        right = totalPages - 1;
      }

      if (left > 2) {
        const ell = document.createElement("li");
        ell.className = "page-ellipsis";
        ell.textContent = "...";
        paginationList.appendChild(ell);
      }
      for (let i = left; i <= right; i++)
        paginationList.appendChild(createPageItem(i, i === currentPage));
      if (right < totalPages - 1) {
        const ell = document.createElement("li");
        ell.className = "page-ellipsis";
        ell.textContent = "...";
        paginationList.appendChild(ell);
      }
      paginationList.appendChild(
        createPageItem(totalPages, currentPage === totalPages)
      );
    }
  }

  if (prevBtn) prevBtn.disabled = currentPage <= 1;
  if (nextBtn)
    nextBtn.disabled = currentPage >= Math.ceil(getAllRows().length / perPage);
}

function initPagination() {
  if (!tbody) return;

  if (entriesSelect)
    entriesSelect.addEventListener("change", () => renderPage(1));
  if (prevBtn)
    prevBtn.addEventListener("click", () => renderPage(currentPage - 1));
  if (nextBtn)
    nextBtn.addEventListener("click", () => renderPage(currentPage + 1));

  const ro = new MutationObserver(() => {
    renderPage(1);
  });
  ro.observe(tbody, { childList: true, subtree: false });

  renderPage(1);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPagination);
} else {
  initPagination();
}

export default { initPagination };
