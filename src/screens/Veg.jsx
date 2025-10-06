import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  Pressable,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Images
import avocado from '../assests/images/avocado.png';
import cheese from '../assests/images/cheese.png';
import cucumber from '../assests/images/cucumber.png';
import mushrooms from '../assests/images/mushrooms.png';
import coleslaw from '../assests/images/coleslaw.png';
import fries from '../assests/images/fries.png';
import mozarellaSticks from '../assests/images/mozarella-sticks.png';
import onionRings from '../assests/images/onion-rings.png';
import onions from '../assests/images/onions.png';

// Screen width for responsiveness
const { width } = Dimensions.get('window');
// const CARD_WIDTH = (width - 48) / 2.5;
const CARD_WIDTH = width * 0.39; // responsive width (~2 cards per row)


// Veg Items
const vegItems = [
  { id: 1, name: 'Avocado Salad', image: avocado, price: 3.5 },
  { id: 2, name: 'Cheese Pizza', image: cheese, price: 5.0 },
  { id: 3, name: 'Cucumber Sandwich', image: cucumber, price: 2.5 },
  { id: 4, name: 'Grilled Mushrooms', image: mushrooms, price: 4.0 },
  { id: 6, name: 'Coleslaw', image: coleslaw, price: 2.5 },
  { id: 7, name: 'French Fries', image: fries, price: 3.0 },
  { id: 8, name: 'Mozarella Sticks', image: mozarellaSticks, price: 4.5 },
  { id: 9, name: 'Onion Rings', image: onionRings, price: 4.0 },
  { id: 10, name: 'Onion Salad', image: onions, price: 2.0 },
];

const VegMenu = ({ cart, setCart }) => {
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
          description: 'Delicious fresh vegetarian item.',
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
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => addItem(item)}
      >
        <Text style={styles.addButtonText}>Add +</Text>
      </TouchableOpacity>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>🥦 Veg Menu</Text>
      <FlatList
        data={vegItems}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.flatListContent}
      />
    </SafeAreaView>
  );
};

export default VegMenu;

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
    color: '#2d6a4f',
    marginBottom: 14,
  },
  flatListContent: {
    justifyContent: 'space-between',
    paddingBottom: 80,
  },
  card: {
    backgroundColor: '#f4fdf7',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 12,
    alignItems: 'center',
    width: CARD_WIDTH,
    margin: 8,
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
    color: '#1b4332',
    marginBottom: 4,
    textAlign: 'center',
  },
  price: {
    fontSize: 15,
    fontWeight: '500',
    color: '#2d6a4f',
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: '#2d6a4f',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 18,
    shadowColor: '#2d6a4f',
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 2,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
});
