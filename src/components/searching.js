export function initSearching(searchField) {
  // @todo: #5.1 — настроить компаратор

  return (query, state, action) => {
    // @todo: #5.2 — применить компаратор
    if (state[searchField]) {
      return Object.assign({}, query, {
        [searchField]: state[searchField],
      });
    }

    return query;
  };
}

