import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  StatusBar as RNStatusBar,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import BubbleBackground from './src/components/BubbleBackground';
import FloatingActionButton from './src/components/FloatingActionButton';
import HomeScreen from './src/screens/HomeScreen';
import SkillsScreen from './src/screens/SkillsScreen';
import ProjectsScreen from './src/screens/ProjectsScreen';
import AchievementsScreen from './src/screens/AchievementsScreen';
import ContactScreen from './src/screens/ContactScreen';
import { colors, radii } from './src/constants/theme';

export default function App() {
  const [activeScreen, setActiveScreen] = useState('home');
  const [isFabOpen, setIsFabOpen] = useState(false);

  const renderCurrentScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <HomeScreen onNavigate={setActiveScreen} />;
      case 'skills':
        return <SkillsScreen />;
      case 'projects':
        return <ProjectsScreen />;
      case 'achievements':
        return <AchievementsScreen />;
      case 'contact':
        return <ContactScreen />;
      default:
        return <HomeScreen onNavigate={setActiveScreen} />;
    }
  };

  const getScreenTitle = () => {
    switch (activeScreen) {
      case 'home':
        return 'Overview';
      case 'skills':
        return 'Skills Matrix';
      case 'projects':
        return 'Featured Works';
      case 'achievements':
        return 'Milestones';
      case 'contact':
        return 'Get in Touch';
      default:
        return 'Portfolio';
    }
  };

  return (
    <SafeAreaProvider>
      <View style={styles.root}>
        <StatusBar style="light" />

        {/* Sage Green Base Gradient (Theme: Glassmorphism + Sage Green Serenity) */}
        <LinearGradient
          colors={['#162824', '#1F3A34', '#2B4B42', '#162824']}
          locations={[0, 0.35, 0.7, 1]}
          style={StyleSheet.absoluteFillObject}
        />

        {/* Translucent Soap Bubble Floating Circles */}
        <BubbleBackground />

        <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
          {/* Top Glass Header Bar */}
          <View style={styles.topHeader}>
            <View style={styles.brandRow}>
              <View style={styles.brandDot} />
              <Text style={styles.brandTitle}>SUBHANSHU</Text>
            </View>

            <View style={styles.screenBadge}>
              <Text style={styles.screenBadgeText}>{getScreenTitle()}</Text>
            </View>
          </View>

          {/* Active Screen Body */}
          <View style={styles.screenContent}>
            {renderCurrentScreen()}
          </View>

          {/* Floating Action Button (FAB) Navigation System */}
          <FloatingActionButton
            activeScreen={activeScreen}
            onSelectScreen={setActiveScreen}
            isOpen={isFabOpen}
            setIsOpen={setIsFabOpen}
          />
        </SafeAreaView>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.sageDeep,
  },
  safeArea: {
    flex: 1,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
    backgroundColor: 'rgba(22, 40, 36, 0.65)',
    zIndex: 50,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  brandTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: 1,
  },
  screenBadge: {
    backgroundColor: 'rgba(168, 213, 186, 0.14)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(168, 213, 186, 0.3)',
  },
  screenBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.accent,
    textTransform: 'uppercase',
  },
  screenContent: {
    flex: 1,
  },
});
