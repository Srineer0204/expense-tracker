import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseSummary from "./components/ExpenseSummary";
import ExpenseFilter from "./components/ExpenseFilter";
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });
  const [selectedCategory, setSelectedCategory] = useState(() => {
  const savedFilter = localStorage.getItem("selectedCategory");
  return savedFilter ? savedFilter : "All";
  });
  const [searchTerm,setSearchTerm] = useState("");

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem("selectedCategory",selectedCategory);
  },[selectedCategory]);


  function addExpenseHandler(expenseData) {
  const { title, amount, category } = expenseData;

  const newExpense = {
    id: crypto.randomUUID(),
    title,
    amount,
    category,
  };

  setExpenses((prev) => [...prev, newExpense]);
}


  function toggleExpenseHandler(id) {
    setExpenses((prev) =>
      prev.map((expense) =>
        expense.id === id
          ? { ...expense, completed: !expense.completed }
          : expense
      )
    );
  }

  function deleteExpenseHandler(id) {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  }

  const filteredExpenses = expenses
     .filter(
      (expense) => selectedCategory === "All" ||expense.category === selectedCategory
    )
    .filter((expense) => expense.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function updateExpenseHandler(id, newTitle, newAmount) {
    setExpenses((prev) =>
      prev.map((expense) =>
        expense.id === id
        ? { ...expense, title: newTitle, amount: Number(newAmount) }
        : expense
      )
    );
  }



  return (
    <div className="main">
      <h2>Expense Tracker</h2>

      <ExpenseForm onAddExpense={addExpenseHandler} />

      <ExpenseFilter
        selectedCategory={selectedCategory}
        onChangeCategory={setSelectedCategory}
      />
      <input 
      className="searchbar"
         type="text"
         placeholder="Search expenses..."
         value={searchTerm}
         onChange={(e) =>setSearchTerm(e.target.value)}
      />
      <ExpenseList
        expenses={filteredExpenses}
        onToggle={toggleExpenseHandler}
        onDelete={deleteExpenseHandler}
        onUpdate = {updateExpenseHandler}
      />
      <br />
      <ExpenseSummary expenses = {expenses} />
    </div>
  );
}

export default App;
