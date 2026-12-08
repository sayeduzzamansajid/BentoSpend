import { createContext, useContext, useReducer } from 'react';
import { INITIAL_EXPENSES } from '../data/expensesData';

const ExpenseContext = createContext(null);
const ExpenseDispatchContext = createContext(null);

const initialState = {
  expenses: INITIAL_EXPENSES,
  searchQuery: '',
  selectedCategory: 'All',
  sortBy: 'date-desc',
  isFormModalOpen: false,
  editingExpense: null,
  deleteTarget: null,
  toast: null,
};

function expenseReducer(state, action) {
  switch (action.type) {
    case 'ADD_EXPENSE': {
      return {
        ...state,
        expenses: [action.payload, ...state.expenses],
        isFormModalOpen: false,
        editingExpense: null,
      };
    }
    case 'UPDATE_EXPENSE': {
      return {
        ...state,
        expenses: state.expenses.map((item) =>
          item.id === action.payload.id ? action.payload : item
        ),
        isFormModalOpen: false,
        editingExpense: null,
      };
    }
    case 'DELETE_EXPENSE': {
      return {
        ...state,
        expenses: state.expenses.filter((item) => item.id !== action.payload),
        deleteTarget: null,
      };
    }
    case 'SET_SEARCH_QUERY': {
      return {
        ...state,
        searchQuery: action.payload,
      };
    }
    case 'SET_SELECTED_CATEGORY': {
      return {
        ...state,
        selectedCategory: action.payload,
      };
    }
    case 'SET_SORT_BY': {
      return {
        ...state,
        sortBy: action.payload,
      };
    }
    case 'RESET_FILTERS': {
      return {
        ...state,
        searchQuery: '',
        selectedCategory: 'All',
        sortBy: 'date-desc',
      };
    }
    case 'OPEN_ADD_MODAL': {
      return {
        ...state,
        isFormModalOpen: true,
        editingExpense: null,
      };
    }
    case 'OPEN_EDIT_MODAL': {
      return {
        ...state,
        isFormModalOpen: true,
        editingExpense: action.payload,
      };
    }
    case 'CLOSE_FORM_MODAL': {
      return {
        ...state,
        isFormModalOpen: false,
        editingExpense: null,
      };
    }
    case 'OPEN_DELETE_MODAL': {
      return {
        ...state,
        deleteTarget: action.payload,
      };
    }
    case 'CLOSE_DELETE_MODAL': {
      return {
        ...state,
        deleteTarget: null,
      };
    }
    case 'SHOW_TOAST': {
      return {
        ...state,
        toast: action.payload,
      };
    }
    case 'HIDE_TOAST': {
      return {
        ...state,
        toast: null,
      };
    }
    default: {
      throw new Error(`Unhandled action type: ${action.type}`);
    }
  }
}

export function ExpenseProvider({ children }) {
  const [state, dispatch] = useReducer(expenseReducer, initialState);

  return (
    <ExpenseContext.Provider value={state}>
      <ExpenseDispatchContext.Provider value={dispatch}>
        {children}
      </ExpenseDispatchContext.Provider>
    </ExpenseContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useExpenseState() {
  const context = useContext(ExpenseContext);
  if (context === null) {
    throw new Error('useExpenseState must be used within an ExpenseProvider');
  }
  return context;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useExpenseDispatch() {
  const context = useContext(ExpenseDispatchContext);
  if (context === null) {
    throw new Error('useExpenseDispatch must be used within an ExpenseProvider');
  }
  return context;
}
