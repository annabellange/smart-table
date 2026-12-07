import { getPages } from "../lib/utils.js";

export const initPagination = (
  { pages, fromRow, toRow, totalRows },
  createPage,
) => {
  let pageCount;
  let pageTemplate = null;

  if (pages && pages.firstElementChild) {
    pageTemplate = pages.firstElementChild.cloneNode(true);
    pages.firstElementChild.remove();
  }

  const applyPagination = (query, state, action) => {
    let page = state.page;
    const limit = state.rowsPerPage;

    let actionName = "";
    if (action) {
      actionName =
        action.name ||
        action.getAttribute("name") ||
        action.dataset.action ||
        "";
    }

    switch (actionName) {
      case "prev":
        page = Math.max(1, page - 1);
        break;
      case "next":
        page = Math.min(pageCount || 1, page + 1);
        break;
      case "first":
        page = 1;
        break;
      case "last":
        page = pageCount;
        break;
    }

    return Object.assign({}, query, { limit, page });
  };

  const updatePagination = (total, { page, limit }) => {
    pageCount = Math.ceil(total / limit);

    const visiblePages = getPages(page, pageCount, 5);
    if (pages && pageTemplate) {
      pages.replaceChildren(
        ...visiblePages.map((pageNumber) => {
          const el = pageTemplate.cloneNode(true);
          return createPage(el, pageNumber, pageNumber === page);
        }),
      );
    }

    if (fromRow) fromRow.textContent = Math.min((page - 1) * limit + 1, total);
    if (toRow) toRow.textContent = Math.min(page * limit, total);
    if (totalRows) totalRows.textContent = total;
  };

  return { applyPagination, updatePagination };
};

