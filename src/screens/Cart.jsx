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

const CartScreen = ({ cart, setCart, setView }) => {
  const incrementQty = id =>
    setCart(prev =>
      prev.map(item =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );

  const decrementQty = id =>
    setCart(prev =>
      prev.map(item =>
        item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item
      )
    );

  const removeItem = id => setCart(prev => prev.filter(item => item.id !== id));

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Your Cart 🛒</Text>

      <FlatList
        data={cart}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 140 }}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.card,
              pressed && { transform: [{ scale: 0.98 }], opacity: 0.95 },
            ]}
          >
            <Image source={item.image} style={styles.image} resizeMode="cover" />
            <View style={styles.details}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.desc}>{item.description}</Text>
              <Text style={styles.price}>${(item.price * item.qty).toFixed(2)}</Text>

              <View style={styles.qtyContainer}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  style={[styles.qtyBtn, styles.qtyBtnMinus]}
                  onPress={() => decrementQty(item.id)}
                >
                  <Text style={[styles.qtyText, { color: '#333' }]}>-</Text>
                </TouchableOpacity>

                <Text style={styles.qtyNumber}>{item.qty}</Text>

                <TouchableOpacity
                  activeOpacity={0.7}
                  style={[styles.qtyBtn, styles.qtyBtnPlus]}
                  onPress={() => incrementQty(item.id)}
                >
                  <Text style={[styles.qtyText, { color: '#fff' }]}>+</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.7}
                  style={styles.removeBtn}
                  onPress={() => removeItem(item.id)}
                >
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Pressable>
        )}
      />

      {/* Checkout Section */}
      <View style={styles.checkoutContainer}>
        <Text style={styles.totalText}>Total: ${totalPrice.toFixed(2)}</Text>
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.checkoutBtn}
          onPress={() => setView(11)}
        >
          <Text style={styles.checkoutText}>Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#232e38',
    marginBottom: 18,
    letterSpacing: 0.3,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 12,
  },
  details: {
    flex: 1,
    marginLeft: 16,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: '#232e38',
    marginBottom: 4,
  },
  desc: {
    fontSize: 13,
    color: '#555',
    marginBottom: 6,
    opacity: 0.85,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ff6b00',
    marginBottom: 10,
  },
  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  qtyBtnMinus: {
    backgroundColor: '#f2f2f2',
  },
  qtyBtnPlus: {
    backgroundColor: '#ff6b00',
  },
  qtyText: {
    fontSize: 16,
    fontWeight: '700',
  },
  qtyNumber: {
    marginHorizontal: 8,
    fontSize: 16,
    fontWeight: '600',
  },
  removeBtn: {
    marginLeft: 12,
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#ffe6e6',
    borderWidth: 1,
    borderColor: '#ffcccc',
  },
  removeText: {
    color: '#d32f2f',
    fontWeight: '700',
  },
  checkoutContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 18,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    borderTopWidth: 0.5,
    borderTopColor: '#ddd',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: -2 },
    elevation: 6,
  },
  totalText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#232e38',
  },
  checkoutBtn: {
    backgroundColor: '#ff6b00',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 14,
    shadowColor: '#ff6b00',
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 4,
  },
  checkoutText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
