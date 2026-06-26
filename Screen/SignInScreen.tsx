import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { loginUserApi } from '../cloudApi';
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

const SignInScreen = ({ navigation, route, setSignedInUser }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorTitle, setErrorTitle] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const showErrorModalMessage = (title: string, message: string) => {
    setErrorTitle(title);
    setErrorMessage(message);
    setShowErrorModal(true);
  };

  const handleSignIn = async () => {
    if (!email.trim()) {
      showErrorModalMessage('Notice', 'Please enter your email.');
      return;
    }

    if (!password.trim()) {
      showErrorModalMessage('Notice', 'Please enter your password.');
      return;
    }

    try {
      const user = await loginUserApi(email.trim(), password.trim());

      setSignedInUser(user);

      if (route.params?.onSignInSuccess) {
        route.params.onSignInSuccess(user);
        navigation.goBack();
      } else {
        navigation.replace('MyAccount');
      }
    } catch (error: any) {
      console.log('Login error:', error);

      const backendMessage =
        error?.data?.message ||
        error?.response?.data?.message ||
        error?.message ||
        '';

      const normalized = String(backendMessage).toLowerCase();

      if (
        normalized.includes('incorrect password') ||
        normalized.includes('wrong password') ||
        normalized.includes('invalid password') ||
        normalized.includes('password mismatch')
      ) {
        showErrorModalMessage(
          'Incorrect Password',
          'The password you entered is incorrect. Please try again.'
        );
        return;
      }

      if (
        normalized.includes('account not found') ||
        normalized.includes('user not found') ||
        normalized.includes('email not found')
      ) {
        showErrorModalMessage(
          'Account Not Found',
          'No account was found for this email. Please register first.'
        );
        return;
      }

      if (error?.status === 401) {
        showErrorModalMessage(
          'Incorrect Password',
          'The password you entered is incorrect. Please try again.'
        );
        return;
      }

      if (error?.status === 404) {
        showErrorModalMessage(
          'Account Not Found',
          'No account was found for this email. Please register first.'
        );
        return;
      }

      showErrorModalMessage(
        'Sign In Failed',
        'Unable to sign in. Please check your details and try again.'
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppBackHeader
        onPressBack={() => navigation.goBack()}
        showTitle={false}
        showBottomBorder={false}
      />

      <View style={styles.logoWrapper}>
        <Image
          source={require('../ImgCopy/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>
          Sign in to continue your shopping journey
        </Text>

        <View style={styles.formCard}>
          <FormInputRow
            label="Email"
            iconName="mail-outline"
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <FormInputRow
            label="Password"
            iconName="lock-closed-outline"
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            secureTextEntry={!showPassword}
            rightIconName={showPassword ? 'eye-off-outline' : 'eye-outline'}
            onRightIconPress={() => setShowPassword(!showPassword)}
          />
        </View>

        <TouchableOpacity
          style={styles.signInButton}
          activeOpacity={0.85}
          onPress={handleSignIn}
        >
          <Text style={styles.signInText}>Sign In</Text>
        </TouchableOpacity>

        <View style={styles.bottomRow}>
          <Text style={styles.bottomText}>New user? </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Register')}
            activeOpacity={0.85}
          >
            <Text style={styles.registerText}>Create an account</Text>
          </TouchableOpacity>
        </View>
      </View>

      <AppModal
        visible={showErrorModal}
        title={errorTitle}
        message={errorMessage}
        iconName="information-circle-outline"
        primaryButtonText="OK"
        onClose={() => setShowErrorModal(false)}
      />
    </SafeAreaView>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },

  logoWrapper: {
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 6,
  },

  logo: {
    width: 250,
    height: 200,
  },

  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 4,
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
    color: BLUE,
    textAlign: 'center',
    marginBottom: 6,
    fontFamily: 'Inter',
  },

  subtitle: {
    fontSize: 13,
    color: ORANGE,
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: 'Inter',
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

  signInButton: {
    backgroundColor: ORANGE,
    minHeight: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    marginBottom: 14,
    ...SHADOW,
  },

  signInText: {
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

  registerText: {
    fontSize: 13,
    color: ORANGE,
    fontWeight: '700',
    fontFamily: 'Inter',
  },
});