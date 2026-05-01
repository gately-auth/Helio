import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';
import { api } from '@/lib/api';
import type { Card } from '@/types';

export default function CardsScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const [cards, setCards] = useState<Card[]>([]);
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getCards().then(data => {
      setCards(data);
      setSelectedCard(data[0] ?? null);
      setLoading(false);
    });
  }, []);

  const toggleFreeze = async (card: Card) => {
    Alert.alert(
      card.frozen ? 'Unfreeze Card' : 'Freeze Card',
      card.frozen
        ? 'This will re-enable your card for transactions.'
        : 'This will temporarily block all transactions on this card.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: card.frozen ? 'Unfreeze' : 'Freeze',
          style: card.frozen ? 'default' : 'destructive',
          onPress: async () => {
            await api.toggleCardFreeze(card.id, !card.frozen);
            setCards(prev => prev.map(c => c.id === card.id ? { ...c, frozen: !c.frozen } : c));
            if (selectedCard?.id === card.id) {
              setSelectedCard(prev => prev ? { ...prev, frozen: !prev.frozen } : null);
            }
          },
        },
      ]
    );
  };

  const CARD_GRADIENTS: [string, string][] = [
    ['#6C63FF', '#3B82F6'],
    ['#F59E0B', '#EF4444'],
    ['#10B981', '#059669'],
    ['#8B5CF6', '#EC4899'],
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>My Cards</Text>
          <TouchableOpacity style={[styles.addBtn, { backgroundColor: colors.tint }]}>
            <Text style={styles.addBtnText}>+ Add Card</Text>
          </TouchableOpacity>
        </View>

        {/* Card Carousel */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.cardCarousel}
          snapToInterval={300}
          decelerationRate="fast"
        >
          {loading
            ? Array.from({ length: 2 }).map((_, i) => (
                <View key={i} style={[styles.cardSkeleton, { backgroundColor: colors.card }]} />
              ))
            : cards.map((card, index) => (
                <TouchableOpacity
                  key={card.id}
                  onPress={() => setSelectedCard(card)}
                  activeOpacity={0.9}
                >
                  <LinearGradient
                    colors={CARD_GRADIENTS[index % CARD_GRADIENTS.length]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={[
                      styles.cardVisual,
                      selectedCard?.id === card.id && styles.cardSelected,
                      card.frozen && styles.cardFrozen,
                    ]}
                  >
                    {card.frozen && (
                      <View style={styles.frozenOverlay}>
                        <Text style={styles.frozenText}>❄️ Frozen</Text>
                      </View>
                    )}
                    <View style={styles.cardTop}>
                      <Text style={styles.cardBankName}>NeoBank</Text>
                      <Text style={styles.cardType}>{card.type}</Text>
                    </View>
                    <Text style={styles.cardNumber}>
                      •••• •••• •••• {card.last4}
                    </Text>
                    <View style={styles.cardBottom}>
                      <View>
                        <Text style={styles.cardLabel}>Card Holder</Text>
                        <Text style={styles.cardValue}>{card.holder_name}</Text>
                      </View>
                      <View>
                        <Text style={styles.cardLabel}>Expires</Text>
                        <Text style={styles.cardValue}>{card.expiry}</Text>
                      </View>
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              ))}
        </ScrollView>

        {/* Card Controls */}
        {selectedCard && (
          <View style={[styles.controls, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.controlsTitle, { color: colors.text }]}>Card Controls</Text>

            <View style={[styles.controlRow, { borderBottomColor: colors.border }]}>
              <View>
                <Text style={[styles.controlLabel, { color: colors.text }]}>Freeze Card</Text>
                <Text style={[styles.controlDesc, { color: colors.muted }]}>
                  Temporarily block all transactions
                </Text>
              </View>
              <Switch
                value={selectedCard.frozen}
                onValueChange={() => toggleFreeze(selectedCard)}
                trackColor={{ false: colors.border, true: colors.tint }}
                thumbColor="#fff"
              />
            </View>

            <View style={[styles.controlRow, { borderBottomColor: colors.border }]}>
              <View>
                <Text style={[styles.controlLabel, { color: colors.text }]}>Online Payments</Text>
                <Text style={[styles.controlDesc, { color: colors.muted }]}>
                  Allow e-commerce transactions
                </Text>
              </View>
              <Switch
                value={selectedCard.online_payments}
                trackColor={{ false: colors.border, true: colors.tint }}
                thumbColor="#fff"
              />
            </View>

            <View style={styles.controlRow}>
              <View>
                <Text style={[styles.controlLabel, { color: colors.text }]}>Contactless</Text>
                <Text style={[styles.controlDesc, { color: colors.muted }]}>
                  Enable tap-to-pay
                </Text>
              </View>
              <Switch
                value={selectedCard.contactless}
                trackColor={{ false: colors.border, true: colors.tint }}
                thumbColor="#fff"
              />
            </View>
          </View>
        )}

        {/* Spending Limit */}
        {selectedCard && (
          <View style={[styles.limitCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.controlsTitle, { color: colors.text }]}>Monthly Spending Limit</Text>
            <View style={styles.limitBar}>
              <View
                style={[
                  styles.limitFill,
                  {
                    backgroundColor: colors.tint,
                    width: `${Math.min((selectedCard.spent_this_month / selectedCard.monthly_limit) * 100, 100)}%`,
                  },
                ]}
              />
            </View>
            <View style={styles.limitLabels}>
              <Text style={[styles.limitText, { color: colors.muted }]}>
                Spent: ${selectedCard.spent_this_month.toLocaleString()}
              </Text>
              <Text style={[styles.limitText, { color: colors.muted }]}>
                Limit: ${selectedCard.monthly_limit.toLocaleString()}
              </Text>
            </View>
          </View>
        )}

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16,
  },
  title: { fontSize: 28, fontWeight: '700', letterSpacing: -0.5 },
  addBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  addBtnText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  cardCarousel: { paddingHorizontal: 20, gap: 16, paddingBottom: 8 },
  cardVisual: {
    width: 280, height: 170, borderRadius: 20, padding: 20,
    justifyContent: 'space-between',
  },
  cardSelected: { shadowColor: '#6C63FF', shadowOpacity: 0.5, shadowRadius: 20, elevation: 8 },
  cardFrozen: { opacity: 0.7 },
  frozenOverlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center', justifyContent: 'center',
  },
  frozenText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  cardSkeleton: { width: 280, height: 170, borderRadius: 20 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardBankName: { color: '#fff', fontSize: 16, fontWeight: '700' },
  cardType: { color: 'rgba(255,255,255,0.8)', fontSize: 12, fontWeight: '500' },
  cardNumber: { color: '#fff', fontSize: 18, letterSpacing: 2, fontWeight: '500' },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between' },
  cardLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 10, marginBottom: 2 },
  cardValue: { color: '#fff', fontSize: 13, fontWeight: '600' },
  controls: { marginHorizontal: 20, marginTop: 20, borderRadius: 16, borderWidth: 1, padding: 16 },
  controlsTitle: { fontSize: 16, fontWeight: '600', marginBottom: 12 },
  controlRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingVertical: 12, borderBottomWidth: 1,
  },
  controlLabel: { fontSize: 15, fontWeight: '500' },
  controlDesc: { fontSize: 12, marginTop: 2 },
  limitCard: { marginHorizontal: 20, marginTop: 12, borderRadius: 16, borderWidth: 1, padding: 16 },
  limitBar: { height: 8, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 4, marginVertical: 10, overflow: 'hidden' },
  limitFill: { height: '100%', borderRadius: 4 },
  limitLabels: { flexDirection: 'row', justifyContent: 'space-between' },
  limitText: { fontSize: 12 },
});
