import React from 'react'
import { useFinanceStore } from '../stores/financeStore'
import BarChart from '../components/charts/BarChart'
import PieChart from '../components/charts/PieChart'
import { formatCurrency } from '../utils/formatters'
import './Pages.css'

const Reports = () => {

  // Select store methods
  const getIncomeVsExpense = useFinanceStore((state) => state.getIncomeVsExpense)
  const getExpenseByCategory = useFinanceStore((state) => state.getExpenseByCategory)

  // Call methods outside selector
  const summary = getIncomeVsExpense()
  const expenseData = getExpenseByCategory()

  const incomeVsExpenseData = [
    { name: 'Total Income', value: summary.income },
    { name: 'Total Expense', value: summary.expense },
  ]

  return (
    <div className="reports-page">
      <h1>Reports</h1>

      <div className="reports-grid">
        <div className="card">
          <h2 className="card-title">Income vs. Expense</h2>
          <div className="chart-container">
            <BarChart data={incomeVsExpenseData} />
          </div>
          <div className="report-summary">
            <p>
              Total Income:{" "}
              <span className="text-success">
                {formatCurrency(summary.income)}
              </span>
            </p>
            <p>
              Total Expense:{" "}
              <span className="text-danger">
                {formatCurrency(summary.expense)}
              </span>
            </p>
            <p>
              Net Savings:{" "}
              <span
                className={
                  summary.income - summary.expense >= 0
                    ? 'text-success'
                    : 'text-danger'
                }
              >
                {formatCurrency(summary.income - summary.expense)}
              </span>
            </p>
          </div>
        </div>

        <div className="card">
          <h2 className="card-title">Expense by Category</h2>
          <div className="chart-container">
            <PieChart data={expenseData} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Reports