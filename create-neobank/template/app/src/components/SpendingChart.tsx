import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';
import { api } from '@/lib/api';

const { width } = Dimensions.get('window');
const CHART_WIDTH = width - 40;
const CHART_HEIGHT = 120;

// Fallback mock data for demo
const MOCK_DATA = [
  { month: 'Jan', amount: 1200 },
  { month: 'Feb', amount: 980 },
  { month: 'Mar', amount: 1450 },
  { month: 'Apr', amount: 1100 },
  { month: 'May', amount: 1680 },
  { month: 'Jun', amount: 1320 },
];

export function SpendingChart() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const [data, setData] = useState(MOCK_DATA);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getMonthlySpending()
      .then(d => { if (d?.length) setData(d); })
      .catch(() => {}) // Use mock data on error
      .finally(() => setLoading(false));
  }, []);

  const max = Math.max(...data.map(d => d.amount));
  const barWidth = (CHART_WIDTH - (data.length - 1) * 8) / data.length;

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
      {/* Bar Chart */}
      <View style={styles.chart}>
        {data.map((item, i) => {
          const barHeight = loading ? 20 : (item.amount / max) * CHART_HEIGHT;
          return (
            <View key={i} style={[styles.barGroup, { width: barWidth }]}>
              <View
                style={[
                  styles.bar,
                  {
                    height: barHeight,
                    backgroundColor: loading ? colors.border : colors.tint,
                    opacity: loading ? 0.5 : 1,
                  },
                ]}
              />
              <Text style={[styles.barLabel, { color: colors.muted }]}>{item.month}</Text>
            </View>
          );
        })}
      </View>

      {/* Summary */}
      <View style={[styles.summary, { borderTopColor: colors.border }]}>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryLabel, { color: colors.muted }]}>This Month</Text>
          <Text style={[styles.summaryValue, { color: colors.text }]}>
            ${data[data.length - 1]?.amount.toLocaleString() ?? '0'}
          </Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryLabel, { color: colors.muted }]}>vs Last Month</Text>
          <Text style={[styles.summaryValue, { color: '#10B981' }]}>
            {data.length >= 2
              ? `${(((data[data.length - 1].amount - data[data.length - 2].amount) / data[data.length - 2].amount) * 100).toFixed(1)}%`
              : '—'}
          </Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryLabel, { color: colors.muted }]}>6-Month Avg</Text>
          <Text style={[styles.summaryValue, { color: colors.text }]}>
            ${Math.round(data.reduce((s, d) => s + d.amount, 0) / data.length).toLocaleString()}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { borderRadius: 16, borderWidth: 1, padding: 16 },
  chart: {
    flexDirection: 'row', alignItems: 'flex-end',
    height: CHART_HEIGHT + 24, gap: 8,
  },
  barGroup: { alignItems: 'center', justifyContent: 'flex-end', gap: 6 },
  bar: { width: '100%', borderRadius: 6, minHeight: 4 },
  barLabel: { fontSize: 10 },
  summary: { flexDirection: 'row', borderTopWidth: 1, paddingTop: 12, marginTop: 4 },
  summaryItem: { flex: 1, alignItems: 'center' },
  summaryLabel: { fontSize: 11, marginBottom: 2 },
  summaryValue: { fontSize: 15, fontWeight: '600' },
});
