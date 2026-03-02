const hasStorage = typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'

export const getBudgetFromStorage = () => {
  if (!hasStorage) return 0
  const stored = localStorage.getItem('budget')
  return stored ? Number(stored) : 0
}

export const getExpensesFromStorage = () => {
  if (!hasStorage) return []
  const stored = localStorage.getItem('expenses')
  return stored ? JSON.parse(stored) : []
}

export const initialState = {
  budget: getBudgetFromStorage(),
  modal: false,
  expenses: getExpensesFromStorage(),
  editingId: '',
  currentCategory: '',
}

export const budgetReducer = (state, action) => {
  switch (action.type) {
    case 'add-budget':
      return { ...state, budget: action.payload.budget }

    case 'show-modal':
      return { ...state, modal: true }

    case 'close-modal':
      return { ...state, modal: false, editingId: '' }

    case 'add-expense':
      return {
        ...state,
        expenses: [
          ...state.expenses,
          { ...action.payload.expense, id: new Date().getTime() },
        ],
        modal: false,
        editingId: '',
      }

    case 'remove-expense':
      return {
        ...state,
        expenses: state.expenses.filter((expense) => expense.id !== action.payload.id),
      }

    case 'get-expense-by-id':
      return { ...state, editingId: action.payload.id, modal: true }

    case 'update-expense':
      return {
        ...state,
        expenses: state.expenses.map((expense) =>
          expense.id === action.payload.expense.id ? action.payload.expense : expense
        ),
        modal: false,
        editingId: '',
      }

    case 'add-filter-category':
      return { ...state, currentCategory: action.payload.categoryId }

    case 'reset-app': {
      if (hasStorage) {
        localStorage.removeItem('budget')
        localStorage.removeItem('expenses')
      }
      return {
        ...initialState,
        budget: 0,
        expenses: [],
        modal: false,
        editingId: '',
        currentCategory: '',
      }
    }

    default:
      return state
  }
}
