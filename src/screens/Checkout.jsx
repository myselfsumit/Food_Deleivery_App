import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import minus from '../assests/icons/minusNew.png';
import plus from '../assests/icons/plus.png';
import trash from '../assests/icons/trash.png';

const CheckoutScreen = ({ cart, setCart, setView }) => {
  const incrementQty = id =>
    setCart(prev =>
      prev.map(item =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item,
      ),
    );

  const decrementQty = id =>
    setCart(prev =>
      prev.map(item =>
        item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item,
      ),
    );

  const removeItem = id => setCart(prev => prev.filter(item => item.id !== id));

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const deliveryFee = Math.floor(Math.random() * 10) + 3;
  const total = subtotal + deliveryFee;

  return (
    <SafeAreaView style={styles.container}>
      {/* 🔹 Header with Go Back */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setView(10)} style={styles.goBackBtn}>
          <Text style={styles.goBackText}>← Go Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Checkout 🛒</Text>
      </View>

      {/* 🔹 Cart Items */}
      <FlatList
        data={cart}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 240 }}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.itemCard,
              pressed && { transform: [{ scale: 0.98 }], opacity: 0.95 },
            ]}
          >
            <Image
              source={item.image}
              style={styles.itemImage}
              resizeMode="cover"
            />

            <View style={styles.itemDetails}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemDesc}>{item.description}</Text>
              <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>

              <View style={styles.qtyContainer}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => decrementQty(item.id)}
                  style={[styles.qtyBtn, styles.qtyBtnMinus]}
                >
                  <Image
                    source={minus}
                    style={[styles.qtyIcon, { tintColor: '#374151' }]}
                  />
                </TouchableOpacity>

                <Text style={styles.qtyNumber}>{item.qty}</Text>

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => incrementQty(item.id)}
                  style={[styles.qtyBtn, styles.qtyBtnPlus]}
                >
                  <Image
                    source={plus}
                    style={[styles.qtyIcon, { tintColor: '#fff' }]}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => removeItem(item.id)}
                  style={styles.deleteBtn}
                >
                  <Image source={trash} style={styles.deleteIcon} />
                </TouchableOpacity>
              </View>
            </View>
          </Pressable>
        )}
      />

      {/* 🔹 Summary Section */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal</Text>
          <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Delivery</Text>
          <Text style={styles.summaryValue}>${deliveryFee.toFixed(2)}</Text>
        </View>

        <View style={styles.summaryDivider} />

        <View style={styles.summaryRowTotal}>
          <Text style={styles.totalText}>Total</Text>
          <Text style={styles.totalText}>${total.toFixed(2)}</Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.checkoutBtn}
          onPress={() => setView(12)}
        >
          <Text style={styles.checkoutText}>Proceed for Payment</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default CheckoutScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  // Header
  header: { marginBottom: 12 },
  goBackBtn: { marginBottom: 10 },
  goBackText: { color: '#374151', fontSize: 16, fontWeight: '600' },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1f2937',
    letterSpacing: 0.3,
  },

  // Item Card
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  itemImage: { width: 90, height: 90, borderRadius: 12 },
  itemDetails: { flex: 1, marginLeft: 16 },
  itemName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 4,
  },
  itemDesc: { fontSize: 13, color: '#6b7280', marginBottom: 6 },
  itemPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: '#ff6b00',
    marginBottom: 8,
  },

  // Quantity Controls
  qtyContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  qtyBtnMinus: { backgroundColor: '#e5e7eb' },
  qtyBtnPlus: { backgroundColor: '#ff6b00' },
  qtyIcon: { width: 18, height: 18 },
  qtyNumber: {
    marginHorizontal: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  deleteBtn: {
    marginLeft: 12,
    padding: 6,
    borderRadius: 8,
    backgroundColor: '#fee2e2',
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  deleteIcon: { width: 20, height: 20, tintColor: '#ef4444' },

  // Summary
  summaryContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 20,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    borderTopWidth: 0.5,
    borderTopColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: -2 },
    elevation: 6,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  summaryRowTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
    marginBottom: 14,
  },
  summaryLabel: { fontSize: 16, fontWeight: '600', color: '#1f2937' },
  summaryValue: { fontSize: 16, fontWeight: '600', color: '#1f2937' },
  summaryDivider: { height: 1, backgroundColor: '#e5e7eb', marginVertical: 8 },
  totalText: { fontSize: 18, fontWeight: '700', color: '#1f2937' },

  checkoutBtn: {
    backgroundColor: '#ff6b00',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#ff6b00',
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 4,
  },
  checkoutText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
