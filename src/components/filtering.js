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
  
    if (action && action.name === 'clear') {
      const input = action.parentElement.querySelector('input');
      if (input) {
        input.value = '';
      }
      state[action.dataset.field] = '';
    }

    const filter = {};
    Object.keys(elements).forEach((key) => {
      const el = elements[key];

      if (el && ['INPUT', 'SELECT'].includes(el.tagName) && el.value) {
    
        filter[`filter[${el.name}]`] = el.value;
      }
    });

    return Object.keys(filter).length ? { ...query, ...filter } : query;
  };

  return {
    updateIndexes,
    applyFiltering,
  };
}