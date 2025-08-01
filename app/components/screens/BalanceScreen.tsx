import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { CURRENCY_SYMBOL, styles } from '../../styles';

export default function BalanceScreen({ allocatedBudget, balance, expenses }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Balance Overview</Text>

      {allocatedBudget.needs === 0 ? (
        <View style={styles.contentContainer}>
          <Text style={styles.infoText}>No budget set yet. Add your earnings to get started!</Text>
        </View>
      ) : (
        <View style={styles.contentContainer}>
          <ScrollView>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Allocated Budget</Text>
              <View style={styles.row}>
                <Text style={styles.label}>Needs:</Text>
                <Text style={styles.value}>{CURRENCY_SYMBOL}{allocatedBudget.needs.toFixed(2)}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Wants:</Text>
                <Text style={styles.value}>{CURRENCY_SYMBOL}{allocatedBudget.wants.toFixed(2)}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Savings:</Text>
                <Text style={styles.value}>{CURRENCY_SYMBOL}{allocatedBudget.savings.toFixed(2)}</Text>
              </View>
            </View>
            
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Available to Spend</Text>
              <View style={styles.row}>
                <Text style={styles.label}>Needs:</Text>
                <Text style={styles.value}>{CURRENCY_SYMBOL}{balance.needs.toFixed(2)}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Wants:</Text>
                <Text style={styles.value}>{CURRENCY_SYMBOL}{balance.wants.toFixed(2)}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Savings:</Text>
                <Text style={styles.value}>{CURRENCY_SYMBOL}{balance.savings.toFixed(2)}</Text>
              </View>
            </View>
            
            <Text style={styles.subHeader}>Recent Expenses</Text>
            {expenses.length > 0 ? (
              expenses.map((expense, index) => (
                <View key={index} style={styles.expenseItem}>
                  <View style={styles.expenseRow}>
                    <Text style={styles.expenseTextBold}>Amount:</Text>
                    <Text style={styles.expenseText}>{CURRENCY_SYMBOL}{expense.amount.toFixed(2)}</Text>
                  </View>
                  <View style={styles.expenseRow}>
                    <Text style={styles.expenseTextBold}>Category:</Text>
                    <Text style={styles.expenseText}>{expense.category.charAt(0).toUpperCase() + expense.category.slice(1)}</Text>
                  </View>
                  {expense.note ? (
                    <View style={styles.expenseRow}>
                      <Text style={styles.expenseTextBold}>Note:</Text>
                      <Text style={styles.expenseText}>{expense.note}</Text>
                    </View>
                  ) : null}
                  <View style={styles.expenseRow}>
                    <Text style={styles.expenseTextBold}>Date:</Text>
                    <Text style={styles.expenseText}>{expense.date}</Text>
                  </View>
                </View>
              ))
            ) : (
              <Text style={styles.infoText}>No expenses added yet.</Text>
            )}
          </ScrollView>
        </View>
      )}
    </View>
  );
}
