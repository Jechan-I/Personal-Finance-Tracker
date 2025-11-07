import React, { useState } from 'react'
import { useFinanceStore } from '../../stores/financeStore'
import { useUiStore } from '../../stores/uiStore'
import Input from '../common/Input'
import Button from '../common/Button'
import './Finance.css'

const CategoryManager = () => {
  const { categories, addCategory } = useFinanceStore()
  const showToast = useUiStore((state) => state.showToast)
  const [name, setName] = useState('')
  const [type, setType] = useState('expense')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Category name is required.')
      return
    }
    if (categories.some(c => c.name.toLowerCase() === name.toLowerCase())) {
      setError('This category already exists.')
      return
    }

    setError('')
    addCategory({ name, type })
    showToast({ message: 'Category added!', type: 'success' })
    setName('')
  }

  const incomeCategories = categories.filter((c) => c.type === 'income')
  const expenseCategories = categories.filter((c) => c.type === 'expense')

  return (
    <div className="category-manager">
      <form onSubmit={handleSubmit} className="category-form">
        <h3>Add New Category</h3>
        {error && <p className="form-error-message">{error}</p>}
        <div className="form-group-inline">
          <Input
            label="Category Name"
            id="category-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <div className="form-group">
             <label>Type</label>
             <div className="d-flex" style={{gap: '1rem', alignItems: 'center', height: '40px'}}>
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
          </div>
        </div>
        <Button type="submit" className="btn-primary">
          Add Category
        </Button>
      </form>

      <div className="category-lists">
        <div>
          <h4>Income Categories</h4>
          <ul className="category-list">
            {incomeCategories.map((c) => (
              <li key={c.id}>{c.name}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Expense Categories</h4>
          <ul className="category-list">
            {expenseCategories.map((c) => (
              <li key={c.id}>{c.name}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default CategoryManager