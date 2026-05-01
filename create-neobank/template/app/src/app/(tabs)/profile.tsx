import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';

interface SettingRow {
  icon: string;
  label: string;
  value?: string;
  onPress?: () => void;
  danger?: boolean;
}

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  const sections: { title: string; rows: SettingRow[] }[] = [
    {
      title: 'Account',
      rows: [
        { icon: '👤', label: 'Personal Information', onPress: () => {} },
        { icon: '🔐', label: 'Security & Privacy', onPress: () => {} },
        { icon: '🔔', label: 'Notifications', onPress: () => {} },
        { icon: '💳', label: 'Linked Accounts', onPress: () => {} },
      ],
    },
    {
      title: 'Preferences',
      rows: [
        { icon: '🌙', label: 'Appearance', value: colorScheme === 'dark' ? 'Dark' : 'Light', onPress: () => {} },
        { icon: '💱', label: 'Currency', value: 'USD', onPress: () => {} },
        { icon: '🌍', label: 'Language', value: 'English', onPress: () => {} },
      ],
    },
    {
      title: 'Support',
      rows: [
        { icon: '❓', label: 'Help Center', onPress: () => {} },
        { icon: '💬', label: 'Contact Support', onPress: () => {} },
        { icon: '⭐', label: 'Rate NeoBank', onPress: () => {} },
        { icon: '📄', label: 'Terms & Privacy', onPress: () => {} },
      ],
    },
    {
      title: '',
      rows: [
        { icon: '🚪', label: 'Sign Out', onPress: handleLogout, danger: true },
      ],
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Profile</Text>
        </View>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={[styles.avatar, { backgroundColor: colors.tint }]}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0)?.toUpperCase() ?? 'U'}
            </Text>
          </View>
          <Text style={[styles.userName, { color: colors.text }]}>{user?.name ?? 'User'}</Text>
          <Text style={[styles.userEmail, { color: colors.muted }]}>{user?.email ?? ''}</Text>
          <View style={[styles.verifiedBadge, { backgroundColor: 'rgba(16,185,129,0.15)' }]}>
            <Text style={styles.verifiedText}>✓ Verified Account</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={[styles.statsRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {[
            { label: 'Member Since', value: '2024' },
            { label: 'Transactions', value: '142' },
            { label: 'Saved', value: '$2,840' },
          ].map((stat, i) => (
            <View key={i} style={[styles.stat, i < 2 && { borderRightWidth: 1, borderRightColor: colors.border }]}>
              <Text style={[styles.statValue, { color: colors.text }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: colors.muted }]}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Settings Sections */}
        {sections.map((section, si) => (
          <View key={si} style={styles.section}>
            {section.title ? (
              <Text style={[styles.sectionTitle, { color: colors.muted }]}>{section.title}</Text>
            ) : null}
            <View style={[styles.sectionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              {section.rows.map((row, ri) => (
                <TouchableOpacity
                  key={ri}
                  style={[
                    styles.row,
                    ri < section.rows.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
                  ]}
                  onPress={row.onPress}
                >
                  <View style={styles.rowLeft}>
                    <Text style={styles.rowIcon}>{row.icon}</Text>
                    <Text style={[styles.rowLabel, { color: row.danger ? '#EF4444' : colors.text }]}>
                      {row.label}
                    </Text>
                  </View>
                  <View style={styles.rowRight}>
                    {row.value && (
                      <Text style={[styles.rowValue, { color: colors.muted }]}>{row.value}</Text>
                    )}
                    {!row.danger && <Text style={[styles.chevron, { color: colors.muted }]}>›</Text>}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <Text style={[styles.version, { color: colors.muted }]}>NeoBank v1.0.0</Text>
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 8 },
  title: { fontSize: 28, fontWeight: '700', letterSpacing: -0.5 },
  avatarSection: { alignItems: 'center', paddingVertical: 24 },
  avatar: { width: 80, height: 80, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { color: '#fff', fontSize: 32, fontWeight: '700' },
  userName: { fontSize: 20, fontWeight: '700' },
  userEmail: { fontSize: 14, marginTop: 2 },
  verifiedBadge: { marginTop: 8, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  verifiedText: { color: '#10B981', fontSize: 12, fontWeight: '600' },
  statsRow: {
    flexDirection: 'row', marginHorizontal: 20, borderRadius: 16, borderWidth: 1, marginBottom: 8,
  },
  stat: { flex: 1, alignItems: 'center', paddingVertical: 16 },
  statValue: { fontSize: 18, fontWeight: '700' },
  statLabel: { fontSize: 11, marginTop: 2 },
  section: { paddingHorizontal: 20, marginTop: 16 },
  sectionTitle: { fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 },
  sectionCard: { borderRadius: 16, borderWidth: 1, overflow: 'hidden' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14 },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowIcon: { fontSize: 18 },
  rowLabel: { fontSize: 15 },
  rowRight: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rowValue: { fontSize: 14 },
  chevron: { fontSize: 20 },
  version: { textAlign: 'center', fontSize: 12, marginTop: 24 },
});
