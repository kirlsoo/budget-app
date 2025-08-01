import React from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { CURRENCY_SYMBOL, styles } from '../../styles';

export default function AddBudgetScreen({
  totalEarnings,
  setTotalEarnings,
  budgetSplit,
  setBudgetSplit,
  handleCalculateBudget,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Set Your Budget</Text>
      <View style={styles.contentContainer}>
        <Text style={styles.label}>Total Earnings (Monthly)</Text>
        <TextInput
          style={styles.input}
          placeholder={`${CURRENCY_SYMBOL}0.00`}
          keyboardType="numeric"
          value={totalEarnings}
          onChangeText={setTotalEarnings}
        />
        
        <Text style={styles.label}>Choose Budgeting Percentage</Text>
        <View style={styles.splitButtonContainer}>
          <TouchableOpacity
            style={[styles.splitButton, budgetSplit === '50/30/20' && styles.splitButtonActive]}
            onPress={() => setBudgetSplit('50/30/20')}
          >
            <Text style={[styles.splitButtonText, budgetSplit === '50/30/20' && styles.splitButtonTextActive]}>
              50/30/20
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.splitButton, budgetSplit === '60/20/20' && styles.splitButtonActive]}
            onPress={() => setBudgetSplit('60/20/20')}
          >
            <Text style={[styles.splitButtonText, budgetSplit === '60/20/20' && styles.splitButtonTextActive]}>
              60/20/20
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleCalculateBudget}
        >
          <Text style={styles.buttonText}>Calculate Budget</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
