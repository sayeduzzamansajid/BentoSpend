# BentoSpend — Smart Expense & Budget Manager

BentoSpend is a modular, responsive expense and budget tracking web application built with **React (JavaScript)**, **Context API**, **useReducer**, and **Tailwind CSS v4**. Designed with a clean Bento-grid layout, it enables users to record, edit, delete, search, filter, and sort expenses in real time without page reloads.

![BentoSpend UI](./public/assets/UI.png)

## Features

- **Centralized State Management**: Powered by React `Context API` (`ExpenseContext` & `ExpenseDispatchContext`) and `useReducer` for predictable, immutable state updates.
- **Live Summary & Budget Tracking**: Automatically calculates total expenses, total entries, category-wise spending, and remaining monthly budget (`$4,000.00` target). Displays negative remaining amounts in red when the budget is exceeded.
- **Add & Edit Expense Modal**: Custom-built accessible modal dialog (no third-party modal packages) with pre-filled fields for editing and inline form validation.
- **Delete Confirmation Modal**: Prevents accidental deletions with a dedicated confirmation dialog.
- **Real-time Search**: Instant title-based search from both desktop header and mobile toolbar, with a `"Not Found"` state and quick reset.
- **Category Filtering & Sorting**: Filter by category (`Food`, `Rent`, `Entertainment`, `Medical`, `Utilities`, `Shopping`, `Education`, `Other`) and sort by Date (Newest/Oldest) or Amount (High/Low).
- **Empty & Toast States**: Dedicated `"List is empty!"` state when no transactions exist and auto-dismissing toast notifications for user actions.

## Tech Stack

- **Frontend**: React 19 (JavaScript, Vite)
- **State Management**: React Context API + `useReducer`
- **Styling**: Tailwind CSS v4
- **Fonts**: Inter & JetBrains Mono

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/sayeduzzamansajid/BentoSpend.git
   cd BentoSpend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```
