import React, { useState } from 'react';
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
import { projects } from '../data/portfolioData';
import { colors, radii } from '../constants/theme';

export default function ProjectsScreen() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleOpenGitHub = () => {
    Linking.openURL('https://github.com/Subhanshu-Sinha');
  };

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.sectionTag}>PORTFOLIO</Text>
        <Text style={styles.title}>Featured Projects</Text>
        <Text style={styles.subtitle}>
          Digital forensics, municipal telemetry dashboards, voice-driven ERPs, and mobile delivery systems.
        </Text>
      </View>

      {projects.map((proj) => {
        const isExpanded = expandedId === proj.id;

        return (
          <GlassCard key={proj.id} style={styles.projectCard}>
            {/* Top row */}
            <View style={styles.topRow}>
              <View style={styles.iconCircle}>
                <Ionicons name={proj.icon} size={22} color={colors.accent} />
              </View>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryText}>{proj.category}</Text>
              </View>
            </View>

            <Text style={styles.projectTitle}>{proj.title}</Text>
            <Text style={styles.projectTagline}>{proj.tagline}</Text>
            <Text style={styles.projectDesc}>{proj.shortDesc}</Text>

            {/* Future Scope Callout */}
            <View style={styles.futureScopeBox}>
              <Text style={styles.futureScopeLabel}>Future Scope:</Text>
              <Text style={styles.futureScopeText}>{proj.futureScope}</Text>
            </View>

            {/* Expanded deep dive */}
            {isExpanded && (
              <View style={styles.expandedSection}>
                <Text style={styles.expandedHeading}>System Architecture</Text>
                <Text style={styles.expandedText}>{proj.longDesc}</Text>
              </View>
            )}

            {/* Tech pills */}
            <View style={styles.techRow}>
              {proj.tech.map((t, idx) => (
                <View key={idx} style={styles.techPill}>
                  <Text style={styles.techText}>{t}</Text>
                </View>
              ))}
            </View>

            {/* Actions footer */}
            <View style={styles.cardActions}>
              <TouchableOpacity
                style={styles.expandBtn}
                onPress={() => toggleExpand(proj.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.expandBtnText}>
                  {isExpanded ? 'Less Details' : 'Deep Dive'}
                </Text>
                <Ionicons
                  name={isExpanded ? 'chevron-up' : 'chevron-down'}
                  size={16}
                  color={colors.accent}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.codeBtn}
                onPress={handleOpenGitHub}
                activeOpacity={0.7}
              >
                <Ionicons name="logo-github" size={16} color={colors.textSecondary} />
                <Text style={styles.codeBtnText}>Source</Text>
              </TouchableOpacity>
            </View>
          </GlassCard>
        );
      })}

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
  projectCard: {
    padding: 22,
    marginBottom: 20,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(168, 213, 186, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(168, 213, 186, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  categoryText: {
    fontSize: 11,
    color: colors.accent,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  projectTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  projectTagline: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.accentSecondary,
    marginTop: 2,
    marginBottom: 10,
  },
  projectDesc: {
    fontSize: 13,
    lineHeight: 20,
    color: colors.textSecondary,
    marginBottom: 14,
  },
  futureScopeBox: {
    backgroundColor: 'rgba(168, 213, 186, 0.08)',
    borderLeftWidth: 3,
    borderLeftColor: colors.accent,
    padding: 10,
    borderRadius: 6,
    marginBottom: 14,
  },
  futureScopeLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.accent,
    marginBottom: 2,
  },
  futureScopeText: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 17,
  },
  expandedSection: {
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    padding: 12,
    borderRadius: 10,
    marginBottom: 14,
  },
  expandedHeading: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.accent,
    marginBottom: 4,
  },
  expandedText: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  techRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 16,
  },
  techPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  techText: {
    fontSize: 11,
    color: colors.textMuted,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
    paddingTop: 12,
  },
  expandBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  expandBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.accent,
  },
  codeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radii.button,
  },
  codeBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
});
