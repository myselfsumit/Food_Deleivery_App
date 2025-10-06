// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Image,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';

// import hide from '../assests/icons/hide.png';
// import unhide from '../assests/icons/view.png';
// import FoodImage from '../assests/icons/Khaana.png';

// const Login = ({setView}) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPass, setShowPass] = useState(false);

//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView
//         showsVerticalScrollIndicator={false}
//       >
//         <KeyboardAvoidingView
//           behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//         >

//           <Image
//             source={FoodImage}
//             style={styles.heroImage}
//             resizeMode="contain"
//           />

//           {/* 🔹 Welcome Text */}
//           <Text style={styles.title}>Welcome Back 👋</Text>
//           <Text style={styles.subtitle}>Login to continue ordering</Text>

//           {/* 🔹 Email Input */}
//           <View style={styles.inputContainer}>
//             <TextInput
//               placeholder="Email Address"
//               placeholderTextColor="#999"
//               value={email}
//               onChangeText={setEmail}
//               style={styles.input}
//               keyboardType="email-address"
//               autoCapitalize="none"
//             />
//           </View>

//           {/* 🔹 Password Input with Eye Toggle */}
//           <View style={styles.inputContainer}>
//             <TextInput
//               placeholder="Password"
//               placeholderTextColor="#999"
//               value={password}
//               onChangeText={setPassword}
//               style={styles.input}
//               secureTextEntry={!showPass}
//             />

//             <TouchableOpacity
//               onPress={() => setShowPass(!showPass)}
//               style={styles.eyeButton}
//             >
//               <Image
//                 source={showPass ? hide : unhide}
//                 style={styles.eyeIcon}
//                 resizeMode="contain"
//               />
//             </TouchableOpacity>
//           </View>

//           {/* 🔹 Forgot Password */}
//           <TouchableOpacity>
//             <Text style={styles.forgotText}>Forgot Password?</Text>
//           </TouchableOpacity>

//           {/* 🔹 Login Button */}
//           <TouchableOpacity style={styles.loginBtn}>
//             <Text style={styles.loginText}>Login</Text>
//           </TouchableOpacity>

//           {/* 🔹 Signup Section */}
//           <View style={styles.signupContainer}>
//             <Text >Don’t have an account? </Text>
//             <TouchableOpacity>
//               <Text style={styles.signupText} onPress={() => setView(4)}>Sign Up</Text>
//             </TouchableOpacity>
//           </View>
//         </KeyboardAvoidingView>
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// export default Login;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     paddingHorizontal: 20,
//   },

//   heroImage: {
//     width: '100%',
//     height: 150,
//     alignSelf: 'center',
//     marginBottom: 15,
//     marginTop : 60
//   },

//   title: {
//     fontSize: 24,
//     fontWeight: '700',
//     color: '#1a1a1a',
//     textAlign: 'center',
//     marginBottom: 4,
//   },

//   subtitle: {
//     fontSize: 15,
//     color: '#777',
//     textAlign: 'center',
//     marginBottom: 25,
//   },

//   inputContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 10,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     marginBottom: 15,
//     backgroundColor: '#f9f9f9',
//   },

//   input: {
//     flex: 1,
//     color: '#333',
//     fontSize: 15,
//   },

//   eyeButton: {
//     paddingLeft: 10,
//   },

//   eyeIcon: {
//     width: 22,
//     height: 22,
//     tintColor: '#777',
//   },

//   forgotText: {
//     textAlign: 'right',
//     color: '#007bff',
//     fontWeight: '500',
//     marginBottom: 25,
//   },

//   loginBtn: {
//     backgroundColor: '#232e38ff',
//     paddingVertical: 14,
//     borderRadius: 12,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 3,
//     elevation: 3,
//   },

//   loginText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: '600',
//   },

//   signupContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     marginTop: 18,
//   },

//   signupText: {
//  color: '#2563eb', fontWeight: '600'
//   },
// });




import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import hide from '../assests/icons/hide.png';
import unhide from '../assests/icons/view.png';
import FoodImage from '../assests/icons/Khaana.png';

const Login = ({ setView }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      alert('Please enter both email and password');
      return;
    }
    console.log('Logging in with:', email, password);
    // 🔹 Add your auth logic here
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 🔹 Header Image */}
          <Image
            source={FoodImage}
            style={styles.heroImage}
            resizeMode="contain"
          />

          {/* 🔹 Welcome Section */}
          <View style={styles.textContainer}>
            <Text style={styles.title}>Welcome Back 👋</Text>
            <Text style={styles.subtitle}>Login to continue ordering</Text>
          </View>

          {/* 🔹 Input Fields */}
          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Email Address"
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Password"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              style={styles.input}
              secureTextEntry={!showPass}
            />
            <TouchableOpacity
              onPress={() => setShowPass(!showPass)}
              style={styles.eyeButton}
            >
              <Image
                source={showPass ? unhide : hide}
                style={styles.eyeIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          {/* 🔹 Forgot Password */}
          <TouchableOpacity>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* 🔹 Login Button */}
          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>

          {/* 🔹 Signup Redirect */}
          <View style={styles.signupContainer}>
            <Text style={styles.signupPrompt}>Don’t have an account? </Text>
            <TouchableOpacity onPress={() => setView(4)}>
              <Text style={styles.signupText}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingHorizontal: 20,
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 40,
  },

  heroImage: {
    width: '100%',
    height: 150,
    alignSelf: 'center',
    marginBottom: 20,
    marginTop: 50,
  },

  textContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1a1a1a',
  },

  subtitle: {
    fontSize: 15,
    color: '#777',
    marginTop: 4,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 16,
    backgroundColor: '#f9f9f9',
  },

  input: {
    flex: 1,
    color: '#333',
    fontSize: 15,
  },

  eyeButton: {
    paddingLeft: 10,
  },

  eyeIcon: {
    width: 22,
    height: 22,
    tintColor: '#777',
  },

  forgotText: {
    textAlign: 'right',
    color: '#2563eb',
    fontWeight: '500',
    marginBottom: 25,
  },

  loginBtn: {
    backgroundColor: '#232e38',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },

  loginText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },

  signupPrompt: {
    color: '#555',
    fontSize: 15,
  },

  signupText: {
    color: '#2563eb',
    fontWeight: '600',
  },
});


