import { $, $$ } from "../core/dom.js";

const prodsDropdown = $("#productPopover");

let clickedTag;

let clickedSource;

const sourcingConfirmModal = $(".sourcing-confirm-modal");

document.addEventListener("click", (e) => {
  const clicked = e.target;
  if (clicked.matches(".tag")) {
    clickedTag = clicked;
    prodsDropdown.classList.add("active");
    console.log(e.clientX);
    prodsDropdown.style.left = `${e.clientX + 20}px`;
    prodsDropdown.style.top = `${e.clientY}px`;
    if (250 + e.clientY > window.innerHeight) {
      prodsDropdown.style.top = `${e.clientY / 1.5 - 20}px`;
    }
  }
  if (clicked.matches(".close-btn")) {
    prodsDropdown.classList.remove("active");
  }
  if (!clicked.closest(".products-popover") && !clicked.closest(".tag")) {
    prodsDropdown.classList.remove("active");
  }
  if (clicked.closest(".item")) {
    clickedSource = clicked.closest(".item");
    console.log(clicked.closest(".item").querySelector(".prod-tag").innerText);
    if (clicked.closest(".item").querySelector(".prod-tag").innerText === "S") {
      updateSource(true);
    } else {
      sourcingConfirmModal.showModal();
    }
    prodsDropdown.classList.remove("active");
  }
  if (clicked.matches(".confirm-sourcing")) {
    sourcingConfirmModal.close();
    updateSource(false);
  }
  if (clicked.matches(".no-btn")) {
    sourcingConfirmModal.close();
  }
});

const searchBar = $(".search-input", prodsDropdown);
const prodsList = $$(".item", prodsDropdown);

let notFound = document.createElement("li");
notFound.classList.add("item", "desc");
notFound.innerText = "No products found!";

searchBar.addEventListener("input", (e) => {
  prodsList.forEach((item) => {
    let pid = $("p.id", item).innerText;
    if (pid.toLowerCase().includes(e.target.value.toLowerCase())) {
      item.style.display = "";
    } else {
      item.style.display = "none";
    }
  });
  if (Array.from(prodsList).every((item) => item.style.display === "none")) {
    $(".list", prodsDropdown).appendChild(notFound);
  } else {
    notFound.remove();
  }
});

function updateSource(inStock) {
  console.log(inStock);
  console.log(clickedSource, clickedTag);
  let pid = $("p.id", clickedSource).firstChild.nodeValue.trim();
  console.log(pid);
  let sourceTag = document.createElement("span");
  let existing = $(".source-tag", clickedTag.parentElement);
  existing?.remove();
  sourceTag.classList.add("source-tag");
  if (inStock) {
    sourceTag.innerHTML = `<div> ${pid} <span class='stock-status green'>S</span> </div>`;
  } else {
    sourceTag.innerHTML = `<div> ${pid} <span class='stock-status red'>NS</span> </div>`;
  }
  clickedTag.insertAdjacentElement("afterend", sourceTag);
}
