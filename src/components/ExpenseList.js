import React from 'react';

const ExpenseList = ({ expenses }) => {
    return (
        <div>
            <h2>Expense List</h2>
            <ul>
                {expenses.map((expense, index) => (
                    <li key={index}>
                        {expense.description}: ${expense.amount} on {expense.date.toDateString()}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ExpenseList;