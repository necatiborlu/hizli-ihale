import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../constants/Colors';

const chartData = [
  { time: '00:00', values: [18, 12] },
  { time: '03:00', values: [22, 16] },
  { time: '06:00', values: [14, 20] },
  { time: '09:00', values: [28, 18] },
  { time: '12:00', values: [45, 35] },
  { time: '15:00', values: [32, 26] },
  { time: '18:00', values: [38, 22] },
  { time: '21:00', values: [20, 14] },
  { time: '23:59', values: [15, 10] },
];

const maxValue = 50;
const maxBarHeight = 110;

export default function BidVolumeChart() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>
          TEKLİF HACMİ <Text style={styles.totalCount}>(245)</Text>
        </Text>
        <TouchableOpacity style={styles.filterBtn}>
          <Text style={styles.filterBtnText}>Bugün</Text>
        </TouchableOpacity>
      </View>

      {/* Chart */}
      <View style={styles.chartContainer}>
        {chartData.map((item, index) => (
          <View key={index} style={styles.barGroup}>
            <View style={styles.barsWrapper}>
              <View
                style={[
                  styles.bar,
                  styles.barPrimary,
                  { height: (item.values[0] / maxValue) * maxBarHeight },
                ]}
              />
              <View
                style={[
                  styles.bar,
                  styles.barSecondary,
                  { height: (item.values[1] / maxValue) * maxBarHeight },
                ]}
              />
            </View>
            <Text style={styles.timeLabel}>{item.time}</Text>
          </View>
        ))}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 0.8,
  },
  totalCount: {
    color: Colors.foreground,
    fontWeight: '700',
  },
  filterBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterBtnText: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.textMuted,
  },
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: maxBarHeight + 24,
  },
  barGroup: {
    alignItems: 'center',
    flex: 1,
  },
  barsWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
    marginBottom: 6,
  },
  bar: {
    width: 8,
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
  },
  barPrimary: {
    backgroundColor: Colors.chartPrimary,
  },
  barSecondary: {
    backgroundColor: Colors.chartSecondary,
  },
  timeLabel: {
    fontSize: 9,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
});
