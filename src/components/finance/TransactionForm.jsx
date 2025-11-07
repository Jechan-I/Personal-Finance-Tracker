import React, { useState, useEffect } from 'react'
import { useFinanceStore } from '../../stores/financeStore'
import { useUiStore } from '../../stores/uiStore'
import Input from '../common/Input'
import Select from '../common/Select'
import Button from '../common/Button'
import { getISODate } from '../../utils/formatters'
import './Finance.css'

/**
 * A form to add or edit a transaction.
 * @param {object} props
 * @param {string} [props.transactionId] - If provided, the form will be in 'edit' mode.
 * @param {function} props.onSuccess - Callback function to run on successful submit (e.g., close modal).
 */
const TransactionForm = ({ transactionId, onSuccess }) => {
  const {
    addTransaction,
    updateTransaction,
    getTransactionById,
    getCategories,
  } = useFinanceStore()
  
  const showToast = useUiStore((state) => state.showToast)

  const [type, setType] = useState('expense')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')
  const [date, setDate] = useState(getISODate())
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState({})

  const isEditMode = Boolean(transactionId)

  // Populate form if in edit mode
  useEffect(() => {
    if (isEditMode) {
      const transaction = getTransactionById(transactionId)
      if (transaction) {
        setType(transaction.type)
        setAmount(String(transaction.amount))
        setCategory(transaction.category)
        setDate(getISODate(new Date(transaction.date)))
        setDescription(transaction.description)
      }
    }
  }, [transactionId, isEditMode, getTransactionById])

  // Get dynamic category options based on type
  const categoryOptions = getCategories(type).map((c) => ({
    value: c.name,
    label: c.name,
  }))

  // Auto-select first category when type changes
  useEffect(() => {
    if (categoryOptions.length > 0) {
      // Only reset category if it's not in the new list or not in edit mode
      const currentCategoryExists = categoryOptions.some(c => c.value === category);
      if (!isEditMode || !currentCategoryExists) {
         setCategory(categoryOptions[0].value)
      }
    } else {
      setCategory('')
    }
  }, [type, isEditMode, getCategories]) // Rerun when type changes

  const validate = () => {
    const newErrors = {}
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      newErrors.amount = 'Amount must be a positive number.'
    }
    if (!category) {
      newErrors.category = 'Please select a category.'
    }
    if (!date) {
      newErrors.date = 'Please select a date.'
    }
    if (!description.trim()) {
      newErrors.description = 'Description is required.'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const transactionData = {
      id: transactionId, // Will be undefined in add mode, which is fine
      type,
      amount: parseFloat(amount),
      category,
      date,
      description,
    }

    try {
      if (isEditMode) {
        updateTransaction(transactionData)
        showToast({ message: 'Transaction updated!', type: 'success' })
      } else {
        addTransaction(transactionData)
        showToast({ message: 'Transaction added!', type: 'success' })
      }
      if (onSuccess) onSuccess()
    } catch (error) {
      showToast({ message: `Error: ${error.message}`, type: 'error' })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="transaction-form">
      <div className="form-group form-group-inline">
        <label>
          <input
            type="radio"
            name="type"
            value="income"
            checked={type === 'income'}
            onChange={(e) => setType(e.target.value)}
          />
          Income
        </label>
        <label>
          <input
            type="radio"
            name="type"
            value="expense"
            checked={type === 'expense'}
            onChange={(e) => setType(e.target.value)}
          />
          Expense
        </label>
      </div>

      <Input
        label="Amount"
        id="amount"
        type="number"
        step="0.01"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        error={errors.amount}
        required
      />

      <Select
        label="Category"
        id="category"
        name="category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        options={categoryOptions}
        error={errors.category}
        required
      />

      <Input
        label="Date"
        id="date"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        error={errors.date}
        required
      />

      <Input
        label="Description"
        id="description"
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        error={errors.description}
        required
      />

      <Button type="submit" className="btn-primary btn-block">
        {isEditMode ? 'Update Transaction' : 'Add Transaction'}
      </Button>
    </form>
  )
}

export default TransactionForm