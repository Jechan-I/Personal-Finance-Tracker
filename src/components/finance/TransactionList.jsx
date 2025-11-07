import React from 'react'
import { useFinanceStore } from '../../stores/financeStore'
import { useUiStore } from '../../stores/uiStore'
import { formatCurrency, formatDate } from '../../utils/formatters'
import Button from '../common/Button'
import TransactionForm from './TransactionForm'
import './Finance.css'

/**
 * Displays a list of transactions.
 * @param {object} props
 * @param {Array} props.transactions - The list of transaction objects to display.
 * @param {boolean} [props.simple=false] - If true, shows a simplified view (for dashboard).
 */
const TransactionList = ({ transactions, simple = false }) => {
  const { deleteTransaction } = useFinanceStore()
  const { openModal, closeModal, showToast } = useUiStore()

  if (!transactions || transactions.length === 0) {
    return <p>No transactions found.</p>
  }

  const handleEdit = (id) => {
    openModal({
      title: 'Edit Transaction',
      content: (
        <TransactionForm
          transactionId={id}
          onSuccess={() => {
            closeModal()
          }}
        />
      ),
    })
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id)
      showToast({ message: 'Transaction deleted.', type: 'success' })
    }
  }

  return (
    <ul className={`transaction-list ${simple ? 'simple' : ''}`}>
      {!simple && (
        <li className="transaction-item header">
          <span className="t-date">Date</span>
          <span className="t-desc">Description</span>
          <span className="t-cat">Category</span>
          <span className="t-amount">Amount</span>
          <span className="t-actions">Actions</span>
        </li>
      )}
      {transactions.map((t) => (
        <li key={t.id} className="transaction-item">
          <span className="t-date" data-label="Date">
            {formatDate(t.date)}
          </span>
          <span className="t-desc" data-label="Description">
            {t.description}
          </span>
          {!simple && (
            <span className="t-cat" data-label="Category">
              {t.category}
            </span>
          )}
          <span
            className={`t-amount ${
              t.type === 'income' ? 'text-success' : 'text-danger'
            }`}
            data-label="Amount"
          >
            {t.type === 'expense' ? '-' : '+'}
            {formatCurrency(t.amount)}
          </span>
          {!simple && (
            <span className="t-actions">
              <Button
                className="btn-secondary btn-sm"
                onClick={() => handleEdit(t.id)}
                aria-label={`Edit ${t.description}`}
              >
                Edit
              </Button>
              <Button
                className="btn-danger btn-sm"
                onClick={() => handleDelete(t.id)}
                aria-label={`Delete ${t.description}`}
              >
                Delete
              </Button>
            </span>
          )}
        </li>
      ))}
    </ul>
  )
}

export default TransactionList