import React, { useState } from 'react';

const IncomeForm = ({ onAddIncome }) => {
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (amount && description) {
            onAddIncome({ amount: parseFloat(amount), description });
            setAmount('');
            setDescription('');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Income Amount:</label>
                <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Description:</label>
                <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />
            </div>
            <button type="submit">Add Income</button>
        </form>
    );
};

export default IncomeForm;