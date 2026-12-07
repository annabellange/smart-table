export function initFiltering(elements) {
  const updateIndexes = (elements, indexes) => {
    Object.keys(indexes).forEach((elementName) => {
      const select = elements[elementName];
      if (!select) return;

      select.innerHTML = '<option value="">Все</option>';
      indexes[elementName].forEach((name) => {
        const el = document.createElement("option");
        el.textContent = name;
        el.value = name;
        select.append(el);
      });
    });
  };

  const applyFiltering = (query, state, action) => {
    const filter = {};
    Object.keys(elements).forEach((key) => {
      const el = elements[key];
      if (el && el.value) {
        filter[el.name] = el.value;
      }
    });

    return Object.assign({}, query, filter);
  };

  return { updateIndexes, applyFiltering };
}

