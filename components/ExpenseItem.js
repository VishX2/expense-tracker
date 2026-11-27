import { StyleSheet, Text, View } from 'react-native';

export default function ExpenseItem({ title, amount, category }) {
    return (
        <View style={styles.card}>
        <View>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.category}>{category}</Text>
        </View>
        <Text style={styles.amount}>${amount.toFixed(2)}</Text>
        </View>
    );
    }

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#ffffff',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
    },
    category: {
        fontSize: 13,
        color: '#6b7280',
        marginTop: 4,
    },
    amount: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#4f46e5',
    },
});