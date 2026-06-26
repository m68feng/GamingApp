import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const BLUE = '#272c78';
const ORANGE = '#c94b4c';
const BORDER = '#E8EBF3';

type AppModalProps = {
  visible: boolean;
  title: string;
  message: string;
  iconName?: string;
  onClose?: () => void;
  primaryButtonText?: string;
  onPrimaryPress?: () => void;
  secondaryButtonText?: string;
  onSecondaryPress?: () => void;
};

const AppModal = ({
  visible,
  title,
  message,
  iconName = 'information-circle-outline',
  onClose,
  primaryButtonText = 'OK',
  onPrimaryPress,
  secondaryButtonText,
  onSecondaryPress,
}: AppModalProps) => {
  const handlePrimary = () => {
    if (onPrimaryPress) {
      onPrimaryPress();
      return;
    }

    if (onClose) {
      onClose();
    }
  };

  const handleSecondary = () => {
    if (onSecondaryPress) {
      onSecondaryPress();
      return;
    }

    if (onClose) {
      onClose();
    }
  };

  const isTwoButtons = !!secondaryButtonText;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <View style={styles.modalTopIconWrap}>
            <Icon name={iconName} size={24} color={ORANGE} />
          </View>

          <Text style={styles.modalTitle}>{title}</Text>
          <Text style={styles.modalMessage}>{message}</Text>

          {isTwoButtons ? (
            <View style={styles.modalButtonRow}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={handleSecondary}
                activeOpacity={0.85}
              >
                <Text style={styles.cancelText}>{secondaryButtonText}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.confirmButton}
                onPress={handlePrimary}
                activeOpacity={0.85}
              >
                <Text style={styles.confirmText}>{primaryButtonText}</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.singleConfirmButton}
              onPress={handlePrimary}
              activeOpacity={0.85}
            >
              <Text style={styles.confirmText}>{primaryButtonText}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  );
};

export default AppModal;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },

  modalCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 18,
  },

  modalTopIconWrap: {
    alignSelf: 'center',
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFF3F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  modalTitle: {
    fontSize: 20,
    color: BLUE,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
    fontFamily: 'Inter',
  },

  modalMessage: {
    fontSize: 14,
    color: '#333333',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 18,
    fontFamily: 'Inter',
  },

  modalButtonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  cancelButton: {
    width: '48%',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    paddingVertical: 13,
    alignItems: 'center',
  },

  confirmButton: {
    width: '48%',
    borderRadius: 14,
    backgroundColor: ORANGE,
    paddingVertical: 13,
    alignItems: 'center',
  },

  singleConfirmButton: {
    borderRadius: 14,
    backgroundColor: ORANGE,
    paddingVertical: 13,
    alignItems: 'center',
  },

  cancelText: {
    fontSize: 14,
    color: BLUE,
    fontWeight: '700',
    fontFamily: 'Inter',
  },

  confirmText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '700',
    fontFamily: 'Inter',
  },
});