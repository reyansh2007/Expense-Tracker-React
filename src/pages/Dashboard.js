import React, { useState, useEffect } from 'react';
import ExpenseForm from '../components/ExpenseForm';
import IncomeForm from '../components/IncomeForm';
import ExpenseList from '../components/ExpenseList';
import { calculateTotalIncome, calculateTotalExpenses } from '../utils/calculations';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import './Dashboard.css';

const Dashboard = () => {
    const [expenses, setExpenses] = useState([]);
    const [income, setIncome] = useState([]);

    useEffect(() => {
        const savedExpenses = localStorage.getItem('expenses');
        const savedIncome = localStorage.getItem('income');
        if (savedExpenses) {
            setExpenses(JSON.parse(savedExpenses).map(exp => ({ ...exp, date: new Date(exp.date) })));
        }
        if (savedIncome) {
            setIncome(JSON.parse(savedIncome));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('expenses', JSON.stringify(expenses));
    }, [expenses]);

    useEffect(() => {
        localStorage.setItem('income', JSON.stringify(income));
    }, [income]);

    const onAddExpense = (expense) => {
        setExpenses([...expenses, expense]);
    };

    const onAddIncome = (incomeItem) => {
        setIncome([...income, incomeItem]);
    };

    const totalIncome = calculateTotalIncome(income);
    const totalExpenses = calculateTotalExpenses(expenses);
    const netBalance = totalIncome - totalExpenses;

    const chartData = [
        { name: 'Income', amount: totalIncome },
        { name: 'Expenses', amount: totalExpenses },
        { name: 'Net Balance', amount: netBalance },
    ];

    return (
        <div className="dashboard">
            <h1>Expense Tracker</h1>
            <div className="form-container">
                <IncomeForm onAddIncome={onAddIncome} />
                <ExpenseForm onAddExpense={onAddExpense} />
            </div>
            <div className="summary">
                <h2>Income: ${totalIncome}</h2>
                <h2>Expenses: ${totalExpenses}</h2>
                <h2>Net Balance: ${netBalance}</h2>
            </div>
            <div className="chart-container">
                <BarChart width={600} height={300} data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="amount" fill="#8884d8" />
                </BarChart>
            </div>
            <div className="expense-list">
                <ExpenseList expenses={expenses} />
            </div>
        </div>
    );
};

export default Dashboard;