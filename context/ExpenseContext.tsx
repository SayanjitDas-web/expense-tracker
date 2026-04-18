import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Expense = {
  id: string;
  title: string;
  amount: string;
  date: string; // ISO string
};

type ExpenseContextType = {
  expenses: Expense[];
  addExpense: (title: string, amount: string) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  totalAmount: number;
};

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export const useExpense = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpense must be used within an ExpenseProvider');
  }
  return context;
};

export const ExpenseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    try {
        // Uncomment to test empty state:
        // await AsyncStorage.removeItem('@expenses');

      const stored = await AsyncStorage.getItem('@expenses');
      if (stored) {
        setExpenses(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load expenses', e);
    }
  };

  const addExpense = async (title: string, amount: string) => {
    const newExpense: Expense = {
      id: Date.now().toString(),
      title,
      amount,
      date: new Date().toISOString(),
    };
    
    // Add to the front of the list
    const updated = [newExpense, ...expenses];
    setExpenses(updated);
    try {
      await AsyncStorage.setItem('@expenses', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save expense', e);
    }
  };

  const deleteExpense = async (id: string) => {
    const updated = expenses.filter(e => e.id !== id);
    setExpenses(updated);
    try {
      await AsyncStorage.setItem('@expenses', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to delete expense', e);
    }
  };

  const totalAmount = expenses.reduce((sum, item) => {
    const parsed = parseFloat(item.amount);
    return sum + (isNaN(parsed) ? 0 : parsed);
  }, 0);

  return (
    <ExpenseContext.Provider value={{ expenses, addExpense, deleteExpense, totalAmount }}>
      {children}
    </ExpenseContext.Provider>
  );
};
