import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Car } from 'lucide-react-native';
import { Colors } from '../constants/Colors';

interface AuctionRow {
  id: string;
  vehicle: string;
  vehicleId: string;
  user: string;
  bid: string;
  time: string;
  status: 'leader' | 'behind' | 'ended';
}

const auctionData: AuctionRow[] = [
  {
    id: '1',
    vehicle: '2021 BMW 320i',
    vehicleId: '#İH-4892',
    user: 'Ahmet Yılmaz (Yılmaz Oto)',
    bid: '1,450,000',
    time: '2 dakika önce',
    status: 'leader',
  },
  {
    id: '2',
    vehicle: '2023 Tesla Model Y',
    vehicleId: '#İH-5001',
    user: 'Caner Ak (Ak Galeri)',
    bid: '2,100,000',
    time: '5 dakika önce',
    status: 'behind',
  },
  {
    id: '3',
    vehicle: '2019 Audi A4',
    vehicleId: '#İH-3921',
    user: 'Sistem Mesajı',
    bid: '---',
    time: '12 dakika önce',
    status: 'ended',
  },
];

const statusConfig = {
  leader: {
    label: 'Lider Teklif',
    bg: Colors.accentGreenBg,
    text: Colors.accentGreen,
    border: Colors.accentGreenBorder,
  },
  behind: {
    label: 'Geride Kaldı',
    bg: Colors.borderLight,
    text: Colors.textMuted,
    border: Colors.border,
  },
  ended: {
    label: 'İhale Sona Erdi',
    bg: Colors.accentRedBg,
    text: Colors.accentRed,
    border: Colors.accentRedBorder,
  },
};

export default function RecentAuctions() {
  const router = require('expo-router').useRouter();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>SON İHALE HAREKETLERİ</Text>
        <TouchableOpacity onPress={() => router.replace('/auctions')}>
          <Text style={styles.viewAll}>Tümünü Gör</Text>
        </TouchableOpacity>
      </View>

      {/* Rows */}
      {auctionData.map((row, index) => {
        const status = statusConfig[row.status];
        return (
          <View
            key={row.id}
            style={[
              styles.row,
              index < auctionData.length - 1 && styles.rowBorder,
            ]}
          >
            {/* Top: Vehicle info */}
            <View style={styles.rowTop}>
              <View style={styles.vehicleIcon}>
                <Car size={18} color={Colors.primary} />
              </View>
              <View style={styles.vehicleInfo}>
                <Text style={styles.vehicleName}>{row.vehicle}</Text>
                <Text style={styles.vehicleId}>ID: {row.vehicleId}</Text>
              </View>
              <View
                style={[
                  styles.statusBadge,
                  {
                    backgroundColor: status.bg,
                    borderColor: status.border,
                  },
                ]}
              >
                <Text style={[styles.statusText, { color: status.text }]}>
                  {status.label}
                </Text>
              </View>
            </View>

            {/* Bottom: Details */}
            <View style={styles.rowBottom}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Kullanıcı</Text>
                <Text style={styles.detailValue} numberOfLines={1}>
                  {row.user}
                </Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Teklif</Text>
                <Text style={styles.bidValue}>{row.bid}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Zaman</Text>
                <Text style={styles.detailValue}>{row.time}</Text>
              </View>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginTop: 12,
    marginBottom: 24,
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 0.8,
  },
  viewAll: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },
  row: {
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  rowTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  vehicleIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  vehicleInfo: {
    flex: 1,
  },
  vehicleName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.foreground,
  },
  vehicleId: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 1,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  rowBottom: {
    flexDirection: 'row',
    marginLeft: 50,
    gap: 16,
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.textSecondary,
    letterSpacing: 0.3,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.foreground,
  },
  bidValue: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.foreground,
    fontVariant: ['tabular-nums'],
  },
});
