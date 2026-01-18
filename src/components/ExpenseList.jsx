import ExpenseItem from "./ExpenseItem";

function ExpenseList({ expenses, onToggle, onDelete,onUpdate }) {
  if (expenses.length === 0) {
    return <p className="empty-state"> No expenses yet. Start adding some 💸</p>;
  }

  return (
    <ul>
      {expenses.map((expense) => (
        <ExpenseItem
          key={expense.id}
          expense={expense}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate = {onUpdate}
        />
      ))}
    </ul>
  );
}

export default ExpenseList;
