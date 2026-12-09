import { useExpenseDispatch } from '../context/ExpenseContext';
import { getCategoryMeta } from '../data/expensesData';

export default function ExpenseItem({ expense }) {
  const dispatch = useExpenseDispatch();
  const categoryMeta = getCategoryMeta(expense.category);

  const formattedDate = new Date(`${expense.date}T00:00:00`).toLocaleDateString(
    'en-US',
    {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }
  );

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#111827]/10 shadow-xs hover:shadow-md hover:border-[#80A1C1]/50 transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group">
      {/* Left Item Info */}
      <div className="flex items-start sm:items-center gap-3.5 flex-1 min-w-0">
        <div
          className={`w-12 h-12 rounded-2xl border flex items-center justify-center text-xl shrink-0 ${categoryMeta.iconBg}`}
        >
          {categoryMeta.emoji}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h4 className="text-sm sm:text-base font-bold text-[#111827] truncate">
              {expense.title}
            </h4>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${categoryMeta.badgeClass}`}
            >
              {expense.category}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B7280]">
            <span className="flex items-center gap-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              {formattedDate}
            </span>
            {expense.note && (
              <span className="truncate max-w-xs text-[#6B7280]">
                • {expense.note}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Right Amount & Actions */}
      <div className="flex items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#111827]/5">
        <span className="text-base sm:text-lg font-extrabold font-mono text-[#111827]">
          -$
          {Number(expense.amount).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              dispatch({ type: 'OPEN_EDIT_MODAL', payload: expense })
            }
            title="Edit expense"
            aria-label={`Edit ${expense.title}`}
            className="p-2 rounded-xl text-[#6B7280] hover:text-[#111827] hover:bg-[#FFF5E6] transition-colors cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={() =>
              dispatch({ type: 'OPEN_DELETE_MODAL', payload: expense })
            }
            title="Delete expense"
            aria-label={`Delete ${expense.title}`}
            className="p-2 rounded-xl text-[#6B7280] hover:text-[#DC2626] hover:bg-[#DC2626]/10 transition-colors cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
