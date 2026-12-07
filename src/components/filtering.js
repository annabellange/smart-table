import { createComparison, defaultRules } from "../lib/compare.js";

// @todo: #4.3 - настроить компаратор
const compare = createComparison(defaultRules);

export function initFiltering(elements, indexes) {
  // @todo: #4.1 - заполнить выпадающие списки опциями
  Object.keys(indexes).forEach((elementName) => {
    if (elements[elementName]) {
      indexes[elementName].forEach((name) => {
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        elements[elementName].append(option);
      });
    }
  });

  return (data, state, action) => {
    // @todo: #4.2 - обработать очистку поля
    if (action && action.name === "clear") {
      const parent = action.parentElement;
      const input = parent.querySelector("input");
      if (input) {
        input.value = "";
        state[input.dataset.field] = "";
      }
    }

    // @todo: #4.5 - отфильтровать данные используя компаратор
    return data.filter((row) => compare(row, state));
  };
}