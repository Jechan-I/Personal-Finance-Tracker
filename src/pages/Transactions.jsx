import React, { useState, useMemo } from 'react'
import { useFinanceStore } from '../stores/financeStore'
import { useUiStore } from '../stores/uiStore'
import TransactionForm from '../components/finance/TransactionForm'
import TransactionList from '../components/finance/TransactionList'
import Button from '../components/common/Button'
import Modal from '../components/common/Modal'
import Input from '../components/common/Input'
import Select from '../components/common/Select'
import './Pages.css'

const Transactions = () => {
  const [filters, setFilters] = useState({
    query: '',
    category: 'all',
    type: 'all',
  })
  
  const transactions = useFinanceStore((state) => state.transactions)
  const categories = useFinanceStore((state) => state.getCategories())
  const { openModal, closeModal } = useUiStore()

  const handleOpenAddModal = () => {
    openModal({
      title: 'Add New Transaction',
      content: <TransactionForm onSuccess={closeModal} />,
    })
  }

  const handleFilterChange = (e) => {
    const { name, value } = e.target
    setFilters((prev) => ({ ...prev, [name]: value }))
  }

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchesQuery = t.description
        .toLowerCase()
        .includes(filters.query.toLowerCase())
      const matchesCategory =
        filters.category === 'all' || t.category === filters.category
      const matchesType = filters.type === 'all' || t.type === filters.type
      return matchesQuery && matchesCategory && matchesType
    })
  }, [transactions, filters])

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    ...categories.map((c) => ({ value: c.name, label: c.name })),
  ]

  return (
    <div className="transactions-page">
      <div className="page-header">
        <h1>Transactions</h1>
        <Button className="btn-primary" onClick={handleOpenAddModal}>
          Add Transaction
        </Button>
      </div>

      <div className="card filter-bar">
        <Input
          name="query"
          placeholder="Filter by description..."
          value={filters.query}
          onChange={handleFilterChange}
        />
        <Select
          name="type"
          value={filters.type}
          onChange={handleFilterChange}
          options={[
            { value: 'all', label: 'All Types' },
            { value: 'income', label: 'Income' },
            { value: 'expense', label: 'Expense' },
          ]}
        />
        <Select
          name="category"
          value={filters.category}
          onChange={handleFilterChange}
          options={categoryOptions}
        />
      </div>

      <div className="card">
        <TransactionList transactions={filteredTransactions} />
      </div>

      {/* The Modal component will be rendered via the portal */}
      <Modal />
    </div>
  )
}

export default Transactions