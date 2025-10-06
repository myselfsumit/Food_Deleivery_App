import {
  Pressable,
  StyleSheet,
  Text,
  View,
  Image,
  FlatList,
  TouchableOpacity,
  Animated,
  Modal,
  ScrollView,
  TouchableWithoutFeedback,
  BackHandler,
} from 'react-native';
import React, { useRef, useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import arrowDown from '../assests/icons/arrow-down.png';
import arrowRight from '../assests/icons/arrow-right.png';
import burgerOne from '../assests/images/burger-one.png';
import burgerTwo from '../assests/images/burger-two.png';
import buritto from '../assests/images/buritto.png';
import pizzaOne from '../assests/images/pizza-one.png';
import cart from '../assests/icons/cart.png';

const offers = [
  {
    id: 6,
    title: 'SUMMER COMBO',
    subtitle: 'Cool drinks + Crispy Fries',
    image: burgerOne,
    color: '#D33B0D',
  },
  {
    id: 7,
    title: 'BURGER BASH',
    subtitle: 'Double delight burgers',
    image: burgerTwo,
    color: '#DF5A0C',
  },
  {
    id: 8,
    title: 'PIZZA PARTY',
    subtitle: 'Cheese-loaded happiness',
    image: pizzaOne,
    color: '#084137',
  },
  {
    id: 9,
    title: 'BURRITO DELIGHT',
    subtitle: 'Mexican wraps & sauces',
    image: buritto,
    color: '#EB920C',
  },
];

const cityList = [
  'Delhi',
  'Mumbai',
  'Bengaluru',
  'Hyderabad',
  'Chennai',
  'Kolkata',
  'Pune',
  'Ahmedabad',
  'Lucknow',
  'Jaipur',
  'Chandigarh',
  'Varanasi',
  'Bhopal',
  'Sonauli',
  'Gorakhpur',
  'Agra',
];

const Home = ({ setView }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const [selectedCity, setSelectedCity] = useState('Sonauli');
  const [showDropdown, setShowDropdown] = useState(false);

  // 🔹 Handle hardware back button (Android)
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (showDropdown) {
          setShowDropdown(false);
          return true;
        }
        return false;
      },
    );
    return () => backHandler.remove();
  }, [showDropdown]);

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* ---------- HEADER ---------- */}
      <View style={styles.headerContainer}>
        <View style={styles.headerLeft}>
          <Text style={styles.deliverText}>DELIVER TO</Text>

          <TouchableOpacity
            style={styles.locationButton}
            onPress={() => setShowDropdown(true)}
          >
            <Text style={styles.locationText}>{selectedCity}</Text>
            <Image
              source={arrowDown}
              style={styles.locationArrow}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        <Pressable style={styles.cartContainer} onPress={() => setView(10)}>
          <Image source={cart} style={styles.cartImage} resizeMode="contain" />
        </Pressable>
      </View>

      {/* ---------- DROPDOWN MODAL ---------- */}
      <Modal
        visible={showDropdown}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDropdown(false)}
      >
        <TouchableWithoutFeedback onPress={() => setShowDropdown(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.dropdownContainer}>
                <Text style={styles.dropdownTitle}>Select Your City</Text>
                <ScrollView>
                  {cityList.map(city => (
                    <TouchableOpacity
                      key={city}
                      style={styles.cityItem}
                      onPress={() => {
                        setSelectedCity(city);
                        setShowDropdown(false);
                      }}
                    >
                      <Text
                        style={[
                          styles.cityText,
                          selectedCity === city && styles.selectedCity,
                        ]}
                      >
                        {city}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* ---------- OFFER LIST ---------- */}
      <FlatList
        data={offers}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.flatListContent}
        renderItem={({ item, index }) => {
          const isEven = index % 2 === 0;
          return (
            <Animated.View
              style={[
                styles.offerCardWrapper,
                { transform: [{ scale: scaleAnim }] },
              ]}
            >
              <Pressable
                onPressIn={onPressIn}
                onPressOut={onPressOut}
                style={[
                  styles.offerCard,
                  { backgroundColor: item.color },
                  isEven ? styles.rowReverse : styles.row,
                ]}
              >
                <View style={styles.offerImageContainer}>
                  <Image
                    source={item.image}
                    style={styles.offerImage}
                    resizeMode="contain"
                  />
                </View>

                <View style={styles.offerInfo}>
                  <Text style={styles.offerTitle}>{item.title}</Text>
                  <Text style={styles.offerSubtitle}>{item.subtitle}</Text>

                  <Pressable
                    style={styles.openButton}
                    onPressIn={() => setView(item.id)}
                  >
                    <Text style={styles.openText}>Explore</Text>
                    <Image
                      source={arrowRight}
                      style={styles.offerArrow}
                      resizeMode="contain"
                    />
                  </Pressable>
                </View>
              </Pressable>
            </Animated.View>
          );
        }}
      />
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },

  // ---------- Header ----------
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 16,
    paddingHorizontal: 20,
  },
  headerLeft: { flexDirection: 'column', alignItems: 'flex-start' },
  deliverText: { fontSize: 14, fontWeight: 'bold', color: '#ff6b00' },
  locationButton: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  locationText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
    marginRight: 4,
  },
  locationArrow: { width: 16, height: 16, tintColor: '#212529' },
  cartContainer: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  cartImage: { width: 22, height: 22, tintColor: '#ff6b00' },

  // ---------- Offers ----------
  flatListContent: { paddingHorizontal: 20, paddingBottom: 28 },
  offerCardWrapper: { marginVertical: 10 },
  offerCard: {
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    height: 190,
    paddingHorizontal: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  row: { flexDirection: 'row' },
  rowReverse: { flexDirection: 'row-reverse' },
  offerImageContainer: {
    width: '48%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  offerImage: { width: '100%', height: '100%' },
  offerInfo: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  offerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 0.5,
  },
  offerSubtitle: {
    fontSize: 14,
    color: '#f5f5f5',
    marginVertical: 4,
    opacity: 0.85,
  },
  openButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  openText: { color: '#fff', fontWeight: '600', fontSize: 14, marginRight: 4 },
  offerArrow: { width: 20, height: 20, tintColor: '#fff' },

  // Dropdown Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdownContainer: {
    width: '85%',
    maxHeight: '60%',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  dropdownTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ff6b00',
    textAlign: 'center',
    marginBottom: 12,
  },
  cityItem: {
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ddd',
  },
  cityText: {
    fontSize: 16,
    color: '#333',
  },
  selectedCity: {
    color: '#ff6b00',
    fontWeight: '700',
  },
});
