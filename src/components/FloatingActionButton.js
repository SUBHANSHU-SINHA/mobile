import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Animated,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { colors, radii } from '../constants/theme';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: 'home-outline' },
  { id: 'skills', label: 'Skills', icon: 'code-slash-outline' },
  { id: 'projects', label: 'Projects', icon: 'cube-outline' },
  { id: 'achievements', label: 'Achievements', icon: 'trophy-outline' },
  { id: 'contact', label: 'Contact', icon: 'mail-outline' },
];

export default function FloatingActionButton({
  activeScreen,
  onSelectScreen,
  isOpen,
  setIsOpen,
}) {
  const animValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(animValue, {
      toValue: isOpen ? 1 : 0,
      friction: 6,
      tension: 45,
      useNativeDriver: true,
    }).start();
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleSelect = (screenId) => {
    onSelectScreen(screenId);
    setIsOpen(false);
  };

  // Rotation of central FAB icon (0 deg to 45 deg, plus becomes cross)
  const rotation = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '45deg'],
  });

  const fabScale = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.06],
  });

  const backdropOpacity = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  return (
    <>
      {/* Dimmed Backdrop (tap outside to close) */}
      {isOpen && (
        <TouchableWithoutFeedback onPress={() => setIsOpen(false)}>
          <Animated.View
            style={[
              styles.backdrop,
              { opacity: backdropOpacity },
            ]}
          >
            {Platform.OS !== 'web' && (
              <BlurView intensity={25} tint="dark" style={StyleSheet.absoluteFillObject} />
            )}
          </Animated.View>
        </TouchableWithoutFeedback>
      )}

      {/* FAB Container */}
      <View style={styles.fabContainer} pointerEvents="box-none">
        {/* Expanded 5 Mini FABs */}
        <View style={styles.menuItemsContainer} pointerEvents={isOpen ? 'auto' : 'none'}>
          {NAV_ITEMS.map((item, index) => {
            const total = NAV_ITEMS.length;
            const reverseIndex = total - 1 - index; // bottom to top stagger

            const translateY = animValue.interpolate({
              inputRange: [0, 1],
              outputRange: [40 * (reverseIndex + 1), 0],
            });

            const scale = animValue.interpolate({
              inputRange: [0, 0.4, 1],
              outputRange: [0.4, 0.7, 1],
            });

            const opacity = animValue.interpolate({
              inputRange: [0, 0.3, 1],
              outputRange: [0, 0.5, 1],
            });

            const isActive = activeScreen === item.id;

            return (
              <Animated.View
                key={item.id}
                style={[
                  styles.miniFabRow,
                  {
                    opacity,
                    transform: [{ translateY }, { scale }],
                  },
                ]}
              >
                {/* Pill Label */}
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => handleSelect(item.id)}
                  style={[
                    styles.miniFabLabelContainer,
                    isActive && styles.activeMiniFabLabel,
                  ]}
                >
                  <Text
                    style={[
                      styles.miniFabLabelText,
                      isActive && styles.activeMiniFabText,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>

                {/* Mini FAB Round Icon Button */}
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => handleSelect(item.id)}
                  style={[
                    styles.miniFabButton,
                    isActive && styles.activeMiniFabButton,
                  ]}
                >
                  <Ionicons
                    name={item.icon}
                    size={20}
                    color={isActive ? colors.textInverse : colors.accent}
                  />
                </TouchableOpacity>
              </Animated.View>
            );
          })}
        </View>

        {/* Central Master FAB */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={toggleMenu}
          style={styles.mainFabWrapper}
        >
          <Animated.View
            style={[
              styles.mainFab,
              isOpen && styles.mainFabOpen,
              {
                transform: [{ rotate: rotation }, { scale: fabScale }],
              },
            ]}
          >
            <Ionicons
              name="add"
              size={32}
              color={isOpen ? '#FFFFFF' : colors.textInverse}
            />
          </Animated.View>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(14, 28, 24, 0.75)',
    zIndex: 90,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 28,
    right: 24,
    alignItems: 'flex-end',
    zIndex: 100,
  },
  menuItemsContainer: {
    alignItems: 'flex-end',
    marginBottom: 16,
    gap: 12,
  },
  miniFabRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  miniFabLabelContainer: {
    backgroundColor: 'rgba(22, 40, 36, 0.88)',
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.16)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  activeMiniFabLabel: {
    backgroundColor: 'rgba(168, 213, 186, 0.25)',
    borderColor: colors.accent,
  },
  miniFabLabelText: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  activeMiniFabText: {
    color: colors.accent,
    fontWeight: '700',
  },
  miniFabButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: 'rgba(22, 40, 36, 0.92)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 5,
  },
  activeMiniFabButton: {
    backgroundColor: colors.accent,
    borderColor: '#FFFFFF',
    shadowColor: colors.accent,
    shadowOpacity: 0.6,
  },
  mainFabWrapper: {
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  mainFab: {
    width: 64,
    height: 64,
    borderRadius: radii.fab,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.45)',
  },
  mainFabOpen: {
    backgroundColor: '#D9534F',
    borderColor: 'rgba(255, 255, 255, 0.6)',
  },
});
