import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const BLUE = '#272c78';
const BG = '#F6F7FB';
const CARD_BG = '#FFFFFF';
const BORDER = '#E8EBF3';

const SHADOW = {
  shadowColor: '#000',
  shadowOpacity: 0.04,
  shadowRadius: 6,
  shadowOffset: { width: 0, height: 2 },
  elevation: 2,
};

type AppBackHeaderProps = {
  title?: string;
  onPressBack: () => void;
  showBottomBorder?: boolean;
  showTitle?: boolean;
  rightElement?: React.ReactNode;
  containerStyle?: ViewStyle;
  titleStyle?: TextStyle;
};

const AppBackHeader = ({
  title = '',
  onPressBack,
  showBottomBorder = true,
  showTitle = true,
  rightElement,
  containerStyle,
  titleStyle,
}: AppBackHeaderProps) => {
  return (
    <View
      style={[
        styles.stickyHeader,
        !showBottomBorder && styles.noBottomBorder,
        containerStyle,
      ]}
    >
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.headerIconButton}
          onPress={onPressBack}
          activeOpacity={0.85}
        >
          <Icon name="chevron-back" size={22} color={BLUE} />
        </TouchableOpacity>

        {showTitle ? (
          <Text style={[styles.headerTitle, titleStyle]} numberOfLines={1}>
            {title}
          </Text>
        ) : (
          <View />
        )}

        <View style={styles.rightWrap}>
          {rightElement ? rightElement : showTitle ? <View style={styles.headerRightSpace} /> : null}
        </View>
      </View>
    </View>
  );
};

export default AppBackHeader;

const styles = StyleSheet.create({
  stickyHeader: {
    backgroundColor: BG,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF1F6',
    ...SHADOW,
    zIndex: 10,
  },

  noBottomBorder: {
    borderBottomWidth: 0,
    shadowOpacity: 0,
    elevation: 0,
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerIconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: CARD_BG,
    borderWidth: 1,
    borderColor: BORDER,
  },

  headerTitle: {
    flex: 1,
    marginHorizontal: 12,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '800',
    color: BLUE,
    fontFamily: 'Inter',
    letterSpacing: 0.3,
  },

  rightWrap: {
    minWidth: 38,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },

  headerRightSpace: {
    width: 38,
    height: 38,
  },
});