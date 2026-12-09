import { useExpenseDispatch, useExpenseState } from '../context/ExpenseContext';
import ExpenseItem from './ExpenseItem';

export default function ExpenseList() {
  const { expenses, searchQuery, selectedCategory, sortBy } = useExpenseState();
  const dispatch = useExpenseDispatch();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredExpenses = expenses
    .filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        normalizedQuery === '' ||
        item.title.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'date-asc':
          return new Date(a.date) - new Date(b.date);
        case 'amount-desc':
          return Number(b.amount) - Number(a.amount);
        case 'amount-asc':
          return Number(a.amount) - Number(b.amount);
        case 'date-desc':
        default:
          return new Date(b.date) - new Date(a.date);
      }
    });

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-[#111827]">
            Transactions &amp; Records
          </h2>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#80A1C1]/20 text-[#111827]">
            {filteredExpenses.length}{' '}
            {filteredExpenses.length === 1 ? 'Record' : 'Records'}
          </span>
        </div>
        <div className="text-xs text-[#6B7280] hidden sm:block">
          Click pencil to edit, trash to delete
        </div>
      </div>

      {/* Case 1: List is completely empty */}
      {expenses.length === 0 && (
        <div className="bg-white rounded-3xl p-12 text-center border border-dashed border-[#111827]/20 shadow-sm">
          <img
            src="/assets/empty-state.svg"
            alt="Empty state"
            className="w-36 h-36 mx-auto mb-5"
          />
          <h3 className="text-xl font-bold text-[#111827]">List is empty!</h3>
          <p className="text-sm text-[#6B7280] mt-2 mb-6 max-w-md mx-auto">
            You haven&apos;t recorded any expenses yet. Keep your finances
            organized by adding your first transaction.
          </p>
          <button
            type="button"
            onClick={() => dispatch({ type: 'OPEN_ADD_MODAL' })}
            className="inline-flex items-center gap-2 bg-[#FAD4C0] hover:bg-[#f5c0a7] text-[#111827] px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-sm cursor-pointer border border-[#111827]/10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4v16m8-8H4"
              />
            </svg>
            <span>Add First Expense</span>
          </button>
        </div>
      )}

      {/* Case 2: Search or Filter yielded 0 results */}
      {expenses.length > 0 && filteredExpenses.length === 0 && (
        <div className="bg-white rounded-3xl p-12 text-center border border-[#111827]/10">
          <img
            src="/assets/not-found.svg"
            alt="Not found"
            className="w-32 h-32 mx-auto mb-4"
          />
          <h3 className="text-lg font-bold text-[#111827]">Not Found</h3>
          <p className="text-sm text-[#6B7280] max-w-sm mx-auto mt-1 mb-6">
            No expense transactions matched your search query or filter criteria.
          </p>
          <button
            type="button"
            onClick={() => dispatch({ type: 'RESET_FILTERS' })}
            className="inline-flex items-center gap-2 bg-[#FFF5E6] hover:bg-[#FAD4C0] text-[#111827] border border-[#111827]/15 px-4 py-2 rounded-xl font-semibold text-xs transition-all cursor-pointer"
          >
            <span>Clear Search &amp; Filters</span>
          </button>
        </div>
      )}

      {/* Case 3: Render filtered & sorted expense items */}
      {filteredExpenses.length > 0 && (
        <div className="space-y-3">
          {filteredExpenses.map((expense) => (
            <ExpenseItem key={expense.id} expense={expense} />
          ))}
        </div>
      )}
    </section>
  );
}
