import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { generateId } from '../utils/helpers'

// Default categories
const defaultCategories = [
  { id: 'cat_1', name: 'Salary', type: 'income' },
  { id: 'cat_2', name: 'Food', type: 'expense' },
  { id: 'cat_3', name: 'Rent', type: 'expense' },
  { id: 'cat_4', name: 'Transport', type: 'expense' },
  { id: 'cat_5', name: 'Utilities', type: 'expense' },
  { id: 'cat_6', name: 'Other', type: 'expense' },
]

export const useFinanceStore = create(
  persist(
    (set, get) => ({
      transactions: [],
      categories: defaultCategories,

      // --- Actions ---

      addTransaction: (transaction) => {
        const newTransaction = { ...transaction, id: generateId() }
        set((state) => ({
          transactions: [...state.transactions, newTransaction].sort(
            (a, b) => new Date(b.date) - new Date(a.date),
          ),
        }))
      },

      updateTransaction: (updatedTransaction) => {
        set((state) => ({
          transactions: state.transactions
            .map((t) =>
              t.id === updatedTransaction.id ? updatedTransaction : t,
            )
            .sort((a, b) => new Date(b.date) - new Date(a.date)),
        }))
      },

      deleteTransaction: (id) => {
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        }))
      },

      addCategory: (category) => {
        const newCategory = { ...category, id: generateId() }
        set((state) => ({
          categories: [...state.categories, newCategory],
        }))
      },

      // --- Selectors (derived state) ---
    
      getBalance: () => {
        const { transactions } = get()
        return transactions.reduce((acc, t) => {
          return t.type === 'income' ? acc + t.amount : acc - t.amount
        }, 0)
      },

      getTransactions: () => get().transactions,
      
      getCategories: (type = 'all') => {
        const { categories } = get()
        if (type === 'all') return categories
        return categories.filter(c => c.type === type)
      },

      getTransactionById: (id) => {
         return get().transactions.find(t => t.id === id);
      },

      // --- Report Selectors ---
      
      getExpenseByCategory: () => {
        const { transactions, categories } = get()
        const expenseCategories = categories.filter(c => c.type === 'expense').map(c => c.name);
        const categoryMap = expenseCategories.reduce((acc, cat) => {
          acc[cat] = 0;
          return acc;
        }, {});

        transactions.forEach(t => {
          if (t.type === 'expense' && categoryMap.hasOwnProperty(t.category)) {
            categoryMap[t.category] += t.amount;
          }
        });

        // Format for chart
        return Object.entries(categoryMap).map(([name, value]) => ({ name, value }));
      },

      getIncomeVsExpense: (period = 'month') => {
        
        // summarize total income vs expense
        const { transactions } = get()
        const summary = { income: 0, expense: 0 }

        transactions.forEach(t => {
          if (t.type === 'income') {
            summary.income += t.amount
          } else {
            summary.expense += t.amount
          }
        })
        return summary
      }
    }),
    {
      name: 'finance-storage',
      storage: createJSONStorage(() => localStorage),
    },
  ),
)