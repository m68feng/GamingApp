import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { registerUserApi } from '../cloudApi';
import AppBackHeader from '../Components/AppBackHeader';
import AppModal from '../Components/AppModal';
import FormInputRow from '../Components/FormInputRow';

const BLUE = '#272c78';
const ORANGE = '#c94b4c';
const BG = '#F6F7FB';
const CARD_BG = '#FFFFFF';
const BORDER = '#E8EBF3';
const DARK = '#1E1E1E';

const SHADOW = {
  shadowColor: '#000',
  shadowOpacity: 0.08,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
};

const RegisterScreen = ({ navigation }: any) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showDiscardModal, setShowDiscardModal] = useState(false);

  const [showMessageModal, setShowMessageModal] = useState(false);
  const [messageTitle, setMessageTitle] = useState('');
  const [messageText, setMessageText] = useState('');

  const hasUnsavedChanges = useMemo(() => {
    return (
      username.trim() !== '' ||
      email.trim() !== '' ||
      phone.trim() !== '' ||
      password.trim() !== '' ||
      confirmPassword.trim() !== ''
    );
  }, [username, email, phone, password, confirmPassword]);

  const showAppMessage = (title: string, message: string) => {
    setMessageTitle(title);
    setMessageText(message);
    setShowMessageModal(true);
  };

  const validateEmail = (value: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  };

  const validatePhone = (value: string) => {
    return /^[0-9+\-\s]{8,20}$/.test(value.trim());
  };

  const validateUsername = (value: string) => {
    return /^[A-Za-z0-9_]{3,20}$/.test(value.trim());
  };

  const handleBackPress = () => {
    if (hasUnsavedChanges) {
      setShowDiscardModal(true);
    } else {
      navigation.goBack();
    }
  };

  const handleRegister = async () => {
    if (
      !username.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      showAppMessage('Notice', 'Please fill in all required fields.');
      return;
    }

    if (!validateUsername(username)) {
      showAppMessage(
        'Invalid Username',
        'Username must be 3 to 20 characters and only use letters, numbers, or underscore.'
      );
      return;
    }

    if (!validateEmail(email)) {
      showAppMessage('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    if (!validatePhone(phone)) {
      showAppMessage('Invalid Phone Number', 'Please enter a valid phone number.');
      return;
    }

    if (password.trim().length < 6) {
      showAppMessage(
        'Weak Password',
        'Password must be at least 6 characters long.'
      );
      return;
    }

    if (password !== confirmPassword) {
      showAppMessage(
        'Password Mismatch',
        'Password and confirm password do not match.'
      );
      return;
    }

    try {
      const userId = `U${Date.now()}`;

      await registerUserApi(
        userId,
        username.trim(),
        email.trim(),
        password.trim(),
        phone.trim()
      );

      setShowSuccessModal(true);
    } catch (error: any) {
      console.log('Register error:', error);

      const backendMessage =
        error?.data?.message ||
        error?.response?.data?.message ||
        error?.message ||
        '';

      const normalized = String(backendMessage).toLowerCase();

      if (error?.status === 409) {
        if (normalized.includes('username')) {
          showAppMessage(
            'Username Already Used',
            'This username is already registered. Please use another username.'
          );
          return;
        }

        if (normalized.includes('phone')) {
          showAppMessage(
            'Phone Number Already Used',
            'This phone number is already registered. Please use another phone number.'
          );
          return;
        }

        if (normalized.includes('email')) {
          showAppMessage(
            'Email Already Registered',
            'This email has already been registered. Please sign in.'
          );
          return;
        }

        showAppMessage(
          'Account Already Exists',
          'This username, email, or phone number may already be registered.'
        );
        return;
      }

      showAppMessage('Error', 'Unable to register account.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppBackHeader
        onPressBack={handleBackPress}
        showTitle={false}
        showBottomBorder={false}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.logoWrapper}>
          <Image
            source={require('../ImgCopy/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Sign up to get started</Text>

        <View style={styles.formCard}>
          <FormInputRow
            label="Username"
            iconName="person-outline"
            value={username}
            onChangeText={setUsername}
            placeholder="Enter your username"
            autoCapitalize="none"
          />

          <FormInputRow
            label="Email Address"
            iconName="mail-outline"
            value={email}
            onChangeText={setEmail}
            placeholder="name@gmail.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <FormInputRow
            label="Phone Number"
            iconName="call-outline"
            value={phone}
            onChangeText={setPhone}
            placeholder="Enter phone number"
            keyboardType="phone-pad"
          />

          <FormInputRow
            label="Password"
            iconName="lock-closed-outline"
            value={password}
            onChangeText={setPassword}
            placeholder="Enter password"
            secureTextEntry={!showPassword}
            rightIconName={showPassword ? 'eye-off-outline' : 'eye-outline'}
            onRightIconPress={() => setShowPassword(!showPassword)}
          />

          <FormInputRow
            label="Confirm Password"
            iconName="shield-checkmark-outline"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Confirm password"
            secureTextEntry={!showConfirmPassword}
            rightIconName={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
            onRightIconPress={() => setShowConfirmPassword(!showConfirmPassword)}
          />

          <Text style={styles.termsText}>
            By signing up, you agree to our{' '}
            <Text
              style={styles.linkText}
              onPress={() => navigation.navigate('TermsOfUse')}
            >
              Terms of Use
            </Text>
            {'\n'}and{' '}
            <Text
              style={styles.linkText}
              onPress={() => navigation.navigate('PrivacyPolicy')}
            >
              Privacy Policy
            </Text>
          </Text>
        </View>

        <TouchableOpacity
          style={styles.continueButton}
          activeOpacity={0.85}
          onPress={handleRegister}
        >
          <Text style={styles.continueText}>Create Account</Text>
        </TouchableOpacity>

        <View style={styles.bottomRow}>
          <Text style={styles.bottomText}>Have an account already? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
            <Text style={styles.signInText}>Sign in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <AppModal
        visible={showSuccessModal}
        title="Account Created"
        message="Congratulations, your account has been created successfully."
        iconName="checkmark-circle-outline"
        primaryButtonText="Continue"
        onPrimaryPress={() => {
          setShowSuccessModal(false);
          navigation.navigate('SignIn');
        }}
      />

      <AppModal
        visible={showDiscardModal}
        title="Discard Changes?"
        message="Changes are not saved. Do you want to discard the changes?"
        iconName="alert-circle-outline"
        primaryButtonText="Discard"
        onPrimaryPress={() => {
          setShowDiscardModal(false);
          navigation.goBack();
        }}
        secondaryButtonText="Cancel"
        onSecondaryPress={() => setShowDiscardModal(false)}
      />

      <AppModal
        visible={showMessageModal}
        title={messageTitle}
        message={messageText}
        iconName="information-circle-outline"
        primaryButtonText="OK"
        onClose={() => setShowMessageModal(false)}
      />
    </SafeAreaView>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },

  logoWrapper: {
    alignItems: 'center',
    marginTop: 2,
    marginBottom: 6,
  },

  logo: {
    width: 220,
    height: 170,
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
    color: BLUE,
    textAlign: 'center',
    fontFamily: 'Inter',
    marginBottom: 4,
  },

  subtitle: {
    fontSize: 13,
    color: ORANGE,
    textAlign: 'center',
    fontFamily: 'Inter',
    marginBottom: 20,
  },

  formCard: {
    backgroundColor: CARD_BG,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 16,
    marginBottom: 18,
    ...SHADOW,
  },

  termsText: {
    fontSize: 11,
    color: '#444444',
    lineHeight: 18,
    fontFamily: 'Inter',
    marginTop: 2,
  },

  linkText: {
    color: BLUE,
    textDecorationLine: 'underline',
    fontWeight: '700',
  },

  continueButton: {
    backgroundColor: ORANGE,
    minHeight: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    marginBottom: 14,
    ...SHADOW,
  },

  continueText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    fontFamily: 'Inter',
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  bottomText: {
    fontSize: 13,
    color: DARK,
    fontFamily: 'Inter',
  },

  signInText: {
    fontSize: 13,
    color: ORANGE,
    fontWeight: '700',
    fontFamily: 'Inter',
  },
});