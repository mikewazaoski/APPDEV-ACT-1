import { useState } from 'react';
import { Alert, Text, TouchableOpacity, View, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';

import { useNavigation } from '@react-navigation/native';
import CustomButton from '../../components/CustomButton';
import CustomTextInput from '../../components/CustomTextInput';
import ROUTES from '../../utils';

const Login = () => {
  const [emailAdd, setEmailAdd] = useState('');
  const [password, setPassword] = useState('');

  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Top Accent Bar */}
        <View style={styles.accentBar} />

        <View style={styles.inner}>

          {/* Header */}
          <View style={styles.headerContainer}>
            <View style={styles.logoPlaceholder}>
              <Text style={styles.logoText}>A</Text>
            </View>
            <Text style={styles.title}>Sign In</Text>
            <Text style={styles.subtitle}>
              Welcome back! Please enter your credentials to continue.
            </Text>
          </View>

          {/* Form */}
          <View style={styles.formCard}>
            <CustomTextInput
              label={'Email Address'}
              placeholder={'you@example.com'}
              value={val => setEmailAdd(val)}
              containerStyle={styles.inputContainer}
              textStyle={styles.inputText}
            />

            <View style={styles.divider} />

            <CustomTextInput
              label={'Password'}
              placeholder={'Enter your password'}
              value={val => setPassword(val)}
              containerStyle={styles.inputContainer}
              textStyle={styles.inputText}
            />

            <TouchableOpacity style={styles.forgotWrapper}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>
          </View>

          {/* Login Button */}
          <CustomButton
            label={'SIGN IN'}
            containerStyle={styles.loginButton}
            textStyle={styles.loginButtonText}
            onPress={() => {
              if (emailAdd === '' || password === '') {
                Alert.alert(
                  'Missing Information',
                  'Please enter your email address and password to continue.',
                );
                return;
              }

              navigation.navigate(ROUTES.HOME); // ✅ navigates to HomeScreen
            }}
          />

          {/* Divider */}
          <View style={styles.orContainer}>
            <View style={styles.orLine} />
            <Text style={styles.orText}>or</Text>
            <View style={styles.orLine} />
          </View>

          {/* Register */}
          <View style={styles.registerContainer}>
            <Text style={styles.registerPrompt}>Don't have an account?</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate(ROUTES.REGISTER)}
              style={styles.registerButton}
            >
              <Text style={styles.registerLink}>Create Account</Text>
            </TouchableOpacity>
          </View>

        </View>

        {/* Footer */}
        <Text style={styles.footer}>
          By signing in, you agree to our{' '}
          <Text style={styles.footerLink}>Terms</Text> &{' '}
          <Text style={styles.footerLink}>Privacy Policy</Text>
        </Text>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const ACCENT = '#2563EB';
const ACCENT_DARK = '#1D4ED8';
const BG = '#F8FAFF';
const CARD_BG = '#FFFFFF';
const TEXT_PRIMARY = '#0F172A';
const TEXT_SECONDARY = '#64748B';
const TEXT_MUTED = '#94A3B8';
const BORDER = '#E2E8F0';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BG,
  },
  keyboardView: {
    flex: 1,
    justifyContent: 'space-between',
  },
  accentBar: {
    height: 4,
    backgroundColor: ACCENT,
    width: '100%',
  },
  inner: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },

  // Header
  headerContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: ACCENT,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: TEXT_PRIMARY,
    letterSpacing: 0.3,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: TEXT_SECONDARY,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 16,
  },

  // Form Card
  formCard: {
    backgroundColor: CARD_BG,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 3,
    marginBottom: 20,
  },
  inputContainer: {
    paddingVertical: 6,
  },
  inputText: {
    borderRadius: 10,
    color: TEXT_PRIMARY,
    marginLeft: 8,
    fontWeight: '500',
    fontSize: 15,
  },
  divider: {
    height: 1,
    backgroundColor: BORDER,
    marginVertical: 4,
  },
  forgotWrapper: {
    alignSelf: 'flex-end',
    marginTop: 14,
    paddingVertical: 4,
    paddingHorizontal: 2,
  },
  forgotText: {
    color: ACCENT,
    fontSize: 13,
    fontWeight: '600',
  },

  // Login Button
  loginButton: {
    backgroundColor: ACCENT,
    borderRadius: 14,
    width: '100%',
    paddingVertical: 17,
    shadowColor: ACCENT_DARK,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 7,
    marginBottom: 24,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
    letterSpacing: 1.5,
  },

  // OR divider
  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: BORDER,
  },
  orText: {
    color: TEXT_MUTED,
    fontSize: 13,
    fontWeight: '500',
    marginHorizontal: 12,
  },

  // Register
  registerContainer: {
    alignItems: 'center',
  },
  registerPrompt: {
    color: TEXT_SECONDARY,
    fontSize: 14,
    marginBottom: 10,
  },
  registerButton: {
    borderWidth: 1.5,
    borderColor: ACCENT,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 40,
  },
  registerLink: {
    color: ACCENT,
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 0.3,
  },

  // Footer
  footer: {
    textAlign: 'center',
    color: TEXT_MUTED,
    fontSize: 12,
    paddingBottom: 24,
    paddingHorizontal: 32,
    lineHeight: 18,
  },
  footerLink: {
    color: ACCENT,
    fontWeight: '600',
  },
});

export default Login;