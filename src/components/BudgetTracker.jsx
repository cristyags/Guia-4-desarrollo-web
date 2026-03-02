import { useContext } from 'react'
import { BudgetDispatchContext, BudgetStateContext } from '../context/BudgetContext'
import { AmountDisplay } from './AmountDisplay'
import { CircularProgressbar } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'

export default function BudgetTracker() {
  const state = useContext(BudgetStateContext)
  const dispatch = useContext(BudgetDispatchContext)

  const totalExpenses = state.expenses.reduce(
    (total, expense) => total + Number(expense.amount || 0),
    0
  )
  const remainingBudget = state.budget - totalExpenses

  const percentage = state.budget > 0 ? ((totalExpenses / state.budget) * 100).toFixed(2) : 0

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="flex justify-center">
        <div className="w-56 h-56">
          <CircularProgressbar
            value={Number(percentage)}
            text={`${percentage}%`}
          />
        </div>
      </div>

      <div className="flex flex-col justify-center items-center gap-8">
        <button
          type="button"
          className="bg-pink-600 w-full p-2 text-white uppercase font-bold rounded-lg"
          onClick={() => dispatch({ type: 'reset-app' })}
        >
          Resetear app
        </button>

        <AmountDisplay amount={state.budget} label="Presupuesto" />
        <AmountDisplay amount={Math.max(0, remainingBudget)} label="Disponible" />
        <AmountDisplay amount={totalExpenses} label="Gastado" />
      </div>
    </div>
  )
}
