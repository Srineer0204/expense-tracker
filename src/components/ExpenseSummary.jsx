import { useMemo } from "react";

function ExpenseSummary({expenses}){
    const totalAmount = useMemo(() => {
        return expenses.reduce((sum,expense) => sum + expense.amount,0);
    },[expenses]);

    return (
        <div className="summary">
            <p>Total Expenses: {expenses.length}</p>
            <h3>Total Amount: ₹{totalAmount}</h3>
        </div>
    );
}

export default ExpenseSummary;