export function initFiltering(elements) {
  const updateIndexes = (elements, indexes) => {
    Object.keys(indexes).forEach((elementName) => {
      if (elements[elementName]) {
        Object.values(indexes[elementName]).forEach((name) => {
          const el = document.createElement("option");
          el.textContent = name;
          el.value = name;
          elements[elementName].append(el);
        });
      } else {
        console.warn(`Элемент с ключом '${elementName}' не найден в фильтрах`);
      }
    });
  };

  const applyFiltering = (query, state, action) => {
    if (action?.name === "clear") {
      Object.keys(elements).forEach((key) => (elements[key].value = ""));
      return {
        ...query,
        searchByCustomer: "",
        searchBySeller: "",
      };
    }
    const filter = {};
    Object.keys(elements).forEach((key) => {
      if (elements[key].value) {
        filter[key] = elements[key].value;
      }
    });

    return { ...query, ...filter };
  };

  return {
    updateIndexes,
    applyFiltering,
  };
}
