import { rules, createComparison } from "../lib/compare.js";

export function initSearching(searchField) {
  // @todo: #5.1 — настроить компаратор
  // Используем правило поиска по нескольким полям, как указано в задании
  const compare = createComparison({
    ...rules,
    searchMultipleFields: rules.searchMultipleFields(searchField, ['date', 'customer', 'seller'], false)
  });

  return (data, state, action) => {
    // @todo: #5.2 — применить компаратор
    // Поиск фильтрует данные аналогично модулю фильтрации
    return data.filter((row) => compare(row, state));
  };
}