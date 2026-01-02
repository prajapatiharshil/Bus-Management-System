import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

type AlertType = 'success' | 'warning' | 'error' | 'info';

interface SlideAlertProps {
  type: AlertType;
  title: string;
  message?: string;
  isVisible: boolean;
  onClose?: () => void;
  autoClose?: number;
  style?: any;
}

const alertConfig: Record<AlertType, { 
  bg: string; 
  border: string; 
  icon: string; 
  iconColor: string 
}> = {
  success: { 
    bg: 'rgba(16, 185, 129, 0.1)', 
    border: 'rgba(16, 185, 129, 0.3)', 
    icon: 'check-circle', 
    iconColor: '#10b981' 
  },
  warning: { 
    bg: 'rgba(245, 158, 11, 0.1)', 
    border: 'rgba(245, 158, 11, 0.3)', 
    icon: 'alert', 
    iconColor: '#f59e0b' 
  },
  error: { 
    bg: 'rgba(239, 68, 68, 0.1)', 
    border: 'rgba(239, 68, 68, 0.3)', 
    icon: 'close-circle', 
    iconColor: '#ef4444' 
  },
  info: { 
    bg: 'rgba(14, 165, 233, 0.1)', 
    border: 'rgba(14, 165, 233, 0.3)', 
    icon: 'information', 
    iconColor: '#0ea5e9' 
  },
};

export const SlideAlert: React.FC<SlideAlertProps> = ({
  type,
  title,
  message,
  isVisible,
  onClose,
  autoClose,
  style,
}) => {
  const config = alertConfig[type];

  React.useEffect(() => {
    if (isVisible && autoClose && onClose) {
      const timer = setTimeout(onClose, autoClose);
      return () => clearTimeout(timer);
    }
  }, [isVisible, autoClose, onClose]);

  if (!isVisible) return null;

  return (
    <Modal
      visible={isVisible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={[
          styles.alert,
          {
            backgroundColor: config.bg,
            borderColor: config.border,
          },
          style
        ]}>
          <View style={styles.alertContent}>
            <MaterialCommunityIcons 
              name={config.icon as any} 
              size={20} 
              color={config.iconColor} 
              style={styles.icon}
            />
            <View style={styles.textContainer}>
              <Text style={styles.title}>{title}</Text>
              {message && <Text style={styles.message}>{message}</Text>}
            </View>
            {onClose && (
              <TouchableOpacity
                onPress={onClose}
                style={styles.closeButton}
              >
                <MaterialCommunityIcons name="close" size={16} color="#6b7280" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 16,
    paddingRight: 16,
  },
  alert: {
    maxWidth: 400,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  alertContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  icon: {
    marginTop: 2,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  message: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 4,
  },
  closeButton: {
    padding: 4,
    borderRadius: 8,
  },
});

export default SlideAlert;
