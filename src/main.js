import "./fonts/ys-display/fonts.css";
import "./style.css";
import { processFormData } from "./lib/utils.js";
import { initTable } from "./components/table.js";
import { initPagination } from "./components/pagination.js";
import { initSorting } from "./components/sorting.js";
import { initFiltering } from "./components/filtering.js";
import { initSearching } from "./components/searching.js";
import { api } from "./data.js";

function debounce(func, timeout = 500) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(this, args);
    }, timeout);
  };
}

function collectState() {
  const formData = new FormData(sampleTable.container);
  const state = processFormData(formData);
  const rowsPerPage = parseInt(state.rowsPerPage) || 10;
  const page = parseInt(state.page) || 1;
  return { ...state, rowsPerPage, page };
}

const settings = {
  tableTemplate: "table",
  rowTemplate: "row",
  search: "search",
  header: "header",
  filter: "filter",
  before: ["search", "header", "filter"],
  after: ["pagination"],
};

const sampleTable = initTable(settings, render);

let applyFiltering = null;
let updateIndexes = null;
let globalIndexes = null;
const applySearching = initSearching("search");
const applySorting = initSorting([
  sampleTable?.header?.elements?.sortByDate,
  sampleTable?.header?.elements?.sortByTotal,
]);
const { applyPagination, updatePagination } = initPagination(
  {    pages: sampleTable.pagination.elements,
    fromRow: document.querySelector(".from-row"),
    toRow: document.querySelector(".to-row"),
    totalRows: document.querySelector(".total-rows"),
  },
  (el, page, isCurrent) => {
    const input = el.querySelector("input");
    const label = el.querySelector("span");
    input.value = page;
    input.checked = isCurrent;
    label.textContent = page;
    return el;
  },
);

const appRoot = document.querySelector("#app");
appRoot.appendChild(sampleTable.container);

async function render(action) {
  let state = collectState();
  let query = {};

  query = applyPagination(query, state, action);

  if (applyFiltering) {
    query = applyFiltering(query, state, action);
  }

  if (applySearching) {
    query = applySearching(query, state, action);
  }

  query = applySorting(query, state, action);

  const { total, items } = await api.getRecords(query);

  updatePagination(total, query);

  sampleTable.render(items);
}

async function init() {
  const appRoot = document.querySelector("#app");

  const indexes = await api.getIndexes();
  window.globalIndexes = indexes;

  const { applyFiltering: newApplyFiltering, updateIndexes: newUpdateIndexes } =
    initFiltering(sampleTable.elements);
  applyFiltering = newApplyFiltering;
  updateIndexes = newUpdateIndexes;
  updateIndexes(sampleTable.elements, {
    searchBySeller: indexes.sellers || indexes,
  });

  appRoot.innerHTML = "";
  appRoot.appendChild(sampleTable.container);

  await render();
}

init();

