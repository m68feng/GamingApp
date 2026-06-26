import React from 'react';
import {
  SafeAreaView,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const BLUE = '#272c78';
const ORANGE = '#c94b4c';
const BG = '#F7F7F7';

const TermsOfUseScreen = ({ navigation }: any) => {
  const items = [
    {
      icon: 'checkmark-circle-outline',
      title: 'Accurate Information',
      text: 'You should provide correct account, delivery and contact information.',
    },
    {
      icon: 'key-outline',
      title: 'Account Security',
      text: 'You are responsible for keeping your password and account safe.',
    },
    {
      icon: 'cart-outline',
      title: 'Orders & Checkout',
      text: 'Orders are confirmed after checkout and will appear in My Purchases.',
    },
    {
      icon: 'warning-outline',
      title: 'Proper Use',
      text: 'Any misuse of the platform may result in account restrictions.',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.stickyHeader}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.headerIconButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.85}
          >
            <Icon name="chevron-back" size={22} color={BLUE} />
          </TouchableOpacity>

          <Text style={styles.title}>Terms of Use</Text>

          <View style={styles.headerRightSpace} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.heroBox}>
          <Icon name="document-text" size={42} color="#FFFFFF" />
          <Text style={styles.heroTitle}>Terms of Use</Text>
          <Text style={styles.heroText}>
            Please read these terms before using RELM.
          </Text>
        </View>

        {items.map((item, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.iconCircle}>
              <Icon name={item.icon} size={22} color={ORANGE} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardText}>{item.text}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default TermsOfUseScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },

  stickyHeader: {
    backgroundColor: BG,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF1F6',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    zIndex: 10,
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  headerIconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8EBF3',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  headerRightSpace: {
    width: 38,
  },

  title: {
    fontSize: 20,
    fontWeight: '800',
    color: BLUE,
    fontFamily: 'Inter',
    letterSpacing: 0.3,
  },

  content: {
    padding: 16,
    paddingBottom: 30,
  },

  heroBox: {
    backgroundColor: BLUE,
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
    marginBottom: 18,
  },

  heroTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 8,
    fontFamily: 'Inter',
  },

  heroText: {
    color: '#FFFFFF',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 6,
    fontFamily: 'Inter',
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
  },

  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FDECEC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: BLUE,
    marginBottom: 4,
    fontFamily: 'Inter',
  },

  cardText: {
    fontSize: 12,
    color: '#444444',
    lineHeight: 17,
    fontFamily: 'Inter',
  },
});