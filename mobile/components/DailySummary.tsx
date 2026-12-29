import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CheckCircle2, Clock } from 'lucide-react-native';
import { Colors } from '../constants/Colors';

export default function DailySummary() {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>GÜNLÜK ÖZET</Text>

      {/* Biten İhaleler */}
      <View style={styles.completedRow}>
        <CheckCircle2 size={22} color={Colors.accentGreen} />
        <Text style={styles.rowLabel}>Biten İhaleler</Text>
        <Text style={styles.rowValue}>5</Text>
      </View>

      {/* Onay Bekleyenler */}
      <View style={styles.pendingRow}>
        <View style={styles.orangeBar} />
        <Clock size={18} color={Colors.accentOrange} />
        <Text style={styles.rowLabel}>Onay Bekleyenler</Text>
        <Text style={styles.rowValue}>3</Text>
      </View>

      {/* Sistem Sağlığı */}
      <View style={styles.healthSection}>
        <Text style={styles.healthLabel}>Sistem Sağlığı</Text>
        <View style={styles.progressBarTrack}>
          <View style={styles.progressBarFill} />
        </View>
        <Text style={styles.healthValue}>94.2% Uptime</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginTop: 12,
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 18,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 0.8,
    marginBottom: 14,
  },
  completedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.accentGreenBg,
    borderWidth: 1,
    borderColor: Colors.accentGreenBorder,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  pendingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.accentOrangeBg,
    borderWidth: 1,
    borderColor: Colors.accentOrangeBorder,
    borderRadius: 12,
    padding: 12,
  },
  orangeBar: {
    width: 3,
    height: 24,
    borderRadius: 2,
    backgroundColor: Colors.accentOrange,
  },
  rowLabel: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '500',
    color: Colors.foreground,
  },
  rowValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.foreground,
  },
  healthSection: {
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  healthLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.foreground,
    marginBottom: 8,
  },
  progressBarTrack: {
    width: '100%',
    height: 8,
    backgroundColor: '#e2e8f0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    width: '94.2%',
    height: '100%',
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  healthValue: {
    fontSize: 11.5,
    fontWeight: '600',
    color: Colors.primary,
    marginTop: 6,
    textAlign: 'right',
  },
});
