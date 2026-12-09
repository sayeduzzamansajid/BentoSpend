import { useEffect } from 'react';
import { useExpenseDispatch, useExpenseState } from '../context/ExpenseContext';

export default function ToastNotification() {
  const { toast } = useExpenseState();
  const dispatch = useExpenseDispatch();

  useEffect(() => {
    if (!toast) return undefined;

    const timer = setTimeout(() => {
      dispatch({ type: 'HIDE_TOAST' });
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast, dispatch]);

  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 transform transition-all duration-300 max-w-md">
      <div className="bg-[#111827] text-white px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-3 border border-white/10">
        <span className="text-[#16A34A] text-lg">✓</span>
        <p className="text-xs font-medium text-[#FFF5E6]">{toast.message}</p>
      </div>
    </div>
  );
}
