import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';
import { api } from '@/lib/api';
import { TransactionItem } from '@/components/TransactionItem';
import type { Transaction } from '@/types';

const CATEGORIES = ['All', 'Food', 'Transport', 'Shopping', 'Bills', 'Income', 'Other'];

export default function TransactionsScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filtered, setFiltered] = useState<Transaction[]>([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchTransactions = useCallback(async (reset = false) => {
    try {
      const currentPage = reset ? 1 : page;
      const data = await api.getTransactions({ page: currentPage, limit: 20 });
      if (reset) {
        setTransactions(data);
      } else {
        setTransactions(prev => [...prev, ...data]);
      }
      setHasMore(data.length === 20);
      if (!reset) setPage(p => p + 1);
    } catch (err) {
      console.error('Failed to fetch transactions:', err);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => { fetchTransactions(true); }, []);

  useEffect(() => {
    let result = transactions;
    if (activeCategory !== 'All') {
      result = result.filter(tx => tx.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(tx =>
        tx.description.toLowerCase().includes(q) ||
        tx.merchant?.toLowerCase().includes(q)
      );
    }
    setFiltered(result);
  }, [transactions, activeCategory, search]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Activity</Text>
      </View>

      {/* Search */}
      <View style={[styles.searchContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={[styles.searchInput, { color: colors.text }]}
          placeholder="Search transactions..."
          placeholderTextColor={colors.muted}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Text style={[styles.clearBtn, { color: colors.muted }]}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Category Filter */}
      <FlatList
        horizontal
        data={CATEGORIES}
        keyExtractor={item => item}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryList}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.categoryChip,
              {
                backgroundColor: activeCategory === item ? colors.tint : colors.card,
                borderColor: activeCategory === item ? colors.tint : colors.border,
              },
            ]}
            onPress={() => setActiveCategory(item)}
          >
            <Text style={[
              styles.categoryText,
              { color: activeCategory === item ? '#fff' : colors.muted },
            ]}>
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Transactions List */}
      {loading ? (
        <ActivityIndicator style={{ marginTop: 40 }} color={colors.tint} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          onEndReached={() => hasMore && fetchTransactions()}
          onEndReachedThreshold={0.3}
          ListEmptyComponent={
            <Text style={[styles.emptyText, { color: colors.muted }]}>No transactions found.</Text>
          }
          renderItem={({ item }) => (
            <View style={[styles.txCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <TransactionItem transaction={item} />
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 },
  title: { fontSize: 28, fontWeight: '700', letterSpacing: -0.5 },
  searchContainer: {
    flexDirection: 'row', alignItems: 'center', marginHorizontal: 20,
    borderRadius: 12, borderWidth: 1, paddingHorizontal: 12, height: 44, marginBottom: 12,
  },
  searchIcon: { fontSize: 14, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 15 },
  clearBtn: { fontSize: 14, paddingLeft: 8 },
  categoryList: { paddingHorizontal: 20, gap: 8, paddingBottom: 12 },
  categoryChip: {
    paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, borderWidth: 1,
  },
  categoryText: { fontSize: 13, fontWeight: '500' },
  listContent: { paddingHorizontal: 20, paddingBottom: 24, gap: 8 },
  txCard: { borderRadius: 14, borderWidth: 1, overflow: 'hidden' },
  emptyText: { textAlign: 'center', marginTop: 40, fontSize: 15 },
});
