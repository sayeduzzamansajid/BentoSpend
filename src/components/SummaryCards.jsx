import { useExpenseState } from '../context/ExpenseContext';
import { MONTHLY_BUDGET } from '../data/expensesData';

const formatCurrency = (value) => {
  const absFormatted = Math.abs(value).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return value < 0 ? `-$${absFormatted}` : `$${absFormatted}`;
};

export default function SummaryCards() {
  const { expenses, searchQuery, selectedCategory } = useExpenseState();

  const totalExpense = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
  const totalEntries = expenses.length;
  const remainingBudget = MONTHLY_BUDGET - totalExpense;
  const isOverBudget = remainingBudget < 0;
  const spentPercentage = Math.min((totalExpense / MONTHLY_BUDGET) * 100, 100);
  const rawSpentPercentage = ((totalExpense / MONTHLY_BUDGET) * 100).toFixed(1);

  const hasActiveFilter = searchQuery.trim() !== '' || selectedCategory !== 'All';

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      {/* Card 1: Total Expense */}
      <div className="bg-white rounded-3xl p-6 border border-[#111827]/10 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
        <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#FAD4C0]/40 rounded-full blur-2xl pointer-events-none" />
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
              Total Expense
            </span>
            <span className="p-2 rounded-xl bg-[#FFF5E6] text-[#D97706]">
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
                  d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </span>
          </div>
          <div className="text-3xl font-extrabold font-mono text-[#111827] tracking-tight">
            {formatCurrency(totalExpense)}
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-[#111827]/5 flex items-center justify-between text-xs text-[#6B7280]">
          <span className="flex items-center gap-1 text-[#16A34A] font-medium">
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
                d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
              />
            </svg>
            Dynamic Live Calc
          </span>
          <span>This Month</span>
        </div>
      </div>

      {/* Card 2: Total Transactions Count */}
      <div className="bg-white rounded-3xl p-6 border border-[#111827]/10 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
              Total Entries
            </span>
            <span className="p-2 rounded-xl bg-[#80A1C1]/15 text-[#80A1C1]">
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
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                />
              </svg>
            </span>
          </div>
          <div className="text-3xl font-extrabold font-mono text-[#111827] tracking-tight">
            {totalEntries} {totalEntries === 1 ? 'Item' : 'Items'}
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-[#111827]/5 flex items-center justify-between text-xs text-[#6B7280]">
          <span>Active in list</span>
          <span className="font-medium text-[#111827]">
            {hasActiveFilter ? 'Filter active' : 'Showing all items'}
          </span>
        </div>
      </div>

      {/* Card 3: Budget Status & Remaining */}
      <div className="bg-gradient-to-br from-[#FFF5E6] to-[#FAD4C0]/40 rounded-3xl p-6 border border-[#111827]/10 shadow-sm hover:shadow-md transition-shadow lg:col-span-2 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
              Monthly Budget Target
            </span>
            <h3 className="text-xl font-bold text-[#111827] mt-0.5">
              {formatCurrency(MONTHLY_BUDGET)} Limit
            </h3>
          </div>
          <div className="text-right">
            <span className="text-xs text-[#6B7280]">
              {isOverBudget ? 'Over Budget' : 'Remaining'}
            </span>
            <p
              className={`text-lg font-bold font-mono ${
                isOverBudget ? 'text-[#DC2626]' : 'text-[#16A34A]'
              }`}
            >
              {formatCurrency(remainingBudget)}
            </p>
          </div>
        </div>

        <div className="my-4">
          <div className="flex items-center justify-between text-xs font-medium text-[#111827] mb-1.5">
            <span>Spent: {rawSpentPercentage}%</span>
            <span>Limit: {formatCurrency(MONTHLY_BUDGET)}</span>
          </div>
          <div className="w-full bg-white/70 h-3 rounded-full overflow-hidden p-0.5 border border-[#111827]/10">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isOverBudget ? 'bg-[#DC2626]' : 'bg-[#111827]'
              }`}
              style={{ width: `${spentPercentage}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-[#6B7280] pt-2 border-t border-[#111827]/10">
          <span className="flex items-center gap-1.5">
            <span
              className={`w-2 h-2 rounded-full ${
                isOverBudget ? 'bg-[#DC2626]' : 'bg-[#16A34A]'
              }`}
            />
            {isOverBudget ? 'Budget limit exceeded' : 'Healthy spending pace'}
          </span>
          <span className="font-medium">28 Days Left</span>
        </div>
      </div>
    </section>
  );
}
