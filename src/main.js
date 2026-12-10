import "./fonts/ys-display/fonts.css";
import "./style.css";
import { processFormData } from "./lib/utils.js";
import { initData } from "./data.js";
import * as sourceData from "./data/dataset_1.js";
import { initTable } from "./components/table.js";
import { initPagination } from "./components/pagination.js";
import { initFiltering } from "./components/filtering.js";
import { initSearching } from "./components/searching.js";
import { initSorting } from "./components/sorting.js";

const api = initData(sourceData.data);

const applySearching = initSearching("search");

function collectState() {
  const state = processFormData(new FormData(sampleTable.container));
  const rowsPerPage = parseInt(state.rowsPerPage);
  const page = parseInt(state.page ?? 1);
  return { ...state, rowsPerPage, page };
}

async function render(action) {
  let state = collectState();

  const from = state.totalFrom === "" ? undefined : parseFloat(state.totalFrom);
  const to = state.totalTo === "" ? undefined : parseFloat(state.totalTo);
  state.total = [from, to];

  delete state.totalFrom;
  delete state.totalTo;

  let query = applyPagination({}, state, action);
  query = applyFiltering(query, state, action);
  query = applySearching(query, state, action);
  query = applySorting(query, state, action);

  const { total, items } = await api.getRecords(query);

  updatePagination(total, { page: query.page, limit: query.limit });
  sampleTable.render(items);
}

const sampleTable = initTable(
  {
    tableTemplate: "table",
    rowTemplate: "row",
    before: ["search", "header", "filter"],
    after: ["pagination"],
  },
  render,
);

const applySorting = initSorting(Object.values(sampleTable.header.elements));

const { applyPagination, updatePagination } = initPagination(
  {
    pages: sampleTable.pagination.elements.pages,
    fromRow: sampleTable.pagination.elements.fromRow,
    toRow: sampleTable.pagination.elements.toRow,
    totalRows: sampleTable.pagination.elements.totalRows,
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

const { applyFiltering, updateIndexes } = initFiltering(
  sampleTable.filter.elements,
);

const appRoot = document.querySelector("#app");
appRoot.appendChild(sampleTable.container);

async function init() {
  const indexes = await api.getIndexes();

  updateIndexes(sampleTable.filter.elements, {
    searchBySeller: indexes.sellers,
    searchByCustomer: indexes.customers,
  });
  render();
}

init();
