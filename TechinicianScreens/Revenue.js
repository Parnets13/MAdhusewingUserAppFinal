import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';

const walletData = [
  { id: '1', date: '12-12-2024, 00:06', description: 'Job Start Charges', amount: '₹0', status: 'Payment Successfully', statusAmount: '₹0DR' },
  { id: '2', date: '12-12-2024, 00:06', description: 'Add to Wallet', amount: '₹1.2', status: 'Payment Successfully', statusAmount: '₹1.2CR' },
  { id: '3', date: '11-12-2024, 17:14', description: 'Job Start Charges', amount: '₹20', status: 'Payment Successfully', statusAmount: '₹20DR' },
  { id: '4', date: '13-11-2024, 18:44', description: 'Job Admin Commission Charges', amount: '₹11.1', status: 'Payment Successfully', statusAmount: '₹11.1DR' },
];

const totalEarnings = walletData.reduce((sum, item) => {
  if (item.statusAmount.includes('CR')) {
    return sum + parseFloat(item.statusAmount.replace('₹', '').replace('CR', ''));
  }
  return sum;
}, 0);

const WalletHistory = () => {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.date}>{item.date}</Text>
        <Text style={[styles.statusAmount, item.statusAmount.includes('CR') ? styles.credit : styles.debit]}>
          {item.statusAmount}
        </Text>
      </View>
      <Text style={styles.description}>{item.description}</Text>
      <Text style={styles.amount}>Amount: {item.amount}</Text>
      <Text style={styles.status}>{item.status}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Wallet Transaction History</Text>
      <Text style={styles.totalEarnings}>Total Earnings: ₹{totalEarnings.toFixed(2)}</Text>
      <FlatList
        data={walletData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F4F8', padding: 20 },
  heading: { fontSize: 26, fontWeight: '700', color: '#2C3E50', textAlign: 'center', marginBottom: 20 },
  totalEarnings: { fontSize: 20, fontWeight: '700', color: '#27AE60', textAlign: 'center', marginBottom: 20 },
  listContent: { paddingBottom: 20 },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#BDC3C7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  date: { fontSize: 14, color: '#7F8C8D' },
  description: { fontSize: 18, fontWeight: '600', color: '#2C3E50', marginBottom: 8 },
  amount: { fontSize: 18, color: '#34495E', marginBottom: 8 },
  status: { fontSize: 15, color: '#2980B9', fontStyle: 'italic' },
  statusAmount: { fontSize: 18, fontWeight: '700' },
  credit: { color: '#27AE60' },
  debit: { color: '#E74C3C' },

  // TouchableOpacity for smooth card interaction
  cardTouchable: {
    borderRadius: 15,
    overflow: 'hidden',
  },
  cardTouchableText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2980B9',
    textAlign: 'center',
  },
});
export default WalletHistory;
