import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const OrderSummary = ({ subtotal, shipping, total, cartItems }) => {
  const [showBreakup, setShowBreakup] = useState(false);

  const formatCurrency = (amount) => {
    return `₹${(amount || 0).toFixed(2)}`;
  };

  return (
    <>
      <View style={styles.container}>
        <View style={styles.summaryRow}>
          <Text style={styles.label}>Subtotal</Text>
          <Text style={styles.value}>{formatCurrency(subtotal)}</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.label}>Shipping</Text>
          <Text style={[styles.value, styles.shippingValue]}>
            {shipping === 0 ? 'FREE' : formatCurrency(shipping)}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatCurrency(total)}</Text>
        </View>

        <TouchableOpacity
          style={styles.breakupButton}
          onPress={() => setShowBreakup(true)}
        >
          <Text style={styles.breakupText}>View Breakup</Text>
          <Icon name="expand-more" size={18} color="#7C3AED" />
        </TouchableOpacity>
      </View>

      <Modal
        visible={showBreakup}
        transparent
        animationType="slide"
        onRequestClose={() => setShowBreakup(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Order Breakup</Text>
              <TouchableOpacity onPress={() => setShowBreakup(false)}>
                <Icon name="close" size={24} color="#1F2937" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.breakupList}>
              <Text style={styles.breakupSectionTitle}>Items</Text>
              {cartItems && cartItems.length > 0 ? (
                cartItems.map((item, index) => (
                  <View key={index} style={styles.breakupItem}>
                    <View style={styles.itemInfo}>
                      <Text style={styles.itemName}>{item.name}</Text>
                      <Text style={styles.itemQty}>Qty: {item.quantity}</Text>
                    </View>
                    <Text style={styles.itemPrice}>
                      {formatCurrency(item.price * item.quantity)}
                    </Text>
                  </View>
                ))
              ) : (
                <Text style={styles.emptyText}>No items</Text>
              )}

              <View style={styles.breakupDivider} />

              <View style={styles.breakupSummary}>
                <View style={styles.breakupRow}>
                  <Text style={styles.breakupLabel}>Subtotal</Text>
                  <Text style={styles.breakupValue}>{formatCurrency(subtotal)}</Text>
                </View>
                <View style={styles.breakupRow}>
                  <Text style={styles.breakupLabel}>Shipping</Text>
                  <Text style={styles.breakupValue}>
                    {shipping === 0 ? 'FREE' : formatCurrency(shipping)}
                  </Text>
                </View>
                <View style={styles.breakupRow}>
                  <Text style={styles.breakupLabel}>Taxes & Fees</Text>
                  <Text style={styles.breakupValue}>₹0.00</Text>
                </View>
                <View style={[styles.breakupRow, styles.breakupTotal]}>
                  <Text style={styles.breakupTotalLabel}>Total</Text>
                  <Text style={styles.breakupTotalValue}>{formatCurrency(total)}</Text>
                </View>
              </View>
            </ScrollView>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowBreakup(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  value: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '500',
  },
  shippingValue: {
    color: '#10B981',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 12,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#7C3AED',
  },
  breakupButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    marginTop: 8,
  },
  breakupText: {
    fontSize: 14,
    color: '#7C3AED',
    fontWeight: '600',
    marginRight: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  breakupList: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  breakupSectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  breakupItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '500',
    marginBottom: 4,
  },
  itemQty: {
    fontSize: 12,
    color: '#6B7280',
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  emptyText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    paddingVertical: 20,
  },
  breakupDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 16,
  },
  breakupSummary: {
    paddingVertical: 12,
  },
  breakupRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  breakupLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  breakupValue: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '500',
  },
  breakupTotal: {
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    marginTop: 8,
  },
  breakupTotalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  breakupTotalValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#7C3AED',
  },
  closeButton: {
    marginHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#7C3AED',
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default OrderSummary;
