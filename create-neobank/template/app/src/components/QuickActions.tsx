import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';

const ACTIONS = [
  { icon: '↑', label: 'Send', color: '#6C63FF' },
  { icon: '↓', label: 'Receive', color: '#10B981' },
  { icon: '⇄', label: 'Transfer', color: '#3B82F6' },
  { icon: '📱', label: 'Top Up', color: '#F59E0B' },
  { icon: '💸', label: 'Pay Bills', color: '#EF4444' },
  { icon: '📊', label: 'Invest', color: '#8B5CF6' },
];

export function QuickActions() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {ACTIONS.map((action) => (
          <TouchableOpacity key={action.label} style={styles.item}>
            <View style={[styles.iconBtn, { backgroundColor: `${action.color}20` }]}>
              <Text style={[styles.icon, { color: action.color }]}>{action.icon}</Text>
            </View>
            <Text style={[styles.label, { color: colors.muted }]}>{action.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 20 },
  list: { paddingHorizontal: 20, gap: 16 },
  item: { alignItems: 'center', gap: 6 },
  iconBtn: { width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 22, fontWeight: '700' },
  label: { fontSize: 12, fontWeight: '500' },
});
