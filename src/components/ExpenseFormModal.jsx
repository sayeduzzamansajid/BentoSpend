import { useState } from 'react';
import { useExpenseDispatch, useExpenseState } from '../context/ExpenseContext';
import { CATEGORIES } from '../data/expensesData';

const getTodayDate = () => new Date().toISOString().split('T')[0];

function ExpenseFormModalContent({ editingExpense }) {
  const dispatch = useExpenseDispatch();

  const [formData, setFormData] = useState(() =>
    editingExpense
      ? {
          title: editingExpense.title,
          amount: String(editingExpense.amount),
          category: editingExpense.category,
          date: editingExpense.date,
          note: editingExpense.note || '',
        }
      : {
          title: '',
          amount: '',
          category: '',
          date: getTodayDate(),
          note: '',
        }
  );
  const [error, setError] = useState('');

  const handleClose = () => {
    setError('');
    dispatch({ type: 'CLOSE_FORM_MODAL' });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = formData.title.trim();
    const numericAmount = parseFloat(formData.amount);

    if (!trimmedTitle) {
      setError('Please enter an expense title.');
      return;
    }
    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      setError('Please enter a valid amount greater than 0.');
      return;
    }
    if (!formData.category) {
      setError('Please select an expense category.');
      return;
    }
    if (!formData.date) {
      setError('Please select a valid date.');
      return;
    }

    if (editingExpense) {
      dispatch({
        type: 'UPDATE_EXPENSE',
        payload: {
          ...editingExpense,
          title: trimmedTitle,
          amount: numericAmount,
          category: formData.category,
          date: formData.date,
          note: formData.note.trim(),
        },
      });
      dispatch({
        type: 'SHOW_TOAST',
        payload: { message: 'Expense updated successfully!', type: 'success' },
      });
    } else {
      dispatch({
        type: 'ADD_EXPENSE',
        payload: {
          id: `exp-${Date.now()}`,
          title: trimmedTitle,
          amount: numericAmount,
          category: formData.category,
          date: formData.date,
          type: 'expense',
          note: formData.note.trim(),
        },
      });
      dispatch({
        type: 'SHOW_TOAST',
        payload: { message: 'New expense added to your list!', type: 'success' },
      });
    }

    setError('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111827]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="expenseModalTitle"
    >
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-[#111827]/15 shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#111827]/10">
          <div>
            <h2
              id="expenseModalTitle"
              className="text-xl font-bold text-[#111827]"
            >
              {editingExpense ? 'Edit Expense' : 'Add New Expense'}
            </h2>
            <p className="text-xs text-[#6B7280] mt-0.5">
              {editingExpense
                ? 'Update the details of your recorded transaction.'
                : 'Record a new transaction to your BentoSpend tracker.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="p-2 rounded-xl text-[#6B7280] hover:text-[#111827] hover:bg-[#FFF5E6] transition-colors cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Form Error Validation Notice */}
        {error && (
          <div className="mb-4 p-3 rounded-2xl bg-[#DC2626]/10 border border-[#DC2626]/20 text-[#DC2626] text-xs font-medium flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Expense Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Title Field */}
          <div>
            <label
              htmlFor="expenseTitle"
              className="block text-xs font-semibold text-[#111827] uppercase tracking-wider mb-1.5"
            >
              Expense Title <span className="text-[#DC2626]">*</span>
            </label>
            <input
              type="text"
              id="expenseTitle"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Grocery shopping, House rent, Electricity bill"
              className="w-full px-4 py-2.5 bg-[#FFF5E6]/40 border border-[#111827]/15 rounded-xl text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#80A1C1] focus:bg-white transition-all"
            />
          </div>

          {/* Amount & Category Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Amount */}
            <div>
              <label
                htmlFor="expenseAmount"
                className="block text-xs font-semibold text-[#111827] uppercase tracking-wider mb-1.5"
              >
                Amount ($) <span className="text-[#DC2626]">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#6B7280] font-mono text-sm font-semibold">
                  $
                </span>
                <input
                  type="number"
                  id="expenseAmount"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  step="0.01"
                  min="0.01"
                  placeholder="0.00"
                  className="w-full pl-8 pr-4 py-2.5 bg-[#FFF5E6]/40 border border-[#111827]/15 rounded-xl text-sm font-mono text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#80A1C1] focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label
                htmlFor="expenseCategory"
                className="block text-xs font-semibold text-[#111827] uppercase tracking-wider mb-1.5"
              >
                Category <span className="text-[#DC2626]">*</span>
              </label>
              <div className="relative">
                <select
                  id="expenseCategory"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full appearance-none px-4 py-2.5 bg-[#FFF5E6]/40 border border-[#111827]/15 rounded-xl text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#80A1C1] focus:bg-white transition-all cursor-pointer"
                >
                  <option value="" disabled>
                    Select category
                  </option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat.name} value={cat.name}>
                      {cat.emoji} {cat.name}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#111827]">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Date Field */}
          <div>
            <label
              htmlFor="expenseDate"
              className="block text-xs font-semibold text-[#111827] uppercase tracking-wider mb-1.5"
            >
              Date <span className="text-[#DC2626]">*</span>
            </label>
            <input
              type="date"
              id="expenseDate"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full px-4 py-2.5 bg-[#FFF5E6]/40 border border-[#111827]/15 rounded-xl text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#80A1C1] focus:bg-white transition-all"
            />
          </div>

          {/* Note Field */}
          <div>
            <label
              htmlFor="expenseNote"
              className="block text-xs font-semibold text-[#111827] uppercase tracking-wider mb-1.5"
            >
              Note / Description{' '}
              <span className="text-xs font-normal text-[#6B7280] lowercase">
                (optional)
              </span>
            </label>
            <textarea
              id="expenseNote"
              name="note"
              rows={2}
              value={formData.note}
              onChange={handleChange}
              placeholder="Add brief details about this expense..."
              className="w-full px-4 py-2 bg-[#FFF5E6]/40 border border-[#111827]/15 rounded-xl text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#80A1C1] focus:bg-white transition-all resize-none"
            />
          </div>

          {/* Modal Footer Actions */}
          <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#111827]/10">
            <button
              type="button"
              onClick={handleClose}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold text-[#111827] bg-[#FFF5E6] hover:bg-[#FAD4C0]/40 transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl text-xs font-semibold text-[#111827] bg-[#FAD4C0] hover:bg-[#f5c0a7] transition-all shadow-sm border border-[#111827]/10 cursor-pointer"
            >
              {editingExpense ? 'Save Changes' : 'Add Expense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ExpenseFormModal() {
  const { isFormModalOpen, editingExpense } = useExpenseState();

  if (!isFormModalOpen) return null;

  return (
    <ExpenseFormModalContent
      key={editingExpense ? editingExpense.id : 'new-expense'}
      editingExpense={editingExpense}
    />
  );
}
