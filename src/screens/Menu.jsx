import React from 'react';
import {
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  Pressable,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import avocado from '../assests/images/avocado.png';
import cheese from '../assests/images/cheese.png';
import cucumber from '../assests/images/cucumber.png';
import mushrooms from '../assests/images/mushrooms.png';
import coleslaw from '../assests/images/coleslaw.png';
import fries from '../assests/images/fries.png';
import mozarellaSticks from '../assests/images/mozarella-sticks.png';
import onionRings from '../assests/images/onion-rings.png';
import onions from '../assests/images/onions.png';
import bacon from '../assests/images/bacon.png';
import burgerOne from '../assests/images/burger-one.png';
import burgerTwo from '../assests/images/burger-two.png';
import buritto from '../assests/images/buritto.png';
import pizzaOne from '../assests/images/pizza-one.png';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.40; // responsive width (~2 cards per row)

const menuItem = [
  { id: 1, name: 'Avocado Salad', image: avocado, price: 3.5 },
  { id: 2, name: 'Cheese Pizza', image: cheese, price: 5.0 },
  { id: 3, name: 'Cucumber Sandwich', image: cucumber, price: 2.5 },
  { id: 4, name: 'Grilled Mushrooms', image: mushrooms, price: 4.0 },
  { id: 7, name: 'Coleslaw', image: coleslaw, price: 2.5 },
  { id: 9, name: 'Fries', image: fries, price: 3.5 },
  { id: 10, name: 'Mozarella Sticks', image: mozarellaSticks, price: 5.0 },
  { id: 11, name: 'Onion Rings', image: onionRings, price: 4.0 },
  { id: 12, name: 'Onions Salad', image: onions, price: 1.0 },
  { id: 13, name: 'Bacon Burger', image: bacon, price: 5.0 },
  { id: 14, name: 'Chicken Burger', image: burgerOne, price: 6.0 },
  { id: 15, name: 'Double Burger', image: burgerTwo, price: 7.5 },
  { id: 16, name: 'Burrito Delight', image: buritto, price: 6.5 },
  { id: 22, name: 'Pizza Non-Veg', image: pizzaOne, price: 7.5 },
];

const Menu = ({ cart, setCart }) => {
  const addItem = item => {
    const exists = cart.find(c => c.name === item.name);
    if (exists) {
      setCart(prev =>
        prev.map(c =>
          c.name === item.name ? { ...c, qty: c.qty + 1 } : c
        )
      );
    } else {
      setCart(prev => [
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

  const renderItem = ({ item }) => (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && { transform: [{ scale: 0.97 }] },
      ]}
    >
      <Image source={item.image} style={styles.image} resizeMode="contain" />
      <Text style={styles.name} numberOfLines={1}>
        {item.name}
      </Text>
      <Text style={styles.price}>${item.price.toFixed(2)}</Text>

      <TouchableOpacity style={styles.addButton} onPress={() => addItem(item)}>
        <Text style={styles.addButtonText}>Add +</Text>
      </TouchableOpacity>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Our Menu 🍔</Text>

      <FlatList
        data={menuItem}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.flatListContent}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
      />
    </SafeAreaView>
  );
};

export default Menu;

// ---------- Styles ----------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#232e38',
    marginBottom: 12,
  },
  flatListContent: {
    paddingBottom: 90,
  },
  card: {
    backgroundColor: '#fefefe',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: 'center',
    width: CARD_WIDTH,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  image: {
    width: '70%',
    height: 90,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
    textAlign: 'center',
  },
  price: {
    fontSize: 15,
    fontWeight: '500',
    color: '#ff6b00',
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: '#ff6b00',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 18,
    shadowColor: '#ff6b00',
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
});
