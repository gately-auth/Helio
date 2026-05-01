import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';
import type { Account } from '@/types';

interface Props {
  account: Account | null;
  loading: boolean;
}

export function BalanceCard({ account, loading }: Props) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const [balanceVisible, setBalanceVisible] = React.useState(true);

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

  return (
    <LinearGradient
      colors={['#6C63FF', '#3B82F6']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.top}>
        <Text style={styles.label}>Total Balance</Text>
        <TouchableOpacity onPress={() => setBalanceVisible(v => !v)}>
          <Text style={styles.eyeIcon}>{balanceVisible ? '👁' : '🙈'}</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.skeleton} />
      ) : (
        <Text style={styles.balance}>
          {balanceVisible
            ? formatCurrency(account?.balance ?? 0)
            : '••••••'}
        </Text>
      )}

      <Text style={styles.available}>
        Available: {balanceVisible
          ? formatCurrency(account?.available_balance ?? 0)
          : '••••'}
      </Text>

      <View style={styles.bottom}>
        <View>
          <Text style={styles.acctLabel}>Account</Text>
          <Text style={styles.acctNumber}>
            •••• {account?.account_number?.slice(-4) ?? '0000'}
          </Text>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionIcon}>↑</Text>
            <Text style={styles.actionLabel}>Send</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionIcon}>↓</Text>
            <Text style={styles.actionLabel}>Receive</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionIcon}>⇄</Text>
            <Text style={styles.actionLabel}>Transfer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 20, borderRadius: 24, padding: 24,
  },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  label: { color: 'rgba(255,255,255,0.8)', fontSize: 14 },
  eyeIcon: { fontSize: 18 },
  balance: { color: '#fff', fontSize: 36, fontWeight: '700', letterSpacing: -1, marginBottom: 4 },
  available: { color: 'rgba(255,255,255,0.7)', fontSize: 13, marginBottom: 20 },
  skeleton: { height: 44, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 8, marginBottom: 4 },
  bottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  acctLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 11 },
  acctNumber: { color: '#fff', fontSize: 14, fontWeight: '600' },
  actions: { flexDirection: 'row', gap: 16 },
  actionBtn: { alignItems: 'center', gap: 4 },
  actionIcon: { color: '#fff', fontSize: 20, fontWeight: '700' },
  actionLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 11 },
});
