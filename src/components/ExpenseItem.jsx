import { useState } from "react";

function getCategoryClass({category}){
  switch(category){
    case "Food":
      return "badge food";
    case "Travel":
      return "badge travel";
    case "Shopping":
      return "badge shopping";
    default:
      return "badge other";
  }
}



function ExpenseItem({ expense, onToggle, onDelete,onUpdate }) {

  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(expense.title);
  const [editedAmount, setEditedAmount] = useState(expense.amount);

  return (
    <li className={expense.completed ? "completed" : ""}>
      {isEditing ? (
  <>
    <input
      type="text"
      value={editedTitle}
      onChange={(e) => setEditedTitle(e.target.value)}
      className="edit-input"
    />
    <input
      type="number"
      value={editedAmount}
      onChange={(e) => setEditedAmount(e.target.value)}
      className="edit-input"
    />
    <button
      onClick={() => {
        onUpdate(expense.id, editedTitle, editedAmount);
        setIsEditing(false);
      }}
      className="save-btn"
    >
      Save
    </button>
    <button 
    className="cancel-btn"
    onClick={() => setIsEditing(false)}
    >Cancel</button>
  </>
) : (
  <>
    <span
      className="expense-text"
      onClick={() => onToggle(expense.id)}
    >
      {expense.title} - ₹{expense.amount}
    </span>

    <span className={getCategoryClass(expense.category)}>
      {expense.category}
    </span>

    <button
    className="edit-btn"
    onClick={() => setIsEditing(true)}
    >Edit</button>
    
    <button
      className="delete-btn"
      onClick={() => onDelete(expense.id)}
    >
      Delete
    </button>
  </>
)}

    </li>
  );
}

export default ExpenseItem;
