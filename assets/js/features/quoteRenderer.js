import { $, $$, create } from "../core/dom.js";
import { quotes } from "../quotes.js";

const infoBlocks = $$(".info-block .data, .info-block .subtext");

export function renderQuoteInfo(quoteInfo) {
  const q = quoteInfo.quote_details;
  const quoteId = $(".quote-id");
  const infoToDisplay = [
    q.bill_To.company_name,
    q.bill_To.address,
    q.ship_to.company_name,
    q.ship_to.address,
    q.po_no,
    q.job_no,
    q.buyer,
    q.delivery_date,
    quoteInfo.totalLineNo,
    "$ " + quoteInfo.totalPrice,
  ];

  quoteId.innerText = quoteInfo.quoteId;

  infoBlocks.forEach((block, index) => {
    block.innerText = infoToDisplay[index];
  });
}

export function renderLineRow(line, index) {
  const row = create("tr");
  row.innerHTML = `
    <td class="checkbox"><input type="checkbox"></td>
    <td class='item-no'>${index + 1}</td>
    <td><input type='number' min='1' value='${line.qty}' class='num'></td>

    <td>
      <div class="item-desc">Lorem ipsum dolor sit.</div>

      <div class='flexbox'>
        <img src='./assets/images/Order Pad/caret.svg' class='open-suggested'>
        <a href="#" class="product-id">${line.requested}</a>
        <span class="tag">tyd14xlp6</span>
        <span class="brand">- <i>Kanebridge</i></span>
      </div>

      <div class="text-muted">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </div>
    </td>

    <td class='score'>${line.score} %</td>
    <td>${line.available}</td>

    <td class="money">
      $ <input type='number' min='0' value='${
        line.unit_cost
      }' class='unit-cost num' />
    </td>

    <td class="percent">
      <input type='number' min='0' step='0.1' value='${
        line.margin
      }' class='margin num' /> %
    </td>

    <td>
      $ <input type='number' min='0' value='${
        line.selling_Price
      }' class='selling-price num' />
    </td>

    <td class="total-cost" style='border-right:1px solid white'>
      $ ${Number(line.selling_Price) * Number(line.qty)}
    </td>

    <td>
      <img src='./assets/images/Create/delete_icon.png' class='del-quote-btn' />
      <img src='./assets/images/Dashboard/Undo_icon.svg' class='undo-del-btn' />
    </td>
    <span class='add-note-tip'></span>
  `;

  return row;
}

export function renderQuoteTable(lines, totalLineNo) {
  const tableBody = $(".items-table tbody");
  const addLineBtn = $(".click-to-add-btn");
  const mainSection = $(".main-content-section");
  const selectedId = sessionStorage.getItem("selectedId");
  const importedLines = sessionStorage.getItem("selectedLines");

  if (importedLines) {
    let lines = JSON.parse(importedLines);
    let totalLines = lines.length;
    totalLineNo = totalLines;
    let quoteInfo = quotes.find(
      (item) => item.quoteId === selectedId
    ).quote_details;
    console.log(quoteInfo);
    let linesToImport = quoteInfo.products.filter((item, index) => {
      if (lines.includes(item.requested)) {
        return item;
      }
    });
    tableBody.innerHTML = "";
    console.log(totalLines);
    console.log(linesToImport);

    Array.from({ length: totalLineNo }, (_, i) => {
      console.log(i);
      const line = linesToImport[i % linesToImport.length];
      const row = renderLineRow(line, i);
      tableBody.appendChild(row);
    });
  } else {
    tableBody.innerHTML = "";

    Array.from({ length: totalLineNo }, (_, i) => {
      const line = lines[i % lines.length];
      const row = renderLineRow(line, i);
      tableBody.appendChild(row);
    });
  }

  if (tableBody.children.length > 0) {
    addLineBtn.querySelector("p").style.display = "none";
    addLineBtn.classList.add("bottom");
    mainSection.appendChild(addLineBtn);
  } else {
    addLineBtn.querySelector("p").style.display = "";
    addLineBtn.classList.remove("bottom");
  }
  sessionStorage.removeItem("selectedLines");
}
