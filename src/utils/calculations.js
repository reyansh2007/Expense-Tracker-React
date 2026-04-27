export const calculateTotalIncome = (incomeEntries) => {
    return incomeEntries.reduce((total, entry) => total + entry.amount, 0);
};

export const calculateTotalExpenses = (expenseEntries) => {
    return expenseEntries.reduce((total, entry) => total + entry.amount, 0);
};

export const calculateNetBalance = (incomeEntries, expenseEntries) => {
    const totalIncome = calculateTotalIncome(incomeEntries);
    const totalExpenses = calculateTotalExpenses(expenseEntries);
    return totalIncome - totalExpenses;
};