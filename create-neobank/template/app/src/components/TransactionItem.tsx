import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';
import type { Transaction } from '@/types';

const CATEGORY_ICONS: Record<string, string> = {
  Food: '🍔',
  Transport: '🚗',
  Shopping: '🛍️',
  Bills: '📄',
  Income: '💰',
  Entertainment: '🎬',
  Health: '💊',
  Travel: '✈️',
  Other: '💳',
};

interface Props {
  transaction: Transaction;
}

export function TransactionItem({ transaction }: Props) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];

  const isCredit = transaction.type === 'credit';
  const icon = CATEGORY_ICONS[transaction.category] ?? CATEGORY_ICONS.Other;

  const formatAmount = (amount: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Math.abs(amount));

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <View style={styles.row}>
      <View style={[styles.iconContainer, { backgroundColor: colors.background }]}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <View style={styles.info}>
        <Text style={[styles.description, { color: colors.text }]} numberOfLines={1}>
          {transaction.merchant ?? transaction.description}
        </Text>
        <View style={styles.meta}>
          <Text style={[styles.category, { color: colors.muted }]}>
            {transaction.ai_category ?? transaction.category}
          </Text>
          <Text style={[styles.dot, { color: colors.border }]}>·</Text>
          <Text style={[styles.date, { color: colors.muted }]}>
            {formatDate(transaction.created_at)}
          </Text>
          {transaction.status === 'pending' && (
            <>
              <Text style={[styles.dot, { color: colors.border }]}>·</Text>
              <Text style={styles.pending}>Pending</Text>
            </>
          )}
        </View>
      </View>
      <Text style={[styles.amount, { color: isCredit ? '#10B981' : colors.text }]}>
        {isCredit ? '+' : '-'}{formatAmount(transaction.amount)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12,
  },
  iconContainer: {
    width: 44, height: 44, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center',
  },
  icon: { fontSize: 22 },
  info: { flex: 1 },
  description: { fontSize: 15, fontWeight: '500', marginBottom: 3 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  category: { fontSize: 12 },
  dot: { fontSize: 12 },
  date: { fontSize: 12 },
  pending: { fontSize: 12, color: '#F59E0B', fontWeight: '500' },
  amount: { fontSize: 15, fontWeight: '600' },
});
