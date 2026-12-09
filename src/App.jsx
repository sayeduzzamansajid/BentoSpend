import CategoryOverview from './components/CategoryOverview';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import ExpenseFormModal from './components/ExpenseFormModal';
import ExpenseList from './components/ExpenseList';
import FilterToolbar from './components/FilterToolbar';
import Footer from './components/Footer';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import ToastNotification from './components/ToastNotification';
import { ExpenseProvider } from './context/ExpenseContext';

export default function App() {
  return (
    <ExpenseProvider>
      <Header />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <SummaryCards />
        <CategoryOverview />
        <FilterToolbar />
        <ExpenseList />
      </main>
      <ExpenseFormModal />
      <DeleteConfirmModal />
      <ToastNotification />
      <Footer />
    </ExpenseProvider>
  );
}
