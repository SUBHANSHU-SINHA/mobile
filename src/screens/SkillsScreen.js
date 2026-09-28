import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '../components/GlassCard';
import { skills } from '../data/portfolioData';
import { colors, radii } from '../constants/theme';

export default function SkillsScreen() {
  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.sectionTag}>COMPETENCIES</Text>
        <Text style={styles.title}>Skills & Stack</Text>
        <Text style={styles.subtitle}>
          Categorized technical toolkit cultivated through Java DSA problem solving and Expo mobile engineering.
        </Text>
      </View>

      {skills.categories.map((cat) => (
        <GlassCard key={cat.id} style={styles.categoryCard}>
          <View style={styles.catHeader}>
            <View style={styles.catIconBox}>
              <Ionicons name={cat.icon} size={20} color={colors.accent} />
            </View>
            <Text style={styles.catTitle}>{cat.title}</Text>
          </View>

          <View style={styles.chipsContainer}>
            {cat.items.map((item, idx) => (
              <View
                key={idx}
                style={[
                  styles.chip,
                  item.highlight && styles.highlightChip,
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    item.highlight && styles.highlightChipText,
                  ]}
                >
                  {item.name}
                </Text>
                <View style={styles.levelBadge}>
                  <Text style={styles.levelText}>{item.level}</Text>
                </View>
              </View>
            ))}
          </View>
        </GlassCard>
      ))}

      {/* Spacing for FAB */}
      <View style={{ height: 90 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    padding: 20,
    paddingTop: 10,
  },
  header: {
    marginBottom: 20,
  },
  sectionTag: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.accent,
    letterSpacing: 1.5,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.textPrimary,
    marginTop: 2,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 19,
    marginTop: 6,
  },
  categoryCard: {
    padding: 20,
    marginBottom: 18,
  },
  catHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
    paddingBottom: 12,
  },
  catIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(168, 213, 186, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(168, 213, 186, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  catTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    gap: 8,
  },
  highlightChip: {
    backgroundColor: 'rgba(168, 213, 186, 0.12)',
    borderColor: 'rgba(168, 213, 186, 0.4)',
  },
  chipText: {
    fontSize: 13,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  highlightChipText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  levelBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
  },
  levelText: {
    fontSize: 10,
    color: colors.accent,
    fontWeight: '700',
  },
});
