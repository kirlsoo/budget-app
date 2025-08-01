import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles';

export default function BottomNav({ currentScreen, setCurrentScreen }) {
  return (
    <View style={styles.bottomNav}>
      <TouchableOpacity
        style={[styles.navButton, currentScreen === 'balance' && styles.navButtonActive]}
        onPress={() => setCurrentScreen('balance')}
      >
        <Text style={[styles.navText, currentScreen === 'balance' && styles.navTextActive]}>Balance</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.navButton, currentScreen === 'addBudget' && styles.navButtonActive]}
        onPress={() => setCurrentScreen('addBudget')}
      >
        <Text style={[styles.navText, currentScreen === 'addBudget' && styles.navTextActive]}>Add Budget</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.navButton, currentScreen === 'addExpense' && styles.navButtonActive]}
        onPress={() => setCurrentScreen('addExpense')}
      >
        <Text style={[styles.navText, currentScreen === 'addExpense' && styles.navTextActive]}>Add Expense</Text>
      </TouchableOpacity>
    </View>
  );
}
