import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { colors, radii } from '../constants/theme';

export default function GlassCard({ children, style, intensity = 40, borderHighlight = false }) {
  // On web or platforms where native BlurView behaves differently, fallback styling guarantees frosted look
  const isWeb = Platform.OS === 'web';

  return (
    <View style={[
      styles.cardWrapper,
      borderHighlight && styles.borderHighlight,
      style
    ]}>
      {isWeb ? (
        <View style={styles.webGlass}>
          {children}
        </View>
      ) : (
        <BlurView intensity={intensity} tint="dark" style={styles.blurContainer}>
          <View style={styles.innerContent}>
            {children}
          </View>
        </BlurView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    borderRadius: radii.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    shadowColor: colors.cardShadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  borderHighlight: {
    borderColor: colors.glassBorderHighlight,
  },
  webGlass: {
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    backdropFilter: 'blur(24px) saturate(140%)',
  },
  blurContainer: {
    width: '100%',
  },
  innerContent: {
    padding: 20,
    backgroundColor: 'rgba(31, 58, 52, 0.35)',
  }
});
