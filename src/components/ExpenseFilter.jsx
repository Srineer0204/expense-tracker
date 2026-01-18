function ExpenseFilter({ selectedCategory, onChangeCategory }){
    return (
        <div className="filter">
            <label>Filter by Category</label>
            <select value={selectedCategory}
                    onChange={(e) => onChangeCategory(e.target.value)}
             >
                <option value="All">All</option>
                <option value="Food">Food</option>
                <option value="Travel">Travel</option>
                <option value="Shopping">Shopping</option>
                <option value="Other">Other</option>
            </select>

            {selectedCategory !== "All" && (
                <button
                className="clear-btn"
                onClick={() => onChangeCategory("All")}>Clear Filter</button>
            )}
        </div>
    );
}

export default ExpenseFilter;