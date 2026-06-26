import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  Text,
  StatusBar,
} from 'react-native';

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      <Image
        source={require('../ImgCopy/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.tagline}>
        Gear Up Your <Text style={styles.highlight}>Relm</Text>
      </Text>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 200,
  },
  tagline: {
    position: 'absolute',
    bottom: 40,
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0.5,
    color: '#272c78',
    fontFamily: 'Inter',
  },
  highlight: {
    color: '#c94b4c',
    fontWeight: '600',
  },
});