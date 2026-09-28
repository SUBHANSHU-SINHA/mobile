import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '../components/GlassCard';
import { hackathons, certifications, leadership } from '../data/portfolioData';
import { colors, radii } from '../constants/theme';

export default function AchievementsScreen() {
  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.sectionTag}>RECOGNITION</Text>
        <Text style={styles.title}>Achievements & Certs</Text>
        <Text style={styles.subtitle}>
          Competitive hackathon sprints, institutional leadership, and industry security credentials.
        </Text>
      </View>

      {/* Hackathons */}
      <View style={styles.sectionSubHeader}>
        <Ionicons name="trophy-outline" size={18} color={colors.accent} />
        <Text style={styles.subTitle}>Hackathons & Sprints</Text>
      </View>

      {hackathons.map((h) => (
        <GlassCard key={h.id} style={styles.itemCard}>
          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{h.badge}</Text>
            </View>
            <Text style={styles.yearText}>{h.year}</Text>
          </View>

          <Text style={styles.itemTitle}>{h.title}</Text>
          <Text style={styles.itemRole}>{h.role}</Text>
          <Text style={styles.itemDesc}>{h.description}</Text>
        </GlassCard>
      ))}

      {/* Certifications */}
      <View style={[styles.sectionSubHeader, { marginTop: 24 }]}>
        <Ionicons name="ribbon-outline" size={18} color={colors.accent} />
        <Text style={styles.subTitle}>Verified Certifications</Text>
      </View>

      {certifications.map((c, idx) => (
        <GlassCard key={idx} style={styles.certCard}>
          <View style={styles.certIcon}>
            <Ionicons name={c.icon} size={20} color={colors.accent} />
          </View>
          <View style={styles.certInfo}>
            <Text style={styles.certTitle}>{c.title}</Text>
            <Text style={styles.certIssuer}>{c.issuer}</Text>
            <View style={styles.certBadge}>
              <Text style={styles.certBadgeText}>{c.badge}</Text>
            </View>
          </View>
        </GlassCard>
      ))}

      {/* Leadership */}
      <View style={[styles.sectionSubHeader, { marginTop: 24 }]}>
        <Ionicons name="people-outline" size={18} color={colors.accent} />
        <Text style={styles.subTitle}>Leadership</Text>
      </View>

      {leadership.map((l, idx) => (
        <GlassCard key={idx} style={styles.itemCard}>
          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Council Lead</Text>
            </View>
            <Text style={styles.yearText}>{l.period}</Text>
          </View>

          <Text style={styles.itemTitle}>{l.title}</Text>
          <Text style={styles.itemRole}>{l.organization}</Text>
          <Text style={styles.itemDesc}>{l.description}</Text>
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
  sectionSubHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  subTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  itemCard: {
    padding: 18,
    marginBottom: 14,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  badge: {
    backgroundColor: 'rgba(168, 213, 186, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(168, 213, 186, 0.3)',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.accent,
  },
  yearText: {
    fontSize: 11,
    color: colors.textMuted,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  itemRole: {
    fontSize: 13,
    color: colors.accentSecondary,
    fontWeight: '600',
    marginTop: 2,
    marginBottom: 8,
  },
  itemDesc: {
    fontSize: 12,
    lineHeight: 18,
    color: colors.textSecondary,
  },
  certCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 10,
    gap: 14,
  },
  certIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(168, 213, 186, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(168, 213, 186, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  certInfo: {
    flex: 1,
  },
  certTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  certIssuer: {
    fontSize: 12,
    color: colors.accent,
    marginTop: 2,
  },
  certBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 6,
  },
  certBadgeText: {
    fontSize: 10,
    color: colors.textMuted,
  },
});
