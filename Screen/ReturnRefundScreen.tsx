import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const BLUE = '#272c78';
const ORANGE = '#c94b4c';
const BG = '#F6F7FB';
const CARD_BG = '#FFFFFF';
const BORDER = '#E8EBF3';
const TEXT_DARK = '#1E1E1E';
const TEXT_GREY = '#666666';

const SHADOW = {
  shadowColor: '#000',
  shadowOpacity: 0.08,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
};

const ReturnRefundScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="chevron-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Return & Refunds</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.noticeCard}>
          <Icon name="alert-circle" size={26} color={ORANGE} />
          <Text style={styles.noticeTitle}>No return service available</Text>
          <Text style={styles.noticeText}>
            Currently, our system does not support product returns or direct refund requests.
          </Text>
        </View>

        <View style={styles.policyCard}>
          <Text style={styles.policyTitle}>Return Policy</Text>
          <Text style={styles.policyText}>
            Return requests are not available in the current version of this app.
          </Text>
        </View>

        <View style={styles.policyCard}>
          <Text style={styles.policyTitle}>Refund Policy</Text>
          <Text style={styles.policyText}>
            Refund requests are not supported at the moment.
          </Text>
        </View>

        <View style={styles.policyCard}>
          <Text style={styles.policyTitle}>Wrong or defective item</Text>
          <Text style={styles.policyText}>
            If you receive a wrong or defective product, please contact customer support for assistance.
          </Text>
        </View>

        <View style={styles.contactSection}>
                  <Text style={styles.contactTitle}>
                    STILL CAN&apos;T FIND{'\n'}YOUR ANSWER? CONTACT US
                  </Text>
        
                  <TouchableOpacity style={styles.contactCard} activeOpacity={0.85}>
                    <View style={styles.contactIconWrap}>
                      <Icon name="call-outline" size={20} color={ORANGE} />
                    </View>
        
                    <View>
                      <Text style={styles.contactLabel}>Customer Support</Text>
                      <Text style={styles.contactText}>+60 12-345 6789</Text>
                    </View>
                  </TouchableOpacity>
                </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ReturnRefundScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BLUE,
    paddingHorizontal: 12,
    paddingVertical: 14,
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
    fontFamily: 'Inter',
  },

  scrollContent: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 40,
  },

  noticeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    alignItems: 'flex-start',
    elevation: 1,
  },

  noticeTitle: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: '700',
    color: BLUE,
    fontFamily: 'Inter',
  },

  noticeText: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 20,
    color: '#555555',
    fontFamily: 'Inter',
  },

  policyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    elevation: 1,
  },

  policyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: ORANGE,
    marginBottom: 6,
    fontFamily: 'Inter',
  },

  policyText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#555555',
    fontFamily: 'Inter',
  },

  contactSection: {
    marginTop: 24,
    marginBottom: 20,
  },

  contactTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: BLUE,
    lineHeight: 24,
    marginBottom: 16,
  },

  contactCard: {
    backgroundColor: CARD_BG,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: BORDER,
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOW,
  },

  contactIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFF3F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  contactLabel: {
    fontSize: 13,
    color: TEXT_GREY,
    marginBottom: 2,
  },

  contactText: {
    color: ORANGE,
    fontSize: 18,
    fontWeight: '700',
  },
});