import { useState } from "react";


function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  function submitHandler(e) {
    e.preventDefault();

    if (title.trim() === "" || Number(amount) <= 0) {
      alert("Please enter valid expense details");
      return;
    }

    onAddExpense({
      title,
      amount: Number(amount),
      category,
    });

    setTitle("");
    setAmount("");
    setCategory("Food");
  }

  return (
    <form onSubmit={submitHandler}>
      <input
        type="text"
        value={title}
        placeholder="Expense Title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        value={amount}
        placeholder="Amount"
        onChange={(e) => setAmount(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option> 
        <option value = "Shopping">Shopping</option>
        <option value = "Other">Other</option>
      </select>
      <button className="add-btn" type="submit">
        Add
      </button>
    </form>
  );
}

export default ExpenseForm;
