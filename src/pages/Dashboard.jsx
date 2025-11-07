import React from 'react'
import { useFinanceStore } from '../stores/financeStore'
import { formatCurrency } from '../utils/formatters'
import PieChart from '../components/charts/PieChart'
import TransactionList from '../components/finance/TransactionList'
import './Pages.css'

const Dashboard = () => {

  // Get raw state
  const transactions = useFinanceStore((state) => state.transactions)
  const categories = useFinanceStore((state) => state.categories)
  const getBalance = useFinanceStore((state) => state.getBalance)
  const getExpenseByCategory = useFinanceStore((state) => state.getExpenseByCategory)

  // Call derived methods outside selector
  const balance = getBalance()
  const expenseData = getExpenseByCategory()
  const recentTransactions = transactions.slice(0, 5)

  const getBalanceColor = () => {
    if (balance > 0) return 'text-balance-positive'
    if (balance < 0) return 'text-balance-negative'
    return 'text-balance-zero'
  }

  return (
    <div className="dashboard-page">
      <h1>Dashboard</h1>

      <section className="dashboard-summary card">
        <div className="summary-item">
          <h2>Current Balance</h2>
          <p className={`summary-amount ${getBalanceColor()}`}>
            {formatCurrency(balance)}
          </p>
        </div>
        {/* Add more summary items like total income/expense if desired */}
      </section>

      <div className="dashboard-grid">
        <section className="card">
          <h2 className="card-title">Expense Breakdown</h2>
          <div className="chart-container">
            <PieChart data={expenseData} />
          </div>
        </section>

        <section className="card">
          <h2 className="card-title">Recent Transactions</h2>
          {recentTransactions.length > 0 ? (
            <TransactionList transactions={recentTransactions} simple={true} />
          ) : (
            <p>No transactions yet.</p>
          )}
        </section>
      </div>
    </div>
  )
}

export default Dashboard