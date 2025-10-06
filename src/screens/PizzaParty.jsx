import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';

// Import images for Pizza Party
import pizzaOne from '../assests/images/pizza-one.png';
import cheese from '../assests/images/cheese.png';
import mozarellaSticks from '../assests/images/mozarella-sticks.png';
import buritto from '../assests/images/buritto.png';
import salad from '../assests/images/salad.png';
import { SafeAreaView } from 'react-native-safe-area-context';

const pizzaPartyItems = [
  {
    id: 1,
    name: 'Margherita Pizza',
    description: 'Classic pizza with tomato sauce, mozzarella, and basil.',
    image: pizzaOne,
    price: 8.0,
  },
  {
    id: 2,
    name: 'Cheese Lovers',
    description: 'Loaded with cheddar, mozzarella, and parmesan cheese.',
    image: cheese,
    price: 9.5,
  },
  {
    id: 3,
    name: 'Veggie Delight',
    description: 'Topped with mushrooms, onions, bell peppers, and olives.',
    image: mozarellaSticks,
    price: 10.0,
  },
  {
    id: 4,
    name: 'Burrito Pizza',
    description: 'Fusion pizza with burrito fillings and melted cheese.',
    image: buritto,
    price: 11.0,
  },
  {
    id: 5,
    name: 'Garden Fresh',
    description: 'Fresh tomatoes, cucumber, avocado, and green herbs.',
    image: salad,
    price: 7.5,
  },
];

const PizzaParty = ({ globalCart, setGlobalCart, setView }) => {
  const [cart, setCart] = useState(
    pizzaPartyItems.map(item => ({ ...item, qty: 1 })),
  );

  const addItem = item => {
    const exists = globalCart.find(c => c.name === item.name);
    if (exists) {
      setGlobalCart(prev =>
        prev.map(c => (c.name === item.name ? { ...c, qty: c.qty + 1 } : c)),
      );
    } else {
      setGlobalCart(prev => [
        ...prev,
        {
          id: Date.now(),
          name: item.name,
          description: 'Freshly prepared with quality ingredients.',
          image: item.image,
          price: item.price,
          qty: 1,
        },
      ]);
    }
  };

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

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <SafeAreaView style={styles.container}>
      {/* 🔹 Header with Go Back */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setView(0)} style={styles.goBackBtn}>
          <Text style={styles.goBackText}>← Go Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Pizza Party 🍕</Text>
      </View>

      <FlatList
        data={cart}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 120 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={item.image}
              style={styles.image}
              resizeMode="cover"
            />
            <View style={styles.details}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.desc}>{item.description}</Text>
              <Text style={styles.price}>${item.price.toFixed(2)}</Text>
              <View style={styles.qtyContainer}>
                <TouchableOpacity
                  style={[styles.qtyBtn, { backgroundColor: '#efefef' }]}
                  onPress={() => decrementQty(item.id)}
                >
                  <Text style={[styles.qtyText, { color: '#232e38' }]}>-</Text>
                </TouchableOpacity>
                <Text style={styles.qtyNumber}>{item.qty}</Text>
                <TouchableOpacity
                  style={[styles.qtyBtn, { backgroundColor: '#efefef' }]}
                  onPress={() => incrementQty(item.id)}
                >
                  <Text style={styles.qtyText}>+</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.addButton}
                  onPress={() => addItem(item)}
                >
                  <Text style={styles.addButtonText}>Add</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      {/* Fixed checkout bar */}
      <View style={styles.checkoutContainer}>
        <Text style={styles.totalText}>Total: ${totalPrice.toFixed(2)}</Text>
        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={() => setView(12)}
        >
          <Text style={styles.checkoutText}>Order Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default PizzaParty;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#232e38',
    marginBottom: 16,
  },
  // Header
  header: { marginBottom: 12 },
  goBackBtn: { marginBottom: 10 },
  goBackText: { color: '#374151', fontSize: 16, fontWeight: '600' },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fdfdfd',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  image: { width: 90, height: 90, borderRadius: 12 },
  details: { flex: 1, marginLeft: 16 },
  name: { fontSize: 17, fontWeight: '700', color: '#232e38', marginBottom: 4 },
  desc: { fontSize: 13, color: '#666', marginBottom: 6 },
  price: { fontSize: 15, fontWeight: '600', color: '#ff6b00', marginBottom: 8 },
  qtyContainer: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: { fontSize: 16, fontWeight: '700' },
  qtyNumber: { marginHorizontal: 12, fontSize: 16, fontWeight: '600' },
  checkoutContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalText: { fontSize: 18, fontWeight: '700', color: '#232e38' },
  checkoutBtn: {
    backgroundColor: '#ff6b00',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  checkoutText: { color: '#fff', fontWeight: '700', fontSize: 16 },

  addButton: {
    width: 60,
    height: 33,
    marginLeft: 10,
    backgroundColor: '#ff6b00',
    borderRadius: 10,
    padding: 3,
    shadowColor: '#ff6b00',
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
});
