import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '../components/GlassCard';
import { contactInfo } from '../data/portfolioData';
import { colors, radii } from '../constants/theme';

export default function ContactScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      Alert.alert('Incomplete Form', 'Please enter your name, email, and message.');
      return;
    }

    const mailto = `mailto:${contactInfo.email}?subject=Mobile%20App%20Inquiry%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(message)}%0A%0AFrom:%20${encodeURIComponent(name)}%20(${encodeURIComponent(email)})`;
    Linking.openURL(mailto);
  };

  const handleOpenEmail = () => {
    Linking.openURL(`mailto:${contactInfo.email}`);
  };

  const handleCall = () => {
    Linking.openURL(`tel:${contactInfo.phone}`);
  };

  const handleOpenLinkedIn = () => {
    Linking.openURL(contactInfo.linkedin);
  };

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.sectionTag}>CHANNELS</Text>
        <Text style={styles.title}>Contact & Collabs</Text>
        <Text style={styles.subtitle}>
          Open for software engineering internships, collaborative projects, or algorithmic discussions.
        </Text>
      </View>

      {/* Direct Contact Cards */}
      <TouchableOpacity activeOpacity={0.8} onPress={handleOpenEmail}>
        <GlassCard style={styles.channelCard}>
          <View style={styles.channelIcon}>
            <Ionicons name="mail" size={20} color={colors.accent} />
          </View>
          <View style={styles.channelInfo}>
            <Text style={styles.channelLabel}>EMAIL</Text>
            <Text style={styles.channelValue}>{contactInfo.email}</Text>
          </View>
          <Ionicons name="arrow-forward" size={18} color={colors.accent} />
        </GlassCard>
      </TouchableOpacity>

      <TouchableOpacity activeOpacity={0.8} onPress={handleCall}>
        <GlassCard style={styles.channelCard}>
          <View style={styles.channelIcon}>
            <Ionicons name="call" size={20} color={colors.accent} />
          </View>
          <View style={styles.channelInfo}>
            <Text style={styles.channelLabel}>PHONE</Text>
            <Text style={styles.channelValue}>{contactInfo.phone}</Text>
          </View>
          <Ionicons name="arrow-forward" size={18} color={colors.accent} />
        </GlassCard>
      </TouchableOpacity>

      <TouchableOpacity activeOpacity={0.8} onPress={handleOpenLinkedIn}>
        <GlassCard style={styles.channelCard}>
          <View style={styles.channelIcon}>
            <Ionicons name="logo-linkedin" size={20} color={colors.accent} />
          </View>
          <View style={styles.channelInfo}>
            <Text style={styles.channelLabel}>LINKEDIN</Text>
            <Text style={styles.channelValue}>{contactInfo.linkedinDisplay}</Text>
          </View>
          <Ionicons name="arrow-forward" size={18} color={colors.accent} />
        </GlassCard>
      </TouchableOpacity>

      {/* Message Form */}
      <GlassCard style={styles.formCard}>
        <Text style={styles.formTitle}>Transmit Message</Text>

        <Text style={styles.inputLabel}>Your Name</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Maya Lin"
          placeholderTextColor={colors.textMuted}
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.inputLabel}>Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. maya@company.com"
          placeholderTextColor={colors.textMuted}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.inputLabel}>Message</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Describe your project or opening..."
          placeholderTextColor={colors.textMuted}
          multiline
          numberOfLines={4}
          value={message}
          onChangeText={setMessage}
        />

        <TouchableOpacity
          style={styles.sendButton}
          activeOpacity={0.8}
          onPress={handleSend}
        >
          <Ionicons name="send" size={18} color={colors.textInverse} />
          <Text style={styles.sendButtonText}>Send Message</Text>
        </TouchableOpacity>
      </GlassCard>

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
  channelCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
    gap: 14,
  },
  channelIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(168, 213, 186, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(168, 213, 186, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  channelInfo: {
    flex: 1,
  },
  channelLabel: {
    fontSize: 10,
    color: colors.textMuted,
    fontWeight: '700',
    letterSpacing: 1,
  },
  channelValue: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 2,
  },
  formCard: {
    padding: 20,
    marginTop: 12,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 6,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    borderRadius: radii.button,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.textPrimary,
    marginBottom: 14,
  },
  textArea: {
    height: 90,
    textAlignVertical: 'top',
  },
  sendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    paddingVertical: 14,
    borderRadius: radii.button,
    gap: 8,
    marginTop: 6,
  },
  sendButtonText: {
    color: colors.textInverse,
    fontWeight: '700',
    fontSize: 14,
  },
});
