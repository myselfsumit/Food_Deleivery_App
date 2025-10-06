import React, { useState } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Khaana from '../assests/icons/Khaana.png';

// Import Screens
import Home from './Home';
import Veg from './Veg';
import Menu from './Menu';
import Login from './Login';
import SigIn from './SignIn';
import SummerCombo from './SummerCombo';
import BurgerBash from './BurgerBash';
import PizzaParty from './PizzaParty';
import BurriyoDelight from './BurritoDelight';
import Cart from './Cart';
import Checkout from './Checkout';
import PlaceOrder from './PlaceOrder';

const HomeScreen = () => {
  const [view, setView] = useState(0);
  const [islogin, setIsLogin] = useState(false);
  const [cart, setCart] = useState([]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <View style={styles.leftHeader}>
          <Image
            source={Khaana}
            style={styles.khaanaIcon}
            resizeMode="contain"
          />
          <Text style={styles.text}>Bhojan</Text>
        </View>

        <View style={styles.rightHeader}>
          <TouchableOpacity
            style={styles.authBtn}
            onPress={() => {
              setIsLogin(!islogin);
              setView(3);
            }}
          >
            <Text style={styles.authText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.authBtn}
            onPress={() => {
              setIsLogin(!islogin);
              setView(4);
            }}
          >
            <Text style={styles.authText}>Sign-in</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Category Buttons */}
      <View style={styles.btnContainer}>
        {['All', 'Menu', 'Veg'].map((label, index) => (
          <Pressable
            key={index}
            style={[
              styles.btn,
              view === index && {
                backgroundColor: '#232e38',
                borderColor: '#232e38',
              },
            ]}
            onPress={() => setView(index)}
          >
            <Text style={[styles.btnText, view === index && { color: '#fff' }]}>
              {label}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Screen Switch */}
      {view === 0 && <Home setView={setView} />}
      {view === 1 && <Menu cart={cart} setCart={setCart} />}
      {view === 2 && <Veg />}
      {view === 3 && <Login setView={setView} />}
      {view === 4 && <SigIn setView={setView} />}
      {view === 6 && <SummerCombo setView={ setView} globalCart={cart} setGlobalCart={setCart}/>}
      {view === 7 && <BurgerBash setView={setView} globalCart={cart} setGlobalCart={setCart}/>}
      {view === 8 && <PizzaParty setView={setView} globalCart={cart} setGlobalCart={setCart} />}
      {view === 9 && <BurriyoDelight setView={setView} globalCart={cart} setGlobalCart={setCart} />}
      {view === 10 && <Cart cart={cart} setCart={setCart} setView={setView} />}
      {view === 11 && (
        <Checkout cart={cart} setCart={setCart} setView={setView} />
      )}
      {view === 12 && (
        <PlaceOrder cart={cart} setCart={setCart} setView={setView} />
      )}
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingHorizontal: 16,
    paddingTop: 10,
  },

  // Header
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  leftHeader: { flexDirection: 'row', alignItems: 'center' },
  rightHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },

  khaanaIcon: { width: 36, height: 36, marginRight: 8 },
  text: { fontSize: 24, fontWeight: '700', color: '#1f2937' },

  authBtn: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#e5e7eb',
    borderRadius: 8,
  },
  authText: { color: '#1f2937', fontSize: 15, fontWeight: '600' },

  // Category Buttons
  btnContainer: {
    marginVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
  },
  btn: {
    borderWidth: 1,
    borderRadius: 10,
    borderColor: '#1f2937',
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
  },
  btnText: { color: '#1f2937', fontSize: 15, fontWeight: '500' },
});
