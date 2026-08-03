import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import App from './App'

describe('Analytics and Reporting - Failing Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Spending Charts', () => {
    it('should display a pie chart of spending by category', async () => {
      const user = userEvent.setup()
      render(<App />)

      const amountInput = screen.getByTestId('amount-input')
      const addButton = screen.getByTestId('add-spending-btn')

      await user.type(amountInput, '100.00')
      await user.click(addButton)

      expect(screen.getByTestId('category-pie-chart')).toBeInTheDocument()
    })

    it('should display a monthly spending trend line chart', () => {
      render(<App />)

      expect(screen.getByTestId('monthly-trend-chart')).toBeInTheDocument()
      expect(screen.getByText('Monthly Spending Trend')).toBeInTheDocument()
    })
  })

  describe('Spending Summary', () => {
    it('should show average daily spending', async () => {
      const user = userEvent.setup()
      render(<App />)

      const amountInput = screen.getByTestId('amount-input')
      const addButton = screen.getByTestId('add-spending-btn')

      await user.type(amountInput, '300.00')
      await user.click(addButton)

      expect(screen.getByTestId('avg-daily-spending')).toBeInTheDocument()
      expect(screen.getByText(/Average Daily Spending/)).toBeInTheDocument()
    })

    it('should show top spending categories', async () => {
      render(<App />)

      expect(screen.getByTestId('top-categories-list')).toBeInTheDocument()
      expect(screen.getByText('Top Spending Categories')).toBeInTheDocument()
    })
  })

  describe('Date Range Filtering', () => {
    it('should filter spendings by a custom date range', async () => {
      const user = userEvent.setup()
      render(<App />)

      expect(screen.getByTestId('date-range-picker')).toBeInTheDocument()

      const startDate = screen.getByTestId('start-date-input')
      const endDate = screen.getByTestId('end-date-input')

      await user.type(startDate, '2024-01-01')
      await user.type(endDate, '2024-01-31')

      expect(screen.getByTestId('apply-date-filter-btn')).toBeInTheDocument()
    })

    it('should show total spending for the selected date range', async () => {
      const user = userEvent.setup()
      render(<App />)

      const startDate = screen.getByTestId('start-date-input')
      const endDate = screen.getByTestId('end-date-input')
      const applyBtn = screen.getByTestId('apply-date-filter-btn')

      await user.type(startDate, '2024-01-01')
      await user.type(endDate, '2024-01-31')
      await user.click(applyBtn)

      expect(screen.getByTestId('date-range-total')).toBeInTheDocument()
      expect(screen.getByText(/Total for selected period/)).toBeInTheDocument()
    })
  })
})
