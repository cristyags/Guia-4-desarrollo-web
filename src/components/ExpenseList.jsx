import { useContext } from 'react'
import { BudgetStateContext } from '../context/BudgetContext'
import { ExpenseDetails } from './ExpenseDetails'

export default function ExpenseList() {
  const { expenses, currentCategory } = useContext(BudgetStateContext)

  const isEmpty = expenses.length === 0

  const filteredExpenses =
    currentCategory === ''
      ? expenses
      : expenses.filter((expense) => expense.category === currentCategory)

  return (
    <div className="mt-10">
      {isEmpty ? (
        <p className="text-gray-600 text-2xl font-bold py-5">
          No hay gastos todavía
        </p>
      ) : (
        <>
          <p className="text-gray-600 text-2xl font-bold my-5">
            Listado de gastos.
          </p>
          {filteredExpenses.map((expense) => (
            <ExpenseDetails key={expense.id} expense={expense} />
          ))}
        </>
      )}
    </div>
  )
}
