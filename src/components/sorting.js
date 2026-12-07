import { sortMap } from "../lib/sort.js"; 

export function initSorting(columns) {
 
  return (query, state, action) => {
    let field = null;
    let order = null;

    if (action && action.name === 'sort') {

      const sortButton = action.target;
      const currentState = sortButton.dataset.value || 'none';
      const nextState = sortMap[currentState];
      
      sortButton.dataset.value = nextState;
      field = sortButton.dataset.field;
      order = nextState === 'none' ? null : nextState;
    } else {
    
      const allButtons = document.querySelectorAll('button[data-field]');
      const activeButton = Array.from(allButtons).find(btn => btn.dataset.value !== 'none' && btn.dataset.value !== '');
      
      if (activeButton) {
        field = activeButton.dataset.field;
        order = activeButton.dataset.value;
      }
    }

    const sort = (field && order) ? `${field}:${order}` : null;

    return sort ? Object.assign({}, query, { _sort: field, _order: order }) : query;
  };
}
