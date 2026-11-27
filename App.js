import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import ExpenseItem from './components/ExpenseItem';

const EXPENSES = [
  { id: '1', title: 'Groceries', amount: 54.2, category: 'Food' },
  { id: '2', title: 'Bus pass', amount: 20, category: 'Transport' },
  { id: '3', title: 'Netflix', amount: 12.99, category: 'Fun' },
  { id: '4', title: 'Lunch', amount: 8.5, category: 'Food' },
];

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Expense Tracker</Text>
      </View>

      <FlatList
        data={EXPENSES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ExpenseItem
            title={item.title}
            amount={item.amount}
            category={item.category}
          />
        )}
        contentContainerStyle={styles.list}
      />

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4f46e5',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  title: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  list: {
    padding: 16,
  },
});