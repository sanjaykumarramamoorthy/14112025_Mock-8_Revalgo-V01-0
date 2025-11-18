import { $, $$ } from "../core/dom.js";
import { quotes } from "../quotes.js";
import { availableProducts } from "../products.js";

export function saveQuote(quoteId) {
  let isExisting = quotes.find((item) => {
    console.log(item.quoteId, quoteId);
    if (item.quoteId === quoteId) {
      return item;
    }
  });
  if (isExisting) {
    let pendingQuotes = sessionStorage.getItem("pendingQuotes");
    if (pendingQuotes) {
      pendingQuotes = JSON.parse(pendingQuotes);
      sessionStorage.setItem(
        "pendingQuotes",
        JSON.stringify([isExisting.quoteId, ...pendingQuotes])
      );
    } else {
      sessionStorage.setItem(
        "pendingQuotes",
        JSON.stringify([isExisting.quoteId])
      );
    }
  } else {
    createNewQuote(quoteId);
  }
}

function createNewQuote(quoteId) {
  const rows = $$(".items-table tbody tr");
  const prodDetails = [];

  rows.forEach((row, index) => {
    const qty = $(".num", row)?.value?.trim() || "";
    const productId = $(".product-id", row)?.innerText?.trim() || "";
    const score = $(".score", row)?.innerText?.trim() || "";
    const margin = $(".num.margin", row)?.value;
    const unitCost = $(".unit-cost", row)?.value;
    const selling_Price = ((100 - margin) / 100) * unitCost;

    prodDetails.push({
      line: index + 1,
      requested: productId,
      qty: Number(qty),
      score,
      margin: Number(margin).toFixed(2),
      unit_cost: Number(unitCost).toFixed(2),
      selling_Price,
      total_price: Number(qty) * selling_Price,
    });
  });

  console.log(prodDetails);

  const now = new Date();

  const quoteInfo = {
    quoteId: `${quoteId}`,
    customerName: "Luis Barr",
    contactNumber: "261-225-6571",
    approvedDate: "02/03/2025",
    status: "Pending",
    totalLineNo: prodDetails.length,
    totalPrice: 0,
    quote_details: {
      bill_To: {
        company_name: "astral india pvt.limited",
        address: "605 Knowllwood Street, Brick,Nj 08724",
      },
      ship_to: {
        company_name: "astral india pvt.limited",
        address: "605 Knowllwood Street, Brick,Nj 08724",
      },
      po_no: "AB32109/1054",
      job_no: "AB32109FD/1201",
      buyer: "astral india pvt limited",
      delivery_date: "12/26/2025",
      products: prodDetails,
    },
    receivedDate: formatDate(now),
    mode: "call",
  };

  console.log(quoteInfo);
}

function formatDate(d) {
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${month}/${day}/${year}`;
}
