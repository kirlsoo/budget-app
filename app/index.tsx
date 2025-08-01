import React, { useState } from 'react';
import { Alert, SafeAreaView, View } from 'react-native';
import BottomNav from './components/BottomNav';
import AddBudgetScreen from './components/screens/AddBudgetScreen';
import AddExpenseScreen from './components/screens/AddExpenseScreen';
import BalanceScreen from './components/screens/BalanceScreen';
import { styles } from './styles';

const INITIAL_BUDGETS = {
  needs: 0,
  wants: 0,
  savings: 0,
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('balance');
  const [totalEarnings, setTotalEarnings] = useState('');
  const [budgetSplit, setBudgetSplit] = useState(null);
  const [allocatedBudget, setAllocatedBudget] = useState(INITIAL_BUDGETS);
  const [balance, setBalance] = useState(INITIAL_BUDGETS);
  const [expenses, setExpenses] = useState([]);
  const [newExpenseAmount, setNewExpenseAmount] = useState('');
  const [newExpenseCategory, setNewExpenseCategory] = useState(null);
  const [newExpenseNote, setNewExpenseNote] = useState('');

  const handleCalculateBudget = () => {
    const earnings = parseFloat(totalEarnings);
    if (isNaN(earnings) || earnings <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid total earnings amount.');
      return;
    }
    if (!budgetSplit) {
      Alert.alert('Missing Selection', 'Please select a budgeting split.');
      return;
    }

    let needsPercent, wantsPercent, savingsPercent;
    if (budgetSplit === '50/30/20') {
      needsPercent = 0.50;
      wantsPercent = 0.30;
      savingsPercent = 0.20;
    } else {
      needsPercent = 0.60;
      wantsPercent = 0.20;
      savingsPercent = 0.20;
    }

    const newAllocatedBudget = {
      needs: earnings * needsPercent,
      wants: earnings * wantsPercent,
      savings: earnings * savingsPercent,
    };

    setAllocatedBudget(newAllocatedBudget);
    setBalance(newAllocatedBudget);
    setCurrentScreen('balance');
  };

  const handleAddExpense = () => {
    const amount = parseFloat(newExpenseAmount);
    if (isNaN(amount) || amount <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid expense amount.');
      return;
    }
    if (!newExpenseCategory) {
      Alert.alert('Missing Category', 'Please select a category for the expense.');
      return;
    }

    if (balance[newExpenseCategory] < amount) {
      Alert.alert('Insufficient Funds', 'Expense amount exceeds the available balance for this category.');
      return;
    }

    const newExpense = {
      amount,
      category: newExpenseCategory,
      note: newExpenseNote,
      date: new Date().toLocaleDateString(),
    };

    setExpenses([...expenses, newExpense]);
    setBalance({
      ...balance,
      [newExpenseCategory]: balance[newExpenseCategory] - amount,
    });
    setNewExpenseAmount('');
    setNewExpenseCategory(null);
    setNewExpenseNote('');
    Alert.alert('Success', 'Expense added successfully!');
    setCurrentScreen('balance');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'balance':
        return (
          <BalanceScreen
            allocatedBudget={allocatedBudget}
            balance={balance}
            expenses={expenses}
          />
        );
      case 'addBudget':
        return (
          <AddBudgetScreen
            totalEarnings={totalEarnings}
            setTotalEarnings={setTotalEarnings}
            budgetSplit={budgetSplit}
            setBudgetSplit={setBudgetSplit}
            handleCalculateBudget={handleCalculateBudget}
          />
        );
      case 'addExpense':
        return (
          <AddExpenseScreen
            newExpenseAmount={newExpenseAmount}
            setNewExpenseAmount={setNewExpenseAmount}
            newExpenseNote={newExpenseNote}
            setNewExpenseNote={setNewExpenseNote}
            newExpenseCategory={newExpenseCategory}
            setNewExpenseCategory={setNewExpenseCategory}
            handleAddExpense={handleAddExpense}
          />
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.appContainer}>
        {renderScreen()}
        <BottomNav currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />
      </View>
    </SafeAreaView>
  );
}
