import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ScrollView,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Payment Icons
import gpayIcon from '../assests/icons/google-pay.png';
import phonepayIcon from '../assests/icons/phonepe-icon.png';
import bankIcon from '../assests/icons/bank.png';
import walletIcon from '../assests/icons/wallet.png';
import codIcon from '../assests/icons/atm-card.png';

const paymentMethods = [
  { id: 1, name: 'GPay', icon: gpayIcon },
  { id: 2, name: 'PhonePe', icon: phonepayIcon },
  { id: 3, name: 'Internet Banking', icon: bankIcon },
  { id: 4, name: 'Wallets', icon: walletIcon },
  { id: 5, name: 'Cash on Delivery', icon: codIcon },
];

const PlaceOrder = ({ cart, setCart, address, setView }) => {
  const [selectedPayment, setSelectedPayment] = useState(null);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const deliveryFee = 5;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = () => {
    if (!selectedPayment) {
      alert('Please select a payment method');
      return;
    }
    alert(`Order placed successfully using ${selectedPayment.name}!`);
    setCart([]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Place Order</Text>
        </View>

        {/* Delivery Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          <Text style={styles.addressText}>
            {address || 'No address provided'}
          </Text>
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          {cart.map(item => (
            <View style={styles.itemRow} key={item.id}>
              <Text style={styles.itemName}>
                {item.name} x{item.qty}
              </Text>
              <Text style={styles.itemPrice}>
                ${(item.price * item.qty).toFixed(2)}
              </Text>
            </View>
          ))}
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Subtotal</Text>
            <Text style={styles.summaryText}>${subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Delivery Fee</Text>
            <Text style={styles.summaryText}>${deliveryFee.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRowTotal}>
            <Text style={styles.totalText}>Total</Text>
            <Text style={styles.totalText}>${total.toFixed(2)}</Text>
          </View>
        </View>

        {/* Payment Methods */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <FlatList
            data={paymentMethods}
            keyExtractor={item => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: 10 }}
            renderItem={({ item }) => (
              <Pressable
                style={({ pressed }) => [
                  styles.paymentCard,
                  selectedPayment?.id === item.id && styles.paymentCardSelected,
                  pressed && { transform: [{ scale: 0.97 }], opacity: 0.9 },
                ]}
                onPress={() => setSelectedPayment(item)}
              >
                <Image
                  source={item.icon}
                  style={styles.paymentIcon}
                  resizeMode="contain"
                />
                <Text style={styles.paymentText}>{item.name}</Text>
              </Pressable>
            )}
          />
        </View>

        {/* Place Order Button */}
        <TouchableOpacity
          style={styles.placeOrderBtn}
          onPress={handlePlaceOrder}
        >
          <Text style={styles.placeOrderText}>Place Order</Text>
        </TouchableOpacity>

        {/* Go Back Button */}
        <TouchableOpacity
          onPress={() => setView(11)}
          style={styles.goBackBtn}
        >
          <Text style={styles.goBackText}>Go Back</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PlaceOrder;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  header: { marginBottom: 20, paddingHorizontal: 16 },
  title: { fontSize: 26, fontWeight: '700', color: '#1f2937' },

  section: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 12, color: '#1f2937' },
  addressText: { fontSize: 16, color: '#6b7280', lineHeight: 22 },

  itemRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  itemName: { fontSize: 15, color: '#1f2937' },
  itemPrice: { fontSize: 15, fontWeight: '600', color: '#ff6b00' },

  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  summaryText: { fontSize: 16, fontWeight: '500', color: '#1f2937' },
  summaryRowTotal: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  totalText: { fontSize: 18, fontWeight: '700', color: '#1f2937' },

  paymentCard: {
    width: 100,
    height: 110,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginRight: 7.9,
    backgroundColor: '#f9f9f9',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  paymentCardSelected: {
    borderColor: '#ff6b00',
    backgroundColor: '#fff7ed',
  },
  paymentIcon: { width: 37, height: 37, marginBottom: 8 },
  paymentText: {
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
    color: '#1f2937',
  },

  placeOrderBtn: {
    backgroundColor: '#ff6b00',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 10,
    shadowColor: '#ff6b00',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
  placeOrderText: { color: '#fff', fontSize: 18, fontWeight: '700' },

  goBackBtn: {
    backgroundColor: '#10b981',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 12,
    shadowColor: '#10b981',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
  goBackText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});


