import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Zap, Users } from 'lucide-react-native';
import { Colors } from '../constants/Colors';
import { useRouter } from 'expo-router';

export default function MetricCards() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Aktif İhale Card */}
      <TouchableOpacity 
        style={styles.card} 
        activeOpacity={0.7}
        onPress={() => router.push('/auctions')}
      >
        <View style={styles.cardHeader}>
          <View style={styles.iconContainer}>
            <Zap size={20} color={Colors.primary} />
          </View>
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>CANLI</Text>
          </View>
        </View>
        <Text style={styles.cardLabel}>AKTİF İHALE</Text>
        <Text style={styles.cardValue}>12</Text>
      </TouchableOpacity>

      {/* Online Galerici Card */}
      <TouchableOpacity 
        style={styles.card}
        activeOpacity={0.7}
        onPress={() => router.push('/users')}
      >
        <View style={styles.cardHeader}>
          <View style={[styles.iconContainer, { backgroundColor: Colors.accentGreenBg }]}>
            <Users size={20} color={Colors.accentGreen} />
          </View>
        </View>
        <Text style={styles.cardLabel}>ONLİNE GALERİCİ</Text>
        <Text style={[styles.cardValue, { color: Colors.foreground }]}>84</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginTop: 12,
  },
  card: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: `${Colors.accentGreen}15`,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.accentGreen,
  },
  liveText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.accentGreen,
    letterSpacing: 0.5,
  },
  cardLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textMuted,
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  cardValue: {
    fontSize: 34,
    fontWeight: '800',
    color: Colors.primary,
    lineHeight: 40,
  },
  cardTrend: {
    fontSize: 11.5,
    fontWeight: '600',
    color: Colors.accentGreen,
    marginTop: 6,
  },
  miniBars: {
    position: 'absolute',
    bottom: 12,
    right: 14,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
  },
  miniBar: {
    width: 8,
    borderRadius: 2,
  },
});
