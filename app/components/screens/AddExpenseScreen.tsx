import React from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { CURRENCY_SYMBOL, styles } from '../../styles';

export default function AddExpenseScreen({
  newExpenseAmount,
  setNewExpenseAmount,
  newExpenseNote,
  setNewExpenseNote,
  newExpenseCategory,
  setNewExpenseCategory,
  handleAddExpense,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Add an Expense</Text>
      <View style={styles.contentContainer}>
        <Text style={styles.label}>Expense Amount</Text>
        <TextInput
          style={styles.input}
          placeholder={`${CURRENCY_SYMBOL}0.00`}
          keyboardType="numeric"
          value={newExpenseAmount}
          onChangeText={setNewExpenseAmount}
        />

        <Text style={styles.label}>Short Note (Optional)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Grocery shopping, rent"
          value={newExpenseNote}
          onChangeText={setNewExpenseNote}
        />

        <Text style={styles.label}>Select Category</Text>
        <View style={styles.splitButtonContainer}>
          <TouchableOpacity
            style={[styles.splitButton, newExpenseCategory === 'needs' && styles.splitButtonActive]}
            onPress={() => setNewExpenseCategory('needs')}
          >
            <Text style={[styles.splitButtonText, newExpenseCategory === 'needs' && styles.splitButtonTextActive]}>
              Needs
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.splitButton, newExpenseCategory === 'wants' && styles.splitButtonActive]}
            onPress={() => setNewExpenseCategory('wants')}
          >
            <Text style={[styles.splitButtonText, newExpenseCategory === 'wants' && styles.splitButtonTextActive]}>
              Wants
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.splitButton, newExpenseCategory === 'savings' && styles.splitButtonActive]}
            onPress={() => setNewExpenseCategory('savings')}
          >
            <Text style={[styles.splitButtonText, newExpenseCategory === 'savings' && styles.splitButtonTextActive]}>
              Savings
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleAddExpense}
        >
          <Text style={styles.buttonText}>Add Expense</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
