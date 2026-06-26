import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const BLUE = '#272c78';
const BORDER = '#E8EBF3';
const DARK = '#1E1E1E';
const GREY = '#8A8FA3';

type FormInputRowProps = TextInputProps & {
  label?: string;
  iconName?: string;
  rightIconName?: string;
  onRightIconPress?: () => void;
  containerStyle?: any;
  inputWrapStyle?: any;
};

const FormInputRow = ({
  label,
  iconName,
  rightIconName,
  onRightIconPress,
  containerStyle,
  inputWrapStyle,
  ...textInputProps
}: FormInputRowProps) => {
  return (
    <View style={containerStyle}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <View style={[styles.inputWrap, inputWrapStyle]}>
        {iconName ? (
          <Icon
            name={iconName}
            size={18}
            color={GREY}
            style={styles.inputIcon}
          />
        ) : null}

        <TextInput
          style={styles.input}
          placeholderTextColor={GREY}
          {...textInputProps}
        />

        {rightIconName ? (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={onRightIconPress}
          >
            <Icon
              name={rightIconName}
              size={20}
              color={GREY}
            />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

export default FormInputRow;

const styles = StyleSheet.create({
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: BLUE,
    marginBottom: 8,
    fontFamily: 'Inter',
  },

  inputWrap: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },

  inputIcon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: DARK,
    fontFamily: 'Inter',
  },
});