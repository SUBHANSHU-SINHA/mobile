import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '../components/GlassCard';
import { profile } from '../data/portfolioData';
import { colors, radii } from '../constants/theme';

export default function HomeScreen({ onNavigate }) {
  const handleOpenResume = () => {
    Linking.openURL(`mailto:${profile.email}?subject=Resume%20Request%20for%20Subhanshu%20Sinha`);
  };

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero Glass Card */}
      <GlassCard style={styles.heroCard} borderHighlight={true}>
        <View style={styles.statusPill}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>{profile.status}</Text>
        </View>

        <Text style={styles.nameText}>{profile.name}</Text>
        <Text style={styles.taglineText}>{profile.tagline}</Text>
        <Text style={styles.bioText}>{profile.bio}</Text>

        {/* CTA Buttons */}
        <View style={styles.ctaRow}>
          <TouchableOpacity
            style={styles.primaryBtn}
            activeOpacity={0.8}
            onPress={() => onNavigate('projects')}
          >
            <Ionicons name="cube-outline" size={18} color={colors.textInverse} />
            <Text style={styles.primaryBtnText}>View Projects</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryBtn}
            activeOpacity={0.8}
            onPress={handleOpenResume}
          >
            <Ionicons name="document-text-outline" size={18} color={colors.accent} />
            <Text style={styles.secondaryBtnText}>Request Resume</Text>
          </TouchableOpacity>
        </View>
      </GlassCard>

      {/* Quick Stats Grid */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTag}>METRICS</Text>
        <Text style={styles.sectionTitle}>Academic & Technical Focus</Text>
      </View>

      <View style={styles.statsGrid}>
        {profile.stats.map((stat, idx) => (
          <GlassCard key={idx} style={styles.statCard}>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
            <Text style={styles.statSub}>{stat.subtext}</Text>
          </GlassCard>
        ))}
      </View>

      {/* Education Timeline */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTag}>ACADEMICS</Text>
        <Text style={styles.sectionTitle}>Education</Text>
      </View>

      {profile.education.map((edu) => (
        <GlassCard key={edu.id} style={styles.eduCard}>
          <View style={styles.eduTopRow}>
            <View style={styles.eduIconCircle}>
              <Ionicons name="school-outline" size={20} color={colors.accent} />
            </View>
            <View style={styles.eduHeaderInfo}>
              <Text style={styles.eduDegree}>{edu.degree}</Text>
              <Text style={styles.eduInst}>{edu.institution}</Text>
            </View>
          </View>
          <View style={styles.eduMetaBadge}>
            <Text style={styles.eduMetaText}>{edu.period} · CGPA: {edu.cgpa}</Text>
          </View>
          <Text style={styles.eduDesc}>{edu.description}</Text>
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
  heroCard: {
    padding: 24,
    marginBottom: 28,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(168, 213, 186, 0.12)',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(168, 213, 186, 0.3)',
    marginBottom: 16,
    gap: 6,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.accent,
  },
  statusText: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '600',
  },
  nameText: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    textTransform: 'uppercase',
  },
  taglineText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.accent,
    marginTop: 4,
    marginBottom: 12,
  },
  bioText: {
    fontSize: 14,
    lineHeight: 22,
    color: colors.textSecondary,
    marginBottom: 20,
  },
  ctaRow: {
    flexDirection: 'row',
    gap: 12,
  },
  primaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    paddingVertical: 12,
    borderRadius: radii.button,
    gap: 8,
  },
  primaryBtnText: {
    color: colors.textInverse,
    fontWeight: '700',
    fontSize: 13,
  },
  secondaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
    paddingVertical: 12,
    borderRadius: radii.button,
    gap: 8,
  },
  secondaryBtnText: {
    color: colors.textPrimary,
    fontWeight: '600',
    fontSize: 13,
  },
  sectionHeader: {
    marginBottom: 14,
    marginTop: 10,
  },
  sectionTag: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.accent,
    letterSpacing: 1.5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 2,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    width: '48%',
    padding: 16,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.accent,
    marginTop: 4,
    textTransform: 'uppercase',
  },
  statSub: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  eduCard: {
    padding: 18,
    marginBottom: 14,
  },
  eduTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  eduIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(168, 213, 186, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  eduHeaderInfo: {
    flex: 1,
  },
  eduDegree: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  eduInst: {
    fontSize: 12,
    color: colors.accentSecondary,
    marginTop: 1,
  },
  eduMetaBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginVertical: 10,
  },
  eduMetaText: {
    fontSize: 11,
    color: colors.textMuted,
    fontWeight: '600',
  },
  eduDesc: {
    fontSize: 12,
    lineHeight: 18,
    color: colors.textSecondary,
  },
});
