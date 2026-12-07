export const MONTHLY_BUDGET = 4000;

export const CATEGORIES = [
  {
    name: 'Food',
    emoji: '🍱',
    iconBg: 'bg-amber-50 border-amber-200',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    name: 'Rent',
    emoji: '🏠',
    iconBg: 'bg-sky-50 border-sky-200',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    name: 'Entertainment',
    emoji: '🎬',
    iconBg: 'bg-purple-50 border-purple-200',
    badgeClass: 'bg-purple-50 text-purple-700 border-purple-200',
  },
  {
    name: 'Medical',
    emoji: '💊',
    iconBg: 'bg-rose-50 border-rose-200',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    name: 'Utilities',
    emoji: '⚡',
    iconBg: 'bg-yellow-50 border-yellow-200',
    badgeClass: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  },
  {
    name: 'Shopping',
    emoji: '🛍️',
    iconBg: 'bg-emerald-50 border-emerald-200',
    badgeClass: 'bg-emerald-50 text-[#16A34A] border-emerald-200',
  },
  {
    name: 'Education',
    emoji: '📚',
    iconBg: 'bg-indigo-50 border-indigo-200',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    name: 'Other',
    emoji: '✨',
    iconBg: 'bg-gray-100 border-gray-200',
    badgeClass: 'bg-gray-100 text-gray-700 border-gray-200',
  },
];

export const OVERVIEW_CATEGORIES = [
  'Food',
  'Rent',
  'Entertainment',
  'Medical',
  'Utilities',
  'Shopping',
];

export const getCategoryMeta = (categoryName) =>
  CATEGORIES.find((cat) => cat.name === categoryName) || CATEGORIES[CATEGORIES.length - 1];

export const INITIAL_EXPENSES = [
  {
    id: 'exp-101',
    title: 'Office Ergonomic Chair & Desk Pad',
    amount: 480.0,
    category: 'Shopping',
    date: '2026-12-08',
    type: 'expense',
    note: 'Home office setup upgrade',
  },
  {
    id: 'exp-102',
    title: 'Monthly Apartment Rent',
    amount: 1200.0,
    category: 'Rent',
    date: '2026-12-01',
    type: 'expense',
    note: 'December rent payment',
  },
  {
    id: 'exp-103',
    title: 'Weekly Organic Groceries & Bento',
    amount: 420.0,
    category: 'Food',
    date: '2026-12-07',
    type: 'expense',
    note: 'Fresh produce and meal prep',
  },
  {
    id: 'exp-104',
    title: 'Dental Checkup & Prescription',
    amount: 375.0,
    category: 'Medical',
    date: '2026-12-05',
    type: 'expense',
    note: 'Routine checkup and vitamins',
  },
  {
    id: 'exp-105',
    title: 'Fiber Internet & Electricity Bill',
    amount: 220.0,
    category: 'Utilities',
    date: '2026-12-04',
    type: 'expense',
    note: 'Monthly utility bundle',
  },
  {
    id: 'exp-106',
    title: 'Cinema IMAX & Streaming Bundle',
    amount: 150.0,
    category: 'Entertainment',
    date: '2026-12-06',
    type: 'expense',
    note: 'Weekend movie night',
  },
];
