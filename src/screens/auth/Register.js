import { useState } from 'react';
import {
  Alert,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import CustomButton from '../../components/CustomButton';
import CustomTextInput from '../../components/CustomTextInput';
import { ROUTES } from '../../utils';

const Register = () => {
  const [fullName, setFullName] = useState('');
  const [emailAdd, setEmailAdd] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Top Accent Bar */}
        <View style={styles.accentBar} />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.inner}>

            {/* Header */}
            <View style={styles.headerContainer}>
              <View style={styles.logoPlaceholder}>
                <Text style={styles.logoText}>A</Text>
              </View>
              <Text style={styles.title}>Create Account</Text>
              <Text style={styles.subtitle}>
                Fill in the details below to get started.
              </Text>
            </View>

            {/* Form Card */}
            <View style={styles.formCard}>

              <Text style={styles.sectionLabel}>Personal Information</Text>

              <CustomTextInput
                label={'Full Name'}
                placeholder={'John Doe'}
                value={val => setFullName(val)}
                containerStyle={styles.inputContainer}
                textStyle={styles.inputText}
              />

              <View style={styles.divider} />

              <CustomTextInput
                label={'Email Address'}
                placeholder={'you@example.com'}
                value={val => setEmailAdd(val)}
                containerStyle={styles.inputContainer}
                textStyle={styles.inputText}
              />

              <View style={styles.sectionGap} />
              <Text style={styles.sectionLabel}>Security</Text>

              <CustomTextInput
                label={'Password'}
                placeholder={'Create a strong password'}
                value={val => setPassword(val)}
                containerStyle={styles.inputContainer}
                textStyle={styles.inputText}
              />

              <View style={styles.divider} />

              <CustomTextInput
                label={'Confirm Password'}
                placeholder={'Re-enter your password'}
                value={val => setConfirmPassword(val)}
                containerStyle={styles.inputContainer}
                textStyle={styles.inputText}
              />

              {/* Password hint */}
              <View style={styles.hintContainer}>
                <Text style={styles.hintText}>
                  🔒 Use at least 8 characters with a mix of letters and numbers.
                </Text>
              </View>

            </View>

            {/* Terms notice */}
            <View style={styles.termsContainer}>
              <Text style={styles.termsText}>
                By creating an account, you agree to our{' '}
                <Text style={styles.termsLink}>Terms of Service</Text>
                {' '}and{' '}
                <Text style={styles.termsLink}>Privacy Policy</Text>.
              </Text>
            </View>

            {/* Register Button */}
            <CustomButton
              label={'CREATE ACCOUNT'}
              containerStyle={styles.registerButton}
              textStyle={styles.registerButtonText}
              onPress={() => {
                if (
                  fullName === '' ||
                  emailAdd === '' ||
                  password === '' ||
                  confirmPassword === ''
                ) {
                  Alert.alert(
                    'Missing Information',
                    'Please fill in all fields to continue.',
                  );
                  return;
                }
                if (password !== confirmPassword) {
                  Alert.alert(
                    'Password Mismatch',
                    'Your passwords do not match. Please try again.',
                  );
                  return;
                }
              }}
            />

            {/* OR divider */}
            <View style={styles.orContainer}>
              <View style={styles.orLine} />
              <Text style={styles.orText}>or</Text>
              <View style={styles.orLine} />
            </View>

            {/* Already have account */}
            <View style={styles.loginContainer}>
              <Text style={styles.loginPrompt}>Already have an account?</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate(ROUTES.LOGIN)}
                style={styles.loginButton}
              >
                <Text style={styles.loginLink}>Sign In</Text>
              </TouchableOpacity>
            </View>

          </View>
        </ScrollView>

        {/* Footer */}
        <Text style={styles.footer}>
          © 2025 YourApp. All rights reserved.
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
const HINT_BG = '#EFF6FF';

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
  scrollContent: {
    flexGrow: 1,
    paddingVertical: 24,
  },
  inner: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },

  // Header
  headerContainer: {
    alignItems: 'center',
    marginBottom: 28,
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
    marginBottom: 16,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: TEXT_MUTED,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 8,
    marginTop: 4,
  },
  sectionGap: {
    height: 20,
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
  hintContainer: {
    marginTop: 14,
    backgroundColor: HINT_BG,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  hintText: {
    fontSize: 12,
    color: ACCENT,
    fontWeight: '500',
    lineHeight: 18,
  },

  // Terms
  termsContainer: {
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  termsText: {
    fontSize: 12,
    color: TEXT_MUTED,
    textAlign: 'center',
    lineHeight: 18,
  },
  termsLink: {
    color: ACCENT,
    fontWeight: '600',
  },

  // Register Button
  registerButton: {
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
  registerButtonText: {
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

  // Login
  loginContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },
  loginPrompt: {
    color: TEXT_SECONDARY,
    fontSize: 14,
    marginBottom: 10,
  },
  loginButton: {
    borderWidth: 1.5,
    borderColor: ACCENT,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 48,
  },
  loginLink: {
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
});

export default Register;