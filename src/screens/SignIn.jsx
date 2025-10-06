import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import hide from '../assests/icons/hide.png';
import unhide from '../assests/icons/view.png';

const SignUp = ({ setView }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    interests: '',
    password: '',
    foodPreference: 'veg',
  });
  const [showPass, setShowPass] = useState(false);

  const handleChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSignUp = () => {
    console.log('SignUp Data:', formData);
    // TODO: Implement API call or validation here
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 30 }}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>
              Join us and start ordering your favorite meals 🍔
            </Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {/* First & Last Name (side by side) */}
            <View style={styles.row}>
              <View style={styles.halfInputContainer}>
                <Text style={styles.label}>First Name</Text>
                <TextInput
                  style={styles.input}
                  placeholder="John"
                  placeholderTextColor="#999"
                  value={formData.firstName}
                  onChangeText={val => handleChange('firstName', val)}
                />
              </View>

              <View style={styles.halfInputContainer}>
                <Text style={styles.label}>Last Name</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Doe"
                  placeholderTextColor="#999"
                  value={formData.lastName}
                  onChangeText={val => handleChange('lastName', val)}
                />
              </View>
            </View>

            {/* Phone */}
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your phone number"
              placeholderTextColor="#999"
              keyboardType="phone-pad"
              value={formData.phone}
              onChangeText={val => handleChange('phone', val)}
            />

            {/* Address */}
            <Text style={styles.label}>Address</Text>
            <TextInput
              style={[styles.input, { height: 80, textAlignVertical: 'top' }]}
              placeholder="Enter your delivery address"
              placeholderTextColor="#999"
              multiline
              value={formData.address}
              onChangeText={val => handleChange('address', val)}
            />

            {/* Password */}
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.inputPassword}
                placeholder="Enter password"
                placeholderTextColor="#999"
                secureTextEntry={!showPass}
                value={formData.password}
                onChangeText={val => handleChange('password', val)}
              />
              <TouchableOpacity
                onPress={() => setShowPass(!showPass)}
                style={styles.eyeIcon}
              >
                <Image
                  source={showPass ? unhide : hide}
                  style={{ width: 20, height: 20 }}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            {/* Food Preference */}
            <Text style={styles.label}>Food Preference</Text>
            <View style={styles.radioContainer}>
              {['veg', 'nonveg'].map(pref => (
                <TouchableOpacity
                  key={pref}
                  style={styles.radioBtn}
                  onPress={() => handleChange('foodPreference', pref)}
                >
                  <View
                    style={[
                      styles.radioCircle,
                      formData.foodPreference === pref && styles.selectedRadio,
                    ]}
                  />
                  <Text style={styles.radioLabel}>
                    {pref === 'veg' ? 'Veg' : 'Non-Veg'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Interests */}
            <Text style={styles.label}>Favorite Dishes / Interests</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Burger, Pizza..."
              placeholderTextColor="#999"
              value={formData.interests}
              onChangeText={val => handleChange('interests', val)}
            />

            {/* Sign Up Button */}
            <TouchableOpacity style={styles.signUpBtn} onPress={handleSignUp}>
              <Text style={styles.signUpText}>Sign Up</Text>
            </TouchableOpacity>

            {/* Login Redirect */}
            <View style={styles.loginRedirect}>
              <Text style={{ color: '#555' }}>Already have an account? </Text>
              <TouchableOpacity onPress={() => setView(3)}>
                <Text style={styles.loginText}>Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingHorizontal: 16,
  },
  header: {
    marginTop: 20,
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#232e38',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: '#666',
    lineHeight: 20,
  },
  form: {
    flex: 1,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 6,
    color: '#232e38',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
    fontSize: 15,
    backgroundColor: '#f9f9f9',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    backgroundColor: '#f9f9f9',
    marginBottom: 16,
  },
  inputPassword: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#232e38',
  },
  eyeIcon: {
    paddingHorizontal: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInputContainer: {
    flex: 1,
    marginRight: 8,
  },
  radioContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    marginTop: 4,
  },
  radioBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#232e38',
    marginRight: 8,
  },
  selectedRadio: {
    backgroundColor: '#232e38',
  },
  radioLabel: {
    fontSize: 15,
    color: '#232e38',
  },
  signUpBtn: {
    backgroundColor: '#232e38',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  signUpText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  loginRedirect: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  loginText: {
    color: '#2563eb',
    fontWeight: '600',
  },
});
