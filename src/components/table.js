import { cloneTemplate } from "../lib/utils.js";

export function initTable(settings, onAction) {
  const pagination = { elements: {} };
  const { tableTemplate, rowTemplate, before, after } = settings;
  const root = cloneTemplate(tableTemplate);

  [...before].reverse().forEach((subName) => {
    const templateElement = settings[subName];
    if (!templateElement) return;
    const content = templateElement.content
      ? templateElement.content
      : templateElement;
    const cloned = cloneTemplate(content);
    root[subName] = cloned;
    if (cloned && cloned.container) {
      root.container.prepend(cloned.container);
    }
  });

  after.forEach((subName) => {
    const templateElement = settings[subName];
    if (templateElement) {
      const content = templateElement.content
        ? templateElement.content
        : templateElement;
      cloneTemplate(content);
    }
  });

  const formElement = root.container.querySelector("form");
  root.elements = {
    rows: root.container.querySelector('[data-name="rows"]'),
  };

  if (formElement) {
    formElement.addEventListener("change", (e) => onAction());
    formElement.addEventListener("reset", (e) =>
      setTimeout(() => onAction(), 0),
    );
    formElement.addEventListener("submit", (e) => {
      e.preventDefault();
      onAction(e.submitter);
    });
  }

  const render = (data) => {
    const dataArray = Array.isArray(data) ? data : [];
    const nextRows = dataArray.map((item) => {
      const row = cloneTemplate(rowTemplate);
      const map = {
        date: "date",
        customer: "customer_id",
        seller: "seller_id",
        total: "total_amount",
        id: "receipt_id",
      };

      Object.keys(row.elements).forEach((key) => {
        if (row.elements[key]) {
          const apiField = map[key] || key;
          let value = item[apiField];

          if (key === "seller" && window.globalIndexes?.sellers?.[value]) {
            value = window.globalIndexes.sellers[value];
          }
          if (key === "customer" && window.globalIndexes?.customers?.[value]) {
            value = window.globalIndexes.customers[value];
          }
          if (value === undefined) {
            value = item[key];
          }

          row.elements[key].textContent = value ?? "";
        }
      });
      return row.container;
    });

    if (root.elements.rows) {
      root.elements.rows.innerHTML = "";
      nextRows.forEach((row) => root.elements.rows.appendChild(row));
    }
  };

  return {
    ...root,
    pagination,
    render,
  };
}

